"use server";

import { redirect } from "next/navigation";
import { api, ApiError } from "@/lib/api/http";
import type { AuthResult, LookupState } from "@/lib/api/types";
import { clearSession, saveSession, withAuth } from "@/lib/session";
import { safeNext } from "./safe-next";

// Login, signup, password reset, email verification and logout. Every input arrives from the browser, so each action
// re-checks it before calling the backend (which validates again); `detail` from a backend error is safe to show. Actions
// that end in redirect() resolve to undefined on success.

export type Failure = { error: string };

const str = (v: unknown) => (typeof v === "string" ? v : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 8;

const checkEmail = (raw: unknown) => {
  const email = str(raw).trim().toLowerCase();
  return email.length <= 254 && EMAIL.test(email) ? email : null;
};

const fail = (e: unknown): Failure => ({ error: e instanceof ApiError ? e.detail : "Something went wrong. Please try again." });

const newPasswordError = (password: string, confirm: string) =>
  password.length < MIN_PASSWORD ? `Password must be at least ${MIN_PASSWORD} characters.` : password !== confirm ? "The passwords don't match." : null;

/** Which step the login card shows next: log in, create an account, or reset a pre-password account. */
export async function lookupEmail(rawEmail: string): Promise<{ state: LookupState; email: string } | Failure> {
  const email = checkEmail(rawEmail);
  if (!email) return { error: "Enter a valid email address." };
  try {
    const { state } = await api<{ state: LookupState }>("/auth/lookup", { method: "POST", body: { email } });
    return { state, email };
  } catch (e) {
    return fail(e);
  }
}

export async function logIn(input: { email: string; password: string; remember: boolean; next: string }): Promise<Failure | undefined> {
  const email = checkEmail(input?.email);
  const password = str(input?.password);
  if (!email) return { error: "Enter a valid email address." };
  if (!password) return { error: "Enter your password." };
  try {
    await saveSession(await api<AuthResult>("/auth/login", { method: "POST", body: { email, password } }), input.remember !== false);
  } catch (e) {
    return fail(e);
  }
  redirect(safeNext(input.next));
}

export async function signUp(input: { email: string; password: string; confirm: string; remember: boolean; next: string }): Promise<Failure | undefined> {
  const email = checkEmail(input?.email);
  const password = str(input?.password);
  if (!email) return { error: "Enter a valid email address." };
  const invalid = newPasswordError(password, str(input?.confirm));
  if (invalid) return { error: invalid };
  try {
    await saveSession(await api<AuthResult>("/auth/signup", { method: "POST", body: { email, password } }), input.remember !== false);
  } catch (e) {
    return fail(e);
  }
  redirect(safeNext(input.next));
}

/**
 * Emails a reset link. The backend answers the same whether or not the account exists. In dev builds it also returns the
 * link (`devLink`); we hand back only its token as a path on this site, never the raw URL.
 */
export async function sendResetLink(rawEmail: string): Promise<{ expiresInMinutes: number; devPath?: string } | Failure> {
  const email = checkEmail(rawEmail);
  if (!email) return { error: "Enter a valid email address." };
  try {
    const res = await api<{ expiresInSeconds: number; devLink?: string }>("/auth/password/forgot", { method: "POST", body: { email } });
    let devPath: string | undefined;
    if (res.devLink) {
      const token = URL.canParse(res.devLink) ? new URL(res.devLink).searchParams.get("token") : null;
      if (token) devPath = `/reset-password?token=${encodeURIComponent(token)}`;
    }
    return { expiresInMinutes: Math.round(res.expiresInSeconds / 60), devPath };
  } catch (e) {
    return fail(e);
  }
}

/** A successful reset also logs the user in. */
export async function resetPassword(input: { token: string; password: string; confirm: string }): Promise<Failure | undefined> {
  const token = str(input?.token).trim();
  const password = str(input?.password);
  if (!token || token.length > 512) return { error: "This link is invalid or has expired — request a new one." };
  const invalid = newPasswordError(password, str(input?.confirm));
  if (invalid) return { error: invalid };
  try {
    await saveSession(await api<AuthResult>("/auth/password/reset", { method: "POST", body: { token, password } }));
  } catch (e) {
    return fail(e);
  }
  redirect("/");
}

export async function verifyEmail(rawToken: string): Promise<{ verified: true } | Failure> {
  const token = str(rawToken).trim();
  if (!token || token.length > 512) return { error: "This link is invalid or has expired — request a new one." };
  try {
    await api<void>("/auth/verify-email", { method: "POST", body: { token } });
    return { verified: true };
  } catch (e) {
    return fail(e);
  }
}

/** Emails the signed-in user a fresh verification link (409 = already verified, 400 = no email on the account). */
export async function resendVerification(): Promise<{ sent: true } | Failure> {
  try {
    await withAuth((token) => api<void>("/me/email/verification", { method: "POST", token }));
    return { sent: true };
  } catch (e) {
    return fail(e);
  }
}

export async function logOut() {
  await clearSession();
  redirect("/");
}
