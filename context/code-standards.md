# Code Standards

## General

- Keep modules small and single-purpose.
- Fix root causes — do not layer workarounds.
- Do not mix unrelated concerns in one component or route.
- Respect the system boundaries defined in `architecture-context.md`.

## TypeScript

- Strict mode is required throughout the project.
- Avoid `any`; use explicit interfaces or narrowly scoped types.
- Validate unknown external input at system boundaries before trusting it.
- Use `interface` for object contracts.

## Next.js

- Default to React Server Components.
- Add `"use client"` only when the component needs browser interactivity, hooks, or real-time state.
- Keep route handlers focused on a single responsibility.
- Long-running work belongs in background tasks, not in request handlers.

## Styling

- Use CSS custom property tokens defined in `globals.css` — no raw Tailwind color classes like `zinc-*` or hardcoded hex values.
- Reference tokens through their Tailwind utility names: `bg-base`, `text-copy-primary`, `border-surface-border`, `text-brand`, etc.
- Maintain the border radius scale: `rounded-xl` for small elements, `rounded-2xl` for cards, `rounded-3xl` for modals.
- Spacing follows the harmonic 4px scale in `ui-context.md`: use flex/grid `gap-*` instead of `space-y-*` / `space-x-*`, and reserve fractional `.5` utilities for optical icon nudges (`mt-0.5`).
- Never substitute a raw value for a missing token; add the token first.
- Vendor components are styled through `components/kit/*`, never edited.
- `cn()` comes from the `cn` package — imported directly in `components/ui/*` and `components/kit/*`, and re-exported by `lib/utils.ts` for everything else. Do not reintroduce `clsx` or `tailwind-merge`; two merge engines can disagree about which vendor class a wrapper is overriding.
- Closed overlay panels use `inert`, not just `aria-hidden` + `pointer-events-none`, so offscreen controls stay out of the tab order.

## API Routes

- Validate and parse request input before any logic runs.
- Enforce auth and project ownership checks before any mutation.
- Return consistent, predictable response shapes.
- Keep route handlers thin — push complexity into shared modules or background tasks.

## Data and Storage

- Project metadata and relationships belong in PostgreSQL via Prisma.
- Canvas snapshots and generated specs belong in Vercel Blob; Prisma stores only the blob URL reference.
- Do not store large generated content directly in the database.
- Task run records are first-class relational data — treat ownership and run IDs as verified before any token issuance.

## File Organization

- `lib/` — shared infrastructure: Prisma client, auth helpers, utilities.
- `trigger/` — all durable background tasks and AI workflows.
- `components/` — UI composition only; no business logic.
- `components/kit/` — project-owned wrappers over `components/ui/` that apply the design spec. Only this directory imports the wrapped `components/ui/` primitives.
- `app/api/` — route handlers for auth, triggering, and persistence.
- Name files after the responsibility they contain, not the technology.
