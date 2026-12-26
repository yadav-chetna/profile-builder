# Backend

Python 3.15 or later, managed with [uv](https://docs.astral.sh/uv/). See `../docs/architecture.md` for how it fits with the frontend and database.

## Status

Only a placeholder that prints a greeting exists. There is no web framework, API or database connection yet.

## Commands

Run these from `profile-builder-server/`:

- `uv sync`: install dependencies
- `uv run profile-builder-server`: run the placeholder

Linting and tests are not set up yet.

## Structure

- `src/profile_builder_server/`: the Python package
- `pyproject.toml`: dependencies and the run command

## Conventions

Not decided yet. Add them here as they are agreed.
