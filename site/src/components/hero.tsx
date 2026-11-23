import { For, type JSX } from "solid-js"

/** The family's name on its metric lines (cap height, x-height, baseline, descender), then the lead and the counts. */
export function Hero(props: { name: string; width: number; counts: [string, string][]; children: JSX.Element }) {
  return (
    <section class="hero" aria-labelledby="name">
      <h1 id="name">
        <svg viewBox={`0 -760 ${props.width} 1000`} role="img" aria-label={props.name}>
          <line x1="-20000" x2="40000" y1="-690" y2="-690" />
          <line x1="-20000" x2="40000" y1="-520" y2="-520" />
          <line class="base" x1="-20000" x2="40000" y1="0" y2="0" />
          <line x1="-20000" x2="40000" y1="220" y2="220" />
          <text x="-77" y="0" font-size="1000">
            {props.name}
          </text>
        </svg>
      </h1>
      <div class="lead">
        <p>{props.children}</p>
      </div>
      <Counts counts={props.counts} />
    </section>
  )
}

export function Counts(props: { counts: [string, string][] }) {
  return (
    <dl class="counts">
      <For each={props.counts}>
        {([term, value]) => (
          <div>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        )}
      </For>
    </dl>
  )
}
