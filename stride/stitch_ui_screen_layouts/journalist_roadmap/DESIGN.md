---
name: Journalist Roadmap
colors:
  surface: '#fef8f6'
  surface-dim: '#ded9d7'
  surface-bright: '#fef8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f2f0'
  surface-container: '#f2edea'
  surface-container-high: '#ece7e5'
  surface-container-highest: '#e6e1df'
  on-surface: '#1d1b1a'
  on-surface-variant: '#4c463e'
  inverse-surface: '#32302f'
  inverse-on-surface: '#f5f0ed'
  outline: '#7d766d'
  outline-variant: '#cec5bb'
  surface-tint: '#665d51'
  primary: '#150f07'
  on-primary: '#ffffff'
  primary-container: '#2b241a'
  on-primary-container: '#968b7d'
  inverse-primary: '#d1c5b5'
  secondary: '#685d4c'
  on-secondary: '#ffffff'
  secondary-container: '#f1e0cb'
  on-secondary-container: '#6e6352'
  tertiary: '#0d1016'
  on-tertiary: '#ffffff'
  tertiary-container: '#22252b'
  on-tertiary-container: '#8a8c93'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#eee0d1'
  primary-fixed-dim: '#d1c5b5'
  on-primary-fixed: '#211b11'
  on-primary-fixed-variant: '#4e453a'
  secondary-fixed: '#f1e0cb'
  secondary-fixed-dim: '#d4c4b0'
  on-secondary-fixed: '#221a0d'
  on-secondary-fixed-variant: '#504536'
  tertiary-fixed: '#e1e2ea'
  tertiary-fixed-dim: '#c4c6ce'
  on-tertiary-fixed: '#191c21'
  on-tertiary-fixed-variant: '#44474d'
  background: '#fef8f6'
  on-background: '#1d1b1a'
  surface-variant: '#e6e1df'
  paper-50: '#FBF7EF'
  paper-100: '#F5EFE1'
  paper-200: '#EBE1CC'
  paper-aged: '#E8DCC0'
  ink-300: '#9C927A'
  accent-rust: '#B5502F'
  accent-forest: '#3F5A44'
  accent-plum: '#6B4470'
  accent-mustard: '#C99A2E'
  accent-teal: '#2E6E6A'
  stamp-red: '#A6362C'
typography:
  headline-lg:
    fontFamily: Libre Caslon Text
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
  headline-lg-mobile:
    fontFamily: Libre Caslon Text
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Libre Caslon Text
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Libre Caslon Text
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  handwritten-note:
    fontFamily: Caveat
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  gutter: 24px
  margin-desktop: 64px
  section-gap-lg: 96px
  section-gap-md: 64px
---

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

---

## 2. Typography

Premium, editorial pairing — irregular and warm rather than geometric and neutral.

| Role | Font | Notes |
|---|---|---|
| Display / H1–H2 | **Fraunces** | High optical size + soft/wonky axis |
| Headings H3–H5 | **Fraunces** | Section headers, card titles |
| Body | **General Sans** | All UI copy, descriptions, forms |
| Numeric / stats | **JetBrains Mono** | Progress %, counts, timestamps |
| Handwritten | **Caveat** | Sticky-note annotations, notes to self |

---

## 3. Paper Texture & Materiality

- Base background: `paper-50` + subtle repeating SVG noise/grain overlay.
- Cards: `paper-100` bg, slight rotation (-1.5deg to 1.5deg), soft warm shadows.
- Decorative: Washi tape divs, hand-drawn wavy SVG dividers, deckled edges.

---

## 4. Component Patterns

- **Goal Card**: Index card look, category color stripe, hand-drawn progress bar, JetBrains Mono stats.
- **Stamp**: Circular "DONE" seal in `stamp-red`, distressed edges.
- **Buttons**: `ink-900` fill for primary, outlined for secondary, 6-8px radius.
- **Inputs**: Underline-style bottom border only.
- **Roadmap**: Hand-drawn dotted SVG path connecting milestone nodes.

---

## 5. Spacing & Layout

- Base: 8px.
- Section gaps: 64-96px (generous).
- Max-width: 1180px, centered.
- Asymmetric/masonry card grid.
