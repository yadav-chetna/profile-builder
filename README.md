# Profile Builder

A personal website for publishing articles and showcasing a professional profile.

> Work in progress. More details will be added later.

## Project structure

| Folder | Description |
| --- | --- |
| `profile-builder-app` | Frontend, built with Next.js and TypeScript |
| `profile-builder-server` | Backend, built with Python |

## Getting started

### Frontend

Requires Node.js and npm.

```bash
cd profile-builder-app
npm install
npm run dev
```

Then open http://localhost:3000. For the checks and tests, see [`profile-builder-app/README.md`](profile-builder-app/README.md).

### Backend

Requires Python 3.15 or later and [uv](https://docs.astral.sh/uv/).

```bash
cd profile-builder-server
uv run profile-builder-server
```

The backend is currently a placeholder that prints a greeting.
