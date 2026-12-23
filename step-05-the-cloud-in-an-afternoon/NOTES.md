Done when: a billing notification is on before anything is deployed; the Worker ledger-desk-toolkit answers /hello, /count/<company> (one Durable Object per company) and /rows (Neon, forced row-level security, company set once per transaction); tests prove company A can't read or write company B's rows and no company sees nothing, and they fail when FORCE is removed; cloud.png shows /rows deployed; and CLEANUP.md records every resource deleted.

Hours: in class 0 · at home 0.5 · with real people 0 · total 0.5

# Step 5 notes: The Cloud in an Afternoon

## Limits first

- **Cloudflare billing notification:** on. Set on 2026-12-22, before the first deploy, with `npx cf alerting policies create` (alert type `billing_usage_alert`, product `worker_requests`, limit 10,000 requests, notifying aiagentixz@gmail.com). I approved the command before my agent ran it.
- **Neon plan limits:** Free plan. Each branch can hold 1 GiB, the compute is capped at 0.25 CU and scales to zero, and the usage quota resets on 1 January 2027. The toolkit project is deleted at the end of this step.

## What I did

- Built `venture/toolkit/cloud-afternoon/`: a TypeScript Worker made with `cf init`, with `/hello`, `/count/<company>` and `/rows`.
- `/count/<company>` reaches the Durable Object named `company:<company>`. The name decides whose counter it is: two names, two objects, two counters. The local test shows shop-a reaching 3 while shop-b stays at 1. In this toolkit the name comes from the URL; from step 20 it must come only from the signed-in user, or any caller could name another company's object.
- Neon project `ledger-desk-toolkit`: table `notes(company_id, body)`, row-level security enabled **and forced**, one policy for reads (USING) and writes (WITH CHECK) on `current_setting('app.company_id', true)`, two made-up shops, and a role `toolkit_worker` with `NOBYPASSRLS` that the Worker logs in as. The migration is `migrations/001_notes.sql`.
- `/rows` sets the company with `set_config(..., true)` in the same transaction as the read, so it can't leak into the next request. The company comes from a test header (`x-test-company`), only in this toolkit.
- The connection string lives only in `.dev.vars` (git-ignored, with `.dev.vars.example` committed) and in the Worker secret `DATABASE_URL`.

## The policy, line by line

- `enable row level security`: the table now filters rows by policy.
- `force row level security`: the policies apply to the table's owner too. Without it, the owner skips them.
- `using (company_id = current_setting('app.company_id', true))`: a row is visible only if it belongs to the company set for this transaction.
- `with check (...)`: the same rule for writes, so company A can't insert a row for company B.
- `current_setting(..., true)`: returns NULL when no company is set, instead of an error, and `company_id = NULL` is never true. So no company means no rows, not every row.

## The tests

- `test/rls.test.ts` runs the real migration in PGlite (Postgres in WebAssembly) as two roles, the worker role and a table owner, with four tests each: A sees only A's rows; A asking for B gets nothing; no company gets nothing; A can't write B's row.
- **Without FORCE** (`npm run test:rls:no-force`): the four owner tests **fail** and the four worker tests still pass, because only the owner skips non-forced policies. **With FORCE**: all 8 pass. Both runs are saved in `evidence/`.
- `test/worker.test.ts` (in the Workers runtime): `/hello` answers, two companies' counters stay apart, and `/rows` with no company is refused before the database is touched. 3 of 3 pass.
- **On the real Neon database** (`evidence/neon-check.md`): `toolkit_worker` sees 2 of shop-a's rows, 0 when it asks for shop-b, and 0 with no company. **Surprise:** `neondb_owner` sees all 3 rows even with FORCE on, because on Neon it has `BYPASSRLS`. So the Worker must never use the owner's connection string.

## Deployed

- URL: `https://ledger-desk-toolkit.aiagentixz.workers.dev`
- `/hello`: answers `Hello from the Ledger Desk toolkit` · `/count/shop-a` twice and `/count/shop-b` once: each call increments its own company's Durable Object independently (shop-a and shop-b never share a count) · `/rows` as shop-a: returns both of shop-a's rows (`Shop A: rent paid, PKR 40,000` and `Shop A: flour bought, PKR 12,500`) · as shop-a asking for shop-b: `{"rows":[]}`, nothing back
- Screenshot: `cloud.png`

**A bug found and fixed while deploying:** the first deploy's `/rows` route failed live with Cloudflare error 1101 (an unhandled exception), even though all local tests passed. The cause: `migrations/001_notes.sql` creates `toolkit_worker` with `nologin` by design, and the password is meant to be set later directly in Neon, outside the migration file. I had set the `DATABASE_URL` Worker secret, but never actually finished setting up the role in Neon, so it couldn't log in at all. Fixed by setting the role to `LOGIN` and giving it a password directly in Neon's SQL Editor, then updating the Worker secret to match. **Lesson:** passing local tests (which use PGlite, not the real Neon database) doesn't prove the live deploy works — the role's actual login setup on the real database needs its own check, which is why the step asks for a live screenshot, not just green tests.

## Cleanup

Every resource is in `venture/toolkit/cloud-afternoon/CLEANUP.md`, with the date I deleted it. All deleted on 2026-12-23: the Worker `ledger-desk-toolkit` (confirmed gone — its URL now 404s), the Neon project `ledger-desk-toolkit`, and the local `.dev.vars`. The billing notification stays on.

## Dr. Gilsdorf grades

_Added as a follow-up, after step 7 showed these should be literal 0-10 grades per area, not only narrative notes. Distinct from the narrative round below, which was already written at the time._

| Area | Grade | Evidence |
| --- | --- | --- |
| Tests (local) | 10/10 | `test:rls` 8/8 passing with FORCE on; the same 4 owner-role tests fail when FORCE is removed, proving the check is real, not a tautology; `test` (Workers runtime) 3/3 passing. |
| Tenant isolation | 10/10 | `evidence/neon-check.md` and the live `/rows` calls: shop-a sees only its own 2 rows, 0 when it asks for shop-b, 0 with no company header, on the real Neon database, not just PGlite. |
| Live deploy verification | 8.5/10 | Gap: I treated the step as done once local tests passed, without hitting the live `/rows` route first — it was actually broken (Cloudflare error 1101) until caught in this follow-up conversation. Fixed and re-verified live afterward (see Round 1 below), but the process gap is real and worth grading down, not just narrating. |
| Secrets hygiene | 10/10 | `.dev.vars` git-ignored (`git check-ignore -v` confirms); only `.dev.vars.example` committed; deployed secret set via `cf workers secrets update`, never in a file. |
| Cleanup completeness | 10/10 | `CLEANUP.md`: Worker confirmed deleted (`/hello` now 404s, not in `cf workers scripts search`), Neon project deleted, `.dev.vars` removed, billing notification deliberately kept. |

## Dr. Gilsdorf rounds

**Round 1 — when Claude Code got it wrong.** All local tests passed (8/8 RLS, 3/3 worker tests), and I deployed believing the step was done. Calling the live `/rows` route then returned Cloudflare error 1101. The local PGlite tests never touch the real Neon database or its roles, so they couldn't catch that `toolkit_worker` had never actually been given `LOGIN` and a password on the real database — only the deployed check caught it. Fixed by setting `LOGIN` and a password on the role in Neon directly, then updating the `DATABASE_URL` Worker secret to match (recorded in the decision log). Re-ran the three live routes afterward; all three now behave as the "Done when" sentence requires.

## What I would do differently

Check the deployed `/rows` route with a real `curl` call right after the first deploy, instead of trusting that passing local tests meant the step was finished. The local PGlite tests prove the row-level security policy is right; they say nothing about whether the Worker can actually log in to the real Neon database. Next time: deploy, then immediately hit every route live, before moving on.

## Practice

Practice: 10 of 10 (1 A, 2 C, 3 B, 4 C D, 5 A, 6 B, 7 D, 8 B, 9 C, 10 A)
Missed: none

## Reflection

- What I learned: Row-level security only really protects anything when it's FORCED — without FORCE, a table's owner (and any migration tool using that owner) skips the policy entirely, which my tests proved directly by removing FORCE and watching the owner-role tests fail. I also saw first-hand why a Durable Object's name has to come from a verified identity, not a caller-supplied value: whoever names the object controls whose state they land on.
- What was hard, and how I got past it: The live `/rows` route failed right after deploy (Cloudflare error 1101) even though every local test was green. It took checking the actual Neon role (`pg_roles`/`pg_authid`) to find that `toolkit_worker` had never been given `LOGIN` or a password — the local PGlite tests never touch the real database, so they couldn't have caught it. I fixed it by setting the role up properly in Neon's SQL Editor and updating the Worker secret to match, then re-tested every route live before trusting it was done.
- What I will learn next on my own: How Better Auth will hand the company ID to the Worker in step 20, so the `x-test-company` header this toolkit uses goes away for good and the company always comes from a verified sign-in.
