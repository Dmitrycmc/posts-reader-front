# Posts Reader

A Next.js (App Router, TypeScript) site that reads posts and comments from [JSONPlaceholder](https://jsonplaceholder.typicode.com/).

**Live demo:** https://posts-reader-front.vercel.app/

Original assignment: [SPEC-EN.md](SPEC-EN.md) (English), [SPEC-RU.md](SPEC-RU.md) (Russian).

## Run locally

Requires Node.js `>=22`. The package manager is pnpm, its version is pinned in `package.json`.

```bash
corepack enable
pnpm install
pnpm dev
```

Open http://localhost:3000.

Checks: `pnpm test`, `pnpm lint`, `pnpm typecheck`, `pnpm format`. A pre-commit hook runs all four.

No configuration is needed. The optional `API_BASE_URL` environment variable points the app at another API (default: `https://jsonplaceholder.typicode.com`).

## Run with Docker

```bash
docker build -t posts-reader-front .
docker run --rm -p 3000:3000 posts-reader-front
```

Open http://localhost:3000. To use another API, add `-e API_BASE_URL=...` to `docker run`.

The image is a multi-stage build of the Next.js `standalone` output. It runs as a non-root user, listens on port 3000 and has a healthcheck that requests a static file, so it does not depend on the external API.

## Routing

| URL | Content | Internal route |
| --- | --- | --- |
| `/` | 12 posts with snippets, Show More button (+12) | [`src/app/page.tsx`](src/app/page.tsx) |
| `/post-{id}` | full post text, button to comments | [`src/app/posts/[id]/page.tsx`](src/app/posts/%5Bid%5D/page.tsx) |
| `/post-{id}-comments` | comment form and list | [`src/app/posts/[id]/comments/page.tsx`](src/app/posts/%5Bid%5D/comments/page.tsx) |

The file-system router cannot express `/post-{id}` and `/post-{id}-comments`, so they are mapped onto ordinary App Router pages with [`rewrites()` in `next.config.ts`](next.config.ts#L32-L48).

- Direct access to the internal URLs is closed: `/posts/5` answers 404.
- Invalid and missing ids answer 404. Non-numeric ids (`/post-abc`) do not match the rewrite pattern `:id(\d+)`, [`parsePostId`](src/lib/post-id.ts) rejects `0`, `007` and too large numbers, and ids missing in the API (`101`) are not found there.
- Links are built only by the [`routes`](src/lib/routes.ts) helper. The URL format is defined both there and in `next.config.ts`, keep them in sync.

## Decisions

- **`rewrites`, not `proxy.ts`**: running code on each request is overkill for two static URL patterns.
- **One API layer** ([`src/lib/api/`](src/lib/api/)): all HTTP calls go through it, with a 10 s timeout, a typed `ApiError` and zod validation of responses. Components never call `fetch`. `GET` responses are cached for 60 seconds.
- **Server Actions** for Show More and comment submit.
- **The post is checked before its comments are loaded**: the API answers `[]` with status 200 for comments of a missing post.
- **No optimistic UI** on submit (`useOptimistic`): the user sees the pending state, and the comment appears after the server responds. This is also a personal preference.
- **No `loading.tsx`**: it starts streaming, which sends status 200 before `notFound()` runs, so a missing post would answer 200 with a 404 page. An honest 404 status was chosen over a loading skeleton.
- **UI**: shadcn/ui and Tailwind with a minimal default style.
- **Language**: the assignment does not specify one. The interface is in Russian by default (as the Russian version of the assignment), English is available through the switcher, code and documentation are in English.
- **i18n through a cookie, not a URL prefix**: the URLs are fixed by the assignment. Reading the cookie ([`getLocale`](src/lib/get-locale.ts)) makes all pages dynamic.

## Beyond the assignment

- Author names on the home cards and the post page, from `GET /users`. They are secondary: if the request fails, posts are shown without authors.
- Comments are shown newest first (by largest `id`, the API has no dates), with the form above the list, so a submitted comment appears next to the form.
- Form validation with zod: required fields, email format, length limits, errors under the fields.
- Accessibility: a new comment is announced and focused, focus moves to the first invalid field.
- Error and not-found pages, page titles for posts and comments, back links, responsive layout.
- Comments submitted on the page are kept in `localStorage` ([`saved-comments.ts`](src/lib/saved-comments.ts)) and shown after a reload. They are visible in this browser only, broken records are skipped.
- Breadcrumbs on the post and comments pages ([`Breadcrumbs`](src/components/breadcrumbs.tsx)), a long post title is truncated.
- English interface: RU/EN switcher in the header ([`LocaleSwitcher`](src/components/locale-switcher.tsx)), the language is stored in the `locale` cookie for one year ([`setLocale`](src/app/actions/locale.ts)). URLs do not change, Russian is the default, form validation messages come in the chosen language. The switcher works without JavaScript.
- Security headers, Docker hardening (non-root user, healthcheck), unit tests with Vitest.

## Known limitations

- A submitted comment lives only in this browser's `localStorage`: other people and other devices do not see it, and the server does not store it (JSONPlaceholder does not persist `POST` requests).
- Show More paginates by offset (`_start`, `_limit`). If posts were added or removed upstream between two loads, a post could appear twice or be skipped. JSONPlaceholder data is static, so this does not happen here.
- Any well-formed email is accepted, nothing proves that it belongs to the author. A real service would confirm it with a code or a link, or through sign-in.
- The comment form requires JavaScript. The standard `submitComment.bind(null, postId)` with `useActionState` would also work without it, but in Next 16.5.1 a no-JavaScript `POST` of such a bound action hangs the server at 100% CPU, so the form calls the action through a client function instead. The root cause inside Next.js or React was not investigated.
- There is no Content-Security-Policy header: Next.js needs a separate script setup for it.

## Possible improvements

- End-to-end tests with Playwright and CI with GitHub Actions.
- Keep the Show More state in the URL (`?page=`).
- After Show More, move focus to the new cards and announce them: now keyboard focus is lost.
- `global-error.tsx` for errors in the root layout.
- Loading skeletons and streaming for the post and comments, if they can keep the 404 status of missing posts.
- Dark theme, previous/next post navigation.
- `docker-compose.yml`.
- A shared page container component instead of the repeated `<main>` classes.
