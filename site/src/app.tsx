import { MetaProvider } from "@solidjs/meta"
import { Router } from "@solidjs/router"
import { FileRoutes } from "@solidjs/start/router"
import { Suspense } from "solid-js"
import "~/lib/nav-menus/nav-menus.css"
import "./app.css"

export default function App() {
  return (
    // Plain links load each family as its own document, with its own fonts and `data-family`.
    <Router explicitLinks={true} root={(props) => <MetaProvider><Suspense>{props.children}</Suspense></MetaProvider>}>
      <FileRoutes />
    </Router>
  )
}
