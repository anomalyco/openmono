import { MetaProvider } from "@solidjs/meta"
import { Router } from "@solidjs/router"
import { FileRoutes } from "@solidjs/start/router"
import { Suspense } from "solid-js"
import { clientOnly } from "@solidjs/start"
import "~/lib/nav-menus/nav-menus.css"
import "./app.css"

// Design mode is a development tool: production never loads it.
const DesignMode = import.meta.env.DEV ? clientOnly(() => import("~/design/mode")) : () => null

export default function App() {
  return (
    // Plain links load each family as its own document, with its own fonts and `data-family`.
    <Router explicitLinks={true} root={(props) => <MetaProvider><Suspense>{props.children}</Suspense><DesignMode /></MetaProvider>}>
      <FileRoutes />
    </Router>
  )
}
