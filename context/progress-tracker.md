# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Authentication & Route Protection (03-auth) — In Progress

## Current Goal

- Implement 03-auth (ClerkProvider with dark CSS variable overrides, root `proxy.ts`, responsive sign-in/sign-up pages, `/` and `/editor` routing, and `UserButton` in `EditorNavbar`).

## Completed

- **PR #1 review fixes**:
  - Single class-merge implementation: `lib/utils.ts` re-exports `cn` from the `cn` package (the engine shadcn's `radix-nova` output already imports), and `components/kit/*` import it directly. `clsx` and `tailwind-merge` removed from `package.json`/lockfile — two engines had disagreeing notions of which vendor class a wrapper overrides.
  - `--input` restored to `var(--border-default)`. Shadcn consumes `--input` as a border color (`border-input`, `dark:border-input` on outline buttons) and at 30% as a field fill (`dark:bg-input/30`), so mapping it to `--bg-elevated` had made field and outline-button borders nearly invisible.
  - Mock canvas dot grid uses `var(--border-default)` instead of a hardcoded `#2a2a30`.
  - Closed `ProjectSidebar` uses `inert` rather than `aria-hidden` alone, so offscreen controls leave the tab order, and `Escape` now closes the sidebar alongside the scrim click.
  - `EditorNavbar` uses equal `1fr` grid columns so the center slot stays centered once `03-auth` adds `UserButton` on the right.
  - Sidebar empty-state icons resized to `h-8 w-8` per `ui-context.md` (inside `h-14 w-14` tiles).

- **02-editor-chrome tab focus & active state enhancement**:
  - Moved canonical `TabsTrigger` styling into the project wrapper `components/kit/tabs.tsx` (focus/active/hover classes live there once, no per-callsite duplication).
  - Restored `components/ui/tabs.tsx` to pristine shadcn output; the wrapper's `dark:`-prefixed overrides neutralize its `dark:text-muted-foreground` / `dark:data-active:bg-input/30` defaults under the app's always-dark `<html class="dark">`.
  - Elevated active tab styling (`data-active:bg-elevated data-active:text-copy-primary data-active:border-border-subtle data-active:shadow-sm data-active:font-semibold`) and brand keyboard focus ring (`focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface`).

- **02-editor-chrome**:
  - Created `EditorNavbar` (`components/editor/editor-navbar.tsx`):
    - Fixed height (`h-14`) with `bg-surface` and `border-b border-border-default`.
    - Left section with sidebar toggle button dynamically toggling between `PanelLeftOpen` and `PanelLeftClose` icons based on `isSidebarOpen`.
    - Center section slot for project/workspace title and right section slot for future actions / Clerk UserButton.
  - Created `ProjectSidebar` (`components/editor/project-sidebar.tsx`):
    - Floating overlay shell (`fixed top-14 left-0 bottom-0 z-40 w-80`) with `-translate-x-full` to `translate-x-0` smooth sliding transition.
    - Does not shift or push canvas/page content when opening or closing.
    - Header with `Projects` title and `X` close button.
    - Two tabs ("My Projects" and "Shared") using the project `Tabs` wrapper (`components/kit/tabs.tsx`) with custom styled empty placeholder states.
    - Full-width `New Project` button at the bottom with `Plus` icon.
    - Scrim backdrop (`bg-scrim`, from the new `--bg-scrim` token) dismissing the sidebar when clicking outside.
  - Added the project component layer (`components/kit/`):
    - `kit/dialog.tsx` — wraps shadcn dialog; panel is `rounded-3xl`, `bg-popover/80`, `backdrop-blur-sm`, `border-border-default`, `ring-0`, `p-6`; owns the close button and footer edge-to-edge styling.
    - `kit/tabs.tsx` — wraps shadcn tabs; single definition of trigger styling.
    - `components/ui/dialog.tsx` and `components/ui/tabs.tsx` restored to pristine vendor output.
  - Added `--bg-scrim` / `--color-scrim` to `app/globals.css`; eliminated raw `bg-black/*` values from app code.
  - Added interactive integration preview on `app/page.tsx`:
    - Wires navbar toggle, sidebar slide-over, and a dialog pattern verification trigger over a mock editor canvas background.
  - Verified with zero TypeScript errors and zero ESLint errors via production build.

- **01-design-system contrast fix**: Corrected two shadcn token mappings in `globals.css` to fix dark-on-dark readability — `--muted-foreground` → `var(--text-secondary)` (#c0c0cc) and `--input` → `var(--bg-elevated)` (#18181c), both using only spec-defined tokens from `ui-context.md`. Added explicit `color: var(--foreground)` base styling for `input, textarea, select` in `@layer base` and applied `text-copy-primary` across form inputs and card titles in `app/page.tsx` for readable typed text.

- **01-design-system**:
  - Configured `shadcn/ui` with Tailwind CSS v4 and Radix primitives.
  - Installed `lucide-react`, `clsx`, `tailwind-merge`, and `class-variance-authority`.
  - Created `lib/utils.ts` with `cn()` utility function merging Tailwind classes.
  - Added shadcn UI primitive components without modifying generated foundations:
    - `Button` (`components/ui/button.tsx`)
    - `Card` (`components/ui/card.tsx`)
    - `Dialog` (`components/ui/dialog.tsx`)
    - `Input` (`components/ui/input.tsx`)
    - `Tabs` (`components/ui/tabs.tsx`)
    - `Textarea` (`components/ui/textarea.tsx`)
    - `ScrollArea` (`components/ui/scroll-area.tsx`)
  - Configured dark-only CSS tokens in `app/globals.css` and `@theme inline` matching `context/ui-context.md` (no light mode styling).
  - Verified compilation, TypeScript typing, and Turbopack production build with all components imported.

## In Progress

- `03-auth`: Clerk integration, `proxy.ts` at root, public/protected routes, `/` and `/editor` redirects, and `UserButton` in `EditorNavbar`.

## Next Up

- `03-auth`: Clerk integration, `proxy.ts` at root, public routes, redirect logic, and `UserButton` in editor navbar.

## Open Questions

- None at this stage.

## Architecture Decisions

- One class-merge engine: the `cn` package. Vendor wrappers depend on merge output ordering to override vendor classes, so a second engine (`clsx` + `tailwind-merge`) could silently stop applying an override.
- `--input` stays a border color (`var(--border-default)`) rather than a surface color. A solid `#18181c` field fill, if wanted, belongs in `components/kit/input.tsx` rather than in the token alias.
- Offscreen chrome panels are hidden with `inert`; `aria-hidden` + `pointer-events-none` alone leaves focusable controls reachable by keyboard.

- `ProjectSidebar` is positioned as a fixed floating overlay with a dismissible scrim rather than altering main canvas layout, upholding the UI invariant that opening chrome panels does not distort canvas positioning.
- Introduced `components/kit/*` as the project wrapper layer: `components/ui/*` stays pristine vendor output, wrappers hold the canonical class strings, and `no-restricted-imports` in `eslint.config.mjs` blocks app code from importing the wrapped `ui` primitives directly.
- Resolved the ambiguity in `ui-context.md` modal guidance as **panel-only**: `rounded-3xl` + translucent `bg-popover/80` + `backdrop-blur-sm` apply to the dialog panel; the backdrop keeps shadcn's default subtle dim (zero vendor edits).
- Added `--bg-scrim` (`rgba(0, 0, 0, 0.4)`) as a design token rather than using raw `bg-black/40`, following the `--accent-primary-dim` precedent of storing alpha in the token.

## Session Notes

- Branch model: `dev` is the integration branch (default base for PRs), `main` is the release line. PR #1 landed on `main` before this model existed; `dev` was fast-forwarded to the same commit so both start level.

- Production build (`npm run build`) and lint (`npm run lint`) pass with 0 warnings/errors.
- Clerk setup: SDK and UI packages are installed. Clerk CLI is linked to the
  selected Ghost AI application, and `clerk doctor` verified its development
  keys in `.env.local`. `03-auth` has not started.
