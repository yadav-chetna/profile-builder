import { connection } from "next/server";

type Status = "up" | "down";

// Longer than the backend's own database connection timeout, so a database that
// does not accept connections is reported as the database's failure.
const BACKEND_TIMEOUT_MS = 5_000;

export async function GET() {
  // Keeps this out of the build: it must run on each request.
  await connection();

  const health = { frontend: "up", ...(await checkBackend()) };
  const allUp = Object.values(health).every((status) => status === "up");

  return Response.json(health, { status: allUp ? 200 : 503 });
}

/** "down" means it could not be reached, so a stopped backend hides the database too. */
async function checkBackend(): Promise<{ backend: Status; database: Status }> {
  try {
    const response = await fetch(new URL("/health", process.env.BACKEND_URL), {
      cache: "no-store",
      signal: AbortSignal.timeout(BACKEND_TIMEOUT_MS),
    });
    const { database } = await response.json();

    if (response.status === 200 && database === "up") {
      return { backend: "up", database: "up" };
    }
    if (response.status === 503 && database === "down") {
      return { backend: "up", database: "down" };
    }
    console.error(`Backend check failed: unexpected answer, status ${response.status}`);
  } catch (error) {
    // The reason goes to the server's own log, never into the response.
    console.error("Backend check failed:", error);
  }
  return { backend: "down", database: "down" };
}
