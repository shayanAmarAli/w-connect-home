import { ApiError } from "@/lib/api/http";
import { RefreshIcon, WarningIcon } from "../../icons";

/** The message to show for a failed API read; anything that isn't an ApiError is a bug and goes to the error boundary. */
export function apiErrorDetail(e: unknown): string {
  if (e instanceof ApiError) return e.detail;
  throw e;
}

// A failed read: what went wrong and a link that loads the page again. A plain <a> on purpose, so the retry is a full
// request rather than a client navigation that could reuse what failed.
export function LoadError({ title, detail, retryHref, compact = false }: { title: string; detail: string; retryHref: string; compact?: boolean }) {
  return (
    <div role="alert" className={`flex flex-col items-center rounded-2xl border border-line bg-band px-6 text-center ${compact ? "py-8" : "py-12"}`}>
      <span className="flex size-14 items-center justify-center rounded-full bg-white text-brand">
        <WarningIcon size={30} />
      </span>
      <p className="mt-4 font-heading text-lg font-bold text-ink">{title}</p>
      <p className="mt-1 text-sm text-body">{detail}</p>
      <a href={retryHref} className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-2.5 font-heading text-sm font-bold text-white hover:bg-brand-deep">
        <RefreshIcon size={18} /> Try again
      </a>
    </div>
  );
}
