"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { cn } from "@/lib/cn";
import { OFFLINE, reach } from "@/lib/reach";
import { logIn, lookupEmail, sendResetLink, signUp } from "./auth/actions";
import { AccountCircleIcon, ArrowBackIcon, ArrowForwardIcon, InfoIcon, LockIcon, MailIcon, MarkEmailReadIcon, PersonAddIcon, PersonIcon, PublicIcon, VisibilityIcon, VisibilityOffIcon } from "../icons";

// Login card (screen 11). One form serves login and signup: the email step asks the backend which step comes next —
// "password" (log in), "new" (create a password) or "needs_reset" (an account from before passwords: we email it a link
// to set one). Google and Microsoft sign-in are not built yet: their buttons stay visible but inert, marked "Coming soon".

type Step = "email" | "password" | "new" | "sent";
type FieldErrors = { email?: string; password?: string; confirm?: string };
type Sent = { expiresInMinutes: number; devPath?: string; preReset: boolean };

const HEADINGS: Record<Step, [string, string]> = {
  email: ["Welcome Back!", "Enter your email to log in or create an account"],
  password: ["Welcome Back!", "Enter your password to log in"],
  new: ["Create Your Account", "Choose a password for your new account"],
  sent: ["Check Your Inbox", "We've sent you a link to set your password"],
};

export function LoginCard({ next = "/" }: { next?: string }) {
  const [step, setStep] = useState<Step>("email");
  const [signupTab, setSignupTab] = useState(false);
  const [email, setEmail] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<Sent | null>(null);
  const [pending, start] = useTransition();
  const form = useRef<HTMLFormElement>(null);

  const input = (name: string) => form.current?.elements.namedItem(name) as HTMLInputElement | null;
  const focusSoon = (name: string) => requestAnimationFrame(() => input(name)?.focus());

  const restart = (signup = signupTab) => {
    setSignupTab(signup);
    setStep("email");
    setErrors({});
    setError(null);
    setSent(null);
    focusSoon("email");
  };

  // Sends the reset email; `preReset` marks an account that never had a password.
  const emailReset = async (to: string, preReset: boolean) => {
    const res = await reach(sendResetLink(to), { error: OFFLINE });
    if ("error" in res) return setError(res.error);
    setSent({ ...res, preReset });
    setStep("sent");
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    if (step === "email") {
      const field = input("email")!;
      const invalid = !field.value.trim() ? "Enter your email address." : field.validity.typeMismatch ? "Enter a valid email address." : undefined;
      setErrors({ email: invalid });
      if (invalid) return field.focus();
      start(async () => {
        const res = await reach(lookupEmail(field.value), { error: OFFLINE });
        if ("error" in res) return setError(res.error);
        setEmail(res.email);
        if (res.state === "needs_reset") return emailReset(res.email, true);
        setStep(res.state);
        focusSoon("password");
      });
      return;
    }

    const password = input("password")?.value ?? "";
    const remember = input("remember")?.checked ?? true;
    if (step === "password") {
      setErrors({ password: password ? undefined : "Enter your password." });
      if (!password) return input("password")?.focus();
      // On success the action redirects, so only a failure comes back.
      start(async () => setError((await reach(logIn({ email, password, remember, next }), { error: OFFLINE }))?.error ?? null));
      return;
    }
    const confirm = input("confirm")?.value ?? "";
    const invalid: FieldErrors =
      password.length < 8 ? { password: "Use at least 8 characters." } : confirm !== password ? { confirm: "The passwords don't match." } : {};
    setErrors(invalid);
    if (invalid.password || invalid.confirm) return input(invalid.password ? "password" : "confirm")?.focus();
    start(async () => setError((await reach(signUp({ email, password, confirm, remember, next }), { error: OFFLINE }))?.error ?? null));
  };

  const field = (invalid?: string) =>
    cn("flex items-center gap-3 rounded-xl border bg-white px-4 focus-within:ring-2 focus-within:ring-brand/40", invalid ? "border-[#b42318]" : "border-line");
  const inputClass = "min-w-0 flex-1 bg-transparent py-3.5 text-[15px] text-ink outline-none placeholder:text-muted read-only:text-body";
  const tab = (active: boolean) => cn("flex items-center justify-center gap-2 rounded-xl py-2.5 font-heading text-base font-bold", active ? "bg-brand text-white" : "text-ink/70 hover:text-brand");
  const soon = "Coming soon";
  const [title, subtitle] = step === "email" && signupTab ? ["Create Your Account", "Enter your email to get started"] : HEADINGS[step];
  const signupActive = step === "new" || (step === "email" && signupTab);

  const passwordField = (name: "password" | "confirm", placeholder: string, autoComplete: string) => (
    <div>
      <label htmlFor={`login-${name}`} className="sr-only">{placeholder}</label>
      <div className={field(errors[name])}>
        <LockIcon size={22} className="shrink-0 text-ink" />
        <input
          id={`login-${name}`}
          name={name}
          type={show ? "text" : "password"}
          autoComplete={autoComplete}
          required
          placeholder={placeholder}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `login-${name}-error` : undefined}
          className={inputClass}
        />
        {name === "password" && (
          <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} className="-mr-1 flex size-9 shrink-0 items-center justify-center rounded-full text-ink hover:bg-mint">
            {show ? <VisibilityIcon size={22} /> : <VisibilityOffIcon size={22} />}
          </button>
        )}
      </div>
      {errors[name] && <p id={`login-${name}-error`} className="mt-1.5 text-sm text-[#b42318]">{errors[name]}</p>}
    </div>
  );

  return (
    <section aria-labelledby="login-title" className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8">
      <div className="grid grid-cols-2 rounded-2xl bg-band p-1">
        <button type="button" aria-pressed={!signupActive} onClick={() => restart(false)} disabled={pending} className={tab(!signupActive)}>
          <PersonIcon size={22} /> Login
        </button>
        <button type="button" aria-pressed={signupActive} onClick={() => restart(true)} disabled={pending} className={tab(signupActive)}>
          <PersonAddIcon size={22} /> Sign Up
        </button>
      </div>

      <h2 id="login-title" className="mt-7 text-center font-heading text-3xl font-extrabold text-navy">{title}</h2>
      <p className="mt-1 text-center text-body">{subtitle}</p>

      {step === "sent" && sent ? (
        <div className="mt-6 flex flex-col gap-4">
          <p role="status" className="flex gap-3 rounded-2xl border border-line bg-band p-4 text-[15px] text-body">
            <MarkEmailReadIcon size={24} className="shrink-0 text-brand" />
            <span>
              {sent.preReset && "Your account was created before passwords were introduced, so please set one first. "}
              If <b className="font-semibold break-all text-ink">{email}</b> has an account, we&apos;ve emailed it a link to set a new password. The link
              expires in {sent.expiresInMinutes} minutes.
            </span>
          </p>
          {sent.devPath && (
            <p className="rounded-xl border border-dashed border-brand/50 p-3 text-sm text-body">
              Development only:{" "}
              <Link href={sent.devPath} className="font-semibold text-brand underline">
                open the reset link
              </Link>
            </p>
          )}
          <button type="button" onClick={() => restart(false)} className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-brand py-3 font-heading text-base font-bold text-brand hover:bg-mint">
            <ArrowBackIcon size={20} /> Back to login
          </button>
        </div>
      ) : (
        <form ref={form} noValidate onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="email" className="sr-only">Email Address</label>
            <div className={field(errors.email)}>
              <MailIcon size={22} className="shrink-0 text-ink" />
              {/* Locked once the backend has said which step comes next; "Change" goes back to the email step. */}
              <input
                key={step === "email" ? "edit" : "locked"}
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Email Address"
                defaultValue={email}
                readOnly={step !== "email"}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={inputClass}
              />
              {step !== "email" && (
                <button type="button" onClick={() => restart()} disabled={pending} className="shrink-0 text-sm font-semibold text-brand hover:underline">
                  Change<span className="sr-only"> email</span>
                </button>
              )}
            </div>
            {errors.email && <p id="email-error" className="mt-1.5 text-sm text-[#b42318]">{errors.email}</p>}
          </div>

          {step === "password" && passwordField("password", "Password", "current-password")}
          {step === "new" && (
            <>
              {passwordField("password", "Create a password (8+ characters)", "new-password")}
              {passwordField("confirm", "Confirm password", "new-password")}
            </>
          )}

          {step !== "email" && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-[15px]">
              <label className="flex cursor-pointer items-center gap-2.5 text-ink">
                <input type="checkbox" name="remember" defaultChecked className="size-[18px] cursor-pointer accent-brand" /> Remember Me
              </label>
              {step === "password" && (
                <button type="button" onClick={() => start(() => emailReset(email, false))} disabled={pending} className="font-semibold text-brand hover:underline disabled:opacity-60">
                  Forgot Password?
                </button>
              )}
            </div>
          )}

          <button type="submit" disabled={pending} className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-brand py-3.5 font-heading text-lg font-bold text-white hover:bg-brand-deep disabled:cursor-wait disabled:opacity-70">
            {pending ? "Please wait…" : step === "email" ? "Continue" : step === "password" ? "Log in" : "Create account"}
            {!pending && <ArrowForwardIcon size={22} />}
          </button>
          <div role="alert">
            {error && (
              <p className="flex gap-2 rounded-xl border border-[#b42318]/30 bg-[#fef3f2] p-3 text-sm text-[#b42318]">
                <InfoIcon size={20} className="shrink-0" />
                {error}
              </p>
            )}
          </div>
        </form>
      )}

      <p className="mt-5 flex items-center gap-4 text-sm text-body">
        <span aria-hidden className="h-px flex-1 bg-line" /> or continue with <span aria-hidden className="h-px flex-1 bg-line" />
      </p>
      {/* Provider names with generic icons: the Google and Microsoft logos are not drawn here (no official files). */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {[
          { name: "Google", icon: <AccountCircleIcon size={22} /> },
          { name: "Microsoft", icon: <PublicIcon size={22} /> },
        ].map((p) => (
          <button key={p.name} type="button" aria-disabled="true" title={soon} className="flex cursor-not-allowed items-center justify-center gap-2.5 rounded-full border border-line bg-white py-3 font-heading text-[15px] font-semibold text-ink">
            <span className="text-brand">{p.icon}</span> {p.name}
            <span className="sr-only">(coming soon)</span>
          </button>
        ))}
      </div>
      {step === "email" && !signupTab && (
        <p className="mt-6 text-center text-[15px] text-body">
          Don&apos;t have an account?{" "}
          <button type="button" onClick={() => restart(true)} className="inline-flex items-center gap-1 font-heading font-bold text-brand hover:underline">
            Sign Up <ArrowForwardIcon size={18} />
          </button>
        </p>
      )}
    </section>
  );
}

// Reads ?next= (where to go after logging in; the server action re-checks it). Render inside <Suspense>.
export function LoginCardFromParams() {
  return <LoginCard next={useSearchParams().get("next") ?? "/"} />;
}
