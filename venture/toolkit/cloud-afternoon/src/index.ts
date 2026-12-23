import { DurableObject } from "cloudflare:workers";
import { neon } from "@neondatabase/serverless";
import { isCompanyName, readNotesAs } from "./rows.ts";
import type { RunInTransaction } from "./rows.ts";

// One Durable Object per company. The name passed to getByName() decides which
// object, and so whose counter, a request reaches. Here the name comes from the URL
// because this is a toolkit; from step 20 on it comes only from the signed-in user.
export class CompanyCounter extends DurableObject {
	async increment(): Promise<number> {
		const stored: unknown = await this.ctx.storage.get("count");
		const next = (typeof stored === "number" ? stored : 0) + 1;
		await this.ctx.storage.put("count", next);
		return next;
	}
}

function neonRunner(databaseUrl: string): RunInTransaction {
	const sql = neon(databaseUrl);
	return async (queries) => {
		const results: Array<Array<unknown>> = await sql.transaction(
			queries.map((q) => sql.query(q.text, q.params)),
		);
		return results;
	};
}

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const url = new URL(request.url);

		if (url.pathname === "/hello") {
			return new Response("Hello from the Ledger Desk toolkit\n");
		}

		const count = url.pathname.match(/^\/count\/([^/]+)$/);
		if (count) {
			const company = count[1] ?? null;
			if (!isCompanyName(company)) {
				return new Response("bad company name\n", { status: 400 });
			}
			const counter = ctx.exports.CompanyCounter.getByName(`company:${company}`);
			const value = await counter.increment();
			return Response.json({ company, count: value });
		}

		if (url.pathname === "/rows") {
			// TOOLKIT ONLY: the company comes from a test header. From step 20 on,
			// the company always comes from the signed-in user, never from the request.
			const company = request.headers.get("x-test-company");
			if (!isCompanyName(company)) {
				return new Response("send an x-test-company header, for example shop-a\n", { status: 400 });
			}
			const onlyCompany = url.searchParams.get("company") ?? undefined;
			const rows = await readNotesAs(neonRunner(env.DATABASE_URL), company, onlyCompany);
			return Response.json({ as: company, asked_for: onlyCompany ?? "all", rows });
		}

		return new Response("not found\n", { status: 404 });
	},
} satisfies ExportedHandler<Env>;
