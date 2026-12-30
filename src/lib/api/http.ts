import "server-only";

// Server-side client for the Wakeel Connect backend (wakeel-connect-backend, REST under /api/v1). The browser never calls
// the backend directly: it has no CORS policy, and the login tokens live in httpOnly cookies only the server can read.
// Pages fetch in Server Components; writes go through Server Actions.

const BASE_URL = (process.env.WAKEEL_API_URL ?? "http://localhost:8080/api/v1").replace(/\/$/, "");
const TIMEOUT_MS = 10_000;

/** A failed call: the backend's RFC 7807 problem detail (`detail` is safe to show), or a transport failure (status 0). */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly detail: string,
  ) {
    super(detail);
    this.name = "ApiError";
  }
}

type Options = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  token?: string;
  query?: Record<string, string | number | string[] | undefined>;
};

export async function api<T>(path: string, { method = "GET", body, token, query }: Options = {}): Promise<T> {
  const url = new URL(BASE_URL + path);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value === undefined || value === "") continue;
    for (const v of Array.isArray(value) ? value : [value]) url.searchParams.append(key, String(v));
  }

  let res: Response;
  try {
    res = await fetch(url, {
      method,
      headers: {
        Accept: "application/json",
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      // Covers headers and body: the deadline aborts the whole exchange, so a stalled backend can't hang a page.
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (e) {
    const timedOut = e instanceof DOMException && e.name === "TimeoutError";
    throw new ApiError(0, timedOut ? "The server took too long to respond. Please try again." : "We couldn't reach the server. Please try again.");
  }

  if (!res.ok) {
    let detail = res.statusText || "Something went wrong";
    try {
      const problem = (await res.json()) as { detail?: string; title?: string };
      detail = problem.detail ?? problem.title ?? detail;
    } catch {
      // Not a problem-detail body; keep the status text.
    }
    throw new ApiError(res.status, detail);
  }
  if (res.status === 202 || res.status === 204 || res.headers.get("content-length") === "0") {
    return (res.headers.get("content-type")?.includes("json") ? await res.json() : undefined) as T;
  }
  return (await res.json()) as T;
}

/** For pages: a 404 means "doesn't exist" (render notFound), everything else is a real failure. */
export async function apiOrNull<T>(path: string, options?: Options): Promise<T | null> {
  try {
    return await api<T>(path, options);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}
