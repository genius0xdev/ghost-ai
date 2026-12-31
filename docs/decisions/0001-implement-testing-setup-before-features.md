# 0001 — Implement testing setup before feature work

- **Date:** 2026-12-25
- **Status:** Accepted
- **Related:** `context/feature-specs/30-testing-setup.md`

## Context

The repo has no test runner, test config, test files, or CI workflow. The
testing setup spec was appended as `30-testing-setup.md` because feature specs
already occupy 01–29. The next planned feature is `04-project-dialogs`, with
`05`–`29` still ahead (Prisma, APIs, Liveblocks canvas, AI generation, spec
generation).

## Decision

Implement the testing setup now, before `04-project-dialogs`, rather than
deferring it to the end of the roadmap.

- The `30-` prefix is a filename ordering artifact, not an implementation
  order.
- Stand up Vitest + React Testing Library, Playwright, and the GitHub Actions
  CI workflow first.
- Backfill initial tests against existing code (`lib/auth-routes.ts`, editor
  chrome components, auth shell) and E2E auth-redirect smoke tests.
- Every subsequent feature adds colocated tests (`*.test.ts(x)`) and, where
  appropriate, E2E coverage (`e2e/*.spec.ts`) as part of that feature's work.
- After the workflow is scaffolded, configure the Clerk development-instance
  keys (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`) as GitHub
  repository secrets.

## Rationale

- Gives every upcoming feature a place to add tests as it lands, instead of
  retrofitting tests across many features at the end.
- Covers existing code immediately and catches regressions across features
  04–29 early.
- The riskiest upcoming areas (Prisma models, API routes, canvas logic, AI
  workflows) benefit most from incremental test coverage.
- Setting up the infrastructure early is cheap; retrofitting it later is
  expensive.

## Consequences

- Testing infrastructure work happens before `04-project-dialogs`.
- CI (lint, build, unit, E2E) runs on PRs to `dev` and `main` and pushes to
  `dev` from the start of feature work.
- E2E requires the Clerk repo secrets to pass in CI.
- `context/code-standards.md` gains a Testing section and
  `context/progress-tracker.md` records completion once the setup lands.
