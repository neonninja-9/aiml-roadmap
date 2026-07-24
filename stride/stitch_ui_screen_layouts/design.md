# DESIGN.md — Roadmap & Goals Tracker

## Philosophy

The app should feel like a **beautifully kept paper journal that happens to be digital** — not a sterile SaaS dashboard. Goals live on index cards, milestones get stamped, journal entries look like letters, and the roadmap reads like a hand-annotated map. Maximalism here means *rich, layered, and intentional* — not cluttered. Every decorative element (tape, stamps, folds) earns its place by reinforcing meaning (status, priority, category).

Two words to hold onto while building any screen: **dense but calm**.

---

## 1. Color System

Warm paper base, ink-dark text, and a restrained set of "marker" accent colors used only for category tags, status, and stamps — never for large background fills.

| Token | Hex | Use |
|---|---|---|
| `paper-50` | `#FBF7EF` | App background (cream) |
| `paper-100` | `#F5EFE1` | Card background |
| `paper-200` | `#EBE1CC` | Section dividers, subtle fills |
| `paper-aged` | `#E8DCC0` | Archive / completed sections |
| `ink-900` | `#2B241A` | Primary text |
| `ink-600` | `#5B5040` | Secondary text |
| `ink-300` | `#9C927A` | Placeholder / muted |
| `accent-rust` | `#B5502F` | Priority / deadline markers |
| `accent-forest` | `#3F5A44` | Career & growth category |
| `accent-plum` | `#6B4470` | Personal / relationships category |
| `accent-mustard` | `#C99A2E` | Learning & skills category |
| `accent-teal` | `#2E6E6A` | Health & fitness category |
| `stamp-red` | `#A6362C` | "Done" stamp ink |

Dark mode ("desk lamp" mode, optional stretch goal): invert to `#1C1812` base with warm amber ink instead of pure white — never a cold blue-gray dark theme, it breaks the paper illusion.

---

## 2. Typography

Premium, editorial pairing — irregular and warm rather than geometric and neutral.

| Role | Font | Notes |
|---|---|---|
| Display / H1–H2 | **Fraunces** (variable, opsz + wght axes) | Use high optical size + soft/wonky axis for hero moments (dashboard title, goal titles) |
| Headings H3–H5 | **Fraunces**, lower optical size, wght 500–600 | Section headers, card titles |
| Body | **General Sans** (fallback: Inter) | All UI copy, descriptions, forms |
| Numeric / stats / dates | **JetBrains Mono** | Progress %, streak counts, timestamps — gives a "stamped ledger" feel |
| Handwritten accents | **Caveat** or **Kalam** | Sparingly: sticky-note annotations, "note to self" callouts, empty states |

**Scale** (rem, 1rem = 16px):
`12 / 14 / 16 / 20 / 26 / 34 / 46` — jump ratio ~1.3, wider than typical UI scales to support maximalist hierarchy.

**Rules:**
- Never use handwritten font for more than one short line at a time.
- Body line-height: 1.6. Heading line-height: 1.1–1.2.
- Letter-spacing: slightly negative (-0.01em) on large Fraunces headings for a tighter editorial look.

---

## 3. Paper Texture & Materiality

- Base background: `paper-50` + a subtle repeating SVG noise/grain overlay (`opacity: 0.04`, `mix-blend-mode: multiply`) — never flat color alone.
- Cards sit on the page like physical index cards:
  - Slight rotation per card: random between `-1.5deg` and `1.5deg`, straightens to `0deg` on hover/focus.
  - `box-shadow`: soft, warm-toned (not gray) — e.g. `0 2px 6px rgba(43,36,26,0.12), 0 8px 20px rgba(43,36,26,0.06)`.
  - Optional deckled/torn edge via a jagged `clip-path` or SVG mask on hero cards (use sparingly — 1–2 per screen max).
  - Folded-corner effect (`::after` triangle, `paper-200` shade) on the top-right of completed/archived goal cards.
- Decorative tape: a `<div>` styled as washi tape (angled, semi-transparent color strip) pinning featured or overdue goal cards to the top of a section.
- Divider lines between sections: hand-drawn wavy SVG rule instead of a plain `<hr>`.

---

## 4. Component Patterns

**Goal Card**
- Looks like an index card: paper-100 bg, thin ink-300 border, slight rotation, category color as a left-edge stripe (6px) + small icon tag top-left.
- Title in Fraunces, description in General Sans truncated to 2 lines.
- Progress shown as a hand-drawn-style horizontal bar (rounded, textured fill, not a flat corporate progress bar) with mono-font percentage.
- Milestone count shown as tally-style dots or a small stamp badge (e.g. "3/5").

**Stamp / Seal (completion marker)**
- Circular, rotated badge, `stamp-red` ink, slightly worn/distressed edge (SVG), reads "DONE" or a checkmark glyph. Appears on completed milestones and goals with a small scale+fade-in animation.

**Buttons**
- Primary: ink-900 fill, paper-50 text, small paper-grain texture at low opacity, soft press animation (translateY 1px on active).
- Secondary: outlined, ink-600 border, fills with paper-200 on hover.
- No fully rounded "pill" buttons — use 6–8px radius to keep the editorial/paper tone, not app-store-generic.

**Inputs**
- Underline-style (bottom border only) rather than boxed, evoking a form on paper. Focus state: border thickens + ink-900.

**Timeline / Roadmap nodes**
- Hand-drawn dotted path (SVG) connecting milestone nodes left-to-right or top-to-bottom.
- Each node is a small circular stamp; filled = done, outlined = upcoming, dashed = at risk (past due, incomplete).

**Empty states**
- Use the handwritten font for a short human note (e.g. *"nothing here yet — add your first goal"*) plus a simple line illustration, not a stock icon.

---

## 5. Spacing & Layout

- Base unit: 8px, but section-level gaps are intentionally generous (64–96px between major dashboard sections) to let the density of each card cluster breathe — this is what makes maximalism feel premium instead of noisy.
- Content max-width: `1180px`, centered, with asymmetric card grid (masonry-style, not a rigid uniform grid) on the dashboard and "Wall" view.
- Mobile: single column, cards stack, rotation angles reduced to `-0.5deg/0.5deg` (too much tilt reads as broken on small screens).

---

## 6. Motion

- Keep it physical, not springy-corporate: short ease-out transitions (150–200ms) for hover/press.
- Card entrance: fade + slight rise (8px) + settle into its rotation angle, staggered by ~40ms per card.
- Completion moment: stamp animation (scale 0.8→1.05→1, with a subtle "thud" via a quick shadow pulse) — this is the one moment allowed a bit of flourish.

---

## 7. Tailwind Config Notes

```ts
// tailwind.config.ts (excerpt)
theme: {
  extend: {
    colors: {
      paper: { 50: '#FBF7EF', 100: '#F5EFE1', 200: '#EBE1CC', aged: '#E8DCC0' },
      ink:   { 900: '#2B241A', 600: '#5B5040', 300: '#9C927A' },
      accent: {
        rust: '#B5502F', forest: '#3F5A44', plum: '#6B4470',
        mustard: '#C99A2E', teal: '#2E6E6A',
      },
      stamp: { red: '#A6362C' },
    },
    fontFamily: {
      display: ['Fraunces', 'serif'],
      body: ['"General Sans"', 'Inter', 'sans-serif'],
      mono: ['"JetBrains Mono"', 'monospace'],
      hand: ['Caveat', 'cursive'],
    },
    boxShadow: {
      paper: '0 2px 6px rgba(43,36,26,0.12), 0 8px 20px rgba(43,36,26,0.06)',
    },
    rotate: { '1.5': '1.5deg', '-1.5': '-1.5deg' },
  },
}
```

Load fonts via `next/font/google` for Fraunces, General Sans (or Inter fallback), JetBrains Mono, and Caveat — self-hosted through Next's font optimizer, no external font-loading flash.

---

## 8. What to Avoid

- No flat, cold neutrals (`#f5f5f5` gray dashboards) — everything routes through the warm paper palette.
- No more than one handwritten-font element visible per screen at a time.
- No drop shadows in pure black — always tint shadows with `ink-900` at low opacity.
- Don't over-rotate cards past ~2deg — it should read as "organized desk," not "collage falling apart."
