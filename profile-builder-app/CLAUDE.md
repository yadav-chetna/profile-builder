# Frontend

@AGENTS.md

Next.js (App Router) with React and TypeScript. See `../docs/architecture.md` for how it fits with the backend.

## Status

The shared header, footer and "page not found" page are built. See `../docs/features/navigation.md`. Home, About and Articles are placeholders.

`/api/health` reports whether the backend and database can be reached. See `../docs/features/local-setup.md`. No page uses the backend yet.

## Commands

Run these from `profile-builder-app/`:

- `npm install`: install dependencies
- `npm run dev`: start the site at http://localhost:3000
- `npm run build`: production build
- `npm run start`: serve the production build
- `npm run lint`: ESLint with the Next.js rules
- `npm run typecheck`: generate the route types, then check types
- `npm run test`: Vitest tests. They need no running backend.
- `npm run check:connection`: check that the running frontend, backend and database can reach each other. Set `FRONTEND_URL` if the site is not on port 3000.
- `npm run test:e2e`: Playwright browser tests in Chromium and WebKit, the engine Safari uses. Builds the site and serves it on port 3100 by itself.

Before the first browser test run, and after a Playwright upgrade, run `npx playwright install chromium webkit`.

Installing prints peer dependency warnings because some ESLint plugins do not list ESLint 10 yet. This is [expected](https://nextjs.org/docs/app/api-reference/config/eslint).

## Structure

- `app/`: pages, layouts and global styles
- `app/api/`: route handlers, which run on the server
- `components/`: shared components, each with its own CSS Module
- `lib/`: settings and shared code. The site name and menu are in `lib/site.ts`.
- `scripts/`: development commands
- `e2e/`: Playwright tests, ending in `.spec.ts`
- `.env.example`: settings to copy to `.env.local`

## Conventions

- Never write the site name in a page or component. Import it from `lib/site.ts`.
- The root layout provides `<main>`. A page starts with its one `<h1>` and exports its own `title`.
- Prefer Server Components.
- Put a Vitest test next to the file it tests, ending in `.test.ts`.
- The site must build with the backend off.
- Add each new page to the list in `e2e/navigation.spec.ts`, which checks navigation, screen widths and accessibility.
