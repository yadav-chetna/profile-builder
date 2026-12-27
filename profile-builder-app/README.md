# Profile Builder frontend

The website, built with [Next.js](https://nextjs.org/docs) and TypeScript.

## Run it

Requires Node.js 22.13 or later, an even-numbered version, and npm.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The pages work without the backend. To run the backend and database too, follow [Local setup](../docs/features/local-setup.md).

## Check it

```bash
npm run lint
npm run typecheck
npm run test
npx playwright install chromium webkit   # first time only
npm run test:e2e
```

The browser tests build the site and start it themselves.

## Learn more

- [Commands, structure and conventions](CLAUDE.md)
- [Navigation](../docs/features/navigation.md), including how to change the site name
- [Architecture](../docs/architecture.md)
