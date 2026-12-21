# Running and releasing the platform

## Private build

Use Node.js 24, npm and a local user account on a trusted machine. From the project folder run the following for a clean build. The supplied Windows launcher reuses installed packages and the current build.

```sh
npm ci
npx playwright install chromium
npm run build
npm test
npm start
```

Visit [the owner portal](http://127.0.0.1:4371/portal). Read **.clinic/access.txt** privately after the first request. The first line is the username and the second is a generated password. Use only fictional details. Stop the process with Ctrl+C before maintenance. For development, a second terminal can run **npm run dev** on loopback with API requests proxied to the running server. Rebuild and restart after source changes. Never serve the repository itself or copy the hidden database to a web root.

React and TypeScript use Vite for the client and server render bundles. Express serves the rendered information pages, compiled assets, private HTML reports and same-origin API. The browser receives only the public configuration during initial render. This structure keeps the persistent local database in one process and supports a restricted PostgreSQL adapter for subsequent rehearsal. It is a Node deployment, with no Vercel or Supabase provisioning. A static upload cannot run the booking service.

| Process setting | Meaning |
|---|---|
| PORT | Defaults to 4371 on 127.0.0.1. Browser checks use 4373. |
| CLINIC_TEST | Tests set 1 for an isolated in-memory store and deterministic test login. Never use with real information or for the persistent demo. |
| CLINIC_DATABASE_URL | Leave unset locally. Reserved for a controlled external PostgreSQL test connection with verified TLS. |
| CLINIC_KEY | Separate 32-byte key encoded as 64 lowercase hex characters for the external adapter. Keep it in secret storage. |
| CLINIC_BOOTSTRAP_PASSWORD | Temporary password for initialising an empty test database. Remove after bootstrap. |

Runtime values come from the process environment. The example file documents the names. There is no automatic secret loading. For local recovery, backups, external migration instructions and limitations see [operations](/reports/operations). The embedded database initialises from server/001.sql. Changes to an existing store need explicit follow-up migrations. Never reset a store as an upgrade strategy.

## Tests and observability

The GitHub Actions workflow installs locked dependencies, Chromium, builds both bundles, runs the test suites and requests a production dependency audit. It has not been executed by a hosted runner. Use **npm run integration** after a build for the full-site traversal alone. Review the local .qa/report.json, test console and [test report](/reports/testing).

The loopback **/health** route performs a database read. Monitor service availability, request error rate, failed logins, database connections, conflicts, delivery queue age and backup age after provisioning. Record event names, time and aggregate counts only in operational monitoring. The current console emits structured startup and server failure events. External alerts and incident response are unconfigured.

## Public architecture checklist

1. Preserve this demo privately. Create a new isolated release environment, reviewed configuration, managed secrets and clean database. Never promote fictional data or development credentials.
2. Restrict staff pages and their API to the verified admin origin, and keep all reports, studios, sample assets and test facilities off the public origin. Replace both loopback checks with exact HTTPS allowlists. Use host-only secure cookies, verified proxy boundaries and distributed limits. Enforce a public read model limited to clinically approved content, including metadata and sitemap.
3. Replace the demonstration receipt and manual reminder queue with a reviewed transactional provider, verified domains and an outbox with de-duplication, retries and bounce handling. Keep messages minimal. Leave payments off unless terms and payment scope are separately authorised.
4. Review data flows, clinical sign-off and policies. Validate a managed database migration with restricted roles and production-sized data. Run the same concurrency, reschedule and stale-session tests across multiple workers. Verify restore procedures, monitoring and operator access.
5. Rebuild from a pinned revision. Run browser checks on the deployed candidate, including Safari, Firefox, keyboard and screen-reader sessions, and check real-device performance. Validate structured data and local SEO before changing robots rules. Log independent owner, practitioner and engineering approval.
6. Roll out with appointment creation initially closed. On unexpected availability, privacy or delivery issues close writes, preserve records, reconcile confirmed appointments and use the prior compatible application revision. Restore data only through a rehearsed process that accounts for newer bookings.
