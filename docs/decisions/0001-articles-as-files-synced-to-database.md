# 0001: Write articles as files and sync them to the database

**Status:** Accepted, not built yet
**Date:** 2026-12-26

## Context

The MVP requirements describe articles as files in the repo with no database. The owner later decided that the MVP includes a Python backend and PostgreSQL, and wants to add comments, likes and dislikes, a newsletter and video later.

## Decision

- Articles are Markdown files in `content/articles/`. **The files are the master copy.**
- Each release checks the files and syncs them to PostgreSQL. A missing title or date stops the release.
- The backend serves articles from the database.
- The sync updates articles in place, matched by their permanent address. A deleted file marks the article as removed rather than deleting its row.
- Drafts are kept in Git and marked as drafts in the file. The production sync leaves them out, so the live database never holds them. The local sync includes them for preview.
- An article that goes back to being a draft is treated as removed.
- The About page text stays in a frontend content file and is not synced.

## Options considered

| Option | Why not |
| --- | --- |
| Web editor that saves to the database | Adds login, security, an editor and image uploads to the MVP |
| Files only, with no database | Simplest, but gives the backend no role in the MVP |

## Consequences

- Publishing needs no login or editor.
- Updating in place means future comments and likes stay attached to their article.
- Articles exist in two places. Never edit them in the database; the next sync overwrites it.
- Article changes are undone in Git, then released again.
- **Drafts are publicly readable while the GitHub repo is public.** The owner plans to make it private later.
