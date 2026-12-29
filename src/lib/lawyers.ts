// The website's advocates, shared by Find a Lawyer (01), Lawyer Profile (02) and Book a Consultation (03). Same people,
// photos, ratings and fees as the homepage carousel and the client dashboard (design-variants D1). Sample data until
// there is an API.
export type Lawyer = {
  id: string;
  name: string;
  photo: string;
  area: string;
  practiceAreas: string[];
  city: string;
  court: "Supreme Court" | "High Court" | "District Courts";
  courtName: string;
  rating: number;
  reviews: number;
  years: number;
  fee: number;
  consultation: ("In-Person" | "Video Call" | "Phone Call")[];
  languages: string[];
  education: string[];
  about: string;
  clients: number;
};

export const LAWYERS: Lawyer[] = [
  {
    id: "ali-raza-khan", name: "Ali Raza Khan", photo: "/images/advocate-1.jpg", area: "Property & Civil Law",
    practiceAreas: ["Property & Land", "Civil Litigation", "Inheritance", "Tenancy", "Business Law"], city: "Lahore", court: "High Court", courtName: "Advocate High Court",
    rating: 4.8, reviews: 220, years: 10, fee: 5000, consultation: ["In-Person", "Video Call", "Phone Call"], languages: ["English", "Urdu", "Punjabi"],
    education: ["LLB (Hons), University of the Punjab", "LLM, University of London"],
    about: "Ali Raza Khan is a practising advocate of the Lahore High Court with over 10 years of experience in property, civil and inheritance matters. He helps clients with title disputes, partition suits, tenancy issues and contract enforcement, and is known for clear advice and steady follow-through.",
    clients: 520,
  },
  {
    id: "ayesha-fatima", name: "Ayesha Fatima", photo: "/images/advocate-2.jpg", area: "Family Law",
    practiceAreas: ["Family Law", "Divorce & Khula", "Child Custody", "Maintenance", "Inheritance"], city: "Karachi", court: "District Courts", courtName: "Advocate District Courts",
    rating: 4.8, reviews: 280, years: 8, fee: 4000, consultation: ["In-Person", "Video Call"], languages: ["English", "Urdu", "Sindhi"],
    education: ["LLB, University of Karachi"],
    about: "Ayesha Fatima handles family matters with care and discretion: divorce and khula, custody, maintenance and family settlements. She guides clients through each step of the family court process.",
    clients: 610,
  },
  {
    id: "usman-tariq", name: "Usman Tariq", photo: "/images/advocate-3.jpg", area: "Criminal Law",
    practiceAreas: ["Criminal Law", "Bail Matters", "Appeals", "Cyber Crime"], city: "Islamabad", court: "High Court", courtName: "Advocate High Court",
    rating: 4.7, reviews: 250, years: 12, fee: 5500, consultation: ["In-Person", "Video Call", "Phone Call"], languages: ["English", "Urdu"],
    education: ["LLB, International Islamic University", "LLM (Criminal Justice), Quaid-i-Azam University"],
    about: "Usman Tariq is a defence counsel with twelve years of trial and appellate experience, including bail, quashment and cyber-crime cases before the Islamabad High Court.",
    clients: 480,
  },
  {
    id: "faisal-mahmood", name: "Faisal Mahmood", photo: "/images/advocate-4.jpg", area: "Tax & FBR Law",
    practiceAreas: ["Tax & FBR", "Corporate & Commercial", "Customs", "Sales Tax"], city: "Rawalpindi", court: "Supreme Court", courtName: "Advocate Supreme Court",
    rating: 4.7, reviews: 210, years: 15, fee: 4500, consultation: ["In-Person", "Video Call"], languages: ["English", "Urdu"],
    education: ["LLB, University of the Punjab", "ACMA"],
    about: "Faisal Mahmood advises individuals and companies on income tax, sales tax and FBR notices, from replies and audits to appeals before tribunals and the superior courts.",
    clients: 390,
  },
];

export function findLawyer(id: string) {
  return LAWYERS.find((l) => l.id === id);
}

export const formatPKR = (n: number) => `PKR ${n.toLocaleString("en-US")}`;
