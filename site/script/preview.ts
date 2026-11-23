// Serves the built site (.output/public) as the Worker's assets would: every page is prerendered, so no server code
// runs. `vite preview` would start Wrangler through npx instead.
import path from "node:path"

const root = path.join(import.meta.dir, "..", ".output", "public")
const port = Number(process.env.PORT ?? 4173)

Bun.serve({
  port,
  async fetch(request) {
    const pathname = decodeURIComponent(new URL(request.url).pathname).replace(/\/+$/, "")
    const candidates = [path.join(root, pathname), path.join(root, pathname, "index.html"), `${path.join(root, pathname)}.html`]
    for (const candidate of candidates) {
      if (!candidate.startsWith(root)) break
      const file = Bun.file(candidate)
      if ((await file.exists()) && !(await file.stat()).isDirectory()) return new Response(file)
    }
    return new Response("Not found", { status: 404 })
  },
})

console.log(`http://127.0.0.1:${port}/`)
