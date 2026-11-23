import { Meta, Title } from "@solidjs/meta"
import type { JSX } from "solid-js"
import { Top } from "~/components/top"
import { Footer } from "~/components/footer"
import { families, type Family } from "~/lib/families"

/** A family's page: its head, the top bar, the sections and the footer's sentence. */
export function Page(props: { family: Family; footer: JSX.Element; children: JSX.Element }) {
  return (
    <>
      <Title>{families[props.family].title}</Title>
      <Meta name="description" content={families[props.family].description} />
      <a class="skip" href="#content">
        Skip to content
      </a>
      <Top family={props.family} />
      <main id="content" tabindex="-1">
        {props.children}
      </main>
      <Footer>{props.footer}</Footer>
    </>
  )
}

/** A section's heading and its sentence. */
export function Head(props: { id: string; title: string; children: JSX.Element }) {
  return (
    <div class="head">
      <h2 id={props.id}>{props.title}</h2>
      <p>{props.children}</p>
    </div>
  )
}
