import "server-only";

import { api, apiOrNull } from "./http";
import type { LawyerDirectoryPage, LawyerReview, LawyerSort, LawyerView, Lookups, PlatformService, PostCard, PostDetail, PublicStats, SlotDay } from "./types";

// Public reads (no login). They run at request time: with Cache Components these fetches are uncached, so the components
// that call them sit behind <Suspense>. Nothing here is cached on purpose: lawyer photo URLs are presigned and expire, and
// slots change by the minute.

export const getLookups = () => api<Lookups>("/reference/lookups");

export type LawyerFilters = {
  specialization?: string;
  city?: string;
  court?: string[];
  feeMin?: number;
  feeMax?: number;
  minYears?: number;
  language?: string;
  minRating?: number;
  /** Free text over the lawyer's name, bio and specializations (≤ 100 characters). */
  q?: string;
  sort?: LawyerSort;
  page?: number;
  size?: number;
};

export const searchLawyers = (filters: LawyerFilters = {}) => api<LawyerDirectoryPage>("/lawyers", { query: filters });

/** Only the specializations live lawyers actually offer (for search filters). */
export const getOfferedSpecializations = () => api<string[]>("/lawyers/specializations");

/** Languages live lawyers speak, alphabetical (the language filter's options). */
export const getOfferedLanguages = () => api<string[]>("/lawyers/languages");

/** Platform figures for the About page ("Our Impact"). */
export const getPublicStats = () => api<PublicStats>("/stats");

/** `ref` is the lawyer's UUID or legacy slug; null when there is no live lawyer by that reference. */
export const getLawyer = (ref: string) => apiOrNull<LawyerView>(`/lawyers/${encodeURIComponent(ref)}`);

export const getLawyerReviews = (ref: string) => api<LawyerReview[]>(`/lawyers/${encodeURIComponent(ref)}/reviews`);

/** One entry per day; an empty `slots` array means nothing bookable that day. Every slot is 30 minutes. */
export const getSlots = (ref: string, days = 14) => api<SlotDay[]>(`/lawyers/${encodeURIComponent(ref)}/slots`, { query: { days } });

export const getPlatformServices = () => api<PlatformService[]>("/platform/services");

export const getPlatformService = (ref: string) => apiOrNull<PlatformService>(`/platform/services/${encodeURIComponent(ref)}`);

export const getBlogTopics = () => api<string[]>("/blog/topics");

/** Featured first, then newest. */
export const getPosts = (topic?: string) => api<PostCard[]>("/blog/posts", { query: { topic } });

export const getPost = (ref: string) => apiOrNull<PostDetail>(`/blog/posts/${encodeURIComponent(ref)}`);
