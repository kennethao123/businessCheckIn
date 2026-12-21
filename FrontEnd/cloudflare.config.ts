import { defineConfig } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .env. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: "businesscheckin",
		compatibilityDate: "2026-12-20",
		compatibilityFlags: [
			"global_fetch_strictly_public"
		],
		assets: {
			notFoundHandling: "single-page-application"
		}
	},
});
