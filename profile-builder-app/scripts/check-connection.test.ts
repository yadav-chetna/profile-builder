import { afterEach, expect, test, vi } from "vitest";
import { checkConnection } from "./check-connection.mjs";

const frontendUrl = "http://localhost:3000";

function frontendAnswers(body: unknown) {
  vi.stubGlobal("fetch", async () => Response.json(body));
}

afterEach(() => {
  vi.unstubAllGlobals();
});

test("passes when every part is up", async () => {
  frontendAnswers({ frontend: "up", backend: "up", database: "up" });

  expect(await checkConnection(frontendUrl)).toMatchObject({ ok: true });
});

test("names the database", async () => {
  frontendAnswers({ frontend: "up", backend: "up", database: "down" });

  const { ok, message } = await checkConnection(frontendUrl);

  expect(ok).toBe(false);
  expect(message).toContain("cannot reach the database");
});

test("names the backend, not the database behind it", async () => {
  frontendAnswers({ frontend: "up", backend: "down", database: "down" });

  const { ok, message } = await checkConnection(frontendUrl);

  expect(ok).toBe(false);
  expect(message).toContain("cannot reach the backend");
});

test("names the frontend when nothing answers", async () => {
  vi.stubGlobal("fetch", async () => {
    throw new TypeError("fetch failed");
  });

  const { ok, message } = await checkConnection(frontendUrl);

  expect(ok).toBe(false);
  expect(message).toContain("cannot reach the frontend");
});

test("names the frontend when something else answers", async () => {
  vi.stubGlobal("fetch", async () => new Response("<h1>Not found</h1>", { status: 404 }));

  const { ok, message } = await checkConnection(frontendUrl);

  expect(ok).toBe(false);
  expect(message).toContain("cannot reach the frontend");
});
