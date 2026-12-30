import { ApiError } from "@/lib/api/http";
import { RefreshIcon, WarningIcon } from "../../icons";

// Failure state for server-rendered API reads on the services and blog pages: the backend's message and a retry link. A
// plain <a> on purpose, so the retry is a full request rather than a client navigation that could reuse what failed.

/** The value, or the ApiError the read failed with (anything else still throws, e.g. notFound or a bug). */
export async function settle<T>(promise: Promise<T>): Promise<T | ApiError> {
  try {
    return await promise;
  } catch (e) {
    if (e instanceof ApiError) return e;
    throw e;
  }
}

export function LoadError({ title, error, retryHref }: { title: string; error: ApiError; retryHref: string }) {
  return (
    <div role="alert" className="flex flex-col items-center rounded-3xl bg-band px-6 py-12 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-mint text-brand">
        <WarningIcon size={32} />
      </span>
      <h3 className="mt-4 font-heading text-lg font-bold text-ink">{title}</h3>
      <p className="mt-1 max-w-[420px] text-sm leading-6 text-body">{error.detail}</p>
      <a href={retryHref} className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 font-heading text-sm font-bold text-white hover:bg-brand-deep">
        <RefreshIcon size={18} /> Try again
      </a>
    </div>
  );
}
