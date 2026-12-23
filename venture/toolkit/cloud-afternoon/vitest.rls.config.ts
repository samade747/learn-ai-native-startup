import { defineConfig } from "vitest/config";

// The row-level security tests run in Node against PGlite, not in the Workers runtime.
// `--mode no-force` removes FORCE ROW LEVEL SECURITY, to watch the owner tests fail.
export default defineConfig(({ mode }) => ({
	test: {
		include: ["test/rls.test.ts"],
		env: { NO_FORCE: mode === "no-force" ? "1" : "" },
	},
}));
