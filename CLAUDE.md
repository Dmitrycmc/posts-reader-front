# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Status

Scaffolded with Next.js (PLAN.md item 1 done); app code is built item by item per PLAN.md. Docs: `README.md` (working brief with decisions and priorities), `SPEC-RU.md` / `SPEC-EN.md` (the original assignment). `README.md` is the source of truth for scope and decisions; read it first.

## Commands

- build: `pnpm build` (`next build` also typechecks)
- dev: `pnpm dev`
- test: `pnpm test` (`vitest run`); single file: `pnpm test src/utils/next-id.test.ts`
- lint: `pnpm lint` (`eslint`)
- typecheck: `pnpm typecheck` (`tsc --noEmit`)
- format: `pnpm format` (`prettier --check .`)
- format fix: `pnpm format:fix` (`prettier --write .`)
- test, typecheck and format are created by PLAN.md item 2 (by agreement, red state of that item is "no test script yet").

## Architecture (planned, see README.md)

Next.js (latest, App Router, TypeScript strict) site over https://jsonplaceholder.typicode.com/: `/`, `/post-{id}`, `/post-{id}-comments`.

- **Non-standard URLs via `rewrites` in `next.config.ts`**, not `proxy.ts` (overkill here). `/post-:id(\d+)` maps to `/posts/:id`, `/post-:id(\d+)-comments` maps to `/posts/:id/comments`. Real routes live in `src/app/posts/[id]/...`. UI links must come only from the `routes.ts` helper, never hand-written paths.
- `src/` directory layout. All HTTP calls live in one API layer (`src/lib/api/`); components never call `fetch` or parse responses. API base URL comes from a single env file.
- Show More and comment submit are Server Actions. Comment submit shows a pending state; deliberately **no optimistic UI** (`useOptimistic`).
- jsonplaceholder does not persist POSTs (fake id 501) and returns `[]` with 200 for comments of nonexistent posts, so the post must be checked to exist before fetching comments. Non-canonical ids (`0`, `abc`, `007`, above `Number.MAX_SAFE_INTEGER`) are rejected by `parsePostId` and must 404; ids that do not exist upstream (e.g. `101`) 404 because `getPost` returns null (the API answers 404).
- UI: shadcn/ui + Tailwind. Interface language is Russian by default; English with i18n and a switcher is a Nice item.
- Docker: multi-stage, `output: 'standalone'`, copy `public` and `.next/static` into the runner, non-root user, `HOSTNAME=0.0.0.0`. The build must not fail when the API is unreachable (avoid static generation of API-backed pages).
- Package manager is pnpm (via corepack in Docker).

## Conventions

- Code, comments, identifiers, commits and the final README are in English.
- Commit messages start with a verb: `Create ...`, `Implement ...`, `Update ...`, `Redesign ...` (e.g. `Create project structure`).
- A husky `pre-commit` hook (`.husky/pre-commit`) runs `pnpm format && pnpm lint && pnpm typecheck && pnpm test`. It only checks, it does not fix: run `pnpm format:fix` and re-stage yourself. Do not bypass it with `--no-verify`.
