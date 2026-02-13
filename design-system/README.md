# KodNest Premium Build System

Design system for a serious B2C product company. Calm, intentional, coherent, confident.

---

## Design Philosophy

- **Calm** — No visual noise, no animation overload
- **Intentional** — Every element has purpose
- **Coherent** — One mind designed it; no visual drift
- **Confident** — Strong typography, generous spacing

**Avoid:** Flashy, loud, playful, hackathon-style, gradients, glassmorphism, neon colors, animation noise.

---

## Color System

**Maximum 4 colors across the entire system.**

| Token | Value | Use |
|-------|-------|-----|
| `--color-bg` | `#F7F6F3` | Page background (off-white) |
| `--color-text` | `#111111` | Primary text |
| `--color-accent` | `#8B0000` | CTAs, focus, emphasis (deep red) |
| `--color-muted` | `#6B6B6B` | Secondary text, borders |

**Semantic variants (derived):** Success `#4A6B4A`, Warning `#8B7B3A` — muted, low saturation.

---

## Typography

| Element | Font | Size | Line-height |
|---------|------|------|-------------|
| Headings | Serif (Cormorant Garamond) | 2.5rem | 1.2 |
| Subhead | Sans | 1.25rem | 1.4 |
| Body | Sans (DM Sans) | 16–18px | 1.7 |
| Caption | Sans | 14px | 1.5 |

- Headings: Serif, large, confident, generous spacing
- Body: Max-width **720px** for text blocks
- No decorative fonts, no random sizes

---

## Spacing Scale

**Strict scale. Never use random values.**

- `--space-xs`: 8px  
- `--space-sm`: 16px  
- `--space-md`: 24px  
- `--space-lg`: 40px  
- `--space-xl`: 64px  

---

## Layout Structure

Every page must follow:

```
[Top Bar]
  Left: Project name
  Center: Progress (Step X / Y)
  Right: Status badge

[Context Header]
  Large serif headline
  1-line subtext
  Clear purpose, no hype

[Primary Workspace (70%)] | [Secondary Panel (30%)]
  Main interaction        Step explanation
  Clean cards             Copyable prompt box
                          Buttons: Copy, Build, It Worked, Error, Add Screenshot

[Proof Footer]
  □ UI Built  □ Logic Working  □ Test Passed  □ Deployed
  Each requires user proof input
```

---

## Components

| Component | Rules |
|-----------|-------|
| **Primary button** | Solid deep red, white text |
| **Secondary button** | Outlined, subtle |
| **Inputs** | Clean borders, clear focus state, no heavy shadows |
| **Cards** | Subtle border, no drop shadows, balanced padding |
| **Radius** | 6px (or 4px for small elements) — same everywhere |
| **Hover** | 150–200ms ease-in-out, no bounce |

---

## Interaction Rules

- Transitions: **180ms ease-in-out**
- No bounce, no parallax
- Focus states: Border color to accent

---

## Error & Empty States

| State | Guidelines |
|-------|------------|
| **Errors** | Explain what went wrong + how to fix. Never blame the user. |
| **Empty** | Provide next action. Never feel dead. |

---

## File Structure

```
design-system/
├── index.css      # Entry (imports all)
├── tokens.css     # Colors, typography, spacing, transitions
├── reset.css      # Minimal base reset
├── layout.css     # Top bar, context header, workspace, panel, footer
├── components.css # Buttons, inputs, cards, badges, error/empty
└── README.md      # This documentation
```

---

## Usage

```html
<link rel="stylesheet" href="design-system/index.css">
```

Or in a build pipeline:

```css
@import './design-system/index.css';
```

Apply layout classes to your markup:

- `kn-page` — Page wrapper
- `kn-topbar` — Top bar
- `kn-context-header` — Context header
- `kn-main` — Main content area
- `kn-workspace` — Primary workspace (70%)
- `kn-panel` — Secondary panel (30%)
- `kn-proof-footer` — Proof checklist footer
