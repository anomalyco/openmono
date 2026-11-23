import { defineConfig, type PluginOption } from "vite"
import { solidStart } from "@solidjs/start/config"
import { nitro } from "nitro/vite"

export default defineConfig({
  plugins: [
    solidStart() as PluginOption,
    nitro({
      compatibilityDate: "2024-09-19",
      preset: "cloudflare-module",
      cloudflare: {
        nodeCompat: true,
      },
      // Every page as static HTML, so the content shows without JavaScript; the interactive parts hydrate.
      prerender: {
        routes: ["/", "/nerd", "/kinky"],
      },
    }),
  ],
  build: {
    cssMinify: true,
    // Browsers with native light-dark(). For older targets the minifier lowers light-dark() to variables that
    // freeze at the theme of the element that defines them (opencode.ai's vite.config.ts).
    cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"],
  },
})
