# Backend

Python 3.14 with FastAPI, SQLAlchemy and Alembic, managed with [uv](https://docs.astral.sh/uv/). See `../docs/architecture.md` for how it fits with the frontend and database.

## Status

The app has a database connection and one endpoint, `GET /health`. There are no application tables or article endpoints yet. See `../docs/features/local-setup.md` for first-time setup.

## Commands

Run these from `profile-builder-server/`:

- `uv sync`: install dependencies
- `docker compose up -d --wait`: start the local database. Needs `.env`.
- `docker compose stop`: stop it and keep the data
- `uv run alembic upgrade head`: apply database changes
- `uv run alembic revision -m "What changes"`: add a database change
- `uv run uvicorn profile_builder_server.main:app --reload`: start the backend at http://127.0.0.1:8000
- `uv run pytest`: tests. They need no database.

Linting is not set up yet.

## Structure

- `src/profile_builder_server/`: the Python package
  - `main.py`: the FastAPI app
  - `settings.py`: settings, read from `.env` or environment variables
  - `database.py`: the shared database connection
  - `health.py`: the health check
- `migrations/`: Alembic database changes
- `tests/`: pytest tests
- `compose.yaml`: local PostgreSQL
- `.env.example`: settings to copy to `.env`

## Conventions

- Get the database engine with `Depends(get_engine)`, so tests can replace it.
- Never put error details, addresses or settings in a response. Log them instead.
