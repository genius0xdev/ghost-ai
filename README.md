# Ghost AI

A real-time collaborative system design workspace. Describe a system in plain English, let an AI agent map it onto a shared canvas, refine the architecture with collaborators, and generate a technical spec from the resulting graph.

## Stack

Next.js 16 (App Router) + TypeScript, Tailwind CSS v4 with shadcn/ui primitives. Clerk, Prisma/PostgreSQL, Liveblocks + React Flow, Trigger.dev, and Vercel Blob are introduced in later chapters — see `context/architecture-context.md`.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Project structure

| Path              | Purpose                                                     |
| ----------------- | ----------------------------------------------------------- |
| `app/`            | Routes, layout, global theme tokens (`globals.css`)          |
| `components/ui/`  | Pristine shadcn vendor output — never edited                 |
| `components/kit/` | Project wrappers that own the design spec                    |
| `components/editor/` | Editor chrome: navbar, project sidebar                    |
| `lib/`            | Shared infrastructure and utilities                          |

## Documentation

`context/` is the source of truth for how this project is built and why:

- `project-overview.md` — product definition, goals, scope
- `architecture-context.md` — stack, boundaries, storage model
- `ui-context.md` — theme, tokens, canvas design, component layers
- `code-standards.md` — implementation conventions
- `ai-workflow-rules.md` — delivery workflow and scope rules
- `progress-tracker.md` — current phase, decisions, and next steps
