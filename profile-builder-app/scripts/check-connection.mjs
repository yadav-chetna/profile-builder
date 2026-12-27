// Development tool: checks that the frontend reaches the backend, and that the
// backend reaches the database. Run it with `npm run check:connection`.
import { realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DEFAULT_FRONTEND_URL = "http://localhost:3000";

// Longer than the frontend's own timeout for the backend, with room for the
// development server to compile the route on its first request.
const TIMEOUT_MS = 20_000;

/**
 * @param {string} frontendUrl
 * @returns {Promise<{ ok: boolean, message: string }>}
 */
export async function checkConnection(frontendUrl) {
  let health;
  try {
    const response = await fetch(new URL("/api/health", frontendUrl), {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    health = await response.json();
  } catch {
    health = undefined;
  }

  if (health?.frontend !== "up") {
    return {
      ok: false,
      message: `FAILED: cannot reach the frontend at ${frontendUrl}. Is this site running there?`,
    };
  }
  if (health.backend !== "up") {
    return {
      ok: false,
      message:
        "FAILED: the frontend is running, but it cannot reach the backend. " +
        "The database was not checked, because only the backend can reach it.",
    };
  }
  if (health.database !== "up") {
    return {
      ok: false,
      message: "FAILED: the frontend and backend are running, but the backend cannot reach the database.",
    };
  }
  return {
    ok: true,
    message: "OK: the frontend reaches the backend, and the backend reaches the database.",
  };
}

// Only when run as a command, not when a test imports this file. realpathSync
// matters if the project is opened through a symlink: without it, this would
// do nothing and look like a pass.
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  const { ok, message } = await checkConnection(process.env.FRONTEND_URL || DEFAULT_FRONTEND_URL);
  if (ok) {
    console.log(message);
  } else {
    console.error(message);
    process.exitCode = 1;
  }
}
