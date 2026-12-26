# 0002: Use FastAPI, SQLAlchemy and a REST API

**Status:** Accepted, not built yet
**Date:** 2026-12-26

## Context

The backend needs a web framework, database access, and a way to talk to the Next.js frontend.

## Decision

- **Language:** Python 3.14. The project currently requires 3.15, which Vercel [does not support](https://vercel.com/docs/functions/runtimes/python) (see [0003](0003-hosting-and-release.md)).
- **Framework:** FastAPI.
- **Database access:** SQLAlchemy, with Alembic for schema changes.
- **Communication:** REST with JSON. Only the Next.js server calls the backend; browsers do not.
- **Types:** the frontend's TypeScript types are generated from the API's OpenAPI description.
- **Ownership:** only the backend connects to the database.

## Options considered

| Option | Why not |
| --- | --- |
| Django | Its admin and login features are not needed for the MVP |
| Next.js reading the database directly | Splits database access across two codebases |
| GraphQL | More setup than a few simple endpoints justify |

## Consequences

- A change to the API can be caught by type checks in the frontend.
- Later features that visitors write to, such as comments, go through the Next.js server.
- Moving to Python 3.14 means changing the backend's version files.
