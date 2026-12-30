"use server";

import { api, ApiError } from "@/lib/api/http";
import type { ConsultationMode, ConsultationView, PaymentMethod, PaymentPoll } from "@/lib/api/types";
import { withAuth } from "@/lib/session";

// Booking and its payment, as the signed-in user (identity comes from the session cookie; the backend checks the slot,
// the fee and that the poller is a participant). Payment is two-phase: a booking starts "requested" while the wallet push
// is approved, so the page polls the payment until it lands, fails or expires.

export type BookingInput = { lawyerId: string; mode: ConsultationMode; startsAt: string; paymentMethod: PaymentMethod; walletNumber?: string };
export type Failure = { ok: false; error: string; status?: number; loginRequired?: boolean; slotTaken?: boolean };

const MODES: ConsultationMode[] = ["phone", "in_person", "video"];
const METHODS: PaymentMethod[] = ["jazzcash", "easypaisa"];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// Pakistani mobile wallet: 03XX XXXXXXX, also +92 / 0092 / 92 prefixes, spaces or dashes allowed (the backend's rule).
const WALLET = /^(?:\+92|0092|92|0)3\d{9}$/;

const fail = (e: unknown): Failure => {
  if (e instanceof ApiError && e.status === 401) return { ok: false, error: "Please log in to continue.", status: 401, loginRequired: true };
  if (e instanceof ApiError) return { ok: false, error: e.detail, status: e.status, slotTaken: e.status === 409 };
  return { ok: false, error: "Something went wrong. Please try again." };
};

/** Returns the wallet number to send (undefined = the account's mobile), or null when it is not a valid number. */
const checkWallet = (raw: unknown) => {
  const wallet = typeof raw === "string" ? raw.trim() : "";
  if (!wallet) return undefined;
  return wallet.length <= 20 && WALLET.test(wallet.replace(/[\s-]/g, "")) ? wallet : null;
};

export async function bookConsultation(input: BookingInput): Promise<{ ok: true; booking: ConsultationView } | Failure> {
  const lawyerId = typeof input?.lawyerId === "string" ? input.lawyerId : "";
  const startsAt = typeof input?.startsAt === "string" ? input.startsAt : "";
  const walletNumber = checkWallet(input?.walletNumber);
  if (!/^[\w-]{1,64}$/.test(lawyerId)) return { ok: false, error: "Choose a lawyer to book." };
  if (startsAt.length > 40 || !Number.isFinite(Date.parse(startsAt))) return { ok: false, error: "Choose a time slot." };
  if (!MODES.includes(input?.mode)) return { ok: false, error: "Choose a meeting type." };
  if (!METHODS.includes(input?.paymentMethod)) return { ok: false, error: "Choose JazzCash or Easypaisa to pay." };
  if (walletNumber === null) return { ok: false, error: "Enter a valid Pakistani mobile wallet number (03XX XXXXXXX), or leave it empty." };
  try {
    const booking = await withAuth((token) =>
      api<ConsultationView>("/consultations", { method: "POST", token, body: { lawyerId, mode: input.mode, startsAt, paymentMethod: input.paymentMethod, walletNumber } }),
    );
    return { ok: true, booking };
  } catch (e) {
    return fail(e);
  }
}

export async function pollPayment(consultationId: string): Promise<{ ok: true; poll: PaymentPoll } | Failure> {
  if (typeof consultationId !== "string" || !UUID.test(consultationId)) return { ok: false, error: "Unknown booking." };
  try {
    return { ok: true, poll: await withAuth((token) => api<PaymentPoll>(`/consultations/${consultationId}/payment`, { token })) };
  } catch (e) {
    return fail(e);
  }
}

/** Sends a fresh wallet push for a booking still awaiting payment (same method and wallet). */
export async function retryPayment(consultationId: string): Promise<{ ok: true; poll: PaymentPoll } | Failure> {
  if (typeof consultationId !== "string" || !UUID.test(consultationId)) return { ok: false, error: "Unknown booking." };
  try {
    return { ok: true, poll: await withAuth((token) => api<PaymentPoll>(`/consultations/${consultationId}/payment/retry`, { method: "POST", token, body: {} })) };
  } catch (e) {
    return fail(e);
  }
}
