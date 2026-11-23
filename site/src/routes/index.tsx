import { createSignal, For } from "solid-js"
import { Head, Page } from "~/components/page"
import { Hero } from "~/components/hero"
import { Iosevka } from "~/components/footer"
import { Toggle, WeightRows, WidthRows, weights, widths } from "~/components/rows"

export default function OpenMono() {
  return (
    <Page
      family="openmono"
      footer={
        <>
          OpenMono is free under the SIL Open Font License 1.1. It is built on <Iosevka /> by Belleve Invis. Made by
          Anomaly.
        </>
      }
    >
      <Hero
        name="OpenMono"
        width={4646}
        counts={[
          ["Styles", "90"],
          ["Weights", "9"],
          ["Widths", "5"],
          ["Ligatures", "55"],
          ["Alternates", "4"],
          ["Characters", "3,526"],
        ]}
      >
        <b>OpenMono</b> is a monospace family for code and terminals. Nine weights, five widths, upright and italic, all
        on one cell. Free and open source.
      </Hero>

      <section aria-labelledby="weights">
        <Head id="weights" title="Weights">
          Nine weights, Thin to Black. Each one is drawn on its own, not stretched or blended from a few masters.
        </Head>
        <WeightRows
          texts={[
            "Stand in the box. Hold still.",
            "Run every character past me.",
            "Thin when I come in.",
            "Same cell for every letter.",
            "I don't blink.",
            "Pack the line, then lean on it.",
            "Two signs tied in one.",
            "Ninety cuts, one face.",
            "Black on the one.",
          ]}
        />
      </section>

      <section aria-labelledby="widths">
        <Head id="widths" title="Widths">
          Five widths. The cell narrows from 600 to 450 units, so a line holds up to a third more columns.
        </Head>
        <WidthRows text="Wide to tight, straight face." />
      </section>

      <section aria-labelledby="italic">
        <Head id="italic" title="Italic">
          Every style has an italic, at 11.8°. The letters lean. The cells stay where they are.
        </Head>
        <div class="pair">
          <p>Straight face.</p>
          <p>Lean on it.</p>
        </div>
      </section>

      <Ligatures />
      <Alternates />

      <section aria-labelledby="characters">
        <Head id="characters" title="Characters">
          3,526 characters in every style: Latin with Vietnamese and IPA, Greek, Cyrillic and Armenian, with arrows,
          maths, box drawing and blocks.
        </Head>
        <div class="scripts">
          <For each={scripts}>
            {([name, sample]) => (
              <p>
                <span>{name}</span>
                <b>{sample}</b>
              </p>
            )}
          </For>
        </div>
        <p class="glyphs">← ↑ → ↓ ↔ ⇐ ⇒ ≤ ≥ ≠ ≈ ∞ √ ∑ ± × ÷ ┌ ─ ┐ │ └ ┘ ├ ┤ ░ ▒ ▓ █ ▲ ● ◆ ⌘ ⌥ ⇧ ⌃ ⏎ ⌫ € £ ¥</p>
      </section>

      <Tester />

      <section aria-labelledby="install">
        <Head id="install" title="Install">
          Download the zip and unzip it. Use the files in <code>ttf/</code> on the desktop and the files in{" "}
          <code>woff2/</code> on the web.
        </Head>
        <div class="install">
          <div>
            <h3>Desktop</h3>
            <p class="copy">
              On macOS and Windows, open the files in <code>ttf/</code> and install them. On Linux:
            </p>
            <pre class="code">
              <code innerHTML={desktop} />
            </pre>
          </div>
          <div>
            <h3>Web</h3>
            <p class="copy">
              One <code>@font-face</code> rule for each file you use.
            </p>
            <pre class="code">
              <code innerHTML={web} />
            </pre>
          </div>
          <div>
            <h3>Editor</h3>
            <p class="copy">
              In VS Code's <code>settings.json</code>. Ligatures are off in VS Code until you turn them on.
            </p>
            <pre class="code">
              <code innerHTML={editor} />
            </pre>
          </div>
          <div>
            <h3>Terminal</h3>
            <p class="copy">
              Use{" "}
              <a href="/nerd" style="text-decoration: underline; text-underline-offset: 0.15em">
                OpenMono Nerd
              </a>
              . Every character in it is one cell wide, and it has the icons that prompts and status bars draw.
            </p>
            <pre class="code">
              <code>font-family = OpenMono Nerd</code>
            </pre>
          </div>
        </div>
      </section>
    </Page>
  )
}

function Ligatures() {
  const [off, setOff] = createSignal(false)
  return (
    <section aria-labelledby="ligatures">
      <Head id="ligatures" title="Ligatures">
        55 code ligatures, on by default. Each one keeps the cells of the characters you type, so columns still line up.
      </Head>
      <Toggle label="Ligatures" options={["On", "Off"]} value={off() ? 1 : 0} onChange={(index) => setOff(index === 1)} />
      <div id="ligature-set" data-calt={off() ? "off" : undefined}>
        <pre class="code">
          <code innerHTML={code} />
        </pre>
        <div class="ligatures" style="margin-top: 3rem">
          <For each={ligatures}>{(ligature) => <span>{ligature}</span>}</For>
        </div>
      </div>
    </section>
  )
}

function Alternates() {
  const [on, setOn] = createSignal<string[]>([])
  const settings = () => on().map((feature) => `"${feature}" 1`).join(", ")
  return (
    <section aria-labelledby="alternates">
      <Head id="alternates" title="Alternates">
        Four optional letters, off by default. Turn one on to see it in the line below, or set it in your editor.
      </Head>
      <div class="alternates">
        <For each={alternates}>
          {([feature, letter, name]) => {
            const pressed = () => on().includes(feature)
            return (
              <button
                type="button"
                aria-pressed={pressed() ? "true" : "false"}
                onClick={() => setOn((list) => (pressed() ? list.filter((item) => item !== feature) : [...list, feature]))}
              >
                <span>{feature}</span>
                <b style={{ "font-feature-settings": pressed() ? `"${feature}" 1` : undefined }}>{letter}</b>
                <span>{name}</span>
              </button>
            )
          }}
        </For>
      </div>
      <div class="pair" style="margin-top: 3rem">
        <p id="alternate-sample" style={{ "font-style": "normal", "font-feature-settings": settings() || undefined }}>
          A flag goes up at 0:00.
        </p>
      </div>
    </section>
  )
}

function Tester() {
  const [weight, setWeight] = createSignal(400)
  const [width, setWidth] = createSignal(0)
  const [italic, setItalic] = createSignal(false)
  return (
    <section aria-labelledby="try">
      <Head id="try" title="Try it">
        Type a line. Set the weight, the width and the slant.
      </Head>
      <div class="tester">
        <div class="controls">
          <label>
            Weight{" "}
            <input
              type="range"
              name="weight"
              id="weight"
              min="100"
              max="900"
              step="100"
              value={weight()}
              onInput={(event) => setWeight(Number(event.currentTarget.value))}
            />
          </label>
          <output for="weight">{`${weights.find((item) => item[1] === weight())?.[0]} ${weight()}`}</output>
          <label>
            Width{" "}
            <input
              type="range"
              name="width"
              id="width"
              min="0"
              max="4"
              step="1"
              value={width()}
              onInput={(event) => setWidth(Number(event.currentTarget.value))}
            />
          </label>
          <output for="width">{widths[width()]?.[0]}</output>
          <label>
            <input type="checkbox" name="italic" checked={italic()} onInput={(event) => setItalic(event.currentTarget.checked)} />{" "}
            Italic
          </label>
        </div>
        <div
          contenteditable="plaintext-only"
          spellcheck="false"
          aria-label="Sample text"
          style={{
            "font-weight": weight(),
            "font-stretch": widths[width()]?.[1],
            "font-style": italic() ? "italic" : "normal",
          }}
        >
          Hold still. Run every character past me.
        </div>
      </div>
    </section>
  )
}

const scripts = [
  ["Latin", "Ångström, Łódź, Ærø, Señor"],
  ["Vietnamese", "Kiểu chữ đứng thẳng"],
  ["IPA", "/ˈoʊpən ˈmɒnoʊ/"],
  ["Greek", "Ένα κελί για κάθε γράμμα"],
  ["Cyrillic", "Одна клетка на букву"],
  ["Armenian", "Տառատեսակ"],
]

const alternates = [
  ["cv01", "0", "Zero with a tall slash"],
  ["cv02", "a", "Single-storey a"],
  ["cv03", "f", "Tailed f"],
  ["cv04", "g", "Double-storey g"],
] as const

// The 55, in the README's groups: arrows, equality, pipes, comments and tags, punctuation runs, checkboxes.
const ligatures = [
  ...["->", "-->", "--->", "->>", "<-", "<--", "<<-", "<->", "<-->", "=>", "==>", "=>>", "<==", "<=>", "<==>", ">->", "<-<", ">=>", "<=<"],
  ...["==", "===", "!=", "!==", "!===", "<=", ">=", "<>"],
  ...["||", "|||", "|>", "<|", "<|>"],
  ...["*/", "<!--", "<!---", "</", "/>", "</>"],
  ...["::", ":::", ":=", "=:", ":-", ":+", "<:", ":>", "<*", "*>", "<*>", "+++", "---", "___", "###"],
  ...["- [ ]", "- [x]"],
]

const code = `<span class="c">// One cell for every character. No exceptions.</span>
<span class="k">const</span> cell = 600

<span class="k">export function</span> fits(line: string, columns: number): boolean {
  <span class="k">return</span> [...line].length &lt;= columns
}

<span class="k">const</span> weights = [<span class="s">"Thin"</span>, <span class="s">"Regular"</span>, <span class="s">"Black"</span>] <span class="k">as const</span>

<span class="k">for</span> (<span class="k">const</span> weight <span class="k">of</span> weights) {
  <span class="k">if</span> (weight === <span class="s">"Black"</span> &amp;&amp; !fits(weight, 80)) <span class="k">throw</span> <span class="k">new</span> Error(<span class="s">"too wide"</span>)
  log(weight, (w) =&gt; w.length &gt;= 4 || w !== <span class="s">"Thin"</span>)
}

<span class="c">&lt;!-- - [x] straight face --&gt;</span>
<span class="c">&lt;!-- - [ ] blink        --&gt;</span>`

const desktop = `mkdir -p ~/.local/share/fonts/OpenMono
cp ttf/*.ttf ~/.local/share/fonts/OpenMono/
fc-cache -f`

const web = `@font-face {
  font-family: <span class="s">"OpenMono"</span>;
  src: url(<span class="s">"OpenMono-Regular.woff2"</span>) format(<span class="s">"woff2"</span>);
  font-weight: 400;
  font-display: swap;
}`

const editor = `{
  <span class="s">"editor.fontFamily"</span>: <span class="s">"OpenMono"</span>,
  <span class="s">"editor.fontLigatures"</span>: <span class="k">true</span>
}`
