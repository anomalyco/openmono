import type { JSX } from "solid-js"

export function Footer(props: { children: JSX.Element }) {
  return (
    <footer>
      <p>{props.children}</p>
    </footer>
  )
}

export const Iosevka = () => <a href="https://github.com/be5invis/Iosevka">Iosevka</a>
