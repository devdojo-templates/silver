# Silver — design system

## Atmosphere

A developer-designer's personal site laid out as a **printed index on warm
paper stock**. The work leads from the first screen; the interface is the
margin set around it. Quiet, sequential, unhurried. It refuses the centred
hero and the wall of equal cards that every portfolio ships.

## Colors

Every value lives once, in the `@theme` block of `src/css/site.css`.
Markup uses the token utilities and never writes a hex.

| Token | Value | Role |
|---|---|---|
| `--color-canvas` | `#faf9f7` | The warm paper the site is printed on. |
| `--color-surface` | `#f1eee9` | The one recessed plane — quiet blocks. |
| `--color-ink` | `#1a1815` | Headings, primary button fill, strong body. |
| `--color-muted` | `#635d54` | Body and secondary copy. Passes AA on canvas. |
| `--color-faint` | `#787165` | Metadata and UI edges only — never a sentence. Passes AA on canvas. |
| `--color-line` | `#e4dfd6` | The single hairline weight, mixed from the paper. |
| `--color-accent` | `#1a1815` | Black. Links, active rail marker, focus rings. |
| `--color-accent-ink` | `#faf9f7` | Type that sits on the accent. |

**There is no colour in this template.** The ground is warm paper, everything
on it is black or one of two greys, and hierarchy is carried entirely by
weight, size and space. Because the accent matches ink, anything already at
full weight must signal interaction by **movement**, not by changing colour —
see the hover rule below.

## Typography

- `--font-display` / `--font-sans` — **Archivo**, 400/500/600. Headings, nav,
  buttons, metadata. A grotesque, deliberately not a high-contrast serif.
- `--font-serif` — **Literata**, 400/500 + italic. Article prose and the home
  statement — the reading voice.

Scale: `.display-hero` `clamp(2.5rem, 6.2vw, 4.25rem)`; `.display-section`;
`.display-sub`; body `text-base/7`; `.margin-note` at `0.6875rem` with
`0.16em` tracking for sequence data. Prose measure caps at `68ch`.

## Spacing & radius

Three section rhythms, all on one 4/8 step. Body sections are `py-16
sm:py-24`; the closing "more of this" sections (entry-nav, related-frames)
step down to `py-14 sm:py-20`; mastheads run `pt-12 pb-10 sm:pt-20 sm:pb-14`.
Horizontal padding is `px-6 sm:px-10 lg:px-16` on every section without
exception. More space above a heading than below it. The content column is
`max-w-[64rem]`; the rail is `17rem` from `lg:` up. Radius is near-flat.
Nothing is a card unless it is independently clickable.

Two rule widths, and they must not stack. A rule inside a section spans the
content column; a rule that divides two sections is full-bleed. Where a
masthead already closes on a content-width rule, the section under it drops
its own. That is what `writings-index`'s `band` prop is for: it carries a
section's rule and its vertical rhythm together, because suppressing the rule
without the padding leaves 152px of unexplained white.

## Components

- **rail** — the persistent identity column: mark, name, role, short bio,
  navigation, social, colophon. Fixed from `lg:`; a top bar with a disclosure
  menu below it.
- **work-grid** — the home grid. Project screens in two columns, the lead one
  breaking the container full-bleed, each on a hairline rule carrying its
  number, title and year.
- **work-index** — the full register. **No images until you ask for one:**
  hovering a row draws a rule in beside the title, slides the title clear of
  it, and raises that project's screen under the cursor.
- **writings-index** — the same sliding rule, words only. No covers: the
  image treatment belongs to the work, where there is something to look at.
- **prose** — the article body, styled from tokens in `site.css`.

### The hover rule

One interaction, used on every list in the template:

```html
<div class="relative transition-[padding] duration-500 ease-out group-hover:pl-14">
    <span class="absolute top-1/2 left-0 h-px w-10 -translate-y-1/2 bg-ink
                 opacity-0 transition-opacity duration-500 ease-out
                 group-hover:opacity-100"></span>
    <p>…title…</p>
</div>
```

The padding transition slides the title; the rule fades in behind it. Both
run on the same 500ms `ease-out`, so the row feels like one movement rather
than two effects. Never signal hover with colour — there isn't any.

## Voice

First person, spare, specific. Name the client, the constraint, the number.
Standalone descriptive lines take a period. Never "passionate about crafting
delightful experiences."

## Anti-patterns

No eyebrow or kicker labels above headings. No gradient text. No emoji
standing in for icons. No glass or glow. No colour accent. No three equal
cards as a page structure. Project numbers are real sequence data and earn
their place; decorative section numbers do not.

## Tokens

The canonical block, copied from `src/css/site.css`:

```css
@theme {
    --color-canvas: #faf9f7;
    --color-surface: #f1eee9;
    --color-ink: #1a1815;
    --color-muted: #635d54;
    --color-faint: #787165;
    --color-line: #e4dfd6;
    --color-accent: #1a1815;
    --color-accent-ink: #faf9f7;
    --font-display: "Archivo", ui-sans-serif, system-ui, sans-serif;
    --font-sans: "Archivo", ui-sans-serif, system-ui, sans-serif;
    --font-serif: "Literata", Georgia, serif;
    --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}
```
