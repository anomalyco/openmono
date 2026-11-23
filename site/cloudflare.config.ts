import { bindings, defineConfig } from "cf/config"

// The OpenMono website (SolidStart), as a Cloudflare Worker. Not deployed yet: the domain and the account are not
// decided. Fill in the TODOs before the first deploy.
export default defineConfig(() => ({
  // TODO: the Cloudflare account ID.
  accountId: "TODO",
  worker: {
    name: "openmono-site",
    compatibilityDate: "2026-07-25",
    // The Nitro server is built with node compatibility (vite.config.ts).
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "drop-trailing-slash",
    },
    env: {
      ASSETS: bindings.assets(),
    },
    // TODO: the domain. For example `triggers: [triggers.fetch({ pattern: host, zone: host }),
    // triggers.fetch({ pattern: `${host}/*`, zone: host })]` and `domains: [host]`.
    triggers: [],
    domains: [],
    workersDev: false,
    previewUrls: false,
    observability: { enabled: true },
  },
}))
