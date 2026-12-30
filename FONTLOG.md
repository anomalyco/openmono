# FONTLOG for OpenMono

This file records the design of OpenMono, OpenMono Nerd and OpenMono Kinky,
and the
changes to them.

## Basic information

OpenMono is a monospace family for code and terminals. It has 90 styles:
9 weights, 5 widths, upright and italic. OpenMono Nerd is OpenMono with the
Nerd Fonts icons, for terminals. OpenMono Kinky is the same
family with eleven alternate letters as the default shapes.

Iosevka v34.4.0 draws every style natively. Punch, Anomaly's type editor
for monospace fonts, drives the build and adds the names, the ligature rules,
the four optional letters and the WOFF2 files.

## Design

OpenMono is an Iosevka build with its own plan. The plan sets the shape of
each letter, the metrics, the weights, the widths and the ligatures.

### Letters

- **C and c**: serifless.
- **G**: a rounded body and a hook, with a serifless top.

`variants.design` in the plan lists the shape of every other letter.

### Ligatures

OpenMono turns on code ligatures through `calt`:

- Iosevka `default-calt`.
- Triple-line `===`, `!==` and `!===` (`eqeqeq`, `exeqeq`, `exeqeqeq`).
- Markdown checkboxes, `- [ ]` and `- [x]` (`markdown-checkboxes`).

These stay plain: `<<` `>>` `<<<` `>>>` `<<=` `>>=` and tilde runs such as
`~~~`, `~>` and `<~`. Each ligature takes the same number of cells as the
characters it replaces.

Of the 55 sequences in the README, 41 draw a new shape. The other 14 keep
their characters and move them: `||` `|||` `*/` `::` `:::` `:=` `=:` `:-`
`:+` `<:` `:>` `<*` `*>` `<*>`. `- [X]` with a capital X draws the checked
box, as `- [x]` does.

`calt` moves characters in three ways. The amounts depend on the style:

- Pairs of punctuation move toward each other, such as `||`, `::`, `//`,
  `??`, `?.`, `!!` and `..`. In Regular, each character moves 55 units. The
  move is smaller in the lighter weights and the narrower widths, down to 0
  in UltraCondensed Thin.
- A colon next to an operator or a bracket rises 80 units, in every style.
- An asterisk next to an operator drops. In `*/`, it drops 55 units at the
  Normal width, and up to 191 at UltraCondensed. Next to `+`, `-`, `=`, `<`
  or `>`, it drops 28 to 96 units.

In UltraCondensed Thin and UltraCondensed Thin Italic, the pairs that only
move toward each other do not change, because the characters are already
close: `||` `|||` `::` `:::` `//` `??` `?.` `?:` `?!` `!!` `!.` `!:` `!?` `..`
`.:` `.?` `.!` `:!` `:.` `:?` `\\`.

### Alternates

Four optional alternates. They are off by default.

| Feature | Shape |
|-|-|
| `cv01` | Zero with a tall slash |
| `cv02` | Single-storey a |
| `cv03` | Tailed f |
| `cv04` | Double-storey g |

### Styles

OpenMono has 90 styles.

- Weights: Thin 100, ExtraLight 200, Light 300, Regular 400, Medium 500,
  SemiBold 600, Bold 700, ExtraBold 800, Black 900. The plan also builds
  SemiLight 350, but OpenMono does not ship it.
- Widths: Normal, SemiCondensed, Condensed, ExtraCondensed and
  UltraCondensed, with cells of 600, 562, 525, 488 and 450 units.
- Italic at 11.8 degrees.
- Each style is a native Iosevka instance, with 3,526 characters: Latin
  (with Vietnamese and IPA), Greek (monotonic and polytonic), Cyrillic,
  Armenian, punctuation, currency, letterlike symbols, number forms, arrows,
  math operators, technical and keyboard symbols, box drawing, blocks and
  geometric shapes. Punch adds one more: the OpenCode logo (see below).

### Letters with two accents above

Iosevka stacks two full-size accents on letters such as `Ấ`, `Ẫ`, `Ǘ` and
`Ǻ`, so the top accent rises far above the ascender, where some apps cut
text off. OpenMono draws these 74 letters again, in every style, from
Iosevka's own accents.

- Vietnamese: the acute and the hook sit beside the circumflex at its right,
  and the grave at its left, as in `Ấ Ầ Ẩ`. Over a breve, the tone mark sits
  low: the acute and the hook a little to the right, the grave a little to
  the left. The tilde stays above, and is flatter.
- Other letters with two accents, such as the Pinyin `Ǖ Ǘ Ǚ Ǜ` and
  `Ǟ Ǻ Ȫ Ṍ Ṑ Ṥ`, get a smaller, tighter stack.
- Capitals and lowercase are drawn the same way.
- In Regular and the lighter weights, the accents keep the stroke of a
  single accent. From Medium up, they are a little lighter, by at most 15%
  in Black.
- Every Vietnamese letter stays at or under 975 units, and every other one
  at or under 985. The ascender is 965. In the italic styles, the tone marks
  stay inside the cell.
- Text tagged as Vietnamese uses the same letters. So does a letter typed as
  the base letter and its two combining accents in Unicode's order, such as
  `A` U+0302 U+0301 for `Ấ`. Marks in another order are a different text:
  `A` U+0301 U+0302 shows `Á` with a circumflex on it.
- At the font's own line height (1,250 units), these letters clear the
  descenders of `g j p q y` on the line above. A ring below or a comma below
  on the line above, as in `Ḁ` or `Ș`, can overlap them by up to 15 units.

### The OpenCode logo

U+10C0DE, a private-use character, draws the OpenCode logo in every style of
OpenMono, OpenMono Kinky and OpenMono Nerd.

- The logo is a 4:5 rectangle with a frame a quarter of its width on every
  side. At the Normal width it stands on the baseline and is as tall as a
  capital (552 × 690 units). In the narrower widths it is 92% of the cell
  wide and centred on half the cap height.
- It is one cell wide. The drawing is the same in every weight, and it stays
  upright in the italic styles.
- It is a one-colour mark, like a letter: it takes the text colour.

### Known limits

An app that clips text exactly at the font's line metrics can cut off ink
above the ascender (965) or below the descender (−285). These characters go
more than 20 units past one of them in some style:

- `ĥ ĺ ǩ ȟ ḱ`: up to 1,014.
- `Ѽ`: 1,038.
- The combining double marks U+035C to U+0362, which span two letters, and
  the Cyrillic combining signs U+0488 and U+0489.
- `⇶` and the crop marks `⌌ ⌍ ⌎ ⌏`, in OpenMono and OpenMono Kinky.
- `𝼒 𝼙 𝼜`: down to −448.

Combining marks typed after a letter: the font shows the precomposed letter
where it has one, and attaches any further marks to it. With three or more
marks, or with rare marks, the stack can be tall, or the marks can touch. For
example, in Regular, `ď` followed by a dot below and a circumflex is 1,207
units high, and in `ἶ` followed by an acute, the acute touches the
perispomeni.

In OpenMono Nerd, the four Powerline flame separators U+E0C0 to U+E0C3 fill
the line exactly, from −285 to 965, so that prompts join from line to line.
The box that the font records for them is a few units larger.

### Spacing

With one sidebearing for every width, narrow letters get thinner and the
gaps between them stay. OpenMono scales the sidebearing with the cell (85,
80, 74, 69 and 64 units), so every width keeps the spacing of the Normal
width.

### Dots and commas

Below Regular, the dots, the periods and the punctuation built from them
follow the stem, and Punch shortens the comma tails with their heads. The
dots stay a little heavier than the Regular's ratio to the stem, so they
stay visible at small sizes. Regular and heavier weights keep the sizes
that the plan sets.

### The 6 and the 9

Iosevka ends the open stroke of `6` (at the top) and of `9` (at the bottom)
in a pointed terminal. Its corner reaches the overshoot of the round
strokes: 698 units, over a cap height of 690, and −8 units, under the
baseline. FreeType's autohinter moves the round tops to the cap height, but
not this corner. So at small sizes, on Linux and in some terminals, `6` rose
1 or 2 pixels above the other figures, and `9` went 1 pixel below the
baseline.

From 1.002, the corner of the terminal is on the cap height in `6` and on
the baseline in `9`, and the stroke arrives level at it. The autohinter
then treats it as an edge and puts it on the line.

- This changes three glyphs in each style: `6`, `9` and a second form of
  `6`. The superscript, subscript and old-style figures do not change.
- We measured each style at each size from 9 to 32 pixels. In 1.001, 1,862
  of these 2,160 cases were off in OpenMono, and the same in OpenMono Kinky.
  In OpenMono Nerd, 80 of 96 were off. In 1.002, no case is off in any
  family.
- CoreText (macOS) does not use the autohinter, and drew the figures on the
  lines before.

### Glyph names

From 1.002, the TTF files have glyph names (a `post` table of format 2),
with Iosevka's names. kitty needs them: a ligature's parts have names that
end in `.join-l`, `.join-m` and `.join-r`, and kitty reads these names to
know which glyphs make one ligature. Without the names, kitty drew `!=` as a
slash and an equals sign side by side, and the same for `->`, `=>`, `<=`,
`==` and `!==`.

- Tested in kitty 0.32.2 on Linux, with OpenMono and OpenMono Nerd.
- The WOFF2 files have no glyph names. Browsers do not use them.
- The names make each TTF file about 6% larger. The 90 OpenMono files go
  from 101 MB to 107 MB, and each OpenMono Nerd file from about 3.3 MB to
  3.5 MB.

### Hinting

From 1.003, the TTF files have TrueType hinting, made by ttfautohint 1.8.4.
Through 1.002 they had none, and their `gasp` table asked only for smooth
edges.

- Windows (DirectWrite and GDI) has no autohinter, so it drew 1.002 exactly
  where the outlines fell. In Windows Terminal at 12 pt (16 px), the
  x-height is 8.32 pixels, so the tops of the lowercase letters spread over
  two rows of pixels. The round bottoms of `a c d e o s u` go 8 units below
  the baseline, so they left light pixels in the row under it, and flat
  letters such as `t i l m r` left none. These were the dots under some of
  the letters (#27).
- The instructions put the baseline, the x-height and the cap height on whole
  pixels. `gasp` now asks for grid fitting and smooth edges at every size.
- These characters have no instructions, so that they still fill the cell
  and join from cell to cell: box drawing, blocks, Braille, the symbols for
  legacy computing, the private-use characters (the Powerline symbols, the
  Nerd Fonts icons, the OpenCode logo), and in OpenMono Nerd every icon of
  the Nerd Fonts patcher. They draw exactly as in 1.002. Five of the one-cell
  `∞` drawn again in 1.003 also have no instructions (see "∞ and ∝ in the
  heaviest narrow styles").
- We measured each style at each size from 9 to 32 pixels, with FreeType's
  TrueType interpreter. A case is off when a letter that stands on the
  baseline puts ink under it, or when the top of `x`, `z`, `E` or `H` is not
  on a pixel edge. Without hinting, every case was off: 2,160 in OpenMono,
  2,160 in OpenMono Kinky and 192 in OpenMono Nerd. With the 1.003
  instructions, no case is off. `6` and `9` stay on the lines.
- On Linux, FreeType with full hinting already used its own autohinter for
  1.002, and with slight hinting (the default in Ubuntu) it does not use the
  instructions. macOS does not use hinting. So text there draws as before or
  almost as before.
- The WOFF2 files have no hinting, as before.
- The hinting makes each TTF file larger. The 90 OpenMono files go from
  112 MB to 143 MB, the 90 OpenMono Kinky files from 110 MB to 140 MB, and
  each OpenMono Nerd file from about 3.5 MB to 3.8 MB.

### ∞ and ∝ in the heaviest narrow styles

Iosevka 34.4.0 draws the one-cell forms of `∞` (U+221E) and `∝` (U+221D)
wrongly in the heaviest narrow styles: its strokes overlap themselves when
they are this heavy in a cell this narrow. Through 1.002, OpenMono and
OpenMono Kinky had these forms as Iosevka drew them, in six styles:

| Style | `∞` | `∝` |
| --- | --- | --- |
| ExtraCondensed Black | no outline | in pieces |
| ExtraCondensed Black Italic | loops run together, no counters | no counter |
| UltraCondensed ExtraBold | crossing worn thin, lighter than the Bold | in pieces |
| UltraCondensed ExtraBold Italic | lighter than the Bold | counter too large |
| UltraCondensed Black | in pieces | in pieces |
| UltraCondensed Black Italic | no outline | no outline |

- These are the one-cell forms, which the `NWID` feature selects. The
  default forms are two cells wide, and they were correct in every style.
  So only text with `NWID` on showed the fault.
- From 1.003, each of these 12 glyphs is drawn again, in the space that the
  heaviest lighter weight of the same width and slant (the Bold or
  ExtraBold) takes. It is not Iosevka's drawing. A smooth centreline (a
  lying figure eight; for `∝`, its left loop and two arms that turn level at
  the cut) is swept by a round pen that is a little wider across than up and
  down, as in the rest of the family.
- The stroke thins to 75% of itself where the strokes cross, so the
  crossing reads as one stroke and not as a knot. Iosevka thins its own
  crossings by the same amount (`CThin` in its `8`). The thinning starts
  gently far from the crossing and is quicker near it.
- The tips of the counters are rounded, with a radius of a quarter of the
  stroke, so no counter ends in a point. The notches above and below the
  crossing get only a small round, so they stay crisp and add no ink where
  the strokes meet.
- The stroke is as heavy as keeps 80% of the lighter weight's counter area.
  This is about as heavy as these forms can be in a cell this narrow with
  open counters.
- In the italics, the centreline is slanted by the italic angle (12°) and
  then swept by the same pen. So the slanted strokes are as heavy as the
  upright ones.
- The tops and bottoms of the loops are exactly where the lighter weight
  has them.
- Each outline is a fit of quadratic curves to the drawing, to within 0.6
  units, with a point at each top, bottom, left and right end. The curves
  are smooth, with no flat facets and no waves: the pieces are about as long
  as Iosevka's, and shorter only where the curve turns tightly.
- Five of these forms in each family have no hinting instructions: `∞` in
  ExtraCondensed Black, ExtraCondensed Black Italic, UltraCondensed
  ExtraBold, UltraCondensed ExtraBold Italic and UltraCondensed Black. With
  hinting, one of their counters filled in at 15, 16 or 17 pixels (FreeType's
  TrueType interpreter). The other seven forms in each family have hinting.
- At these sizes the cell is 6 or 7 pixels wide, and each counter of `∞`
  about 1 pixel. One counter is still about half grey (51% to 53% ink) in
  three cases: ExtraCondensed Black `∞` at 16 pixels, and UltraCondensed
  ExtraBold and Black `∞` at 17 pixels. The UltraCondensed Bold `∞`
  (Iosevka's drawing, with hinting) is at 54% in the same place at 17
  pixels.
- The advance stays. No other glyph changes.
- In UltraCondensed, the ExtraBold and Black forms are the same: both are
  drawn in the space of the Bold.
- OpenMono Nerd has no narrow styles, so it did not have the fault.

### OpenMono Nerd

OpenMono with the Nerd Fonts icons, made with the Nerd Fonts patcher v3.5.1:
10,876 icons, each one cell wide, after OpenMono's own glyphs. Eight styles:
Regular, Medium, SemiBold, Bold, Italic, Medium Italic, SemiBold Italic and
Bold Italic.

- Iosevka draws Medium (500) and SemiBold (600) natively, with the same
  terminal spacing as the other styles. Every character and every icon is
  one cell wide.
- The family name of all eight is `OpenMono Nerd`, and the style names are
  Medium and SemiBold. For apps that know only four styles in a family,
  Medium is also in the family `OpenMono Nerd Medium`, and SemiBold in
  `OpenMono Nerd SemiBold`.

Every character is one cell wide. OpenMono draws 341 characters two cells
wide: the arrows, `…`, `—`, `‰`, `●`, `■`, `▶`, `∞`, `∑`, other geometric
shapes, keyboard and technical symbols such as `⌘ ⌥ ⏎ ⌫`, and the em space.
No letter is two cells wide. OpenMono Nerd is built with Iosevka's terminal
spacing, so these use their one-cell forms. The letters, the ligatures, the
features and the metrics are the same as OpenMono. OpenMono and OpenMono
Kinky keep the wide forms.

- OpenMono Nerd leaves out the three long arrows `⟵ ⟶ ⟷`, which cannot be
  one cell wide.
- The `WWID` feature gives OpenMono Nerd the two-cell forms. `NWID` gives
  OpenMono the one-cell forms.
- Braille (U+2800 to U+28FF) and `⏻ ⏼ ⏽ ⏾ ☰ ♥ ⚡ ❬ ❭ ❮ ❯ ❰ ❱ ⭘` come from the
  Nerd Fonts patcher. OpenMono and OpenMono Kinky have no Braille.
- All three families declare a fixed pitch. Fontconfig reports OpenMono and
  OpenMono Kinky as dual-width, because of the two-cell characters, and
  OpenMono Nerd as monospaced.

OpenMono Nerd also has 43 characters that OpenCode's terminal interface
draws and OpenMono leaves out: status marks (`✓ ✗ ✕ ✖ ⚠ ⦿`), tool icons
(`⚙ ✱ ⬖ ⟳ ⌕ ⎇`), the scanner dot `⬝`, and the octants and quarter blocks of
its spinner. Each is one cell wide. Ten are drawn for OpenMono Nerd:
`⚠ ✓ ✕ ✖ ✗ ⦿ ⚙ ✱ ⟳ ⬖`. The others are Iosevka's own drawings. In the italic
styles, these ten and `⌕ ⎇` stay upright, so they stay inside the cell.
[`fonts/OpenMonoNerd/NERD-FONTS.md`](fonts/OpenMonoNerd/NERD-FONTS.md)
lists the icon sets, and the `licenses` folder next to it has the license
text and the copyright line of each set.

### OpenMono Kinky

A second family with its own name, so you can install it next to OpenMono.
These eleven alternates are its default shapes:

1. Zero with a tall slash
2. Q with a curly tail
3. Single-storey a
4. Tailed f
5. Double-storey g
6. i, serifed, with a diagonal tail
7. l, serifed, with a diagonal tail
8. Cursive k
9. q with a diagonal tail
10. Semi-chancery x
11. y with a turned tail

OpenMono Kinky has the same features as OpenMono, without `cv01` to `cv04`.

## Version history

### 1.003 (unreleased)

- The TTF files have TrueType hinting. On Windows the letters now stand on
  whole pixels: no light dots under the round letters, and sharp tops at the
  x-height (#27).
- Box drawing, blocks, the Powerline symbols and the Nerd Fonts icons have no
  hinting, and draw as in 1.002.
- In OpenMono and OpenMono Kinky, the one-cell forms of `∞` and `∝` (with
  `NWID` on) are whole again in the heaviest narrow styles: ExtraCondensed
  Black, UltraCondensed ExtraBold and UltraCondensed Black, upright and
  italic. In 1.002 they were empty, in pieces or misshapen.
- Where hinting does not run (macOS, and the WOFF2 files in browsers), every
  other character draws as in 1.002.

### 1.002 (2026-12)

- `6` and `9` sit on the lines at small sizes. Their pointed terminals now
  stop on the cap height and the baseline, so FreeType's autohinter no
  longer puts `6` 1 or 2 pixels too high and `9` 1 pixel too low (#15).
- The TTF files have glyph names, so kitty draws the ligatures, such as
  `!=` and `->`, as one sign (#16).
- OpenMono Nerd has four more styles: Medium, SemiBold, Medium Italic and
  SemiBold Italic (#13). It now has eight.
- Every other character draws as in 1.001.

### 1.001 (2026-11)

- The OpenCode logo at U+10C0DE, in every style of OpenMono, OpenMono Nerd
  and OpenMono Kinky: a one-colour mark that takes the text colour, one cell
  wide and as tall as a capital.
- In OpenMono Nerd, `✗` (U+2717) is drawn again: two unequal strokes in the
  weight of `✓`, so that it no longer looks like the letter `X`.
- In OpenMono Nerd, `⚠` (U+26A0) is as tall as a capital, so that it is the
  same size as `✓` and the other status marks.
- U+055F (Armenian abbreviation mark) is one cell wide in every family. In
  1.000 it was a zero-width mark over the letter before it, so in a terminal
  the next character overlapped it.
- Every other character draws as in 1.000.

### 1.000 (2026-11)

- First release of OpenMono, OpenMono Nerd and OpenMono Kinky.
- 90 styles of OpenMono and of OpenMono Kinky (9 weights, 5 widths, upright
  and italic), and 4 of OpenMono Nerd, in TTF and WOFF2.
- 55 code ligatures and four optional letters in OpenMono.
- 3,526 characters in each style of OpenMono and of OpenMono Kinky, and
  14,428 in OpenMono Nerd: the Latin, Greek, Cyrillic and Armenian scripts,
  symbols, and in OpenMono Nerd 10,876 icons.
- Built with Iosevka v34.4.0 and Node 26.

## Acknowledgements

- Belleve Invis made [Iosevka](https://github.com/be5invis/Iosevka), the
  glyph source for OpenMono.
- Ahmed Hatem holds a copyright in the font software. See
  [OFL.txt](OFL.txt).
- Ryan L McIntyre and the Nerd Fonts contributors made the patcher and
  collected the icons in OpenMono Nerd.
- Anomaly made OpenMono, OpenMono Nerd and OpenMono Kinky in Punch.
