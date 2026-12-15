CREATE EXTENSION IF NOT EXISTS btree_gist;
CREATE ROLE clinic_api NOLOGIN NOSUPERUSER NOBYPASSRLS;
CREATE SCHEMA clinic;
REVOKE ALL ON SCHEMA clinic FROM PUBLIC;
GRANT USAGE ON SCHEMA clinic TO clinic_api;
SET search_path TO clinic,public;
CREATE TABLE config (key text PRIMARY KEY, data jsonb NOT NULL);
CREATE TABLE users (
  username text PRIMARY KEY,
  password text NOT NULL,
  mfa text, last_step bigint,
  role text NOT NULL CHECK(role IN ('owner','reception')),
  active boolean DEFAULT true
);
CREATE TABLE sessions (
  digest text PRIMARY KEY,
  username text NOT NULL REFERENCES users ON DELETE CASCADE,
  expires timestamptz NOT NULL, touched timestamptz DEFAULT now()
);
CREATE TABLE orders (
  id uuid PRIMARY KEY,
  access text UNIQUE NOT NULL,
  customer text NOT NULL,
  contact text NOT NULL,
  treatment text NOT NULL, title text NOT NULL,
  amount int NOT NULL CHECK(amount>0),
  quantity int NOT NULL CHECK(quantity IN (1,3,6)),
  consult boolean NOT NULL,
  deadline int NOT NULL, created timestamptz DEFAULT now()
);
CREATE TABLE appointments (
  id uuid PRIMARY KEY,
  orderid uuid NOT NULL REFERENCES orders ON DELETE CASCADE,
  customer text NOT NULL,
  visit int NOT NULL CHECK(visit BETWEEN 0 AND 6),
  provider text NOT NULL,
  chair int NOT NULL,
  starts timestamptz NOT NULL,
  minutes int NOT NULL CHECK(minutes > 0),
  occupied tstzrange NOT NULL CHECK(occupied @> starts AND NOT isempty(occupied)),
  status text NOT NULL CHECK(status IN ('pending','confirmed','rescheduled','cancelled','completed','no-show')),
  reminder timestamptz,
  sent boolean DEFAULT false,
  EXCLUDE USING gist (provider WITH =, chair WITH =, occupied WITH &&) WHERE (status <> 'cancelled'),
  EXCLUDE USING gist (customer WITH =, occupied WITH &&) WHERE (status <> 'cancelled')
);
CREATE UNIQUE INDEX one_visit ON appointments (orderid,visit) WHERE status <> 'cancelled';
CREATE INDEX by_start ON appointments (starts);
CREATE TABLE log (
  happened timestamptz DEFAULT now(),
  actor text NOT NULL, event text NOT NULL, item text NOT NULL
);
CREATE INDEX recent ON log (happened DESC);
GRANT SELECT,INSERT,UPDATE,DELETE ON config,users,sessions,orders,appointments TO clinic_api;
GRANT SELECT,INSERT ON log TO clinic_api;

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders FORCE ROW LEVEL SECURITY;
CREATE POLICY own_orders ON orders TO clinic_api USING (
  current_setting('clinic.staff',true)='yes' OR access=current_setting('clinic.access',true)
);
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments FORCE ROW LEVEL SECURITY;
CREATE POLICY own_visits ON appointments TO clinic_api USING (
  current_setting('clinic.staff',true)='yes' OR orderid IN (SELECT id FROM orders)
);
-- The booking API may see occupied intervals for all diaries, never other contacts or service IDs.
-- View uses the migration owner's permissions, including when FORCE RLS applies.
-- Never grant the migration role to the API login.
CREATE POLICY read_for_busy_view ON appointments FOR SELECT TO CURRENT_USER USING (true);
CREATE VIEW busy AS SELECT id,provider,chair,occupied FROM appointments WHERE status <> 'cancelled';
GRANT SELECT ON busy TO clinic_api;
ALTER TABLE log ENABLE ROW LEVEL SECURITY;
CREATE POLICY write_log ON log FOR INSERT TO clinic_api WITH CHECK(true);
CREATE POLICY read_log ON log FOR SELECT TO clinic_api USING (current_setting('clinic.staff',true)='yes');
ALTER TABLE config ENABLE ROW LEVEL SECURITY;
CREATE POLICY read_config ON config FOR SELECT TO clinic_api USING (true);
CREATE POLICY write_config ON config TO clinic_api USING (current_setting('clinic.staff',true)='yes');
