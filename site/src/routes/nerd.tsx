import { For } from "solid-js"
import { Head, Page } from "~/components/page"
import { Hero } from "~/components/hero"
import { Rows } from "~/components/rows"
import { Faq } from "~/components/faq"
import { Install } from "~/components/install"
import { Examples } from "~/components/examples"
import { screens } from "~/components/screens"
import { faq } from "~/content/faq"
import { install } from "~/content/install"
import { pages } from "~/content/pages"

export default function Nerd() {
  return (
    <Page family="nerd">
      <Hero
        name="Nerd"
        label="OpenMono Nerd"
        width={2246}
        counts={pages.nerd.counts}
      >
        {pages.nerd.lead}
      </Hero>

      <section aria-labelledby="icons">
        <Head id="icons" title="Icons">
          {pages.nerd.sections.icons}
        </Head>
        <div class="panel">
          <div class="cells icons" aria-hidden="true">
            <For each={icons}>{(icon) => <span>{icon}</span>}</For>
          </div>
        </div>
      </section>

      <section aria-labelledby="terminal">
        <Head id="terminal" title="In the terminal">
          {pages.nerd.sections.terminal}
        </Head>
        <pre class="terminal">
          <code innerHTML={terminal} />
        </pre>
      </section>

      <Examples id="in-use" title="In use" screens={screens.nerd} />

      <section aria-labelledby="styles">
        <Head id="styles" title="Styles">
          {pages.nerd.sections.styles}
        </Head>
        <Rows
          rows={[
            { label: "Regular", text: "Every box holds a sign.", short: "A sign in each." },
            { label: "Bold", text: "Quick hands, slow eyes.", short: "Quick hands.", style: { "font-weight": 700 } },
            { label: "Italic", text: "Keep count if you can.", short: "Keep count.", style: { "font-style": "italic" } },
            { label: "Bold Italic", text: "No two the same.", style: { "font-weight": 700, "font-style": "italic" } },
          ]}
        />
      </section>

      <Install
        id="setup"
        title="Set it up"
        platforms={install.nerd}
      />

      <Faq questions={faq.nerd} />
    </Page>
  )
}

// Powerline, git, folders and files, languages, systems, status. script/fonts.py keeps exactly the icons the pages
// draw, so write each as a \u{…} escape or an HTML entity.
const icons = [
  ...["\u{e0a0}", "\u{e725}", "\u{e729}", "\u{e727}", "\u{e726}", "\u{e702}", "\u{f09b}", "\u{f440}"],
  ...["\u{f07b}", "\u{f07c}", "\u{f15b}", "\u{e628}", "\u{e627}", "\u{e60b}", "\u{e609}", "\u{e73c}"],
  ...["\u{e7a8}", "\u{e7b0}", "\u{f179}", "\u{f17c}", "\u{f17a}", "\u{f120}", "\u{f489}", "\u{f1c0}"],
  ...["\u{f233}", "\u{f0c2}", "\u{f0e7}", "\u{f240}", "\u{f1eb}", "\u{f017}", "\u{f013}", "\u{f023}"],
  ...["\u{f00c}", "\u{f00d}", "\u{f071}", "\u{f004}", "\u{f02b}", "\u{f0c7}", "\u{e0c0}", "\u{e0a2}"],
  ...["\u{f121}", "\u{f126}", "\u{f487}", "\u{f188}", "\u{f135}", "\u{f0ac}", "\u{f0ad}", "\u{f1b2}"],
]

const terminal = `<span class="bg-b"> &#xf07c; ~/openmono </span><span class="fg-b" style="background: #7fd88f">&#xe0b0;</span><span class="bg-g"> &#xe0a0; main </span><span class="fg-g">&#xe0b0;</span> ls fonts
<span class="b">&#xf07b; OpenMono</span>       90 styles   ✓
<span class="b">&#xf07b; OpenMonoNerd</span>    4 styles   ✓
<span class="b">&#xf07b; OpenMonoKinky</span>  90 styles   ✓
<span class="y">&#xe609;</span> FONTLOG.md
<span class="d">&#xf15b;</span> OFL.txt

<span class="bg-b"> &#xf07c; ~/openmono </span><span class="fg-b" style="background: #7fd88f">&#xe0b0;</span><span class="bg-g"> &#xe0a0; main </span><span class="fg-g">&#xe0b0;</span> git log --oneline
<span class="o">&#xe729; 3e81b21</span> OpenMono 1.000
<span class="o">&#xe727; 841e5f6</span> Every character, one cell
<span class="o">&#xe729; 2c07a1d</span> Ten thousand signs, sewn in

<span class="g">✓</span> 184 files checked   <span class="y">⚠</span> 0 warnings   <span class="r">✗</span> 0 errors

<span class="bg-p"> NORMAL </span><span class="fg-p" style="background: #2e2e2e">&#xe0b0;</span><span style="background: #2e2e2e"> &#xe0a0; main  &#xe628; site.js </span><span style="color: #2e2e2e">&#xe0b0;</span>          <span class="d">utf-8  &#xf017; 23:41  &#xf240; 98%</span>`
