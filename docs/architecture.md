# Architecture

**Status:** starting point only. The architecture has not been designed yet; the tech lead will own this document.

## Parts of the system

| Part | Technology | Location | State today |
| --- | --- | --- | --- |
| Frontend | Next.js, TypeScript | `profile-builder-app/` | Starter page only |
| Backend | Python | `profile-builder-server/` | Placeholder only |
| Database | PostgreSQL | Not set up | Planned |

The owner has decided that the MVP includes all three parts. Nothing connects them yet.

## Still to decide

- What the backend and database are responsible for
- Where articles are stored and how they are published. The MVP requirements describe articles as files in the site's code with no database, which was written before the decision to include one.
- Backend web framework, and how the frontend and backend communicate
- How the backend accesses the database and manages schema changes
- Hosting and deployment for each part
- Testing approach
##mergecheck

When one of these is settled, record it in `docs/decisions/` and update this document.
