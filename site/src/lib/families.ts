export type Family = "openmono" | "nerd" | "kinky"

/** The three families: each page's path, its fonts (public/fonts, from script/fonts.py) and its head. */
export const families = {
  openmono: {
    path: "/",
    name: "OpenMono",
    nav: "OpenMono",
    fonts: ["OpenMono"],
    title: "OpenMono",
    description:
      "OpenMono is a free monospace family for code and terminals: 9 weights, 5 widths, upright and italic, with 55 code ligatures.",
  },
  nerd: {
    path: "/nerd",
    name: "OpenMono Nerd",
    nav: "Nerd",
    fonts: ["OpenMonoNerd"],
    title: "OpenMono Nerd",
    description: "OpenMono Nerd is OpenMono for terminals: 10,876 icons from 16 sets, and every character one cell wide.",
  },
  kinky: {
    path: "/kinky",
    name: "OpenMono Kinky",
    nav: "Kinky",
    // The eleven letters show OpenMono's beside them.
    fonts: ["OpenMonoKinky", "OpenMono"],
    title: "OpenMono Kinky",
    description:
      "OpenMono Kinky is OpenMono with a little kink: eleven letters get curves, tails and loops, in 90 styles with the same cells and ligatures.",
  },
} satisfies Record<Family, { path: string; name: string; nav: string; fonts: string[]; title: string; description: string }>

export const familyOrder: Family[] = ["openmono", "nerd", "kinky"]

/** The family a path shows, for the document's `data-family`. */
export const familyOf = (pathname: string): Family =>
  familyOrder.find((family) => family !== "openmono" && pathname.replace(/\/$/, "") === families[family].path) ??
  "openmono"
