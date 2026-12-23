import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "ledger-desk-toolkit",
		compatibilityDate: "2026-12-22",
		entrypoint,
		observability: {
			enabled: true,
			logs: { enabled: true },
		},
		env: {
			// The Neon connection string for the toolkit_worker role.
			// Locally it comes from .dev.vars (git-ignored); deployed, from a Worker secret.
			DATABASE_URL: bindings.secret(),
		},
		exports: {
			CompanyCounter: exports.durableObject({ storage: "sqlite" }),
		},
	},
});
