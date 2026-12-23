# Cleanup: everything step 5 created, and how it was deleted

Every resource this step made, in the order to delete it. Delete them yourself, one at a time, and check each is gone before you tick it.

| # | Resource | Where | How to delete | How to check it is gone | Deleted (date) |
| --- | --- | --- | --- | --- | --- |
| 1 | Worker secret `DATABASE_URL` | Cloudflare, Worker `ledger-desk-toolkit` | Goes with the Worker (row 2) | The Worker no longer exists | 2026-12-23 |
| 2 | Worker `ledger-desk-toolkit`, with its Durable Object class `CompanyCounter` and every company's counter in it | Cloudflare dashboard, Workers & Pages | Your agent runs `npx cf workers delete ledger-desk-toolkit --force` (you approve), or Settings > Delete in the dashboard | `https://ledger-desk-toolkit.aiagentixz.workers.dev/hello` returns 404, and `cf workers scripts search --name ledger-desk-toolkit` returns nothing | 2026-12-23 |
| 3 | Neon project `ledger-desk-toolkit` (table `notes`, policy `company_isolation`, role `toolkit_worker`, the made-up rows) | Neon console | Project settings > Delete project | The project is not in your Neon project list (recoverable for 7 days if needed) | 2026-12-23 |
| 4 | `.dev.vars` with the real connection string | Your computer, `venture/toolkit/cloud-afternoon/` | Delete the file (it was never committed: `.gitignore` covers it) | The file is gone; `git status` never showed it | 2026-12-23 |
| 5 | Billing notification | Cloudflare, Notifications | **Keep it.** It protects every later step | It is still listed | kept |

The Cloudflare account, the Neon account and the `node_modules/` folder stay: later steps use the accounts, and `node_modules/` is never committed.
