import "server-only";

import { cookies } from "next/headers";
import { cache } from "react";
import { api, ApiError } from "./api/http";
import type { AuthResult, User } from "./api/types";

// The login session: the backend's JWTs kept in httpOnly cookies, so page scripts can never read them. The access token
// lives 15 minutes, the refresh token 30 days. Refresh tokens are stateless on the backend (signature check only, no
// rotation), so a page render may refresh without saving the result; Server Actions save it.
// shortcut: logout only clears the cookies — the backend has no token revocation, so an issued token stays valid until it
// expires; add a revoke call if the backend gains one.

const ACCESS = "wc_at";
const REFRESH = "wc_rt";
// "0" when the user unticked Remember Me, so refreshes keep the session cookies browser-session only.
const REMEMBER = "wc_rm";
const REFRESH_MAX_AGE = 30 * 24 * 60 * 60;

const cookieOptions = { httpOnly: true, sameSite: "lax" as const, secure: process.env.NODE_ENV === "production", path: "/" };

/**
 * Server Actions only (cookies can't be set while a page renders). `remember: false` makes both cookies end with the
 * browser session; omitted, it keeps the choice made at login.
 */
export async function saveSession(result: AuthResult, remember?: boolean) {
  const jar = await cookies();
  const keep = remember ?? jar.get(REMEMBER)?.value !== "0";
  jar.set(ACCESS, result.accessToken, { ...cookieOptions, ...(keep && { maxAge: Math.max(60, result.accessTokenExpiresInSeconds - 30) }) });
  jar.set(REFRESH, result.refreshToken, { ...cookieOptions, ...(keep && { maxAge: REFRESH_MAX_AGE }) });
  if (keep) jar.delete(REMEMBER);
  else jar.set(REMEMBER, "0", cookieOptions);
}

/** Whether the visitor holds session cookies at all (valid or not), e.g. to try an optional authenticated call. */
export async function hasSession() {
  const jar = await cookies();
  return jar.has(ACCESS) || jar.has(REFRESH);
}

/** Server Actions only. */
export async function clearSession() {
  const jar = await cookies();
  jar.delete(ACCESS);
  jar.delete(REFRESH);
  jar.delete(REMEMBER);
}

async function refresh(refreshToken: string) {
  try {
    return await api<AuthResult>("/auth/refresh", { method: "POST", body: { refreshToken } });
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) return null; // expired or invalid: treat as logged out
    throw e;
  }
}

/**
 * The signed-in user for rendering (header, gated pages), or null. Reads cookies, so callers must sit behind <Suspense>.
 * Does not persist a refreshed token (a render can't set cookies); the next Server Action does. Memoized per request, so
 * the header and the page share one lookup.
 */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const jar = await cookies();
  const access = jar.get(ACCESS)?.value;
  const refreshToken = jar.get(REFRESH)?.value;
  if (access) {
    try {
      return await api<User>("/me", { token: access });
    } catch (e) {
      if (!(e instanceof ApiError && e.status === 401)) throw e;
    }
  }
  if (!refreshToken) return null;
  return (await refresh(refreshToken))?.user ?? null;
});

/**
 * Runs an authenticated backend call from a Server Action: uses the access token, refreshing (and saving) it when it is
 * missing or rejected, and retries once. Throws ApiError(401) when there is no usable session.
 */
export async function withAuth<T>(call: (token: string) => Promise<T>): Promise<T> {
  const jar = await cookies();
  let access = jar.get(ACCESS)?.value;
  const refreshToken = jar.get(REFRESH)?.value;

  const renew = async () => {
    const result = refreshToken ? await refresh(refreshToken) : null;
    if (!result) {
      await clearSession();
      throw new ApiError(401, "Please log in to continue.");
    }
    await saveSession(result);
    return result.accessToken;
  };

  if (!access) access = await renew();
  try {
    return await call(access);
  } catch (e) {
    if (!(e instanceof ApiError && e.status === 401)) throw e;
    return call(await renew());
  }
}
