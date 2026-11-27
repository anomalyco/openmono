import { useLocation } from "@solidjs/router"
import { onMount, Show, type JSX } from "solid-js"
import { familyOf } from "~/lib/families"
import { chosenCopy, editing } from "./state"

/**
 * Copy that Design mode can swap or edit in place. In production it is the page's own children, unwrapped.
 * The id is per family (`<family>.<id>`), so each page keeps its own choices.
 */
export function Copy(props: { id: string; children: JSX.Element }) {
  if (!import.meta.env.DEV) return props.children
  const location = useLocation()
  const id = () => `${familyOf(location.pathname)}.${props.id}`
  return (
    <Show
      when={editing() !== id()}
      fallback={<Editable id={id()} />}
    >
      <span data-design-copy={id()}>{chosenCopy(id()) ?? props.children}</span>
    </Show>
  )
}

// The text being edited, set by mode.tsx before it switches the element to this field.
export let editStart = ""
export const setEditStart = (text: string) => (editStart = text)

function Editable(props: { id: string }) {
  let field!: HTMLSpanElement
  onMount(() => {
    field.textContent = editStart
    field.focus()
    getSelection()?.selectAllChildren(field)
  })
  return <span ref={field} data-design-copy={props.id} data-editing contenteditable="plaintext-only" spellcheck={false} />
}
