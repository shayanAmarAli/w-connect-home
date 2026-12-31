"use client";

import { useActionState } from "react";
import { placeOrder, type OrderState } from "@/app/services/[slug]/actions";
import { OFFLINE, reach } from "@/lib/reach";
import { ArrowForwardIcon, CheckCircleIcon, ErrorIcon } from "../../icons";

// The form inside the "Order This Service" card (06). Validation runs in the Server Action; this only shows its result.

const INPUT = "mt-1 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none placeholder:text-muted focus:border-brand aria-invalid:border-red-500";

export function OrderForm({ serviceId }: { serviceId: string }) {
  const [state, action, pending] = useActionState<OrderState, FormData>(
    (prev, form) => reach(placeOrder(prev, form), { fields: { name: text(form, "name"), phone: text(form, "phone"), details: text(form, "details") }, error: OFFLINE }),
    {},
  );

  if (state.placed) {
    return (
      <div role="status" className="mt-5 rounded-2xl bg-mint p-5 text-sm leading-6 text-body">
        <p className="flex items-center gap-2 font-heading text-base font-bold text-ink">
          <CheckCircleIcon size={22} className="text-brand" /> Order received
        </p>
        <dl className="mt-3 divide-y divide-brand/15">
          <div className="flex justify-between gap-3 py-1.5">
            <dt>Order reference</dt>
            <dd className="font-heading font-bold text-ink">{state.placed.ref}</dd>
          </div>
          <div className="flex justify-between gap-3 py-1.5">
            <dt>Service</dt>
            <dd className="text-right font-semibold text-ink">{state.placed.serviceName}</dd>
          </div>
          <div className="flex justify-between gap-3 py-1.5">
            <dt>Status</dt>
            <dd className="font-semibold text-ink">Received</dd>
          </div>
        </dl>
        <p className="mt-3">
          <span className="font-semibold text-ink">What happens next:</span> our service desk will call you on {state.placed.phone} to confirm the scope and
          next steps. Keep your order reference handy.
        </p>
      </div>
    );
  }

  const { fields, errors } = state;
  const errorProps = (key: keyof NonNullable<OrderState["errors"]>) =>
    errors?.[key] ? { "aria-invalid": true, "aria-describedby": `order-${key}-error` } : {};

  return (
    <form action={action} noValidate className="mt-5 flex flex-col gap-3.5">
      <input type="hidden" name="serviceId" value={serviceId} />
      {state.error && (
        <p role="alert" className="flex gap-2 rounded-xl bg-red-50 px-3.5 py-2.5 text-[13px] leading-5 text-red-700">
          <ErrorIcon size={18} className="shrink-0" /> {state.error}
        </p>
      )}
      <div>
        <label htmlFor="order-name" className="text-sm font-semibold text-ink">Your name</label>
        <input id="order-name" name="name" autoComplete="name" required defaultValue={fields?.name} className={INPUT} {...errorProps("name")} />
        <FieldError id="order-name-error" message={errors?.name} />
      </div>
      <div>
        <label htmlFor="order-phone" className="text-sm font-semibold text-ink">Mobile number</label>
        <input id="order-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="0300 1234567" defaultValue={fields?.phone} className={INPUT} {...errorProps("phone")} />
        <FieldError id="order-phone-error" message={errors?.phone} />
      </div>
      <div>
        <label htmlFor="order-details" className="text-sm font-semibold text-ink">What do you need?</label>
        <textarea id="order-details" name="details" rows={4} required maxLength={2000} defaultValue={fields?.details} className={`${INPUT} resize-y`} {...errorProps("details")} />
        <FieldError id="order-details-error" message={errors?.details} />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 font-heading text-[15px] font-bold text-white hover:bg-brand-deep disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Placing your order…" : "Order Now"} {!pending && <ArrowForwardIcon size={18} />}
      </button>
    </form>
  );
}

const text = (form: FormData, key: string) => {
  const v = form.get(key);
  return typeof v === "string" ? v : "";
};

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-1 text-[13px] text-red-700">
      {message}
    </p>
  ) : null;
}
