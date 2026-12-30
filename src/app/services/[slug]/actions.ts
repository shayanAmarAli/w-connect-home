"use server";

import { api, ApiError } from "@/lib/api/http";
import type { PlatformOrder } from "@/lib/api/types";
import { hasSession, withAuth } from "@/lib/session";

// "Order This Service" (06). Guest checkout: anyone can order; a signed-in client's order is also linked to their account.
// This is a public POST endpoint, so every field is re-validated here (the backend checks only "not blank").

export type OrderFields = { name: string; phone: string; details: string };

export type OrderState = {
  fields?: OrderFields; // echoed back so a failed submit keeps what was typed
  errors?: Partial<Record<keyof OrderFields, string>>;
  error?: string;
  placed?: { ref: string; serviceName: string; phone: string };
};

const MAX_DETAILS = 2000; // the form's textarea maxLength matches (a "use server" file can only export functions)

// Pakistani mobile: 03XXXXXXXXX or +923XXXXXXXXX, spaces and dashes allowed.
const MOBILE = /^(?:\+92|0)3\d{9}$/;

export async function placeOrder(_prev: OrderState, form: FormData): Promise<OrderState> {
  const text = (key: string) => {
    const v = form.get(key);
    return typeof v === "string" ? v.trim() : "";
  };
  const serviceId = text("serviceId");
  const fields = { name: text("name"), phone: text("phone"), details: text("details") };
  const phone = fields.phone.replace(/[\s-]/g, "");

  const errors: OrderState["errors"] = {};
  if (!fields.name) errors.name = "Please enter your name.";
  if (!fields.phone) errors.phone = "Please enter your mobile number.";
  else if (!MOBILE.test(phone)) errors.phone = "Enter a Pakistani mobile number, e.g. 0300 1234567 or +92 300 1234567.";
  // The backend requires details (not blank), so an empty box would only fail there.
  if (!fields.details) errors.details = "Please tell us briefly what you need.";
  else if (fields.details.length > MAX_DETAILS) errors.details = `Please keep this under ${MAX_DETAILS} characters.`;
  if (!serviceId) return { fields, error: "This service could not be found. Please reload the page." };
  if (Object.keys(errors).length > 0) return { fields, errors };

  const body = { serviceId, clientName: fields.name, phone, details: fields.details };
  const send = (token?: string) => api<PlatformOrder>("/platform/orders", { method: "POST", body, token });

  try {
    // A token the backend rejects fails even this public endpoint with 401 (before anything is saved), so a session that
    // can't be renewed falls back to a guest order.
    const signedIn = await hasSession();
    const order = signedIn
      ? await withAuth(send).catch((e: unknown) => {
          if (e instanceof ApiError && e.status === 401) return send();
          throw e;
        })
      : await send();
    return { placed: { ref: order.id.slice(0, 8).toUpperCase(), serviceName: order.serviceName, phone: order.phone } };
  } catch (e) {
    if (e instanceof ApiError) return { fields, error: e.detail };
    throw e;
  }
}
