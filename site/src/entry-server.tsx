// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server"
import { getRequestEvent } from "solid-js/web"
import { families, familyOf } from "~/lib/families"

export default createHandler(() => (
  <StartServer
    document={({ assets, children, scripts }) => {
      const event = getRequestEvent()
      const family = familyOf(event ? new URL(event.request.url).pathname : "/")
      const fonts = families[family].fonts
      return (
        // The family's accent and font variables (app.css) apply from the first paint.
        <html lang="en" data-family={family}>
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
            <meta name="color-scheme" content="light dark" />
            <meta name="theme-color" content="#fbfbfb" media="(prefers-color-scheme: light)" />
            <meta name="theme-color" content="#0c0c0c" media="(prefers-color-scheme: dark)" />
            <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
            <link
              rel="preload"
              href={`/fonts/${fonts[0]}/${fonts[0]}-Regular-latin.woff2`}
              as="font"
              type="font/woff2"
              crossorigin="anonymous"
            />
            {fonts.map((font) => (
              <link rel="stylesheet" href={`/fonts/${font}/fonts.css`} />
            ))}
            {assets}
          </head>
          <body>
            <div id="app">{children}</div>
            {scripts}
          </body>
        </html>
      )
    }}
  />
))
