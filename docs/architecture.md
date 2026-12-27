# Architecture

**Status:** the base architecture is decided but mostly not built. Today the frontend has the [site navigation](features/navigation.md) and placeholder pages, the backend is a placeholder, and nothing connects them. Everything below is planned unless marked as existing.

## Parts of the system

| Part | Technology | Location | Responsible for | State today |
| --- | --- | --- | --- | --- |
| Articles | Markdown files | `content/articles/` | The master copy of every article and its images | Not created |
| Frontend | Next.js, TypeScript, CSS Modules | `profile-builder-app/` | All pages, and the About text in its own content file | Navigation and placeholder pages |
| Backend | Python, FastAPI | `profile-builder-server/` | The API, article sync and all database access | Placeholder only |
| Database | PostgreSQL | Neon | A synced copy of articles; later, visitor data such as comments | Not set up |

## How they connect

```text
content/articles/ --(sync on release)--> PostgreSQL
                                             |
Visitor --> Next.js pre-built pages <-- REST API (FastAPI)
```

1. Merging an article to `main` starts a release.
2. The release checks the articles and syncs them to the database.
3. The frontend gets articles from the API while its pages are being built.
4. Visitors receive the finished pages.

## Local development

PostgreSQL runs in Docker. The local sync includes drafts, so the owner can preview them in the final layout.

## Testing

| What | Tool | State today |
| --- | --- | --- |
| Backend | pytest | Planned |
| Frontend code | Vitest | Planned |
| Whole pages in a browser | Playwright | Exists |

Planned: GitHub Actions runs them on every pull request.

## Planning for later features

These are not part of the MVP. The design only avoids blocking them.

| Feature | Expected approach |
| --- | --- |
| Comments, likes and dislikes | New endpoints and tables linked to articles, with spam protection and moderation |
| Newsletter | A subscriber table and an email service, with consent and unsubscribe |
| Video | Separate file storage or a video host, not Git or PostgreSQL |

## Decisions

- [0001: Write articles as files and sync them to the database](decisions/0001-articles-as-files-synced-to-database.md)
- [0002: Use FastAPI, SQLAlchemy and a REST API](decisions/0002-backend-and-api.md)
- [0003: Host on Vercel and Neon, release with GitHub Actions](decisions/0003-hosting-and-release.md)

## Still to decide

- The domain name
- When to make the GitHub repo private, and how to keep the `main` branch protected afterwards
