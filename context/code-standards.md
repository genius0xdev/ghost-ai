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

## Testing

- **Stack**: Vitest (`jsdom`) with React Testing Library for unit/component tests; Playwright (Chromium only) for E2E; GitHub Actions runs lint, build, unit, and E2E on PRs/pushes.
- **Locations and naming**: colocate unit tests as `lib/**/*.test.ts` and component tests as `components/**/*.test.tsx`; E2E specs live in `e2e/**/*.spec.ts`. Test only synchronous client components in Vitest.
- **Commands**: `npm run test` (CI-safe), `npm run test:watch`, `npm run test:coverage`, and `npm run test:e2e`.
- **Behavior over implementation**: assert observable behavior and contracts with accessible queries (`getByRole`, `getByLabelText`), not class strings or internal call sequences. Keep tests independent and deterministic; no real network calls in unit tests.
- **Mocking**: mock only at module boundaries (`@clerk/nextjs`, `next/navigation` where imported). Never add test-only branches to app code or modify `components/ui/**` for tests.
- **E2E-only concerns**: async Server Components, `proxy.ts` route protection, and full-page auth redirects are verified in Playwright, not Vitest. Authenticated E2E flows are out of scope for now.
- **Clerk env requirement**: E2E runs a production build/start and needs `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` at build and runtime. Next loads `.env.local` locally; CI reads repository secrets. Never commit secrets or `.env.local`.
- **Coverage**: available via `npm run test:coverage`; no minimum coverage percentage is enforced.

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
