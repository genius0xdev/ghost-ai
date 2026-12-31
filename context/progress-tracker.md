# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Testing Setup (30) — Completed
- Authentication & Route Protection (03-auth) — Completed

## Current Goal

- Ready for 04-project-dialogs (project creation, rename, and delete dialogs + empty `/editor` prompt).

## Completed

- **30-testing-setup**:
  - Added Vitest (`jsdom`) + React Testing Library config (`vitest.config.mts`, `vitest.setup.ts`) and npm scripts (`test`, `test:watch`, `test:e2e`, `test:coverage`).
  - Backfilled 23 unit/component tests across `lib/auth-routes.test.ts`, `components/editor/editor-navbar.test.tsx`, `components/editor/project-sidebar.test.tsx`, and `components/auth/auth-shell.test.tsx`.
  - Added Playwright (Chromium) config (`playwright.config.ts`) and unauthenticated auth smoke tests (`e2e/auth.spec.ts`) covering `/` → `/sign-in` and `/editor` → `/sign-in` with return-URL preservation.
  - Added `.github/workflows/ci.yml` with lint+build, unit, and E2E jobs on PRs to `dev`/`main` and pushes to `dev`, Node 20 with npm cache, Clerk secret wiring, and Playwright report upload on failure. Configured the Clerk development-instance keys as GitHub repository secrets.
  - Updated `.gitignore` for test artifacts, documented Testing conventions in `context/code-standards.md`, and added the plan-file cleanup rule to `AGENTS.md`.
  - Verified `npm run lint`, `npm run test` (23 tests), `npm run test:coverage`, `npm run build`, and `npm run test:e2e` (2 tests).

- **Spacing system & auth form spacing**:
  - Defined the harmonic 4px spacing scale and two control density tiers (dense editor chrome vs comfortable auth/dialog controls) in `context/ui-context.md` and `context/code-standards.md`.
  - Converted `components/auth/auth-shell.tsx` to the flex/grid `gap-*` rhythm and aligned both auth form skeletons to `max-w-[26rem]`.
  - Added `clerkAuthAppearance` in `lib/clerk-appearance.ts`, scoped to `<SignIn />` and `<SignUp />`: unified 416px card surface with 32px padding and 24px section gaps, 40px controls with `px-3` comfortable padding, explicit `--border-default` borders, and `--accent-primary` focus states. Global `clerkAppearance` remains untouched for Clerk profile flows.
  - Verified `/sign-in` and `/sign-up` on desktop and 375px mobile, plus `/editor` UserButton, profile modal, and sign-out redirect; `npm run lint` and `npm run build` pass.

- **03-auth**:
  - Installed `@clerk/nextjs` and `@clerk/ui` cleanly on top of the `cn`-only dependency tree; verified Clerk link and development keys via `clerk doctor`.
  - Disabled Clerk Organizations on the Ghost AI development instance (`clerk disable orgs`) so sign-in and sign-up land directly on `/editor` using personal user accounts matching Ghost AI's `userId`-owned project architecture.
  - Wrapped `app/layout.tsx` with `ClerkProvider` using `@clerk/ui/themes` `dark` and CSS custom property overrides in `lib/clerk-appearance.ts` (zero hardcoded colors), defaulting fallback sign-in/sign-up redirects to `/editor` and sign-out redirect to `NEXT_PUBLIC_CLERK_SIGN_IN_URL` (`/sign-in`).
  - Added root `proxy.ts` (Next.js 16 proxy convention, without deprecated `createRouteMatcher`) using `lib/auth-routes.ts` to allow `/`, configured auth paths (`/sign-in`, `/sign-up`, and nested Clerk flows), and static/framework assets while protecting all other app and API routes by default.
  - Built minimal dark two-panel responsive auth pages at `app/sign-in/[[...sign-in]]/page.tsx` and `app/sign-up/[[...sign-up]]/page.tsx` using `components/auth/auth-shell.tsx` (compact brand + tagline + text feature list on `lg:`, form-only on small viewports, wrapped in `<Suspense>` for `cacheComponents: true`).
  - Updated `/` (`app/page.tsx`) to redirect authenticated users to `/editor` and unauthenticated users to `/sign-in`.
  - Moved the editor chrome shell into `components/editor/editor-shell.tsx`, protected `/editor` on the server (`app/editor/page.tsx` with `await auth.protect()` and `app/editor/loading.tsx`), and mounted Clerk's default `UserButton` in `EditorNavbar`'s right section (`components/editor/editor-navbar.tsx`).
  - Verified `npm run lint`, `npm run build`, HTTP route protection, and end-to-end Playwright browser flows (`/` redirects, `/editor` protection + return URL preservation, responsive two-panel vs form-only auth layouts, profile modal, and sign-out to `/sign-in`).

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

- None (ready for next unit).

## Next Up

- `04-project-dialogs`: Project creation, rename, and delete dialogs plus empty `/editor` workspace prompt.

## Open Questions

- None at this stage.

## Architecture Decisions

- Route protection uses Next.js 16 root `proxy.ts` with a small explicit pathname matcher (`lib/auth-routes.ts`) honoring `NEXT_PUBLIC_CLERK_SIGN_IN_URL` and `NEXT_PUBLIC_CLERK_SIGN_UP_URL` instead of Clerk's deprecated `createRouteMatcher`.
- With `cacheComponents: true` enabled in `next.config.ts`, runtime session reads (`await auth()`, `await auth.protect()`) and catch-all Clerk `<SignIn />` / `<SignUp />` components sit behind `<Suspense>` or route `loading.tsx` boundaries so static shells prerender cleanly.
- Clerk Organizations are disabled on the Ghost AI development instance because project ownership and sharing in Ghost AI are keyed directly to Clerk `userId` and collaborator emails rather than Clerk Organizations.
- One class-merge engine: the `cn` package. Vendor wrappers depend on merge output ordering to override vendor classes, so a second engine (`clsx` + `tailwind-merge`) could silently stop applying an override.
- `--input` stays a border color (`var(--border-default)`) rather than a surface color. A solid `#18181c` field fill, if wanted, belongs in `components/kit/input.tsx` rather than in the token alias.
- Offscreen chrome panels are hidden with `inert`; `aria-hidden` + `pointer-events-none` alone leaves focusable controls reachable by keyboard.
- Clerk auth-page spacing uses a dedicated `clerkAuthAppearance` passed only to `<SignIn />` / `<SignUp />`; global `clerkAppearance` stays untouched so `UserButton` and the user profile retain Clerk's theme defaults. Clerk's `variables.spacing` is not raised directly because it scales card padding and width while shrinking controls; auth controls are sized through element overrides on the documented spacing/density scale.

- Testing setup (`context/feature-specs/30-testing-setup.md`, decision `docs/decisions/0001-implement-testing-setup-before-features.md`) was implemented before `04-project-dialogs`; the `30-` prefix is a filename ordering artifact, not an implementation order. Temporary plan files live in `tasks/` and are deleted once their tasks are complete.

- `ProjectSidebar` is positioned as a fixed floating overlay with a dismissible scrim rather than altering main canvas layout, upholding the UI invariant that opening chrome panels does not distort canvas positioning.
- Introduced `components/kit/*` as the project wrapper layer: `components/ui/*` stays pristine vendor output, wrappers hold the canonical class strings, and `no-restricted-imports` in `eslint.config.mjs` blocks app code from importing the wrapped `ui` primitives directly.
- Resolved the ambiguity in `ui-context.md` modal guidance as **panel-only**: `rounded-3xl` + translucent `bg-popover/80` + `backdrop-blur-sm` apply to the dialog panel; the backdrop keeps shadcn's default subtle dim (zero vendor edits).
- Added `--bg-scrim` (`rgba(0, 0, 0, 0.4)`) as a design token rather than using raw `bg-black/40`, following the `--accent-primary-dim` precedent of storing alpha in the token.

## Session Notes

- Branch model: `dev` is the integration branch (default base for PRs), `main` is the release line. PR #1 landed on `main` before this model existed; `dev` was fast-forwarded to the same commit so both start level.

- Production build (`npm run build`) and lint (`npm run lint`) pass with 0 warnings/errors.
- Clerk setup & `03-auth`: `@clerk/nextjs` and `@clerk/ui` are installed, Clerk CLI is linked to Ghost AI (`development`), `clerk doctor` verified `.env.local`, Organizations were disabled on the dev instance, and `03-auth` passed lint, production build, and browser verification on `feature/03-auth`.
- Testing setup & `30-testing-setup`: Vitest + RTL unit/component tests and Playwright Chromium auth smoke tests pass locally; `npm run lint`, `npm run test`, `npm run test:coverage`, `npm run build`, and `npm run test:e2e` verified on `feature/30-testing-setup`. `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` are configured as GitHub repository secrets.
