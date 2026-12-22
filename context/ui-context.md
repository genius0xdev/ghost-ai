# UI Context

## Theme

Dark only. No light mode. The visual language is a dark technical workspace — near-black backgrounds, layered surfaces, and vivid accent colors for interactive elements.

All colors are defined as CSS custom properties in `globals.css` and mapped to Tailwind tokens via `@theme inline`. Components must use these tokens — no hardcoded hex values or raw Tailwind color classes like `zinc-*`.

| Role             | CSS Variable           | Hex / Value               |
| ---------------- | ---------------------- | ------------------------- |
| Page background  | `--bg-base`            | `#080809`                 |
| Surface          | `--bg-surface`         | `#111114`                 |
| Elevated surface | `--bg-elevated`        | `#18181c`                 |
| Subtle surface   | `--bg-subtle`          | `#1e1e23`                 |
| Default border   | `--border-default`     | `#2a2a30`                 |
| Subtle border    | `--border-subtle`      | `#3a3a42`                 |
| Primary text     | `--text-primary`       | `#f0f0f4`                 |
| Secondary text   | `--text-secondary`     | `#c0c0cc`                 |
| Muted text       | `--text-muted`         | `#808090`                 |
| Faint text       | `--text-faint`         | `#505060`                 |
| Brand accent     | `--accent-primary`     | `#00c8d4` (cyan)          |
| Brand dim        | `--accent-primary-dim` | `rgba(0, 200, 212, 0.12)` |
| AI accent        | `--accent-ai`          | `#6457f9` (indigo-purple) |
| AI text          | `--accent-ai-text`     | `#8b82ff`                 |
| Error            | `--state-error`        | `#ff4d4f`                 |
| Success          | `--state-success`      | `#34d399`                 |
| Warning          | `--state-warning`      | `#fbbf24`                 |
| Scrim (overlay)  | `--bg-scrim`           | `rgba(0, 0, 0, 0.4)`      |

Tailwind utility names map to these variables. Use `bg-base`, `bg-surface`, `text-copy-primary`, `text-copy-muted`, `border-surface-border`, `text-brand`, `bg-accent-dim`, etc.

## Typography

| Role      | Font       | CSS Variable        |
| --------- | ---------- | ------------------- |
| UI text   | Geist Sans | `--font-geist-sans` |
| Code/mono | Geist Mono | `--font-geist-mono` |

Both fonts are loaded via `next/font/google` and applied as CSS variables on the `<html>` element. The base `body` uses Geist Sans with `antialiased`.

## Border Radius

Radius increases with surface depth — smaller for inner elements, larger for outer containers.

| Context           | Class         |
| ----------------- | ------------- |
| Inline / small UI | `rounded-xl`  |
| Cards / panels    | `rounded-2xl` |
| Modal / overlay   | `rounded-3xl` |

## Spacing

Spacing sits on a 4px (`0.25rem`) grid restricted to a harmonic subset (`~1.33×–2×` steps), so layouts stay airy without fractional utilities or ad-hoc values.

| Step      | Tailwind | Value | Ratio | Role                                              |
| --------- | -------- | ----- | ----- | ------------------------------------------------- |
| Micro     | `1`      | 4px   | —     | Optical icon nudge (`mt-0.5`), hairline insets    |
| Tight     | `2`      | 8px   | 2.0×  | Label ↔ input, icon ↔ text inside a control       |
| Compact   | `3`      | 12px  | 1.5×  | Sibling controls, compact chrome inset            |
| Base      | `4`      | 16px  | 1.33× | Navbar horizontal inset, form field stacks        |
| Comfort   | `6`      | 24px  | 1.5×  | Dialog inset, section separation                  |
| Spacious  | `8`      | 32px  | 1.33× | Auth / standalone surface inset, section stack    |
| Macro     | `12`     | 48px  | 1.5×  | Split-pane container inset (`lg:`)                |
| Macro L   | `16`     | 64px  | 1.33× | Wide split-pane container inset (`xl:`)           |

Rules:

- Prefer flex/grid `gap-*` over `space-y-*` / `space-x-*` margin utilities.
- Stay on these steps; avoid other fractional `.5` spacing utilities except `mt-0.5` for optical icon alignment.
- Proximity hierarchy: label ↔ field (`8px`) < sibling fields (`16px`) < section ↔ section (`24px`) < container padding (`24–32px`). Outer padding is never smaller than the largest internal gap, and each level is at least `1.5×` its child.
- Wrapped multi-line list items get `16px` (`gap-4`) between items so line wraps never read as item breaks.

### Control Density Tiers

| Tier        | Where                                   | Control height         | Horizontal padding | Gaps              |
| ----------- | --------------------------------------- | ---------------------- | ------------------ | ----------------- |
| Dense       | Editor navbar, sidebars, canvas chrome  | `h-8` / `h-9` (32–36px) | `px-3` (12px)     | `gap-2` / `gap-3` |
| Comfortable | Auth pages, project dialogs             | `h-10` (40px)          | `px-3` (12px)     | `gap-4` / `gap-6` |

Clerk's built-in auth components render their own internals; align them to this scale through `lib/clerk-appearance.ts` (`clerkAuthAppearance`, scoped to `<SignIn />` / `<SignUp />` with `fontSize` variables and element styles) rather than overriding vendor markup or raising Clerk's `spacing` variable (which also scales card padding/width). Keep global `clerkAppearance` untouched so profile flows use Clerk defaults.

## Canvas

### Node Color Palette

8 defined color pairs. Each pair specifies a dark node fill and a vivid contrasting text color tuned for readability on the dark canvas. Defined in `types/canvas.ts` as `NODE_COLORS`.

| Node fill | Text color | Character              |
| --------- | ---------- | ---------------------- |
| `#1F1F1F` | `#EDEDED`  | Neutral dark (default) |
| `#10233D` | `#52A8FF`  | Blue                   |
| `#2E1938` | `#BF7AF0`  | Purple                 |
| `#331B00` | `#FF990A`  | Orange                 |
| `#3C1618` | `#FF6166`  | Red                    |
| `#3A1726` | `#F75F8F`  | Pink                   |
| `#0F2E18` | `#62C073`  | Green                  |
| `#062822` | `#0AC7B4`  | Teal                   |

Default node color: `#1F1F1F` with `#EDEDED` text.

### Edge Style

Smooth-step path with an arrow marker. Default edge color: `#f8fafc`. Stroke width is thin — edges are visually secondary to nodes.

### Node Shapes

6 supported shapes, defined in `types/canvas.ts` as `NODE_SHAPES`. Complex shapes (diamond, hexagon, cylinder) are rendered as inline SVGs rather than CSS borders.

- `rectangle` — default general-purpose node
- `diamond` — decision / gateway
- `circle` — event / endpoint
- `pill` — service / process
- `cylinder` — database / storage
- `hexagon` — external system / boundary

### Connection Handles

Small white circular handles, hidden by default, revealed on node hover. Appear at all four sides of a node.

### Canvas Background

React Flow `<Background>` component. Canvas sits on the base background color.

## Component Library

shadcn/ui on top of Tailwind. No custom design system. Vendor primitives live in `components/ui/`. Use the `shadcn` CLI to add new components rather than writing them from scratch.

### Component layers

- `components/ui/*` is vendor output from shadcn and is never edited.
- `components/kit/*` is the project wrapper layer: whenever a vendor component needs styling or defaults that differ from shadcn's output, wrap it in `components/kit/<name>.tsx` and import from `@/components/kit/<name>` everywhere else.
- `components/editor/*` and `app/*` compose from `kit/`; wrapped primitives (`dialog`, `tabs`) are never imported from `ui/` directly.

## Layout Patterns

- Editor workspace: full-viewport layout — floating sidebar overlay on the left, center canvas, slide-over AI sidebar on the right.
- Sidebars: floating overlay with dark semi-transparent background and subtle border.
- Modals and dialogs: centered panel, `rounded-3xl`, dark elevated background (`bg-popover/80`) with `backdrop-blur-sm`; the backdrop scrim stays at the default subtle dim.
- Navbar: top bar with dark background and bottom border.

## Icons

Lucide React. Stroke-based icons only — no filled variants. Icon sizes: `h-4 w-4` for inline, `h-5 w-5` for buttons, `h-8 w-8` for feature icons in empty states.
