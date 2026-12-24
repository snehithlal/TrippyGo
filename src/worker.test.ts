import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import worker from "../worker/index";

const env = {
  ASSETS: { fetch: async () => new Response("asset") },
};
const site = "https://trippygo.example.workers.dev";
const login = (password: string, origin = site) =>
  worker.fetch(
    new Request(`${site}/api/auth/login`, {
      method: "POST",
      headers: { Origin: origin, "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    }),
    env,
  );

describe("Cloudflare worker", () => {
  // Build machines may have real settings in their environment; ignore them.
  beforeEach(() => {
    for (const name of [
      "ADMIN_PASSWORD",
      "SESSION_SECRET",
      "ALLOWED_ORIGIN",
      "GITHUB_OWNER",
      "GITHUB_REPO",
      "GITHUB_BRANCH",
      "GITHUB_TOKEN",
    ])
      vi.stubEnv(name, "");
  });
  afterEach(() => vi.unstubAllEnvs());

  const configure = () => {
    vi.stubEnv("ADMIN_PASSWORD", "test-password");
    vi.stubEnv("SESSION_SECRET", "test-secret");
  };

  it("serves non-API paths from static assets", async () => {
    const response = await worker.fetch(new Request(`${site}/packages`), env);
    expect(await response.text()).toBe("asset");
  });

  it("signs in from its own origin and keeps the session", async () => {
    configure();
    const response = await login("test-password");
    expect(response.status).toBe(200);
    const cookie = response.headers.get("Set-Cookie")!;
    expect(cookie).toContain("SameSite=Strict");
    const session = await worker.fetch(
      new Request(`${site}/api/auth/session`, {
        headers: { Cookie: cookie.split(";")[0] },
      }),
      env,
    );
    expect(await session.json()).toEqual({ data: true });
  });

  it("answers probe paths with 404 and leaves real routes alone", async () => {
    const get = async (path: string) =>
      (await worker.fetch(new Request(`${site}${path}`), env)).status;
    for (const path of [
      "/.env",
      "/.git/config",
      "/.ssh/id_rsa",
      "/.aws/credentials",
      "/wp-login.php",
      "/blog/wp-admin/",
      "/backup.sql",
      "/wrangler.jsonc",
    ])
      expect(await get(path), path).toBe(404);
    for (const path of [
      "/",
      "/packages/nature",
      "/admin",
      "/robots.txt",
      "/sitemap.xml",
      "/version.json",
      "/theme.js",
      "/.well-known/security.txt",
      "/images/hero-bg.webp",
    ])
      expect(await get(path), path).toBe(200);
  });

  it("refuses oversized sign-in requests", async () => {
    configure();
    expect((await login("x".repeat(20_000))).status).toBe(413);
  });

  it("hides internal error details", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const response = await login("test-password");
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      error: "Something went wrong. Please try again.",
    });
    configure();
    const malformed = await worker.fetch(
      new Request(`${site}/api/packages/%E0%A4%A`),
      env,
    );
    expect(malformed.status).toBe(400);
  });

  it("does not trust localhost on the hosted site", async () => {
    configure();
    const response = await login("test-password", "http://localhost:5173");
    expect(response.status).toBe(403);
  });

  it("stops repeated sign-in attempts", async () => {
    configure();
    let attempts = 0;
    const limiter = { limit: async () => ({ success: ++attempts <= 2 }) };
    const attempt = () =>
      worker.fetch(
        new Request(`${site}/api/auth/login`, {
          method: "POST",
          headers: { Origin: site },
          body: JSON.stringify({ password: "guess" }),
        }),
        { ...env, LOGIN_LIMITER: limiter },
      );
    expect((await attempt()).status).toBe(401);
    expect((await attempt()).status).toBe(401);
    const blocked = await attempt();
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("Retry-After")).toBe("60");
  });

  it("rejects a wrong password and a foreign origin", async () => {
    configure();
    expect((await login("wrong")).status).toBe(401);
    expect((await login("test-password", "https://evil.test")).status).toBe(
      403,
    );
  });
});
