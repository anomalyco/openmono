import { createSignal } from "solid-js"
import { site } from "~/lib/site"

// One zip with all three families. Until a release has it, the link opens the latest release.
const [url, setUrl] = createSignal(site.release)
let asked = false

/**
 * Where the Download button and the In use screens' download links go: the `OpenMonoAll-<version>.zip` asset of the
 * latest release, asked of GitHub once per page, whoever asks first.
 */
export function downloadUrl() {
  if (!asked && typeof window !== "undefined") {
    asked = true
    fetch("https://api.github.com/repos/anomalyco/openmono/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((response) => (response.ok ? response.json() : undefined))
      .then((release?: { assets?: { name: string; browser_download_url: string }[] }) => {
        const asset = release?.assets?.find((item) => /^OpenMonoAll-[\d.]+\.zip$/.test(item.name))
        if (asset) setUrl(asset.browser_download_url)
      })
      .catch(() => {})
  }
  return url()
}

/** The family's own name, for the screens' answers: OpenMono, OpenMono Nerd or OpenMono Kinky. */
export function fontName() {
  const family = typeof document === "undefined" ? undefined : document.documentElement.dataset.family
  return family === "nerd" ? "OpenMono Nerd" : family === "kinky" ? "OpenMono Kinky" : "OpenMono"
}
