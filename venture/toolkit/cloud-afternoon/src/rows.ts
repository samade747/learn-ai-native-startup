// Reads the notes as one company. The company is set inside the same transaction
// as the read, with set_config(..., true), so it can never leak into another request.
export type Note = { company_id: string; body: string };

// Runs the given queries in one transaction and returns each query's rows.
export type RunInTransaction = (
	queries: Array<{ text: string; params: Array<unknown> }>,
) => Promise<Array<Array<unknown>>>;

const COMPANY = /^[a-z0-9-]{1,40}$/;

export function isCompanyName(value: string | null | undefined): value is string {
	return typeof value === "string" && COMPANY.test(value);
}

function isNote(row: unknown): row is Note {
	return (
		typeof row === "object" &&
		row !== null &&
		"company_id" in row &&
		typeof row.company_id === "string" &&
		"body" in row &&
		typeof row.body === "string"
	);
}

export async function readNotesAs(
	run: RunInTransaction,
	company: string,
	onlyCompany?: string,
): Promise<Array<Note>> {
	const read = onlyCompany
		? {
				text: "select company_id, body from notes where company_id = $1 order by body",
				params: [onlyCompany],
			}
		: { text: "select company_id, body from notes order by body", params: [] };
	const results = await run([
		{ text: "select set_config('app.company_id', $1, true)", params: [company] },
		read,
	]);
	return (results[1] ?? []).filter((row) => isNote(row));
}
