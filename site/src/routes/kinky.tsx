import { For } from "solid-js"
import { Head, Page } from "~/components/page"
import { Hero } from "~/components/hero"
import { Iosevka } from "~/components/footer"
import { WeightRows, WidthRows } from "~/components/rows"

export default function Kinky() {
  return (
    <Page
      family="kinky"
      footer={
        <>
          OpenMono Kinky is free under the SIL Open Font License 1.1. It is built on <Iosevka /> by Belleve Invis. Made
          by Anomaly.
        </>
      }
    >
      <Hero
        name="OpenMono Kinky"
        width={8246}
        counts={[
          ["Letters out of line", "11"],
          ["Styles", "90"],
          ["Weights", "9"],
          ["Widths", "5"],
          ["Ligatures", "55"],
          ["Characters", "3,526"],
        ]}
      >
        <b>OpenMono Kinky</b> is OpenMono with eleven letters out of line. The cells, the ligatures and the 90 styles
        stay the same. Install it next to OpenMono.
      </Hero>

      <section aria-labelledby="letters">
        <Head id="letters" title="Eleven letters">
          Each one is OpenMono's letter with a turn in it: a tail, a loop, a slash or a second storey. OpenMono's letter
          is on the left.
        </Head>
        <div class="letters">
          <For each={letters}>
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
          All nine weights of OpenMono, Thin to Black.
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
        />
      </section>

      <section aria-labelledby="widths">
        <Head id="widths" title="Widths">
          Five widths, from a cell of 600 units down to 450.
        </Head>
        <WidthRows text="Eleven break rank. The rest stay." />
      </section>

      <section aria-labelledby="italic">
        <Head id="italic" title="Italic">
          Every style has an italic, at 11.8°.
        </Head>
        <div class="pair">
          <p>Straight face,</p>
          <p>crooked tail.</p>
        </div>
      </section>

      <section aria-labelledby="code">
        <Head id="code" title="In code">
          The same cells and the same 55 ligatures as OpenMono, so it drops into any editor.
        </Head>
        <pre class="code">
          <code innerHTML={code} />
        </pre>
      </section>

      <section aria-labelledby="install">
        <Head id="install" title="Install">
          Install the files in <code>ttf/</code>. The family name is <code>OpenMono Kinky</code>, so it sits next to
          OpenMono.
        </Head>
        <div class="install">
          <div>
            <h3>Editor</h3>
            <pre class="code">
              <code innerHTML={editor} />
            </pre>
          </div>
          <div>
            <h3>Web</h3>
            <pre class="code">
              <code innerHTML={web} />
            </pre>
          </div>
        </div>
      </section>
    </Page>
  )
}

const letters = ["0", "Q", "a", "f", "g", "i", "l", "k", "q", "x", "y"]

const code = `<span class="c">// Eleven out of line. The rest stand still.</span>
<span class="k">const</span> kinks = [<span class="s">"0"</span>, <span class="s">"Q"</span>, <span class="s">"a"</span>, <span class="s">"f"</span>, <span class="s">"g"</span>, <span class="s">"i"</span>, <span class="s">"k"</span>, <span class="s">"l"</span>, <span class="s">"q"</span>, <span class="s">"x"</span>, <span class="s">"y"</span>]

<span class="k">export function</span> inLine(glyph: string): boolean {
  <span class="k">return</span> !kinks.includes(glyph)
}

<span class="k">const</span> rank = [...<span class="s">"quickly"</span>].filter((g) =&gt; !inLine(g))
<span class="k">if</span> (rank.length &gt;= 4 &amp;&amp; rank[0] === <span class="s">"q"</span>) flag(<span class="s">"out of line"</span>)`

const editor = `{
  <span class="s">"editor.fontFamily"</span>: <span class="s">"OpenMono Kinky"</span>,
  <span class="s">"editor.fontLigatures"</span>: <span class="k">true</span>
}`

const web = `@font-face {
  font-family: <span class="s">"OpenMono Kinky"</span>;
  src: url(<span class="s">"OpenMonoKinky-Regular.woff2"</span>) format(<span class="s">"woff2"</span>);
  font-weight: 400;
  font-display: swap;
}`
