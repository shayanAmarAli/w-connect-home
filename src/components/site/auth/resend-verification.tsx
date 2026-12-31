"use client";

import { useState, useTransition } from "react";
import { OFFLINE, reach } from "@/lib/reach";
import { resendVerification } from "./actions";

// Shown in the account menu while the account's email is unverified: sends a fresh verification link.
export function ResendVerification({ className = "" }: { className?: string }) {
  const [pending, start] = useTransition();
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);
  const send = () =>
    start(async () => {
      const res = await reach(resendVerification(), { error: OFFLINE });
      setResult("sent" in res ? { ok: true, text: "Verification email sent — check your inbox." } : { ok: false, text: res.error });
    });
  return (
    <div className={className}>
      <button type="button" onClick={send} disabled={pending || result?.ok} className="w-full rounded-lg px-3 py-2 text-left font-semibold text-brand hover:bg-mint disabled:cursor-default disabled:opacity-60">
        {pending ? "Sending…" : "Resend verification email"}
      </button>
      <p role="status" className={`px-3 text-xs ${result?.ok ? "text-brand" : "text-[#c62828]"} empty:hidden`}>
        {result?.text}
      </p>
    </div>
  );
}
