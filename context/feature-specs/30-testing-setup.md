# 30 — Testing Setup

Add unit, component, and end-to-end testing plus CI to a new or existing version of the project, including backfilling a repo where testing is missing or only partially configured.

## Objective

Make automated verification part of the normal workflow:

- unit/component tests for pure logic and client components
- Playwright E2E smoke tests for routed app flows
- a CI workflow that runs lint, build, unit tests, and E2E on every PR

If the repo already has some pieces, fill only the gaps. Do not install a second test runner, overwrite existing configs, or delete existing tests. If an incompatible runner exists (e.g. Jest), stop and confirm migration before replacing it.

## Tech Stack

- Vitest (unit/component runner, jsdom environment)
- `@testing-library/react`, `@testing-library/dom`, `@testing-library/user-event`, `@testing-library/jest-dom`
- `@vitejs/plugin-react`, `vite-tsconfig-paths`
- `@playwright/test` (E2E, Chromium only)
- GitHub Actions (CI)

Use the project’s existing package manager. This repo uses npm.

## Commands

- Install: `npm ci`
- Dev: `npm run dev`
- Lint: `npm run lint`
- Build: `npm run build`
- Unit tests (CI-safe): `npm run test` → `vitest run`
- Unit tests (watch): `npm run test:watch` → `vitest`
- E2E: `npm run test:e2e` → `playwright test`
- Optional coverage: `npm run test:coverage` → `vitest run --coverage`
- Local browser install: `npx playwright install --with-deps chromium`

## Project Structure

- `lib/**/*.test.ts` — unit tests for shared helpers
- `components/**/*.test.tsx` — component tests (client components only)
- `e2e/**/*.spec.ts` — Playwright specs
- `vitest.config.mts` — Vitest config at repo root
- `vitest.setup.ts` — jest-dom matchers + RTL cleanup
- `playwright.config.ts` — Playwright config at repo root
- `.github/workflows/ci.yml` — CI workflow
- `test-results/`, `playwright-report/` — generated artifacts (gitignored)

## Implementation

### 1. Vitest + React Testing Library

Install dev dependencies:

`vitest`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`, `@testing-library/dom`, `@testing-library/user-event`, `@testing-library/jest-dom`, `vite-tsconfig-paths`.

`vitest.config.mts`:

- plugins: `tsconfigPaths()`, `react()`
- `test.environment: "jsdom"`
- `test.globals: true`
- `test.setupFiles: ["./vitest.setup.ts"]`
- exclude `node_modules/`, `.next/`, `e2e/`

`vitest.setup.ts`:

- import `@testing-library/jest-dom/vitest`
- run RTL cleanup after each test

### 2. Playwright E2E

Install `@playwright/test` and Chromium.

`playwright.config.ts`:

- `testDir: "./e2e"`
- `baseURL: "http://localhost:3000"`
- Chromium project only
- `webServer`: production build and start (`npm run build && npm run start`), `reuseExistingServer: !process.env.CI`
- trace on first retry, HTML reporter
- Clerk env vars must be available at build and runtime

E2E specs are named `*.spec.ts` under `e2e/`. Async Server Components and `proxy.ts` are verified here, not in Vitest.

Initial smoke tests (unauthenticated):

- `/` redirects to `/sign-in`
- `/editor` redirects to `/sign-in` and preserves the return URL

Authenticated E2E flows are out of scope for this setup spec.

### 3. Initial tests

Backfill tests against existing code where it is testable:

- `lib/auth-routes.test.ts`: defaults/env overrides, path normalization, public routes, nested Clerk flows, prefix safety (`/sign-in-evil` is not public)
- `components/editor/editor-navbar.test.tsx`: toggle callback and icon swap
- `components/editor/project-sidebar.test.tsx`: closed panel is `inert`, scrim and `Escape` close it, tabs render
- `components/auth/auth-shell.test.tsx`: brand/copy and form wrapper render

Mock Clerk hooks/components and `next/navigation` in component tests. Mock at module boundaries only; do not add test-only branches to app code.

### 4. CI

Create `.github/workflows/ci.yml`:

- trigger on `pull_request` to `dev` and `main`, and `push` to `dev`
- cancel superseded runs with `concurrency`
- Node 20 with npm cache; `npm ci`
- jobs:
  - lint + build: `npm run lint`, `npm run build`
  - unit: `npm run test`
  - e2e: install Chromium with deps, `npm run test:e2e` using Clerk repo secrets, upload `playwright-report/` on failure

The CI workflow reads `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` from GitHub repository secrets. Configure the Clerk development-instance keys as repository secrets after the workflow is scaffolded.

### 5. Housekeeping

- Add `test-results/`, `playwright-report/`, `playwright/.cache/` to `.gitignore`.
- Add a Testing section to `context/code-standards.md` describing stack, naming, test locations, mocking conventions, E2E-only concerns, and the Clerk env requirement.
- Update `context/progress-tracker.md` after setup.

## Code Style

```tsx
import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EditorNavbar } from "./editor-navbar";

test("toggles the sidebar", async () => {
  const onToggleSidebar = vi.fn();
  render(<EditorNavbar isSidebarOpen={false} onToggleSidebar={onToggleSidebar} />);
  await userEvent.click(screen.getByRole("button", { name: /sidebar/i }));
  expect(onToggleSidebar).toHaveBeenCalledOnce();
});
```

- Test files colocated as `*.test.ts(x)`; E2E as `e2e/*.spec.ts`.
- Test behavior and contracts, not implementation details or class strings.
- Prefer accessible queries (`getByRole`, `getByLabelText`).
- Keep tests independent and deterministic; no real network calls in unit tests.

## Testing Strategy

- **Unit**: exported helpers and pure logic (e.g. `lib/auth-routes.ts`).
- **Component**: synchronous client components with jsdom + RTL.
- **E2E**: routing, auth protection, and full-page flows; async Server Components are covered only by Playwright.
- No minimum coverage percentage is enforced in this setup; coverage tooling is available for local use.
- Before considering the setup done, run `npm run lint`, `npm run test`, and `npm run build`; run E2E locally against the dev/prod server or in CI.

## Boundaries

- **Always**: use npm if lockfile exists; keep existing tests; run `lint`, `test`, and `build` before claiming completion; update `context/progress-tracker.md`.
- **Ask first**: adding a second test runner, migrating an existing runner, changing CI secrets, adding authenticated E2E helpers, or altering app code to make it testable.
- **Never**: commit secrets or `.env.local`; delete or skip failing tests to make CI pass; modify `components/ui/**` vendor primitives for tests; write tests that depend on live Clerk/Blob/DB services in unit tests.

## Check When Done

- `package.json` exposes `test`, `test:watch`, and `test:e2e`.
- `vitest.config.mts` and `vitest.setup.ts` exist and `npm run test` passes.
- `playwright.config.ts` and `e2e/auth.spec.ts` exist and `npm run test:e2e` passes with valid Clerk keys.
- `.github/workflows/ci.yml` runs lint, build, unit tests, and E2E.
- Clerk development-instance keys are configured as GitHub repository secrets.
- Generated test artifacts are gitignored.
- Testing conventions are documented in `context/code-standards.md` and recorded in `context/progress-tracker.md`.
