-- Step 5: one shared table, many companies, and the database itself keeps them apart.
-- Run once, as the table's owner (on Neon: neondb_owner).

create table notes (
	company_id text not null,
	body       text not null
);

-- Turn row-level security on, and FORCE it so the rules apply to the table's owner too.
-- Without FORCE, the owner (for example a migration tool) skips every policy.
alter table notes enable row level security;
alter table notes force row level security;

-- One rule for reads (USING) and writes (WITH CHECK): a row belongs to the company
-- set for this transaction. current_setting(..., true) returns NULL when nothing is set,
-- and company_id = NULL is never true, so "no company" sees nothing, not everything.
create policy company_isolation on notes
	using (company_id = current_setting('app.company_id', true))
	with check (company_id = current_setting('app.company_id', true));

-- The role the Worker logs in as. NOBYPASSRLS: it can never skip the policy.
-- Created without a password; the founder gives it one in Neon's SQL Editor
-- (alter role toolkit_worker with login password '...'), never in this file.
-- Why a separate role matters on Neon: neondb_owner has BYPASSRLS, so even FORCE does
-- not filter the owner there. We checked: the owner with no company set sees all rows.
do $$ begin
	if not exists (select from pg_roles where rolname = 'toolkit_worker') then
		create role toolkit_worker nologin nobypassrls;
	end if;
end $$;
grant usage on schema public to toolkit_worker;
grant select, insert on notes to toolkit_worker;

-- Two made-up shops. FORCE is on, so even the owner must say which company it writes as.
begin;
select set_config('app.company_id', 'shop-a', true);
insert into notes values ('shop-a', 'Shop A: rent paid, PKR 40,000'),
                         ('shop-a', 'Shop A: flour bought, PKR 12,500');
commit;
begin;
select set_config('app.company_id', 'shop-b', true);
insert into notes values ('shop-b', 'Shop B: electricity bill, PKR 9,800');
commit;
