"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { AccountCircleIcon, ArrowForwardIcon, InfoIcon, LockIcon, MailIcon, PersonAddIcon, PersonIcon, PublicIcon, VisibilityIcon, VisibilityOffIcon } from "../icons";

// Login card (screen 11). Sign Up and Forgot Password are not built yet (user decision): their controls are visible but
// inert, marked "Coming soon".
// shortcut: no auth backend yet; a valid form only shows a "not connected" note, never a signed-in state. Wire it to the
// auth API (and the dashboard at its real URL) when one exists.

type Errors = { email?: string; password?: string };

export function LoginCard() {
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = form.elements.namedItem("email") as HTMLInputElement;
    const password = form.elements.namedItem("password") as HTMLInputElement;
    const next: Errors = {
      email: !email.value.trim() ? "Enter your email address." : email.validity.typeMismatch ? "Enter a valid email address." : undefined,
      password: !password.value ? "Enter your password." : undefined,
    };
    setErrors(next);
    setSubmitted(!next.email && !next.password);
    if (next.email) email.focus();
    else if (next.password) password.focus();
  };

  const field = (invalid?: string) =>
    cn("flex items-center gap-3 rounded-xl border bg-white px-4 focus-within:ring-2 focus-within:ring-brand/40", invalid ? "border-[#b42318]" : "border-line");
  const soon = "Coming soon";

  return (
    <section aria-labelledby="login-title" className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8">
      <div className="grid grid-cols-2 rounded-2xl bg-band p-1">
        <span aria-current="page" className="flex items-center justify-center gap-2 rounded-xl bg-brand py-2.5 font-heading text-base font-bold text-white">
          <PersonIcon size={22} /> Login
        </span>
        <button type="button" aria-disabled="true" title={soon} className="flex cursor-not-allowed items-center justify-center gap-2 rounded-xl py-2.5 font-heading text-base font-bold text-ink/60">
          <PersonAddIcon size={22} /> Sign Up
          <span className="sr-only">(coming soon)</span>
        </button>
      </div>

      <h2 id="login-title" className="mt-7 text-center font-heading text-3xl font-extrabold text-navy">Welcome Back!</h2>
      <p className="mt-1 text-center text-body">Sign in to access your account</p>

      <form noValidate onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
        <div>
          <label htmlFor="email" className="sr-only">Email Address</label>
          <div className={field(errors.email)}>
            <MailIcon size={22} className="shrink-0 text-ink" />
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="Email Address"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="min-w-0 flex-1 bg-transparent py-3.5 text-[15px] text-ink outline-none placeholder:text-muted"
            />
          </div>
          {errors.email && <p id="email-error" className="mt-1.5 text-sm text-[#b42318]">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="password" className="sr-only">Password</label>
          <div className={field(errors.password)}>
            <LockIcon size={22} className="shrink-0 text-ink" />
            <input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              required
              placeholder="Password"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              className="min-w-0 flex-1 bg-transparent py-3.5 text-[15px] text-ink outline-none placeholder:text-muted"
            />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} className="-mr-1 flex size-9 shrink-0 items-center justify-center rounded-full text-ink hover:bg-mint">
              {show ? <VisibilityIcon size={22} /> : <VisibilityOffIcon size={22} />}
            </button>
          </div>
          {errors.password && <p id="password-error" className="mt-1.5 text-sm text-[#b42318]">{errors.password}</p>}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[15px]">
          <label className="flex cursor-pointer items-center gap-2.5 text-ink">
            <input type="checkbox" name="remember" defaultChecked className="size-[18px] cursor-pointer accent-brand" /> Remember Me
          </label>
          <span title={soon} className="cursor-not-allowed font-semibold text-brand">
            Forgot Password?<span className="sr-only"> (coming soon)</span>
          </span>
        </div>
        <button type="submit" className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-brand py-3.5 font-heading text-lg font-bold text-white hover:bg-brand-deep">
          Login <ArrowForwardIcon size={22} />
        </button>
        <div role="status">
          {submitted && (
            <p className="flex gap-2 rounded-xl border border-line bg-band p-3 text-sm text-body">
              <InfoIcon size={20} className="shrink-0 text-brand" />
              Sign-in isn&apos;t connected to a server yet, so you have not been logged in.
            </p>
          )}
        </div>
      </form>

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
      <p className="mt-6 text-center text-[15px] text-body">
        Don&apos;t have an account?{" "}
        <span title={soon} className="inline-flex cursor-not-allowed items-center gap-1 font-heading font-bold text-brand">
          Sign Up <ArrowForwardIcon size={18} />
          <span className="sr-only">(coming soon)</span>
        </span>
      </p>
    </section>
  );
}
