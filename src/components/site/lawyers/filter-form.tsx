"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

// A Find a Lawyer search form: on submit (and, with `live`, on every change) its fields become the /find-a-lawyer query
// string, so the page's Server Component fetches the new results. Empty fields are left out of the URL. The rest of the
// search rides along as hidden inputs (HiddenFields). A submit scrolls to `hash` (or the top); a live change stays put.
//
// The fields are uncontrolled (server-rendered with defaultValue/defaultChecked). `values` is the search in the URL: when
// it changes some other way (a chip, Clear all, pagination, Back), the fields are set to match. Remounting the form
// instead would also work but would drop keyboard focus on every live change.
export function FilterForm({
  live = false,
  hash,
  values,
  ...props
}: { live?: boolean; hash?: string; values?: [string, string][] } & Omit<React.ComponentProps<"form">, "onSubmit" | "onChange">) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const current = values ? JSON.stringify(values) : null;

  useEffect(() => {
    if (!current || !form.current) return;
    const want = new URLSearchParams(JSON.parse(current) as [string, string][]);
    for (const el of form.current.elements) {
      if (el instanceof HTMLInputElement && (el.type === "checkbox" || el.type === "radio")) {
        el.checked = el.value ? want.getAll(el.name).includes(el.value) : !want.has(el.name);
      } else if (el instanceof HTMLSelectElement) {
        el.value = want.get(el.name) ?? "";
        if (el.selectedIndex < 0) el.selectedIndex = 0; // a default left out of the URL (e.g. sort) is the first option
      }
    }
  }, [current]);

  const go = (submit: boolean) => {
    if (!form.current) return;
    const qs = new URLSearchParams();
    for (const [key, value] of new FormData(form.current)) if (typeof value === "string" && value) qs.append(key, value);
    router.push(`/find-a-lawyer${qs.size ? `?${qs}` : ""}${submit && hash ? `#${hash}` : ""}`, { scroll: submit });
  };

  return (
    <form
      {...props}
      ref={form}
      onSubmit={(e) => {
        e.preventDefault();
        go(true);
      }}
      onChange={live ? () => go(false) : undefined}
    />
  );
}
