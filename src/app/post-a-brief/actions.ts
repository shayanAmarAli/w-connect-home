"use server";

import { api, ApiError } from "@/lib/api/http";
import type { ProblemView } from "@/lib/api/types";
import { withAuth } from "@/lib/session";
import { BRIEF_LIMITS } from "./limits";

// Posts a legal brief (POST /problems) as the signed-in user. The user comes from the session cookie, never from the
// form; the backend checks the category and city names against its lookups.

export type BriefInput = { title: string; specialization: string; city: string; description: string };
export type BriefResult = { ok: true; brief: ProblemView } | { ok: false; error: string; loginRequired?: boolean };

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export async function postBrief(input: BriefInput): Promise<BriefResult> {
  const brief = { title: text(input?.title), specialization: text(input?.specialization), city: text(input?.city), description: text(input?.description) };
  if (!brief.title || brief.title.length > BRIEF_LIMITS.title) return { ok: false, error: `Give your brief a title (up to ${BRIEF_LIMITS.title} characters).` };
  if (!brief.specialization || brief.specialization.length > 100) return { ok: false, error: "Please select a category." };
  if (!brief.city || brief.city.length > 100) return { ok: false, error: "Please select your city." };
  if (brief.description.length < BRIEF_LIMITS.descriptionMin || brief.description.length > BRIEF_LIMITS.descriptionMax) {
    return { ok: false, error: `Please describe your issue in ${BRIEF_LIMITS.descriptionMin}–${BRIEF_LIMITS.descriptionMax} characters.` };
  }
  try {
    const created = await withAuth((token) => api<ProblemView>("/problems", { method: "POST", body: brief, token }));
    return { ok: true, brief: created };
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) return { ok: false, error: "Please log in to post your brief.", loginRequired: true };
    return { ok: false, error: e instanceof ApiError ? e.detail : "Something went wrong. Please try again." };
  }
}
