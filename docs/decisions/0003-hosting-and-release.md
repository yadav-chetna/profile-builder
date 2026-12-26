# 0003: Host on Vercel and Neon, release with GitHub Actions

**Status:** Accepted, not built yet
**Date:** 2026-12-26

## Context

The target cost is $0 a month, excluding the domain. The owner confirmed that the site will not be used for paid work. PB-5 needs a repeatable deployment and a way to restore the previous version.

## Decision

- **Frontend and backend:** two Vercel projects on the Hobby plan, both from this repo.
- **Database:** PostgreSQL on Neon's Free plan.
- **Pages:** built during the release, so visitors do not wait for the backend or database.
- **Release:** GitHub Actions runs these steps in order after a merge to `main`, and stops if one fails:
  1. Run the tests and check the articles.
  2. Apply database schema changes.
  3. Sync the articles.
  4. Release the backend.
  5. Build and release the frontend.
- Vercel's own automatic production deployment is turned off, so the order is kept.

## Options considered

| Option | Why not |
| --- | --- |
| Backend on Render's free plan | Sleeps after 15 minutes and takes about a minute to wake |
| Backend on a paid Render plan | Costs money |
| Render's free PostgreSQL | [Expires after 30 days](https://render.com/docs/free) |

## Consequences

- Vercel Hobby is for [non-commercial personal use only](https://vercel.com/docs/limits/fair-use-guidelines). Review the plan if the site starts to earn money.
- Vercel Hobby can [restore only the immediately previous version](https://vercel.com/docs/instant-rollback). This does not undo database changes, so schema changes must keep working with the previous version of the code.
- Neon Free includes [1 GB of storage and a monthly compute allowance](https://neon.com/pricing). If the allowance runs out, the database pauses: published pages stay up, but releases fail.
- Video files need separate storage or a video host, which may end the $0 budget.
