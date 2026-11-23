import { createSignal, For, onCleanup, onMount } from "solid-js"
import { installNavMenus } from "~/lib/nav-menus"
import { families, familyOrder, type Family } from "~/lib/families"

// One zip with all three families. Until a release has it, the button opens the latest release.
const fallback = "https://github.com/anomalyco/openmono/releases/latest"

export function Top(props: { family: Family }) {
  const [download, setDownload] = createSignal(fallback)

  onMount(() => {
    onCleanup(installNavMenus())

    // 1, 2 and 3 open the three families, as the numbers on opencode.ai's nav do.
    const keydown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.defaultPrevented) return
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select"))) return
      const family = familyOrder[Number(event.key) - 1]
      if (family && family !== props.family) location.assign(families[family].path)
    }
    document.addEventListener("keydown", keydown)
    onCleanup(() => document.removeEventListener("keydown", keydown))

    fetch("https://api.github.com/repos/anomalyco/openmono/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((response) => (response.ok ? response.json() : undefined))
      .then((release?: { assets?: { name: string; browser_download_url: string }[] }) => {
        const asset = release?.assets?.find((item) => /^OpenMonoAll-[\d.]+\.zip$/.test(item.name))
        if (asset) setDownload(asset.browser_download_url)
      })
      .catch(() => {})
  })

  return (
    <header class="top">
      <a
        class="logo"
        href="https://opencode.ai"
        data-nav-logo
        aria-haspopup="menu"
        aria-expanded="false"
        aria-label="OpenCode"
        title="OpenCode"
      >
        <svg width="20" height="25" viewBox="0 0 240 300" fill="none" aria-hidden="true">
          <path d="M180 240H60V120H180V240Z" data-slot="inner" />
          <path d="M180 60H60V240H180V60ZM240 300H0V0H240V300Z" data-slot="code" />
        </svg>
      </a>
      <ul class="families" aria-label="Families">
        <For each={familyOrder}>
          {(family, index) => (
            <li>
              <a href={families[family].path} aria-current={family === props.family ? "page" : undefined}>
                <span data-slot="index" aria-hidden="true">[{index() + 1}]</span>
                {families[family].nav}
              </a>
            </li>
          )}
        </For>
      </ul>
      <div class="actions">
        <a class="button" href={download()}>
          Download
        </a>
        <a
          class="github"
          href="https://github.com/anomalyco/openmono"
          target="_blank"
          rel="noopener"
          aria-label="OpenMono on GitHub"
        >
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
          </svg>
        </a>
      </div>
    </header>
  )
}
