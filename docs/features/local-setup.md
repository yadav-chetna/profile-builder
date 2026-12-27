# Local setup

**Jira:** [PB-10](https://hr26times.atlassian.net/browse/PB-10)

Run the frontend, backend and database together on one computer. Works on macOS and Windows. The commands are the same on both unless a step says otherwise. On Windows, use PowerShell.

## What you need

| Tool | Notes |
| --- | --- |
| Docker Desktop for [macOS](https://docs.docker.com/desktop/setup/install/mac-install/) or [Windows](https://docs.docker.com/desktop/setup/install/windows-install/) | Runs the database. Open it before you start. |
| [uv](https://docs.astral.sh/uv/getting-started/installation/) | Runs the backend. It downloads Python 3.14 by itself; other Python versions can stay installed. |
| [Node.js](https://nodejs.org/) with npm | 22.13 or later, an even-numbered version |

On macOS, if the terminal says `docker: command not found`, run this in the same terminal, then try again:

```bash
export PATH="$HOME/.docker/bin:$PATH"
```

## First-time setup

Start each step from the root of the repo.

### 1. Set the database password

```bash
cd profile-builder-server
cp .env.example .env
```

Then print a random password. On macOS:

```bash
openssl rand -hex 24
```

On Windows, where `openssl` is usually not available:

```powershell
uv run --no-project python -c "import secrets; print(secrets.token_hex(24))"
```

Open `.env` and paste the password as the value of `POSTGRES_PASSWORD`. Use letters and numbers only, because characters such as `$` and `#` have a special meaning in this file.

You do not need to remember it: the database and the backend both read it from `.env`. Git ignores that file. Never put a real password in `.env.example`.

**Do this before step 2.** PostgreSQL keeps the password from its first start. See [Change the password](#change-the-password).

### 2. Start the database and backend

```bash
cd profile-builder-server
docker compose up -d --wait
uv run alembic upgrade head
uv run uvicorn profile_builder_server.main:app --reload
```

The backend keeps running in this terminal, at http://127.0.0.1:8000.

### 3. Start the frontend

In a second terminal:

```bash
cd profile-builder-app
cp .env.example .env.local
npm install
npm run dev
```

The site is at http://localhost:3000. `.env.local` holds the backend's address and no passwords.

### 4. Check the connection

In a third terminal:

```bash
cd profile-builder-app
npm run check:connection
```

It prints `OK` when the frontend reaches the backend and the backend reaches the database. Otherwise it names the first part that cannot be reached and exits with an error.

If the site is on another port, for example 3001, on macOS:

```bash
FRONTEND_URL=http://localhost:3001 npm run check:connection
```

On Windows, where the setting lasts until you close the terminal:

```powershell
$env:FRONTEND_URL = "http://localhost:3001"
npm run check:connection
```

## Stop and start again

Press Ctrl+C in the backend and frontend terminals, then stop the database:

```bash
cd profile-builder-server
docker compose stop
```

To start again, repeat the commands in steps 2 and 3, without the `cp` line. Saved data is still there.

**`docker compose down -v` deletes all local data.** Without `-v`, `down` keeps it.

## If something goes wrong

The connection check only says which part failed. The reason is in that part's own output: the backend terminal for a database problem, and the frontend terminal for a backend problem. For the database's own log, run `docker compose logs database`.

| Problem | Fix |
| --- | --- |
| Port 5432 is already in use | Change `POSTGRES_PORT` in `profile-builder-server/.env` |
| Port 8000 is already in use | Add `--port 8001` to the `uvicorn` command, and set the same port in `BACKEND_URL` in `profile-builder-app/.env.local` |
| Windows: `npm.ps1 cannot be loaded because running scripts is disabled` | Type `npm.cmd` instead of `npm` |
| `password authentication failed` | `.env` no longer matches the database. See below. |

### Change the password

Changing `POSTGRES_PASSWORD` in `.env` does not change an existing database. Either put the old password back, or start with an empty database, which **deletes all local data**:

```bash
cd profile-builder-server
docker compose down -v
```

Then change `.env` and repeat step 2.

## How it works

```text
npm run check:connection --> Next.js /api/health --> FastAPI /health --> PostgreSQL
```

- Backend `GET /health` runs a small query. It returns 200 with `{"database": "up"}`, or 503 with `{"database": "down"}`.
- Frontend `GET /api/health` reports `frontend`, `backend` and `database` as `up` or `down`, with 200 when all are up and 503 otherwise. It runs on each request, and waits up to 5 seconds for the backend.
- `down` means "cannot be reached". When the backend is down, the database is also `down`, because only the backend can reach it.
- Neither answer includes error details or addresses.
- Only this computer can connect to the database. Its data is in a Docker volume, which outlives the container.

## Key files

| File | Purpose |
| --- | --- |
| `profile-builder-server/compose.yaml` | Local PostgreSQL 18 |
| `profile-builder-server/.env.example` | Example database settings |
| `profile-builder-server/src/profile_builder_server/` | `main.py` (app), `settings.py`, `database.py`, `health.py` |
| `profile-builder-server/migrations/` | Database changes. The first one is empty. |
| `profile-builder-app/.env.example` | Example backend address |
| `profile-builder-app/app/api/health/route.ts` | Frontend health check |
| `profile-builder-app/scripts/check-connection.mjs` | Connection check command |

## Known limits

- The connection check is a development tool, not a page for visitors. `/api/health` has no access control, so [PB-11](https://hr26times.atlassian.net/browse/PB-11) must restrict it before the site goes online.
- There are no application tables yet, and no page uses the backend. The site builds and runs without it.
- A database that is frozen rather than stopped, for example with `docker compose pause`, can be reported as a backend failure, because the backend is left waiting for its answer.
- Not tested on Linux.
