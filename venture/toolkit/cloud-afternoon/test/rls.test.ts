/// <reference types="node" />
// Proves the wall between companies in a real Postgres (PGlite, Postgres in WebAssembly),
// using the same migration file that runs on Neon and the same readNotesAs() the Worker uses.
// Run `npm run test:rls:no-force` to remove FORCE ROW LEVEL SECURITY and watch the owner tests fail.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";
import { readNotesAs } from "../src/rows.ts";
import type { RunInTransaction } from "../src/rows.ts";

let db: PGlite;

// PGlite logs in as a superuser, and superusers skip row-level security entirely.
// So the migration runs as table_owner, a normal role that may create roles, like
// neondb_owner on Neon (but without BYPASSRLS, so FORCE matters for it).
beforeAll(async () => {
	db = await PGlite.create();
	let migration = readFileSync(
		fileURLToPath(new URL("../migrations/001_notes.sql", import.meta.url).href),
		"utf8",
	);
	if (process.env.NO_FORCE === "1") {
		migration = migration.replace("alter table notes force row level security;", "");
	}
	await db.exec(
		"create role table_owner createrole nobypassrls; grant all on schema public to table_owner;",
	);
	await db.exec("grant table_owner to postgres;");
	await db.exec(`set role table_owner; ${migration}`);
});

function runAs(role: string): RunInTransaction {
	return (queries) =>
		db.transaction(async (tx) => {
			await tx.query(`set local role ${role}`);
			const results: Array<Array<unknown>> = [];
			for (const q of queries) {
				results.push((await tx.query(q.text, q.params)).rows);
			}
			return results;
		});
}

describe.each(["toolkit_worker", "table_owner"])("as the %s role", (role) => {
	it("a query as company A returns only A's rows", async () => {
		const rows = await readNotesAs(runAs(role), "shop-a");
		expect(rows).toHaveLength(2);
		expect(rows.every((r) => r.company_id === "shop-a")).toBe(true);
	});

	it("a query as A that filters for company B returns nothing", async () => {
		expect(await readNotesAs(runAs(role), "shop-a", "shop-b")).toEqual([]);
	});

	it("a query with no company set returns nothing, not everything", async () => {
		const [rows] = await runAs(role)([{ text: "select * from notes", params: [] }]);
		expect(rows).toEqual([]);
	});

	it("A cannot write a row for company B", async () => {
		await expect(
			runAs(role)([
				{ text: "select set_config('app.company_id', 'shop-a', true)", params: [] },
				{ text: "insert into notes values ('shop-b', 'planted by A')", params: [] },
			]),
		).rejects.toThrow(/row-level security/);
	});
});
