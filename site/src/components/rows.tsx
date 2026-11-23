import { createSignal, For, type JSX } from "solid-js"

export type Row = { label: string; text: string; style?: JSX.CSSProperties }

/** Rows of samples (weights, widths, styles): a name column, then the line. */
export function Rows(props: { rows: Row[]; id?: string; italic?: boolean }) {
  return (
    <div class="rows" id={props.id} data-italic={props.italic ? "" : undefined}>
      <For each={props.rows}>
        {(row) => (
          <div class="row">
            <span>{row.label}</span>
            <p style={row.style}>{row.text}</p>
          </div>
        )}
      </For>
    </div>
  )
}

/** The nine weights, with the Upright and Italic toggle. */
export function WeightRows(props: { texts: string[] }) {
  const [italic, setItalic] = createSignal(false)
  return (
    <>
      <Toggle label="Slant" options={["Upright", "Italic"]} value={italic() ? 1 : 0} onChange={(index) => setItalic(index === 1)} />
      <Rows
        id="weight-rows"
        italic={italic()}
        rows={weights.map(([name, weight], index) => ({
          label: `${name} ${weight}`,
          text: props.texts[index] ?? "",
          style: { "font-weight": weight },
        }))}
      />
    </>
  )
}

/** The five widths, each the same line. */
export function WidthRows(props: { text: string }) {
  return <Rows rows={widths.map(([name, stretch]) => ({ label: name, text: props.text, style: { "font-stretch": stretch } }))} />
}

/** A group of buttons, one pressed. */
export function Toggle(props: { label: string; options: string[]; value: number; onChange: (index: number) => void }) {
  return (
    <div class="toggle" role="group" aria-label={props.label}>
      <For each={props.options}>
        {(option, index) => (
          <button type="button" aria-pressed={props.value === index() ? "true" : "false"} onClick={() => props.onChange(index())}>
            {option}
          </button>
        )}
      </For>
    </div>
  )
}

export const weights = [
  ["Thin", 100],
  ["ExtraLight", 200],
  ["Light", 300],
  ["Regular", 400],
  ["Medium", 500],
  ["SemiBold", 600],
  ["Bold", 700],
  ["ExtraBold", 800],
  ["Black", 900],
] as const

export const widths = [
  ["Normal", "100%"],
  ["SemiCondensed", "87.5%"],
  ["Condensed", "75%"],
  ["ExtraCondensed", "62.5%"],
  ["UltraCondensed", "50%"],
] as const
