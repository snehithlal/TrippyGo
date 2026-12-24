import handler, {
  type ApiRequest,
  type ApiResponse,
} from "../serverless/contentHandler";
import { isScannerPath, securityHeaders } from "./security";

// Cloudflare Worker entry. Static files are served by Cloudflare directly; only
// /api/* and probe paths (see wrangler.jsonc) reach this code.
type Env = {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  LOGIN_LIMITER?: {
    limit: (options: { key: string }) => Promise<{ success: boolean }>;
  };
};

const MAX_BODY_CHARS = 4_500_000;

const toResponse = () => {
  const headers = new Headers({
    ...securityHeaders,
    "Cache-Control": "no-store",
  });
  let status = 200;
  let body: string | null = null;
  const res = {
    setHeader: (name: string, value: string) => headers.set(name, value),
    status: (code: number) => {
      status = code;
      return res;
    },
    json: (value: unknown) => {
      headers.set("Content-Type", "application/json; charset=utf-8");
      body = JSON.stringify(value);
      return res;
    },
    end: () => res,
  };
  return {
    res: res as unknown as ApiResponse,
    build: () => new Response(body, { status, headers }),
  };
};

const readDeployedCommit = async (env: Env, origin: string) => {
  const response = await env.ASSETS.fetch(
    new Request(`${origin}/version.json`),
  );
  const data = (await response.json().catch(() => ({}))) as {
    commit?: string;
  };
  return data.commit;
};

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== "/api" && !url.pathname.startsWith("/api/")) {
      if (isScannerPath(url.pathname))
        return new Response("Not found", {
          status: 404,
          headers: securityHeaders,
        });
      return env.ASSETS.fetch(request);
    }

    // Slow down password guessing: a few attempts a minute for each address.
    if (url.pathname === "/api/auth/login" && request.method === "POST") {
      const key = request.headers.get("CF-Connecting-IP") ?? "unknown";
      const limit = await env.LOGIN_LIMITER?.limit({ key });
      if (limit && !limit.success)
        return Response.json(
          { error: "Too many attempts. Wait a minute and try again." },
          { status: 429, headers: { "Retry-After": "60" } },
        );
    }

    let body: unknown;
    if (request.method === "POST" || request.method === "PUT") {
      const text = await request.text();
      if (text.length > MAX_BODY_CHARS)
        return Response.json(
          { error: "The request is too large." },
          { status: 413 },
        );
      try {
        body = text ? JSON.parse(text) : {};
      } catch {
        return Response.json({ error: "Invalid JSON." }, { status: 400 });
      }
    }
    const req = {
      method: request.method,
      url: `${url.pathname}${url.search}`,
      headers: Object.fromEntries(request.headers),
      body,
      selfOrigin: url.origin,
      deployedCommit: () => readDeployedCommit(env, url.origin),
    } as unknown as ApiRequest;
    const { res, build } = toResponse();
    await handler(req, res);
    return build();
  },
};

export default worker;
