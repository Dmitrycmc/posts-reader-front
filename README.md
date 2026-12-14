# Posts Reader

Original assignment: [SPEC-EN.md](SPEC-EN.md) (English), [SPEC-RU.md](SPEC-RU.md) (Russian).

## Goal

Next.js (latest stable, App Router, TypeScript) site that reads data from https://jsonplaceholder.typicode.com/.

Endpoints used:

- `GET /posts` (with `_start` and `_limit`)
- `GET /posts/{id}`
- `GET /posts/{id}/comments`
- `POST /posts/{id}/comments`
- `GET /users` (author names, beyond the assignment)

## Pages

| URL | Content |
| --- | --- |
| `/` | 12 posts with snippets, Show More button (+12) |
| `/post-{id}` | full post text, button to comments |
| `/post-{id}-comments` | comment list and submit form |

## Custom routing

`/post-{id}` and `/post-{id}-comments` cannot be expressed with the file-system router, so they are mapped onto ordinary App Router pages with rewrites: [`next.config.ts`, `rewrites()`](next.config.ts#L19-L32).

| Public URL | Internal route |
| --- | --- |
| `/post-{id}` | [`src/app/posts/[id]/page.tsx`](src/app/posts/%5Bid%5D/page.tsx) |
| `/post-{id}-comments` | [`src/app/posts/[id]/comments/page.tsx`](src/app/posts/%5Bid%5D/comments/page.tsx) |

The standard file-system URLs are closed: a `beforeFiles` rule sends every direct `/posts/...` request to a nonexistent path, so `/posts/5` answers 404. The rule sees only the incoming URL, so the internal path produced by the public rewrites is not affected.

Links are built only by the [`routes`](src/lib/routes.ts) helper, and the id is validated in code by [`parsePostId`](src/lib/post-id.ts). The URL format is defined both in `next.config.ts` and in `routes.ts`, keep them in sync.

## Decisions

- Next.js `next@latest` (16.x), version pinned in `package.json`.
- Non-standard URLs are built with `rewrites` in `next.config.ts`, see [Custom routing](#custom-routing). `proxy.ts` is not used: it is overkill for two static URL patterns.
- UI: shadcn/ui + Tailwind, default minimal style.
- Structure: `src/` directory.
- There is deliberately no `loading.tsx`: it starts streaming, which sends the 200 status before `notFound()` runs, so a missing post would answer 200 with a 404 page (documented Next.js behavior). An honest 404 status for invalid and missing ids was chosen over a loading skeleton.
- Show More: Server Action.
- Comment submit: no optimistic UI (`useOptimistic`). We want to show the request pending state to the user; also a personal preference. The comment appears after the server responds.
- Package manager: pnpm (via corepack in Dockerfile), Node LTS.
- Language: the assignment does not specify one. UI is Russian by default (the assignment is in Russian); code, comments, identifiers and the final README are English.
- Delivery: public GitHub repository `posts-reader-front`, plus a live demo on Vercel (link in the README) in addition to Docker.
- Snippet length ~100 chars; form fields `name`, `email`, `body`.

## Beyond the assignment

- Post author names on the home cards and the post page, from `GET /users`. They are secondary: if the request fails, posts are shown without authors. Only `id` and `name` are kept from the user profile.
- Comments are shown newest first, with the form above the list, so a submitted comment appears next to the form. The API has no dates, so "newest" means the largest `id`.
- Back links on the post and comments pages, and icons on the navigation buttons. Back links point to a fixed page, not to the browser history, so they also work on a direct visit.

## Priorities

### Must

- [x] Latest Next.js, App Router, TypeScript strict
- [x] Routing `/post-{id}` and `/post-{id}-comments` via rewrites
- [x] `routes.ts` link helper, no hand-written paths in components
- [x] Home: 12 posts, short snippets
- [x] Show More: loads next 12; hidden after the last batch (100 posts total); double-click guard
- [x] Post page: full text, button to comments
- [ ] Comments page: list and form (name, email, body)
- [ ] New comment is visible right after submit (jsonplaceholder does not persist it)
- [x] 404 for invalid ids (`0`, `101`, `abc`, `007`)
- [x] Error and not-found states (`error.tsx`, `not-found.tsx`); no `loading.tsx`, see Decisions
- [ ] Dockerfile: multi-stage, `output: 'standalone'`, one-command run
- [ ] README with run instructions and decisions, `.dockerignore`, `.gitignore`

### Should

- [ ] Responsive UI
- [ ] Form validation (zod): trim, email, length limits, errors under fields
- [ ] Server Action for submit with a visible pending state (spinner, disabled form); no optimistic UI
- [x] zod validation of API responses
- [x] Fetch wrapper: timeout, `ApiError`, `API_BASE_URL` read from a single env file
- [ ] Security headers in `next.config.ts`
- [x] Internal `/posts/5` returns 404 or redirects to `/post-5`
- [x] Check post exists before fetching comments (API returns `[]` with 200 for missing posts)
- [ ] `generateMetadata` for post and comments pages
- [x] Clear network error messages
- [ ] Accessibility: `aria-live` for new comment, focus management, keyboard
- [ ] Docker: non-root user, healthcheck, `HOSTNAME=0.0.0.0`
- [x] ESLint and Prettier
- [x] Explicit `revalidate` for fetch

### Nice

- [ ] Vitest: `routes.ts`, API layer, validation
- [ ] Playwright e2e: routing, Show More, comment submit
- [ ] GitHub Actions CI (lint, typecheck, test, docker build)
- [ ] Show More state in URL (`?page=`) so "back" keeps the list
- [ ] Submitted comments saved in localStorage and merged into GET
- [ ] `docker-compose.yml`
- [ ] Skeleton loading (costs the 404 status of missing posts, see Decisions)
- [ ] English UI with localization (i18n) and a language switcher; Russian stays the default
- [ ] Dark theme
- [ ] Breadcrumbs
- [ ] Previous/next post navigation
- [ ] Streaming via Suspense with separate boundaries for post and comments

## Risks and edge cases

- POST is not persisted (fake id 501); the comment is gone after reload.
- Docker build without network fails if pages are statically generated: use dynamic rendering or try/catch.
- Last batch of posts is incomplete (96 + 4).
- Known limitation: Show More paginates by offset (`_start`, `_limit`). If posts were added or removed upstream between two loads, a post could appear twice or be skipped. jsonplaceholder data is static, so this does not happen here; a fix would need cursor pagination (not supported by the API) or an offset counter plus deduplication by `id`.
- Known limitation: any well-formed email is accepted, nothing proves that it belongs to the author. A real service should confirm it, either with a code or a confirmation link sent to that address, or through sign-in with an equivalent email check.
- Known limitation: the comment form requires JavaScript. The standard `submitComment.bind(null, postId)` with `useActionState` would also work without it, but in Next 16.5.1 a no-JavaScript POST of such a bound action hangs the server at 100% CPU, so the form calls the action through a client function instead. The root cause inside Next/React was not investigated.
- Double form submit and double Show More click.
- Non-standard ids like `/post-007`.
- Docker: `public` and `.next/static` must be copied into the runner stage.

## Work plan

1. Scaffold: Next, TS strict, UI library, `Post` and `Comment` types
2. API layer `src/lib/api/` with error handling
3. Routing (rewrites) and `routes.ts`
4. Home and Show More
5. Post page
6. Comments page and form
7. error, not-found, metadata
8. Dockerfile and build check
9. Should and Nice as time allows
10. Final README, clean check (`docker build && docker run`)
