import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

it("answers /hello", async () => {
	const response = await exports.default.fetch("https://toolkit.test/hello");
	expect(response.status).toBe(200);
});

async function count(company: string): Promise<number> {
	const body: unknown = await (
		await exports.default.fetch(`https://toolkit.test/count/${company}`)
	).json();
	if (
		typeof body === "object" &&
		body !== null &&
		"count" in body &&
		typeof body.count === "number"
	) {
		return body.count;
	}
	throw new Error("no count in the answer");
}

it("keeps two companies' counters apart", async () => {
	expect(await count("shop-a")).toBe(1);
	expect(await count("shop-a")).toBe(2);
	expect(await count("shop-b")).toBe(1);
	expect(await count("shop-a")).toBe(3);
});

it("refuses /rows without a company, before touching the database", async () => {
	const response = await exports.default.fetch("https://toolkit.test/rows");
	expect(response.status).toBe(400);
});
