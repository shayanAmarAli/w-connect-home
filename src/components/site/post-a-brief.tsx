"use client";

import { useState } from "react";
import {
  ArrowBackIcon,
  ArrowForwardIcon,
  AttachFileIcon,
  BalanceIcon,
  CallIcon,
  ChatIcon,
  CheckIcon,
  DescriptionIcon,
  ExpandMoreIcon,
  HeadsetMicIcon,
  InfoIcon,
  LocationOnIcon,
  MailIcon,
  PersonIcon,
  SendIcon,
  VideocamIcon,
} from "../icons";

// Post a Legal Brief form (04): three client-side steps with validation on Next. There is no backend yet.
const STEPS = ["Describe Your Issue", "Add Details", "Submit Brief"];
const MODES = [
  { value: "In-Person", icon: <PersonIcon size={18} /> },
  { value: "Video Call", icon: <VideocamIcon size={18} /> },
  { value: "Phone Call", icon: <CallIcon size={18} /> },
];
const MAX = 1000;
const MIN = 20;

type Field = "category" | "description" | "city" | "phone" | "email";

export function BriefForm({ categories, cities }: { categories: string[]; cities: string[] }) {
  const [step, setStep] = useState(0);
  const [v, setV] = useState({ category: "", description: "", city: "", mode: "In-Person", phone: "", email: "" });
  const [files, setFiles] = useState<string[]>([]);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [notice, setNotice] = useState(false);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setV((old) => ({ ...old, [k]: e.target.value }));
    setErrors((old) => ({ ...old, [k]: undefined }));
  };

  const check = (s: number) => {
    const e: Partial<Record<Field, string>> = {};
    if (s === 0) {
      if (!v.category) e.category = "Please select a category.";
      if (v.description.trim().length < MIN) e.description = `Please describe your issue in at least ${MIN} characters.`;
    }
    if (s === 1) {
      if (!v.city) e.city = "Please select your city.";
      if (!/^(\+92|0092|0)3\d{9}$/.test(v.phone.replace(/[\s-]/g, ""))) e.phone = "Please enter a valid mobile number, e.g. +92 300 1234567.";
      if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please enter a valid email address or leave it empty.";
    }
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) document.getElementById(`brief-${first}`)?.focus();
    return !first;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      if (check(step)) setStep(step + 1);
      return;
    }
    if (check(0) && check(1)) {
      // shortcut: no brief API yet. Say so honestly instead of pretending the brief was sent; post it here when one exists.
      setNotice(true);
    }
  };

  const err = (k: Field) => errors[k] && <p id={`brief-${k}-error`} className="mt-1.5 text-[13px] text-red-700">{errors[k]}</p>;
  const aria = (k: Field) => ({ id: `brief-${k}`, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `brief-${k}-error` : undefined });
  const input = "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/20 aria-invalid:border-red-600";
  const label = "flex items-center gap-2.5 font-heading text-sm font-bold text-ink";
  const icon = "flex size-9 shrink-0 items-center justify-center rounded-full bg-mint text-brand";

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="brief-title" className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8">
      <div className="flex gap-3">
        <DescriptionIcon size={40} className="shrink-0 text-brand" />
        <div>
          <h2 id="brief-title" className="font-heading text-xl font-bold text-navy sm:text-2xl">Tell Us About Your Legal Issue</h2>
          <p className="mt-0.5 text-sm text-body">Fill in the details below and we&apos;ll connect you with the right advocate.</p>
        </div>
      </div>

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

      <div className="mt-7 flex flex-col gap-5">
        {step === 0 && (
          <>
            <div>
              <label htmlFor="brief-category" className={label}>
                <span className={icon}><BalanceIcon size={20} /></span>
                <span>Legal Issue Category <span className="text-red-600">*</span></span>
              </label>
              <div className="relative mt-2">
                <select {...aria("category")} value={v.category} onChange={set("category")} className={`${input} appearance-none pr-10`}>
                  <option value="">Select a category</option>
                  {categories.map((c) => <option key={c}>{c}</option>)}
                </select>
                <ExpandMoreIcon size={22} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink" />
              </div>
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
                  placeholder="Please describe your legal issue in simple words. (e.g. property dispute, divorce, tax issue, etc.)"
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
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="brief-city" className={label}>
                  <span className={icon}><LocationOnIcon size={20} /></span>
                  <span>Your City <span className="text-red-600">*</span></span>
                </label>
                <div className="relative mt-2">
                  <select {...aria("city")} value={v.city} onChange={set("city")} className={`${input} appearance-none pr-10`}>
                    <option value="">Select City</option>
                    {cities.map((c) => <option key={c}>{c}</option>)}
                  </select>
                  <ExpandMoreIcon size={22} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink" />
                </div>
                {err("city")}
              </div>
              <fieldset>
                <legend className={label}>
                  <span className={icon}><HeadsetMicIcon size={20} /></span>
                  Preferred Consultation Mode
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {MODES.map((m) => (
                    <label key={m.value} className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-semibold has-focus-visible:ring-2 has-focus-visible:ring-brand/40 ${v.mode === m.value ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand"}`}>
                      <input type="radio" name="mode" value={m.value} checked={v.mode === m.value} onChange={set("mode")} className="sr-only" />
                      {m.icon} {m.value}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="brief-phone" className={label}>
                  <span className={icon}><CallIcon size={20} /></span>
                  <span>Your Contact Number <span className="text-red-600">*</span></span>
                </label>
                <input {...aria("phone")} type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} placeholder="+92 300 1234567" className={`${input} mt-2`} />
                {err("phone")}
              </div>
              <div>
                <label htmlFor="brief-email" className={label}>
                  <span className={icon}><MailIcon size={20} /></span>
                  Email Address (Optional)
                </label>
                <input {...aria("email")} type="email" autoComplete="email" value={v.email} onChange={set("email")} placeholder="you@example.com" className={`${input} mt-2`} />
                {err("email")}
              </div>
            </div>
            <div>
              <label htmlFor="brief-files" className={label}>
                <span className={icon}><AttachFileIcon size={20} /></span>
                Attach Documents (Optional)
              </label>
              <input
                id="brief-files"
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={(e) => setFiles(Array.from(e.target.files ?? [], (f) => f.name))}
                className="mt-2 block w-full text-sm text-body file:mr-3 file:rounded-full file:border-0 file:bg-mint file:px-4 file:py-2 file:font-heading file:font-bold file:text-brand hover:file:bg-mint-strong"
              />
              {files.length > 0 && (
                <ul className="mt-2 flex flex-col gap-1 text-[13px] text-body">
                  {files.map((f) => (
                    <li key={f} className="flex min-w-0 items-center gap-1.5">
                      <AttachFileIcon size={16} className="shrink-0 text-brand" />
                      <span className="truncate">{f}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}

        {step === 2 && (
          <dl className="grid grid-cols-1 gap-x-6 gap-y-3 rounded-2xl border border-line p-5 text-sm sm:grid-cols-2">
            {[
              ["Category", v.category],
              ["City", v.city],
              ["Consultation Mode", v.mode],
              ["Contact Number", v.phone],
              ["Email", v.email || "Not provided"],
              ["Documents", files.length ? files.join(", ") : "None attached"],
            ].map(([k, val]) => (
              <div key={k} className="min-w-0">
                <dt className="text-muted">{k}</dt>
                <dd className="font-semibold break-words text-ink">{val}</dd>
              </div>
            ))}
            <div className="sm:col-span-2">
              <dt className="text-muted">Description</dt>
              <dd className="whitespace-pre-line break-words text-ink">{v.description}</dd>
            </div>
          </dl>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center">
        <p className="flex flex-1 gap-2.5 rounded-2xl bg-mint p-4 text-[13px] leading-5 text-body">
          <InfoIcon size={20} className="shrink-0 text-brand" />
          <span>
            Your brief will be reviewed by our team, and verified advocates will get in touch with you soon. Your information is kept private and safe.
          </span>
        </p>
        <div className="flex shrink-0 gap-3">
          {step > 0 && (
            <button type="button" onClick={() => { setStep(step - 1); setNotice(false); }} className="inline-flex items-center gap-2 rounded-full border border-brand px-5 py-3 font-heading text-[15px] font-bold text-brand hover:bg-mint">
              <ArrowBackIcon size={18} /> Back
            </button>
          )}
          <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-heading text-[15px] font-bold text-white hover:bg-brand-deep">
            {step < 2 ? (
              <>Next <ArrowForwardIcon size={18} /></>
            ) : (
              <><SendIcon size={18} /> Submit Legal Brief <ArrowForwardIcon size={18} /></>
            )}
          </button>
        </div>
      </div>
      <p role="status" className="mt-4 text-sm text-body empty:hidden">
        {notice && "Online submission isn't available yet, so your brief has not been sent. Please contact support to share it with our team."}
      </p>
    </form>
  );
}
