// Response and request shapes of the Wakeel Connect backend (docs/mobile-api-contract.md in wakeel-connect-backend, checked
// against the running API). Money is whole PKR, timestamps are UTC ISO strings (render in Asia/Karachi), enums are
// snake_case. Fields marked optional can be absent (the backend omits nulls on some records).

export type Lookups = {
  cities: { id: number; name: string }[];
  specializations: { id: number; name: string }[];
  barCouncils: { id: number; name: string }[];
  courts: { id: number; name: string; tribunal: boolean; sortOrder: number }[];
};

export type LawyerView = {
  id: string;
  name: string;
  initials: string;
  level: string;
  courtTier: string;
  city: string;
  area?: string | null;
  specializations: string[];
  primary: string;
  years: number;
  barCouncil: string;
  fee: number;
  rating: number;
  reviews: number;
  verified: boolean;
  featured: boolean;
  languages: string[];
  nextSlot?: string | null;
  bio?: string | null;
  education?: string | null;
  chamber?: string | null;
  officeAddress?: string | null;
  photoUrl?: string | null;
};

export type LawyerDirectoryPage = { items: LawyerView[]; total: number };

export type LawyerSort = "recommended" | "rating" | "fee_low" | "fee_high";

export type LawyerReview = {
  id: string;
  author: string;
  overall: number;
  dims: { communication: number; clarity: number; professionalism: number; value: number };
  comment?: string | null;
  createdAt: string;
  matter?: string | null;
  response?: string | null;
};

export type SlotDay = { date: string; label: string; slots: { startsAt: string; label: string }[] };

export type PlatformService = {
  id: string;
  slug: string;
  name: string;
  nameUrdu?: string | null;
  emoji?: string | null;
  pricePkr: number;
  timeline: string;
  blurb: string;
  includes: string[];
  custom: boolean;
};

export type PlatformOrder = {
  id: string;
  serviceName: string;
  pricePkr: number;
  clientName: string;
  phone: string;
  details?: string | null;
  status: "received" | "in_progress" | "delivered" | "cancelled";
  placedAt: string;
  statusChangedAt?: string | null;
};

export type PostCard = {
  id: string;
  slug: string;
  title: string;
  titleUrdu?: string | null;
  topic: string;
  excerpt: string;
  readMins: number;
  publishedAt: string;
  authorType: string;
  authorName: string;
  authorLawyerId?: string | null;
  authorLine?: string | null;
  featured: boolean;
};

// The first section of a post is usually an untitled introduction (heading null).
export type PostDetail = { card: PostCard; sections: { heading: string | null; paragraphs: string[] }[] };

export type UserRole = "client" | "lawyer" | "admin" | "super_admin";

export type User = {
  id: string;
  name?: string | null;
  mobile?: string | null;
  role: UserRole;
  email?: string | null;
  photoUrl?: string | null;
  profileComplete: boolean;
  /** Absent from older backends; treat as verified when missing so no false prompt is shown. */
  emailVerified?: boolean;
};

/** GET /stats: public platform figures. `averageRating` is review-weighted and absent until there is a review. */
export type PublicStats = {
  verifiedLawyers: number;
  citiesCovered: number;
  averageRating?: number | null;
  reviews: number;
  clientsServed: number;
  consultationsCompleted: number;
};

export type AuthResult = {
  accessToken: string;
  accessTokenExpiresInSeconds: number;
  refreshToken: string;
  newUser: boolean;
  user: User;
};

export type LookupState = "new" | "password" | "needs_reset";

export type ConsultationMode = "phone" | "in_person" | "video";
export type PaymentMethod = "jazzcash" | "easypaisa";

export type ConsultationView = {
  id: string;
  lawyerName?: string;
  lawyerId?: string;
  clientName?: string;
  mode: ConsultationMode;
  scheduledAt: string;
  status:
    | "requested"
    | "confirmed"
    | "completion_requested"
    | "declined"
    | "completed"
    | "cancelled_by_client"
    | "cancelled_by_lawyer"
    | "no_show"
    | "expired";
  feePkr: number;
  lawyerPhotoUrl?: string | null;
};

export type PaymentPoll = {
  status: "pending" | "held" | "released" | "refunded" | "failed";
  consultationStatus: ConsultationView["status"];
  method?: PaymentMethod;
  walletNo?: string;
  expiresAt?: string;
  lastAttemptStatus?: "initiated" | "pending" | "succeeded" | "failed" | "abandoned" | "unknown";
  lastAttemptFailureReason?: string;
};

export type ProblemView = {
  id: string;
  title: string;
  specialization: string;
  city: string;
  description: string;
  status: "open" | "proposal_accepted" | "closed";
  postedAt: string;
};
