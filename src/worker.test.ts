import { afterEach, describe, expect, it, vi } from "vitest";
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
