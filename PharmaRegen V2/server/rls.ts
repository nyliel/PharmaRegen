import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'
import { btree_gist } from '@electric-sql/pglite/contrib/btree_gist'

const db=await PGlite.create('memory://',{extensions:{btree_gist}})
try{
  const [{name}]=(await db.query<{name:string}>('SELECT current_database() AS name')).rows
  assert(/^[\w]+$/.test(name))
  await db.exec('CREATE EXTENSION btree_gist; CREATE ROLE migrator NOSUPERUSER NOBYPASSRLS CREATEROLE; GRANT CREATE ON DATABASE "'+name+'" TO migrator; SET ROLE migrator;')
  await db.exec(readFileSync(new URL('./001.sql',import.meta.url),'utf8'))
  await db.exec(`
    RESET ROLE;
    SET ROLE clinic_api;
    SET clinic.staff='yes';
    INSERT INTO orders VALUES ('00000000-0000-0000-0000-000000000001','hash','customer','encrypted','prp','title',175,1,false,24);
    INSERT INTO appointments VALUES ('00000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000001','customer',1,'studio',1,now(),30,tstzrange(now(),now()+interval '30 minutes'),'confirmed');
    SET clinic.staff='no';
  `)
  assert.equal((await db.query('SELECT * FROM orders')).rows.length,0)
  assert.equal((await db.query('SELECT * FROM appointments')).rows.length,0)
  assert.equal((await db.query('SELECT * FROM busy')).rows.length,1)
  await db.exec("SET clinic.staff='yes'")
  await assert.rejects(db.exec("INSERT INTO appointments VALUES ('00000000-0000-0000-0000-000000000003','00000000-0000-0000-0000-000000000001','other',2,'studio',1,now(),30,tstzrange(now(),now()+interval '30 minutes'),'confirmed')"),{code:'23P01'})
  console.log('✓ Non-superuser migration owner, guest RLS, occupancy view and database-level interval exclusion')
}finally{await db.close()}
