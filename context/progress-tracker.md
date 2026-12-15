# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Editor Chrome & Base Shell (02-editor-chrome) — Completed

## Current Goal

- Ready for 03-auth (Clerk authentication, proxy route protection, and user button).

## Completed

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

- None (ready for next unit).

## Next Up

- `03-auth`: Clerk integration, `proxy.ts` at root, public routes, redirect logic, and `UserButton` in editor navbar.

## Open Questions

- None at this stage.

## Architecture Decisions

- `ProjectSidebar` is positioned as a fixed floating overlay with a dismissible scrim rather than altering main canvas layout, upholding the UI invariant that opening chrome panels does not distort canvas positioning.
- Introduced `components/kit/*` as the project wrapper layer: `components/ui/*` stays pristine vendor output, wrappers hold the canonical class strings, and `no-restricted-imports` in `eslint.config.mjs` blocks app code from importing the wrapped `ui` primitives directly.
- Resolved the ambiguity in `ui-context.md` modal guidance as **panel-only**: `rounded-3xl` + translucent `bg-popover/80` + `backdrop-blur-sm` apply to the dialog panel; the backdrop keeps shadcn's default subtle dim (zero vendor edits).
- Added `--bg-scrim` (`rgba(0, 0, 0, 0.4)`) as a design token rather than using raw `bg-black/40`, following the `--accent-primary-dim` precedent of storing alpha in the token.

## Session Notes

- Production build (`npm run build`) and lint (`npm run lint`) pass with 0 warnings/errors.
