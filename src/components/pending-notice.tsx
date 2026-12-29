"use client";

import { useEffect, useState } from "react";

// Actions that need the backend (send, save, upload, download, accept, pay…) carry a `data-pending` attribute. Clicking
// one shows this short, honest notice instead of doing nothing, and never a fake success. Remove the attribute from a
// control once it is wired to the API.
export function PendingNotice() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-pending]");
      if (!el) return;
      e.preventDefault();
      const name = el.getAttribute("data-pending") || el.getAttribute("aria-label") || el.textContent?.trim() || "This action";
      setMessage(`${name} isn't connected yet. It will work once the WakeelConnect backend is live.`);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(null), 4000);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-3 bottom-4 z-[60] flex justify-center">
      {message && (
        <p className="pointer-events-auto max-w-md rounded-2xl bg-navy px-4 py-3 text-center text-sm text-white shadow-card">
          {message}
        </p>
      )}
    </div>
  );
}
