# The wall, checked on the real Neon database (22 December 2026)

Run with Neon's SQL tools on project `ledger-desk-toolkit`, after the migration.

| Who asks | Company set | Query | Rows seen |
| --- | --- | --- | --- |
| `toolkit_worker` | shop-a | `select * from notes` | 2, both shop-a |
| `toolkit_worker` | shop-a | `select * from notes where company_id = 'shop-b'` | 0 |
| `toolkit_worker` | none | `select count(*) from notes` | 0 |
| `neondb_owner` | none | `select count(*) from notes` | **3: every row** |

The last row is the surprise: on Neon, `neondb_owner` has `BYPASSRLS`, so even forced row-level security does not filter it. The wall holds only because the Worker logs in as `toolkit_worker`, which has `NOBYPASSRLS`. Never give a Worker the owner's connection string.
