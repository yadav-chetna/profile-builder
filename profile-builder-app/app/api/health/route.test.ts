import { createServer, type RequestListener, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { GET } from "./route";

// connection() only works inside a running Next.js server.
vi.mock("next/server", () => ({ connection: async () => {} }));

let backend: Server | undefined;

/** Starts a real server in place of the backend and points the route at it. */
async function startBackend(listener: RequestListener) {
  const server = createServer(listener);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  vi.stubEnv("BACKEND_URL", `http://127.0.0.1:${port}`);
  backend = server;
}

function stopBackend() {
  backend?.closeAllConnections();
  backend?.close();
  backend = undefined;
}

function answer(status: number, body: string): RequestListener {
  return (request, response) => {
    response.writeHead(request.url === "/health" ? status : 404);
    response.end(body);
  };
}

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  stopBackend();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

// Each test compares the whole body, so no error details or addresses can slip in.

test("everything is working", async () => {
  await startBackend(answer(200, '{"database":"up"}'));

  const response = await GET();

  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ frontend: "up", backend: "up", database: "up" });
});

test("the database is down", async () => {
  await startBackend(answer(503, '{"database":"down"}'));

  const response = await GET();

  expect(response.status).toBe(503);
  expect(await response.json()).toEqual({ frontend: "up", backend: "up", database: "down" });
});

const backendDown = { frontend: "up", backend: "down", database: "down" };

test("the backend is down", async () => {
  await startBackend(answer(200, '{"database":"up"}'));
  stopBackend();

  const response = await GET();

  expect(response.status).toBe(503);
  expect(await response.json()).toEqual(backendDown);
});

test("a slow backend times out and counts as down", async () => {
  const timeout = AbortSignal.timeout.bind(AbortSignal);
  const spy = vi.spyOn(AbortSignal, "timeout").mockImplementation(() => timeout(50));
  await startBackend(() => {}); // Accepts the request and never answers.

  const response = await GET();

  expect(spy).toHaveBeenCalledWith(5_000);
  expect(response.status).toBe(503);
  expect(await response.json()).toEqual(backendDown);
});

test.each([
  ["the backend fails", 500, "Internal Server Error"],
  ["something else answers at the backend's address", 200, "{}"],
])("%s", async (_name, status, body) => {
  await startBackend(answer(status, body));

  const response = await GET();

  expect(response.status).toBe(503);
  expect(await response.json()).toEqual(backendDown);
});

test("the backend address is not set", async () => {
  vi.stubEnv("BACKEND_URL", undefined);

  const response = await GET();

  expect(response.status).toBe(503);
  expect(await response.json()).toEqual(backendDown);
});
