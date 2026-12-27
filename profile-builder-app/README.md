# Profile Builder frontend

The website, built with [Next.js](https://nextjs.org/docs) and TypeScript.

## Run it

Requires Node.js 22.13 or later (not 23) and npm.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Check it

```bash
npm run lint
npm run typecheck
npx playwright install chromium   # first time only
npm run test:e2e
```

The browser tests build the site and start it themselves.

## Learn more

- [Commands, structure and conventions](CLAUDE.md)
- [Navigation](../docs/features/navigation.md), including how to change the site name
- [Architecture](../docs/architecture.md)
