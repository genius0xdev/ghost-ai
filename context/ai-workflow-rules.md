# Development Workflow

## Approach

Build this project incrementally using a spec-driven workflow. Context files define what to build, how to build it, and what the current state of progress is. Always implement against these specs — do not infer or invent behavior from scratch.

## Branching

- `dev` is the integration branch and the default base for work. Branch off `dev`, open PRs against `dev`, merge them into `dev`.
- `main` is the release line. It only moves when a completed chapter is promoted from `dev`, so it never contains work in progress.
- `dev` is never behind `main`. When promoting, merge `dev` into `main` and leave both at the same commit.

## Scoping Rules

- Work on one feature unit or subsystem at a time.
- Prefer small, verifiable increments over large speculative changes.
- Do not combine unrelated system boundaries in a single implementation step.

## When To Split Work

Split an implementation step if it combines:

- UI changes and background task changes
- Real-time canvas state and database persistence
- Multiple unrelated API routes
- Behavior that is not clearly defined in the context files

If a change cannot be verified end to end quickly, the scope is too broad — split it.

## Handling Missing Requirements

- Do not invent product behavior that is not defined in the context files.
- If a requirement is ambiguous, resolve it in the relevant context file before implementing.
- If a requirement is missing, add it as an open question in `progress-tracker.md` before continuing.

## Vendor vs Project Components

- `components/ui/*` is generated shadcn output. Treat it like `node_modules`: never edit it. If it needs to look different, wrap it in `components/kit/`.
- Once `components/kit/<name>.tsx` exists, only `components/kit/` may import `@/components/ui/<name>`; everything else imports from `@/components/kit/<name>`. This is enforced by `no-restricted-imports` in `eslint.config.mjs`.
- If a component needs a value that no token provides, add the token to `globals.css` and `ui-context.md` in the same change. Never substitute a raw value (hex, `bg-black/40`, `zinc-*`) for a missing token.
- If a vendor file must be touched anyway, the edit must be token-only, at most a few lines, and recorded in `progress-tracker.md` under Architecture Decisions with the reason.

## Keeping Docs In Sync

Update the relevant context file whenever implementation changes:

- System architecture or boundaries
- Storage model decisions
- Code conventions or standards
- Feature scope

Progress state must reflect the actual state of the implementation, not the intended state.

## Before Moving To The Next Unit

1. The current unit works end to end within its defined scope.
2. No invariant defined in `architecture-context.md` was violated.
3. `progress-tracker.md` reflects the completed work.
