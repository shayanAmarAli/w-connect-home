"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { cn } from "@/lib/cn";
import { OFFLINE, reach } from "@/lib/reach";
import { CheckCircleIcon, InfoIcon, LockIcon, VisibilityIcon, VisibilityOffIcon } from "../../icons";
import { resetPassword, verifyEmail } from "./actions";

// The pages behind the backend's emailed links: /reset-password?token=… and /verify-email?token=…, in the login card's
// style. The token only travels to our Server Actions, which pass it to the backend.

const card = "mx-auto w-full max-w-[480px] rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8";
const titleClass = "text-center font-heading text-3xl font-extrabold text-navy";
const primary = "inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3.5 font-heading text-lg font-bold text-white hover:bg-brand-deep disabled:cursor-wait disabled:opacity-70";
const field = (invalid?: string) =>
  cn("flex items-center gap-3 rounded-xl border bg-white px-4 focus-within:ring-2 focus-within:ring-brand/40", invalid ? "border-[#b42318]" : "border-line");

function Alert({ message }: { message: string | null }) {
  return (
    <div role="alert">
      {message && (
        <p className="flex gap-2 rounded-xl border border-[#b42318]/30 bg-[#fef3f2] p-3 text-sm text-[#b42318]">
          <InfoIcon size={20} className="shrink-0" />
          {message}
        </p>
      )}
    </div>
  );
}

function MissingToken() {
  return (
    <p className="mt-4 text-center text-body">
      This link is incomplete. Open the link from your email again, or{" "}
      <Link href="/login" className="font-semibold text-brand underline">request a new one</Link>.
    </p>
  );
}

export function ResetPasswordCard({ token }: { token: string }) {
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;
    const confirm = (form.elements.namedItem("confirm") as HTMLInputElement).value;
    const invalid = password.length < 8 ? { password: "Use at least 8 characters." } : confirm !== password ? { confirm: "The passwords don't match." } : {};
    setErrors(invalid);
    setError(null);
    if (invalid.password || invalid.confirm) return (form.elements.namedItem(invalid.password ? "password" : "confirm") as HTMLInputElement).focus();
    // On success the action logs the user in and redirects home, so only a failure comes back.
    start(async () => setError((await reach(resetPassword({ token, password, confirm }), { error: OFFLINE }))?.error ?? null));
  };

  const input = (name: "password" | "confirm", label: string) => (
    <div>
      <label htmlFor={`reset-${name}`} className="sr-only">{label}</label>
      <div className={field(errors[name])}>
        <LockIcon size={22} className="shrink-0 text-ink" />
        <input
          id={`reset-${name}`}
          name={name}
          type={show ? "text" : "password"}
          autoComplete="new-password"
          required
          placeholder={label}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `reset-${name}-error` : undefined}
          className="min-w-0 flex-1 bg-transparent py-3.5 text-[15px] text-ink outline-none placeholder:text-muted"
        />
        {name === "password" && (
          <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} className="-mr-1 flex size-9 shrink-0 items-center justify-center rounded-full text-ink hover:bg-mint">
            {show ? <VisibilityIcon size={22} /> : <VisibilityOffIcon size={22} />}
          </button>
        )}
      </div>
      {errors[name] && <p id={`reset-${name}-error`} className="mt-1.5 text-sm text-[#b42318]">{errors[name]}</p>}
    </div>
  );

  return (
    <section aria-labelledby="reset-title" className={card}>
      <h1 id="reset-title" className={titleClass}>Set a New Password</h1>
      {!token ? (
        <MissingToken />
      ) : (
        <>
          <p className="mt-1 text-center text-body">Choose a password with at least 8 characters. You&apos;ll be logged in straight after.</p>
          <form noValidate onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
            {input("password", "New password")}
            {input("confirm", "Confirm new password")}
            <button type="submit" disabled={pending} className={primary}>{pending ? "Saving…" : "Save password"}</button>
            <Alert message={error} />
            {error && (
              <p className="text-center text-sm text-body">
                Link expired? <Link href="/login" className="font-semibold text-brand underline">Request a new one</Link> from the login page.
              </p>
            )}
          </form>
        </>
      )}
    </section>
  );
}

export function VerifyEmailCard({ token }: { token: string }) {
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  // A button rather than verifying on page load: mail scanners that open links don't use up the token.
  const verify = () =>
    start(async () => {
      const res = await reach(verifyEmail(token), { error: OFFLINE });
      if ("error" in res) setError(res.error);
      else setVerified(true);
    });

  return (
    <section aria-labelledby="verify-title" className={card}>
      <h1 id="verify-title" className={titleClass}>{verified ? "Email Verified" : "Verify Your Email"}</h1>
      {!token ? (
        <MissingToken />
      ) : verified ? (
        <div role="status" className="mt-5 flex flex-col items-center gap-4 text-center">
          <CheckCircleIcon size={48} className="text-brand" />
          <p className="text-body">Thanks — your email address is confirmed.</p>
          <Link href="/" className={primary}>Go to WakeelConnect</Link>
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-4">
          <p className="text-center text-body">Confirm this email address for your WakeelConnect account.</p>
          <button type="button" onClick={verify} disabled={pending} className={primary}>{pending ? "Verifying…" : "Verify my email"}</button>
          <Alert message={error} />
        </div>
      )}
    </section>
  );
}

/** The <Suspense> fallback while the link's token is read. */
export function TokenCardLoading({ title }: { title: string }) {
  return (
    <section aria-busy className={card}>
      <h1 className={titleClass}>{title}</h1>
      <p className="mt-4 text-center text-body">Loading…</p>
    </section>
  );
}

// Read ?token= from the emailed link. Render inside <Suspense>.
export function ResetPasswordFromParams() {
  return <ResetPasswordCard token={useSearchParams().get("token") ?? ""} />;
}

export function VerifyEmailFromParams() {
  return <VerifyEmailCard token={useSearchParams().get("token") ?? ""} />;
}
