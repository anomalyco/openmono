// The Markdown pages (script/agents.ts) and the pages say the same thing: every number in the copy is checked
// against src/content/facts.ts, and the facts against the font files in ../fonts.
import { describe, expect, test } from "bun:test"
import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import { faq } from "~/content/faq"
import { alternates, characters, count, kinky, ligatureGrid, ligatureGroups, ligatures, nerd, scripts, styles, weights, widths } from "~/content/facts"
import { install } from "~/content/install"
import { files, llms, page } from "~/content/markdown"
import { pages } from "~/content/pages"
import { markdown, parse, plain } from "~/content/rich"
import { families, familyOrder } from "~/lib/families"
import { markdownPath, site } from "~/lib/site"

const root = path.join(import.meta.dir, "..")
const read = (file: string) => readFileSync(path.join(root, file), "utf8")

describe("facts", () => {
  test("the counts are the font files'", () => {
    const fonts = (family: string) => readdirSync(path.join(root, "..", "fonts", family, "ttf")).filter((file) => file.endsWith(".ttf"))
    expect(styles).toBe(90)
    expect(fonts("OpenMono")).toHaveLength(styles)
    expect(fonts("OpenMonoKinky")).toHaveLength(styles)
    expect(fonts("OpenMonoNerd").sort()).toEqual(nerd.styles.map((style) => `OpenMonoNerd-${style.replace(" ", "")}.ttf`).sort())
    expect(readdirSync(path.join(root, "..", "fonts", "OpenMonoNerd", "licenses"))).toHaveLength(nerd.sets.length)
  })

  test("the ligatures, the alternates and the letters", () => {
    expect(ligatures).toHaveLength(55)
    expect(new Set(ligatures).size).toBe(ligatures.length)
    expect(ligatureGrid).toHaveLength(ligatures.length)
    expect(alternates.map(([feature]) => feature)).toEqual(["cv01", "cv02", "cv03", "cv04"])
    expect(kinky.letters).toHaveLength(11)
    expect(kinky.shapes.flatMap(([letters]) => letters.split(" ")).sort()).toEqual([...kinky.letters].sort())
    expect(scripts).toHaveLength(6)
  })

  test("the hero's counts", () => {
    expect(pages.openmono.counts).toEqual([["Styles", "90"], ["Weights", "9"], ["Widths", "5"], ["Ligatures", "55"], ["Alternates", "4"], ["Characters", "3,526"]])
    expect(pages.nerd.counts).toEqual([["Icons", "10,876"], ["Icon sets", "16"], ["Characters", "14,428"], ["Styles", "4"], ["Ligatures", "55"], ["Cell each", "1"]])
    expect(pages.kinky.counts).toEqual([["Letters with a kink", "11"], ["Styles", "90"], ["Weights", "9"], ["Widths", "5"], ["Ligatures", "55"], ["Characters", "3,526"]])
  })
})

// Every "<number> <thing>" in the copy, with the number in figures or in words.
const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"]
const things: [RegExp, number[]][] = [
  [/styles/, [styles, nerd.styles.length]],
  [/weights/, [weights.length]],
  [/widths/, [widths.length]],
  [/(?:code )?ligatures/, [ligatures.length]],
  [/icons/, [nerd.icons]],
  [/(?:icon |Nerd Fonts )?sets/, [nerd.sets.length]],
  [/characters/, [characters.openmono, characters.nerd]],
  [/optional letters/, [alternates.length]],
  // The eleven of OpenMono Kinky, the four that are OpenMono's alternates, or the hundred of the Letters grid.
  [/letters/, [kinky.letters.length, alternates.length, 100]],
  [/alternates/, [alternates.length]],
  [/scripts/, [scripts.length]],
]

function wrong(text: string) {
  return things.flatMap(([thing, allowed]) =>
    [...text.matchAll(new RegExp(`\\b(\\d[\\d,]*|[A-Za-z]+) ${thing.source}\\b`, "g"))]
      .map((match) => ({ claim: match[0], value: /^\d/.test(match[1]!) ? Number(match[1]!.replace(/,/g, "")) : words.indexOf(match[1]!.toLowerCase()) }))
      .filter((item) => item.value >= 0 && !allowed.includes(item.value))
      .map((item) => item.claim),
  )
}

describe("the numbers in the copy", () => {
  test("the check finds a wrong number", () => {
    expect(wrong("91 styles, ten weights and 54 code ligatures in 3,527 characters")).toEqual(["91 styles", "ten weights", "54 code ligatures", "3,527 characters"])
    expect(wrong("90 styles, nine weights, Five widths, 55 ligatures, 10,876 icons from 16 Nerd Fonts sets, every character")).toEqual([])
  })

  test("the content", () => {
    for (const family of familyOrder) {
      const copy = [
        families[family].description,
        pages[family].lead,
        ...("about" in pages[family] ? pages.openmono.about : []),
        ...Object.values(pages[family].sections),
        ...faq[family].flat(),
        ...install[family].flatMap((platform) => platform.steps.map((step) => step.text)),
      ]
      expect(wrong(copy.map(plain).join("\n"))).toEqual([])
    }
  })

  test("the routes", () => {
    for (const route of ["index", "nerd", "kinky"]) expect(wrong(read(`src/routes/${route}.tsx`))).toEqual([])
  })

  test("the Markdown pages and llms.txt", () => {
    for (const text of Object.values(files())) expect(wrong(text)).toEqual([])
  })
})

describe("the Markdown pages", () => {
  test("each has its page's facts", () => {
    for (const family of familyOrder) {
      const text = page(family)
      expect(text.startsWith(`# ${families[family].name}\n\n> ${families[family].description}\n`)).toBe(true)
      for (const [term, value] of pages[family].counts) expect(text).toContain(`- ${term}: ${value}`)
      // The Letters grid of the OpenMono page is not in its Markdown: a reader that can't see has no use for it.
      for (const [id, sentence] of Object.entries(pages[family].sections))
        if (!(family === "openmono" && id === "letters")) expect(text).toContain(sentence.split(". ")[0]!)
      for (const ligature of ligatures) expect(text).toContain(`\`${ligature}\``)
      expect(text).toContain(`The ${ligatures.length}, as typed:`)
      for (const [feature] of alternates) expect(text).toContain(`\`${feature}\``)
      for (const name of ["OpenMono", "OpenMono Condensed", "OpenMono Nerd", "OpenMono Kinky"]) expect(text).toContain(`\`${name}\``)
      for (const terminal of ["Ghostty", "WezTerm", "kitty", "Alacritty", "iTerm2", "VS Code"]) expect(text).toContain(terminal)
      expect(text).toContain("OpenMonoAll-<version>.zip")
      expect(text).toContain(site.release)
      expect(text).toContain(`[SIL Open Font License 1.1](${site.license})`)
      expect(text).toContain("you cannot sell the fonts on their own")
      for (const credit of ["Iosevka", "Belleve Invis", "Nerd Fonts", "Anomaly", "Punch"]) expect(text).toContain(credit)
    }
  })

  test("the weights, the widths and the characters", () => {
    for (const family of ["openmono", "kinky"] as const) {
      const text = page(family)
      for (const [name, value] of weights) expect(text).toContain(`| ${name} | \`${value}\` |`)
      for (const [name, stretch, cell] of widths) expect(text).toContain(`| ${name} | \`${stretch}\` | ${cell} |`)
      expect(text).toContain(`${styles} styles: ${weights.length} weights × ${widths.length} widths × upright and italic`)
      expect(text).toContain("11.8°")
      expect(text).toContain(`${count(characters.openmono)} characters`)
      for (const editor of ["VS Code", "Zed", "@font-face", "font-feature-settings"]) expect(text).toContain(editor)
    }
    const text = page("nerd")
    expect(text).toContain(`${count(nerd.icons)} icons`)
    expect(text).toContain(`The ${nerd.sets.length} sets:`)
    expect(text).toContain(`${count(characters.nerd)} characters`)
    for (const style of nerd.styles) expect(text).toContain(`| ${style} |`)
  })

  test("every install step and every question of the page", () => {
    for (const family of familyOrder) {
      const text = page(family)
      for (const platform of install[family]) {
        expect(text).toContain(`### ${platform.name}\n`)
        for (const step of platform.steps) {
          expect(text).toContain(markdown(step.text, (href) => (href.startsWith("/") ? `${site.origin}${href === "/" ? "/index" : href}.md` : href)))
          if (step.code) for (const line of step.code.replace(/<[^>]+>/g, "").split("\n")) expect(text).toContain(line)
        }
      }
      for (const [question, answer] of faq[family]) {
        expect(text).toContain(`### ${question}\n`)
        for (const block of parse(answer)) {
          const first = block.type === "paragraph" ? block.inline[0] : block.items[0]?.[0]
          if (typeof first === "string") expect(text).toContain(first)
        }
      }
    }
  })

  test("no link to a page of the site that is not Markdown", () => {
    for (const family of familyOrder) expect(page(family)).not.toMatch(/\]\(\/[^)]*\)/)
  })
})

describe("llms.txt and the other files", () => {
  test("the llms.txt format", () => {
    const text = llms()
    expect(text.match(/^# /gm)).toHaveLength(1)
    expect(text.startsWith("# OpenMono\n\n> ")).toBe(true)
    const sections = text.split(/^## /m).slice(1)
    expect(sections.map((section) => section.split("\n")[0])).toEqual(["Pages", "Optional"])
    for (const section of sections)
      for (const line of section.split("\n").slice(1).filter(Boolean)) expect(line).toMatch(/^- \[[^\]]+\]\(https:\/\/[^)]+\): \S/)
    for (const family of familyOrder) expect(text).toContain(`- [${families[family].name}](${site.origin}${markdownPath(family)}): `)
    for (const url of [site.repo, site.release, site.license]) expect(text).toContain(`](${url}): `)
  })

  test("llms-full.txt is the three pages", () => {
    const all = files()
    for (const family of familyOrder) {
      expect(all[markdownPath(family).slice(1)]).toBe(`${page(family)}\n`)
      expect(all["llms-full.txt"]).toContain(page(family))
    }
  })

  test("robots.txt and the sitemap", () => {
    const all = files()
    expect(all["robots.txt"]).toContain(`Sitemap: ${site.origin}/sitemap.xml`)
    expect([...all["sitemap.xml"]!.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])).toEqual(
      familyOrder.map((family) => site.origin + families[family].path),
    )
  })

  test("the origin is one constant, and the links are the footer's and the Download button's", () => {
    expect(site.origin).toMatch(/^https:\/\/[^/]+$/)
    expect(read("src/components/footer.tsx")).toContain(`"${site.license}"`)
    expect(read("src/components/footer.tsx")).toContain(`"${site.repo}"`)
    expect(read("src/lib/download.ts")).toContain("site.release")
    expect(read("src/entry-server.tsx")).toContain("markdownPath(family)")
  })
})
