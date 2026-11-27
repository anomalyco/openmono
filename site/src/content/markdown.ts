import { faq } from "~/content/faq"
import {
  alternates,
  characters,
  closer,
  count,
  kinky,
  ligatureGroups,
  ligatures,
  metrics,
  names,
  nerd,
  plain,
  scripts,
  styles,
  symbols,
  weights,
  widths,
} from "~/content/facts"
import { features, ghostty, install, iterm, ligaturesOff, terminals, webMore, zed, type Platform } from "~/content/install"
import { pages } from "~/content/pages"
import { markdown } from "~/content/rich"
import { families, familyOf, familyOrder, type Family } from "~/lib/families"
import { markdownPath, pageUrl, site } from "~/lib/site"

/**
 * The site for readers that can't see it: each page as Markdown, llms.txt, llms-full.txt, robots.txt and the
 * sitemap, all from the data the pages draw (src/content, lib/families.ts, lib/site.ts). script/agents.ts writes
 * them into public/.
 */

const markdownUrl = (family: Family) => site.origin + markdownPath(family)

// A link to one of the site's pages goes to that page's Markdown.
const link = (href: string) => (href.startsWith("/") ? markdownUrl(familyOf(href)) : href)
const rich = (text: string) => markdown(text, link)

/** A code block's text from the page's HTML: the spans that colour it removed. */
const code = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")

const fence = (text: string, lang = "", indent = "") =>
  [`\`\`\`${lang}`, ...text.split("\n"), "```"].map((line) => (indent + line).trimEnd()).join("\n")

const spans = (items: readonly string[]) => items.map((item) => `\`${item}\``).join(" ")

const table = (head: string[], rows: (string | number)[][]) =>
  [`| ${head.join(" | ")} |`, `| ${head.map(() => "---").join(" | ")} |`, ...rows.map((row) => `| ${row.join(" | ")} |`)].join("\n")

/** A file's style name: `Regular`, `BoldItalic`, `CondensedLight`. */
const styleName = (width: string, weight: string, italic = false) =>
  ((width === "Normal" ? "" : width) + (weight === "Regular" ? "" : weight) + (italic ? "Italic" : "") || "Regular")

const file = { openmono: "OpenMono", nerd: "OpenMonoNerd", kinky: "OpenMonoKinky" } satisfies Record<Family, string>

/** One page's Markdown. */
export function page(family: Family) {
  const name = families[family].name
  const others = familyOrder.filter((item) => item !== family)
  return [
    `# ${name}`,
    `> ${families[family].description}`,
    intro[family](),
    `This is the Markdown of ${pageUrl(family)}. The other families: ${others
      .map((item) => `[${families[item].name}](${markdownUrl(item)})`)
      .join(" and ")}. All three in one file: ${site.origin}/llms-full.txt.`,
    `## In numbers`,
    pages[family].counts.map(([term, value]) => `- ${term}: ${value}`).join("\n"),
    ...body[family](),
    ...download(family),
    ...installation(family),
    ...familyNames(family),
    ...license(family),
    ...credits(family),
    `## FAQ`,
    ...faq[family].flatMap(([question, answer]) => [`### ${question}`, rich(answer)]),
  ].join("\n\n")
}

const intro = {
  openmono: () => pages.openmono.about.map(rich).join("\n\n"),
  nerd: () =>
    `${pages.nerd.lead} OpenMono Nerd is [OpenMono](${markdownUrl("openmono")}) with the [Nerd Fonts](https://www.nerdfonts.com) icons. Prompts, git tools, file lists and status bars draw with these icons.`,
  kinky: () =>
    `${pages.kinky.lead} OpenMono Kinky is [OpenMono](${markdownUrl("openmono")}) with eleven letters in alternate shapes as their defaults. It is a separate family with its own name, so it installs next to OpenMono.`,
} satisfies Record<Family, () => string>

const weightsSection = (sentence: string) => [
  `## Weights`,
  sentence,
  table(["Weight", "CSS `font-weight`"], weights.map(([name, value]) => [name, `\`${value}\``])),
]

const widthsSection = (sentence: string, family: "openmono" | "kinky") => [
  `## Widths`,
  sentence,
  table(
    ["Width", "CSS `font-stretch`", "Cell (units of 1000)", "Family name in an editor or a terminal"],
    widths.map(([name, stretch, cell], index) => [name, `\`${stretch}\``, cell, `\`${names[family][index]}\``]),
  ),
  `## Italic`,
  `Every weight and width has an italic, drawn on its own. Its angle is ${metrics.italicAngle}. On the web, it is \`font-style: italic\`.`,
  `## Styles`,
  `${styles} styles: ${weights.length} weights × ${widths.length} widths × upright and italic. Each style is one file, drawn on its own: there is no variable font.`,
]

const ligaturesSection = (sentence: string) => [
  `## Ligatures`,
  `${sentence} They are in the \`calt\` feature, so most editors and browsers show them without a setting. A ligature takes the same number of cells as the characters you type, so columns line up.`,
  `The ${ligatures.length}, as typed:`,
  ligatureGroups.map(([name, items]) => `- ${name} (${items.length}): ${spans(items)}`).join("\n"),
  `The strict \`===\`, \`!==\` and \`!===\` have three lines, so they never look like \`==\` and \`!=\`. These stay plain, so code reads as typed: ${spans(plain)}. The same feature draws some pairs of punctuation closer together, such as ${spans(closer)}.`,
]

const body = {
  openmono: () => [
    ...weightsSection(pages.openmono.sections.weights),
    ...widthsSection(pages.openmono.sections.widths, "openmono"),
    `## Metrics`,
    `1000 units to the em. Cap height ${metrics.capHeight}, x-height ${metrics.xHeight}, baseline 0, descender ${metrics.descender}. At the Normal width, every character is one cell of ${widths[0][2]} units, except the arrows, the ellipsis and some other symbols, which are two cells wide. In OpenMono Nerd, those are one cell wide too.`,
    ...ligaturesSection(pages.openmono.sections.ligatures),
    `## Alternates`,
    `${pages.openmono.sections.alternates} Turn one on with its OpenType feature, for example \`font-feature-settings: "cv01" 1\` in CSS.`,
    table(
      ["Feature", "Letter", "Default", "Alternate"],
      alternates.map(([feature, letter, alternate, usual]) => [`\`${feature}\``, `\`${letter}\``, usual, alternate]),
    ),
    `## Characters`,
    `${pages.openmono.sections.characters} Every style has all of them.`,
    [
      ...scripts.map(([name, sample]) => `- ${name}: ${sample}`),
      ...symbols.map(([name, glyphs]) => `- ${name}: ${glyphs}`),
    ].join("\n"),
    `Also punctuation, currency, letterlike symbols, number forms, and technical and keyboard symbols.`,
  ],
  nerd: () => [
    `## Icons`,
    pages.nerd.sections.icons,
    `The ${nerd.sets.length} sets: ${nerd.sets.join(", ")}. Each set has its own license: \`NERD-FONTS.md\` in the download lists them, and the \`licenses\` folder next to it has each license's text.`,
    `## In the terminal`,
    `${pages.nerd.sections.terminal} Only the three long arrows \`⟵\` \`⟶\` \`⟷\` are left out, because they can't be one cell wide.`,
    `Some font pickers list only fonts in which every character has the same width. They list OpenMono Nerd. They can leave out OpenMono and OpenMono Kinky, because those draw some symbols two cells wide.`,
    `OpenMono Nerd also has the symbols that OpenCode's terminal interface draws: status marks such as \`✓\`, \`✗\` and \`⚠\`, tool icons, and the block graphics of its spinner.`,
    `## Styles`,
    pages.nerd.sections.styles,
    table(
      ["Style", "CSS", "File"],
      nerd.styles.map((style) => [
        style,
        `\`font-weight: ${style.startsWith("Bold") ? 700 : 400}; font-style: ${style.endsWith("Italic") ? "italic" : "normal"}\``,
        `\`OpenMonoNerd-${style.replace(" ", "")}.ttf\``,
      ]),
    ),
    `It has no other weights or widths. Each style has ${count(characters.nerd)} characters: OpenMono's, without the three long arrows, with the icons and the terminal symbols.`,
    ...ligaturesSection(`The same ${ligatures.length} code ligatures as OpenMono, on by default.`),
    `## Alternates`,
    `The four optional letters of OpenMono, off by default: ${alternates
      .map(([feature, , alternate]) => `\`${feature}\` (${alternate.toLowerCase()})`)
      .join(", ")}.`,
  ],
  kinky: () => [
    `## Eleven letters`,
    `The letters that change: ${spans(kinky.letters)}. ${pages.kinky.sections.letters.split(". ")[0]}.`,
    kinky.shapes.map(([letters, shape]) => `- \`${letters}\`: ${shape}`).join("\n"),
    `Everything else is OpenMono's. OpenMono Kinky has no ${spans(alternates.map(([feature]) => feature))} features, because those four letters are among its defaults.`,
    ...weightsSection(pages.kinky.sections.weights),
    ...widthsSection(pages.kinky.sections.widths, "kinky"),
    ...ligaturesSection(pages.kinky.sections.code),
    `## Characters`,
    `${count(characters.openmono)} characters in every style, the same as OpenMono: ${scripts.map(([name]) => name).join(", ")}, and symbols (${symbols
      .map(([name]) => name.toLowerCase())
      .join(", ")}).`,
  ],
} satisfies Record<Family, () => string[]>

const download = (family: Family) => [
  `## Download`,
  `The site's Download button gets \`OpenMonoAll-<version>.zip\`, an asset of the latest release: ${site.release}. The zip has all three families.`,
  [
    `- \`OpenMonoAll-<version>.zip\` unzips to three folders: \`OpenMono-<version>\`, \`OpenMonoNerd-<version>\` and \`OpenMonoKinky-<version>\`.`,
    `- Each folder has \`ttf/\` (for the desktop), \`woff2/\` (for the web) and \`OFL.txt\`. The OpenMono Nerd folder also has \`NERD-FONTS.md\` and \`licenses/\`.`,
    `- Each family is also a zip of its own in the same release: \`OpenMono-<version>.zip\`, \`OpenMonoNerd-<version>.zip\` and \`OpenMonoKinky-<version>.zip\`.`,
    family === "nerd"
      ? `- The files are named \`OpenMonoNerd-<Style>.ttf\` (or \`.woff2\`): ${spans(nerd.styles.map((style) => `OpenMonoNerd-${style.replace(" ", "")}.ttf`))}.`
      : `- The files are named \`${file[family]}-<Style>.ttf\` (or \`.woff2\`), ${styles} in each format. \`<Style>\` is the width, then the weight, then \`Italic\`, with \`Regular\` and the Normal width left out: ${spans(
          [
            styleName("Normal", "Regular"),
            styleName("Normal", "Regular", true),
            styleName("Normal", "Bold"),
            styleName("Normal", "Bold", true),
            styleName("Condensed", "Regular"),
            styleName("Condensed", "Light", true),
            styleName("UltraCondensed", "Black"),
          ].map((style) => `${file[family]}-${style}.ttf`),
        )}.`,
  ].join("\n"),
  ...(family === "nerd"
    ? []
    : [
        `\`<Style>\` for each upright style:`,
        table(
          ["Weight", ...widths.map(([width]) => width)],
          weights.map(([weight]) => [weight, ...widths.map(([width]) => `\`${styleName(width, weight)}\``)]),
        ),
      ]),
]

const steps = (platform: Platform) =>
  platform.steps
    .map((step, index) => {
      // One step alone is a paragraph; alternatives are a list; steps in order are numbered.
      const mark = platform.steps.length === 1 ? "" : platform.choices ? "- " : `${index + 1}. `
      const terminal = terminals.find(([name]) => name === step.text)
      const text = `${mark}${rich(step.text)}${terminal ? `, in \`${terminal[2]}\`:` : ""}`
      return step.code ? `${text}\n\n${fence(code(step.code), step.lang ?? terminal?.[3], " ".repeat(mark.length))}` : text
    })
    .join(platform.steps.some((step) => step.code) ? "\n\n" : "\n")

const everyTerminal: Platform = {
  name: "Terminal",
  choices: true,
  steps: [...terminals.map(([name, setting]) => ({ text: name, code: setting })), { text: iterm }, { text: ligaturesOff }],
}

const installation = (family: Family) => {
  const name = families[family].name
  const cv = family !== "kinky"
  return [
    `## Install`,
    `Download the zip and unzip it. Use the files in \`ttf/\` on the desktop and the files in \`woff2/\` on the web.`,
    ...install[family].flatMap((platform) => [
      `### ${platform.name}`,
      steps(platform),
      ...(platform.name === "Web"
        ? [
            `Add a rule for each other file in the same way, then name the family. The italic:`,
            fence(webMore(name, file[family]), "css"),
            `For a narrower width, set \`font-stretch\` in the rule and in your CSS: ${widths.map(([width, stretch]) => `\`${stretch}\` for ${width}`).join(", ")}.`,
            cv
              ? `Ligatures are on by default. To turn them off, or to turn on alternates, use \`font-feature-settings\`:`
              : `Ligatures are on by default. To turn them off, use \`font-feature-settings\`:`,
            fence(features(cv), "css"),
          ]
        : []),
      ...(platform.name === "Editor"
        ? [
            ...(cv ? [`To choose the features in VS Code, list them. Keep \`'calt'\` for ligatures:`, fence(`"editor.fontLigatures": "'calt', 'cv01', 'cv04'"`, "jsonc")] : []),
            `In Zed, in \`settings.json\`:`,
            fence(zed(name, cv), "jsonc"),
          ]
        : []),
      ...(platform.name === "Terminal" && family === "openmono" ? [`The setting in each terminal:`, steps(everyTerminal)] : []),
      ...(platform.name === "Terminal" && family === "nerd"
        ? [`To turn on an alternate in Ghostty, add a \`font-feature\` line for it:`, fence(ghostty)]
        : []),
    ]),
    ...(family === "kinky"
      ? [
          `### Terminal`,
          `In a terminal, use [OpenMono Nerd](${markdownUrl("nerd")}): every character in it is one cell wide. In ${name}, as in OpenMono, the arrows and some other symbols are two cells wide, which suits an editor. The setting in each terminal:`,
          steps(everyTerminal),
        ]
      : []),
  ]
}

const familyNames = (family: Family) => [
  `## Family names`,
  `The name to type in an editor's or a terminal's font setting, after the fonts are installed:`,
  [
    `- \`OpenMono\`: OpenMono. A narrower width is part of the name: ${spans(names.openmono.slice(1))}.`,
    `- \`OpenMono Nerd\`: OpenMono Nerd, for terminals.`,
    `- \`OpenMono Kinky\`: OpenMono Kinky. Its narrower widths: ${spans(names.kinky.slice(1))}.`,
  ].join("\n"),
  `On the web, the name is the one in your \`@font-face\` rules${family === "nerd" ? "" : ", and the width is `font-stretch`"}.`,
]

const license = (family: Family) => [
  `## License`,
  `${families[family].name} is free under the [SIL Open Font License 1.1](${site.license}).`,
  [
    `- Allowed: use it for anything, personal, open source or commercial. Set it as your editor or terminal font, ship it in an app, serve it on a website, use it in print and graphics.`,
    `- Allowed: bundle it with apps, sites and documents, change it, and share your changes under the same license.`,
    `- The one limit: you cannot sell the fonts on their own.`,
    ...(family === "nerd" ? [`- The icons come from the sets that Nerd Fonts collects, each under its own license.`] : []),
  ].join("\n"),
  `Copyright (c) 2026, Anomaly. \`OFL.txt\` has the full copyright notices and the license text.`,
]

const credits = (family: Family) => [
  `## Credits`,
  [
    `- [Iosevka](https://github.com/be5invis/Iosevka) by Belleve Invis: OpenMono is a custom build of it, and its letters are Iosevka's own shapes.`,
    `- [Nerd Fonts](https://www.nerdfonts.com) by Ryan L McIntyre: the patcher and the icon collection in OpenMono Nerd.`,
    `- [Anomaly](https://anoma.ly), the team behind [OpenCode](https://opencode.ai), made OpenMono, OpenMono Nerd and OpenMono Kinky.`,
    `- Punch, Anomaly's type editor for monospace fonts, builds ${family === "openmono" ? "them" : "all three"}.`,
  ].join("\n"),
]

const notes = {
  openmono: `The main family, for editors, apps, the web and graphics: its ${styles} styles, weights, widths, ${ligatures.length} ligatures, alternates and characters, every install step, the editor and terminal settings, the download, the license and the FAQ.`,
  nerd: `OpenMono for terminals, with ${count(nerd.icons)} icons and every character one cell wide: its ${nerd.styles.length} styles, the terminal settings, the download, the license and the FAQ.`,
  kinky: `OpenMono with eleven letters in alternate shapes: the letters, its ${styles} styles, every install step, the download, the license and the FAQ.`,
} satisfies Record<Family, string>

/** The index, in the llms.txt format: one H1, a summary, then lists of links. */
export const llms = () =>
  [
    `# OpenMono`,
    `> ${families.openmono.description}`,
    `OpenMono is three font families by Anomaly, built on Iosevka and free under the SIL Open Font License 1.1: OpenMono, OpenMono Nerd for terminals and OpenMono Kinky. Each page below is one page of ${site.origin}/ as Markdown and stands alone: the facts, the install steps with their commands, the settings for editors and terminals, the download, the license and the FAQ. ${site.origin}/llms-full.txt has all three in one file.`,
    `## Pages`,
    familyOrder.map((family) => `- [${families[family].name}](${markdownUrl(family)}): ${notes[family]}`).join("\n"),
    `## Optional`,
    [
      `- [GitHub repository](${site.repo}): The font files, the README, the design notes in FONTLOG.md and the specimen.`,
      `- [Latest release](${site.release}): The download. \`OpenMonoAll-<version>.zip\` has all three families, as TTF and WOFF2.`,
      `- [License](${site.license}): The SIL Open Font License 1.1 and the copyright notices.`,
    ].join("\n"),
  ].join("\n\n") + "\n"

/** The three pages in one file. */
export const llmsFull = () => familyOrder.map(page).join("\n\n---\n\n") + "\n"

export const robots = () => `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`

export const sitemap = () =>
  [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...familyOrder.map((family) => `  <url><loc>${pageUrl(family)}</loc></url>`),
    `</urlset>`,
  ].join("\n") + "\n"

/** Every file script/agents.ts writes, by its path under public/. */
export const files = (): Record<string, string> => ({
  ...Object.fromEntries(familyOrder.map((family) => [markdownPath(family).slice(1), page(family) + "\n"])),
  "llms.txt": llms(),
  "llms-full.txt": llmsFull(),
  "robots.txt": robots(),
  "sitemap.xml": sitemap(),
})
