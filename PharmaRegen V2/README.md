# PharmaRegen · Version 2

Double-click **Compare PharmaRegen.cmd** in this folder. Choose 1 for [the original](http://127.0.0.1:4381/), 2 for [the editorial redesign](http://127.0.0.1:4382/) or 3 to open both. Keep the console open. Press Ctrl+C to stop the preview before reopening the same version. If a port is busy the launcher stops rather than connecting to an unknown service.

The launcher reads the adjacent PharmaRegen project and builds Version 1 in a disposable mirror inside .qa. It uses Version 2’s independent locked dependencies for both builds. Neither server reads the original diary. Each has a separate in-memory test database. Use fictional data only. Restarting clears bookings and admin edits. Personal studio selections can persist in the browser. Use a fresh browser profile or restore the recommended layout and reset the brand for a clean comparison.

[Version 2 owner walkthrough](docs/owner.md) · [Screenshots](Presentation/) · [Review](REVIEW.md)

Node 24 is required. Run `npm ci` for a fresh install and `npm start` for the second local preview without automatically opening a browser. The optional Vite development client at port 5182 proxies the running Version 2 API. Run `npm run build` then `npm test` for the test suite. The tests use Chromium installed through Playwright. No deployment is configured.

The inherited operational, design and clinical documents in docs describe the baseline project. For this comparison follow the test-only launcher instructions above. The content and pricing are drafts for review.
