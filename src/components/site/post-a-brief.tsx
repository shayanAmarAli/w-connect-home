"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { postBrief } from "@/app/post-a-brief/actions";
import { BRIEF_LIMITS } from "@/app/post-a-brief/limits";
import type { ProblemView } from "@/lib/api/types";
import { OFFLINE, reach } from "@/lib/reach";
import {
  ArrowBackIcon,
  ArrowForwardIcon,
  AttachFileIcon,
  BalanceIcon,
  ChatIcon,
  CheckCircleIcon,
  CheckIcon,
  DescriptionIcon,
  EditNoteIcon,
  ExpandMoreIcon,
  InfoIcon,
  LocationOnIcon,
  LockIcon,
  SendIcon,
  RefreshIcon,
} from "../icons";

// Post a Legal Brief form (04): three steps with validation on Next, then POST /problems through a Server Action.
// Posting needs an account (the brief is tied to it, and lawyers reply through it), so signed-out visitors see the form
// disabled with a login link. Contact details come from the account, so the form doesn't ask for them.
const STEPS = ["Describe Your Issue", "Add Details", "Submit Brief"];
const { title: TITLE_MAX, descriptionMin: MIN, descriptionMax: MAX } = BRIEF_LIMITS;
const LOGIN_HREF = "/login?next=%2Fpost-a-brief";

type Field = "title" | "category" | "description" | "city";

const cardClass = "rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8";

/** Loading and failure states for the form's slot on the page. */
export function BriefFormMessage({ title, text, retryHref }: { title: string; text?: string; retryHref?: string }) {
  return (
    <section aria-busy={!text} className={cardClass}>
      <div className="flex gap-3">
        <DescriptionIcon size={40} className="shrink-0 text-brand" />
        <div>
          <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">{title}</h2>
          {text && <p role="alert" className="mt-0.5 text-sm text-body">{text}</p>}
          {retryHref && (
            // A plain <a>: a full request, rather than a client navigation that could reuse what failed.
            <a href={retryHref} className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 font-heading text-sm font-bold text-white hover:bg-brand-deep">
              <RefreshIcon size={18} /> Try again
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function BriefForm({ categories, cities, signedIn }: { categories: string[]; cities: string[]; signedIn: boolean }) {
  const [step, setStep] = useState(0);
  const [v, setV] = useState({ title: "", category: "", description: "", city: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [error, setError] = useState<string | null>(null);
  const [loggedIn, setLoggedIn] = useState(signedIn);
  const [posted, setPosted] = useState<ProblemView | null>(null);
  const [pending, start] = useTransition();

  const set = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setV((old) => ({ ...old, [k]: e.target.value }));
    setErrors((old) => ({ ...old, [k]: undefined }));
  };

  const check = (s: number) => {
    const e: Partial<Record<Field, string>> = {};
    if (s === 0) {
      if (!v.title.trim()) e.title = "Please give your brief a short title.";
      if (!v.category) e.category = "Please select a category.";
      if (v.description.trim().length < MIN) e.description = `Please describe your issue in at least ${MIN} characters.`;
    }
    if (s === 1 && !v.city) e.city = "Please select your city.";
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) document.getElementById(`brief-${first}`)?.focus();
    return !first;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loggedIn || pending) return;
    setError(null);
    if (step < 2) {
      if (check(step)) setStep(step + 1);
      return;
    }
    if (!check(0)) return setStep(0);
    if (!check(1)) return setStep(1);
    start(async () => {
      const res = await reach(postBrief({ title: v.title, specialization: v.category, city: v.city, description: v.description }), { ok: false, error: OFFLINE });
      if (res.ok) return setPosted(res.brief);
      setError(res.error);
      if (res.loginRequired) setLoggedIn(false);
    });
  };

  if (posted) return <BriefPosted brief={posted} />;

  const err = (k: Field) => errors[k] && <p id={`brief-${k}-error`} className="mt-1.5 text-[13px] text-red-700">{errors[k]}</p>;
  const aria = (k: Field) => ({ id: `brief-${k}`, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `brief-${k}-error` : undefined });
  const input = "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:cursor-not-allowed disabled:bg-band aria-invalid:border-red-600";
  const label = "flex items-center gap-2.5 font-heading text-sm font-bold text-ink";
  const icon = "flex size-9 shrink-0 items-center justify-center rounded-full bg-mint text-brand";
  const select = (k: "category" | "city", placeholder: string, options: string[]) => (
    <div className="relative mt-2">
      <select {...aria(k)} value={v[k]} onChange={set(k)} className={`${input} appearance-none pr-10`}>
        <option value="">{placeholder}</option>
        {options.map((c) => <option key={c}>{c}</option>)}
      </select>
      <ExpandMoreIcon size={22} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink" />
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="brief-form-title" className={cardClass}>
      <div className="flex gap-3">
        <DescriptionIcon size={40} className="shrink-0 text-brand" />
        <div>
          <h2 id="brief-form-title" className="font-heading text-xl font-bold text-navy sm:text-2xl">Tell Us About Your Legal Issue</h2>
          <p className="mt-0.5 text-sm text-body">Fill in the details below and verified advocates will send you proposals.</p>
        </div>
      </div>

      {!loggedIn && (
        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-brand/30 bg-mint p-4 text-sm text-body">
          <LockIcon size={20} className="shrink-0 text-brand" />
          <span className="flex-1">You need an account to post a brief, so lawyers can reply to you.</span>
          <Link href={LOGIN_HREF} className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 font-heading font-bold text-white hover:bg-brand-deep">
            Log in to post your brief <ArrowForwardIcon size={16} />
          </Link>
        </p>
      )}

      <ol className="mt-7 grid grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined} className="relative flex flex-col items-center text-center">
            {i > 0 && <span aria-hidden className={`absolute top-4 right-1/2 left-[-50%] h-0.5 ${i <= step ? "bg-brand" : "bg-line"}`} />}
            <span className={`relative flex size-8 items-center justify-center rounded-full border-2 font-heading text-sm font-bold ${i < step ? "border-brand bg-brand text-white" : i === step ? "border-mint-strong bg-brand text-white" : "border-line bg-white text-body"}`}>
              {i < step ? <CheckIcon size={18} /> : i + 1}
            </span>
            <span className={`mt-2 text-xs sm:text-[15px] ${i === step ? "font-heading font-bold text-brand" : "text-body"}`}>
              {s}
              {i < step && <span className="sr-only"> (completed)</span>}
            </span>
          </li>
        ))}
      </ol>

      <fieldset disabled={!loggedIn || pending} className="mt-7 flex min-w-0 flex-col gap-5">
        <legend className="sr-only">{STEPS[step]}</legend>
        {step === 0 && (
          <>
            <div>
              <label htmlFor="brief-title" className={label}>
                <span className={icon}><EditNoteIcon size={20} /></span>
                <span>Brief Title <span className="text-red-600">*</span></span>
              </label>
              <input
                {...aria("title")}
                maxLength={TITLE_MAX}
                value={v.title}
                onChange={set("title")}
                placeholder="e.g. Tenant refusing to vacate my flat"
                className={`${input} mt-2`}
              />
              {err("title")}
            </div>
            <div>
              <label htmlFor="brief-category" className={label}>
                <span className={icon}><BalanceIcon size={20} /></span>
                <span>Legal Issue Category <span className="text-red-600">*</span></span>
              </label>
              {select("category", "Select a category", categories)}
              {err("category")}
            </div>
            <div>
              <label htmlFor="brief-description" className={label}>
                <span className={icon}><ChatIcon size={20} /></span>
                <span>Brief Description <span className="text-red-600">*</span></span>
              </label>
              <div className="relative mt-2">
                <textarea
                  {...aria("description")}
                  rows={5}
                  maxLength={MAX}
                  value={v.description}
                  onChange={set("description")}
                  placeholder="Please describe your legal issue in simple words: what happened, and what outcome you want."
                  className={`${input} resize-y pb-7`}
                />
                <span aria-live="polite" className="pointer-events-none absolute right-3 bottom-2.5 text-xs text-muted">
                  {v.description.length} / {MAX}
                </span>
              </div>
              {err("description")}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div className="max-w-[420px]">
              <label htmlFor="brief-city" className={label}>
                <span className={icon}><LocationOnIcon size={20} /></span>
                <span>Your City <span className="text-red-600">*</span></span>
              </label>
              {select("city", "Select City", cities)}
              {err("city")}
            </div>
            <p className="flex gap-2.5 text-[13px] leading-5 text-body">
              <AttachFileIcon size={20} className="shrink-0 text-brand" />
              Have documents? You can share them with your lawyer later, once you&apos;ve chosen one.
            </p>
          </>
        )}

        {step === 2 && (
          <dl className="grid grid-cols-1 gap-x-6 gap-y-3 rounded-2xl border border-line p-5 text-sm sm:grid-cols-2">
            {[
              ["Title", v.title.trim()],
              ["Category", v.category],
              ["City", v.city],
            ].map(([k, val]) => (
              <div key={k} className={`min-w-0 ${k === "Title" ? "sm:col-span-2" : ""}`}>
                <dt className="text-muted">{k}</dt>
                <dd className="font-semibold break-words text-ink">{val}</dd>
              </div>
            ))}
            <div className="sm:col-span-2">
              <dt className="text-muted">Description</dt>
              <dd className="whitespace-pre-line break-words text-ink">{v.description.trim()}</dd>
            </div>
          </dl>
        )}

        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <p className="flex flex-1 gap-2.5 rounded-2xl bg-mint p-4 text-[13px] leading-5 text-body">
            <InfoIcon size={20} className="shrink-0 text-brand" />
            <span>Lawyers see your brief without your contact details; you choose who to work with. Your information is kept private and safe.</span>
          </p>
          <div className="flex shrink-0 gap-3">
            {step > 0 && (
              <button type="button" onClick={() => { setStep(step - 1); setError(null); }} className="inline-flex items-center gap-2 rounded-full border border-brand px-5 py-3 font-heading text-[15px] font-bold text-brand hover:bg-mint">
                <ArrowBackIcon size={18} /> Back
              </button>
            )}
            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-heading text-[15px] font-bold text-white hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-60">
              {step < 2 ? (
                <>Next <ArrowForwardIcon size={18} /></>
              ) : pending ? (
                "Posting…"
              ) : (
                <><SendIcon size={18} /> Submit Legal Brief <ArrowForwardIcon size={18} /></>
              )}
            </button>
          </div>
        </div>
      </fieldset>
      <div role="alert" className="mt-4 empty:hidden">
        {error && <p className="rounded-xl border border-red-700/30 bg-[#fef3f2] p-3 text-sm text-red-700">{error}</p>}
      </div>
    </form>
  );
}

function BriefPosted({ brief }: { brief: ProblemView }) {
  return (
    <section aria-labelledby="brief-posted" className={cardClass}>
      <div role="status" className="flex gap-3">
        <CheckCircleIcon size={40} className="shrink-0 text-brand" />
        <div>
          <h2 id="brief-posted" className="font-heading text-xl font-bold text-navy sm:text-2xl">Your brief has been posted</h2>
          <p className="mt-0.5 text-sm text-body">Verified advocates can now see it and send you proposals.</p>
        </div>
      </div>
      <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 rounded-2xl border border-line p-5 text-sm sm:grid-cols-2">
        <div className="min-w-0 sm:col-span-2">
          <dt className="text-muted">Title</dt>
          <dd className="font-semibold break-words text-ink">{brief.title}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-muted">Brief reference</dt>
          <dd className="font-mono text-[13px] font-semibold text-ink">{brief.id.slice(0, 8).toUpperCase()}</dd>
        </div>
        <div>
          <dt className="text-muted">Status</dt>
          <dd><span className="inline-flex rounded-full bg-mint px-2.5 py-0.5 text-xs font-bold text-brand">{brief.status === "open" ? "Open" : brief.status.replace("_", " ")}</span></dd>
        </div>
        <div>
          <dt className="text-muted">Category</dt>
          <dd className="font-semibold text-ink">{brief.specialization}</dd>
        </div>
        <div>
          <dt className="text-muted">City</dt>
          <dd className="font-semibold text-ink">{brief.city}</dd>
        </div>
      </dl>
      <h3 className="mt-6 font-heading text-base font-bold text-ink">What happens next</h3>
      <ol className="mt-2 flex list-decimal flex-col gap-1.5 pl-5 text-sm text-body">
        <li>Verified lawyers review your brief.</li>
        <li>They send you proposals with their fee and approach, and we notify you as they arrive.</li>
        <li>You compare proposals and choose the lawyer you want to work with.</li>
      </ol>
      <Link href="/find-a-lawyer" className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand px-5 py-2.5 font-heading text-sm font-bold text-brand hover:bg-mint">
        Browse lawyers meanwhile <ArrowForwardIcon size={16} />
      </Link>
    </section>
  );
}
