import { For } from "solid-js"
import { Head, Page } from "~/components/page"
import { Hero } from "~/components/hero"
import { WeightRows, WidthRows } from "~/components/rows"
import { Faq } from "~/components/faq"
import { Install } from "~/components/install"
import { Examples } from "~/components/examples"
import { screens } from "~/components/screens"
import { kinky } from "~/content/facts"
import { faq } from "~/content/faq"
import { install } from "~/content/install"
import { pages } from "~/content/pages"

export default function Kinky() {
  return (
    <Page family="kinky">
      <Hero
        name="Kinky"
        label="OpenMono Kinky"
        width={2846}
        counts={pages.kinky.counts}
      >
        {pages.kinky.lead}
      </Hero>

      <section aria-labelledby="letters">
        <Head id="letters" title="Eleven letters">
          {pages.kinky.sections.letters}
        </Head>
        <div class="letters">
          <For each={kinky.letters}>
            {(letter) => (
              <div>
                <span class="was">{letter}</span>
                <span>{letter}</span>
              </div>
            )}
          </For>
        </div>
        <div class="pair" style="margin-top: 3rem">
          <p style="font-style: normal">Quick! Fix 10 lazy flags, quietly.</p>
        </div>
      </section>

      <section aria-labelledby="weights">
        <Head id="weights" title="Weights">
          {pages.kinky.sections.weights}
        </Head>
        <WeightRows
          texts={[
            "Stand up straight.",
            "Kick out the foot of the i.",
            "Loop the k.",
            "A flick on the q.",
            "Turn the tail of the y.",
            "Swing the x.",
            "Drop the f below the line.",
            "Double up the g.",
            "Out of line.",
          ]}
          short={[
            "Stand up.",
            "Kick the i.",
            "Loop the k.",
            "A flick on the q.",
            "Turn the y.",
            "Swing the x.",
            "Drop the f.",
            "Double up the g.",
            "Out of line.",
          ]}
        />
      </section>

      <section aria-labelledby="widths">
        <Head id="widths" title="Widths">
          {pages.kinky.sections.widths}
        </Head>
        <WidthRows text="Eleven break rank. The rest stay." short="Break rank." />
      </section>

      <section aria-labelledby="code">
        <Head id="code" title="In code">
          {pages.kinky.sections.code}
        </Head>
        <pre class="code">
          <code innerHTML={code} />
        </pre>
      </section>

      <Examples id="in-use" title="In use" screens={screens.kinky} />

      <Install
        id="install"
        title="Install"
        platforms={install.kinky}
      />

      <Faq questions={faq.kinky} />
    </Page>
  )
}


const code = `<span class="c">// Eleven out of line. The rest stand still.</span>
<span class="k">const</span> kinks = [<span class="s">"0"</span>, <span class="s">"Q"</span>, <span class="s">"a"</span>, <span class="s">"f"</span>, <span class="s">"g"</span>, <span class="s">"i"</span>, <span class="s">"k"</span>, <span class="s">"l"</span>, <span class="s">"q"</span>, <span class="s">"x"</span>, <span class="s">"y"</span>]

<span class="k">export function</span> inLine(glyph: string): boolean {
  <span class="k">return</span> !kinks.includes(glyph)
}

<span class="k">const</span> rank = [...<span class="s">"quickly"</span>].filter((g) =&gt; !inLine(g))
<span class="k">if</span> (rank.length &gt;= 4 &amp;&amp; rank[0] === <span class="s">"q"</span>) flag(<span class="s">"out of line"</span>)`
