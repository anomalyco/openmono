import { families, type Family } from "~/lib/families"

/**
 * The site's own address and the project's links: for the head (entry-server.tsx), the footer, and the Markdown
 * pages, llms.txt, robots.txt and sitemap.xml that script/agents.ts writes.
 */
export const site = {
  // TODO: the domain is not decided. This placeholder is in every absolute URL the site writes: set the real origin
  // (no trailing slash) before the first deploy.
  origin: "https://openmono.example",
  repo: "https://github.com/anomalyco/openmono",
  release: "https://github.com/anomalyco/openmono/releases/latest",
  license: "https://github.com/anomalyco/openmono/blob/main/OFL.txt",
}

/** A page's absolute address: the canonical URL and the sitemap entry. */
export const pageUrl = (family: Family) => site.origin + families[family].path

/** A page's Markdown, from the root: /index.md, /nerd.md, /kinky.md. */
export const markdownPath = (family: Family) => (family === "openmono" ? "/index.md" : `${families[family].path}.md`)
