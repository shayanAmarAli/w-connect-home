import {
  AccountBalanceIcon,
  BadgeIcon,
  BalanceIcon,
  DescriptionIcon,
  FactCheckIcon,
  GavelIcon,
  GroupsIcon,
  HomeIcon,
  MenuBookIcon,
  MoreHorizIcon,
  ReceiptLongIcon,
  SellIcon,
  WorkIcon,
} from "@/components/icons";

// Legal services: the catalogue on Our Legal Services (05) and the fixed-fee detail pages (06). Copy for every service
// except Agreement Drafting is written for this build (the mockup only details Agreement Drafting); fees, delivery times
// and inclusions are sample values until there is an API. Replace with approved copy.
export type Service = {
  slug: string;
  title: string;
  short: string; // catalogue card text
  tagline: string;
  about: string;
  icon: (props: { size?: number; className?: string }) => React.ReactNode;
  fee: number;
  delivery: string;
  includes: string; // third stat chip / order-card row, e.g. "1 Revision Round"
  included: string[];
  whoFor: string;
  needs: string[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  inCatalogue: boolean;
  related?: string; // slug of a closely related service, linked from the detail page
};

const FOLLOW_UP = "1 Follow-up Call";
const REVISION = "1 Revision Round";

export const SERVICES: Service[] = [
  {
    slug: "property-law",
    title: "Property Law",
    short: "Land disputes, property transfer and ownership checks.",
    tagline: "A written review of your property papers and the options open to you.",
    about: "An advocate reviews your title documents, fard, registry or sale papers and explains, in writing, what they show and the usual next steps for a dispute, transfer or purchase.",
    icon: HomeIcon,
    fee: 8000,
    delivery: "3 Working Days",
    includes: FOLLOW_UP,
    included: ["Review of the property documents you share", "Written summary of the issues found", "Explanation of possible next steps", "One follow-up call to discuss the review"],
    whoFor: "Ideal for buyers, sellers, heirs, landlords and anyone facing a land or property dispute.",
    needs: ["Property location and type", "Title documents, fard or registry (if available)", "Sale agreement or transfer papers", "A short account of the dispute or transaction", "Any notices or court papers received"],
    steps: [
      { title: "Share Your Documents", text: "Upload your property papers and describe the matter." },
      { title: "Advocate Reviews", text: "A property lawyer goes through your documents." },
      { title: "Receive Written Review", text: "Get the review in PDF and a follow-up call." },
    ],
    faqs: [
      { q: "Does the review include a site visit or record search?", a: "No. The review covers the documents you share. Record searches at the land registry or revenue office can be arranged separately." },
      { q: "Can the advocate take my case to court?", a: "Court representation is not part of this service. You can discuss it with the advocate after the review." },
      { q: "What if some documents are missing?", a: "Share what you have. The review will point out which documents are missing and why they matter." },
    ],
    inCatalogue: true,
  },
  {
    slug: "family-law",
    title: "Family Law",
    short: "Divorce, khula, child custody and family matters.",
    tagline: "Confidential guidance on divorce, khula, custody and maintenance.",
    about: "Speak to a family lawyer about your situation and receive a written note on the process, the documents involved and the options available under Pakistani family law.",
    icon: GroupsIcon,
    fee: 6000,
    delivery: "2 Working Days",
    includes: FOLLOW_UP,
    included: ["Private consultation with a family lawyer", "Written note on the process and documents", "Overview of timelines in family court", "One follow-up call"],
    whoFor: "Ideal for spouses, parents and families dealing with divorce, khula, custody, guardianship or maintenance.",
    needs: ["Names of the people involved", "Nikahnama and CNIC copies", "Children's details (for custody matters)", "A short account of the situation", "Any notices or court papers received"],
    steps: [
      { title: "Share Your Situation", text: "Tell us briefly what you need help with." },
      { title: "Speak to a Lawyer", text: "A family lawyer reviews your details in confidence." },
      { title: "Receive Guidance", text: "Get a written note in PDF and a follow-up call." },
    ],
    faqs: [
      { q: "Is my information kept confidential?", a: "Yes. Your details are shared only with the advocate handling your matter." },
      { q: "Does this include filing a case?", a: "No. This service covers guidance. Filing and court representation can be discussed with the advocate separately." },
      { q: "Can I speak to a female lawyer?", a: "You can mention this preference when you share your details, and we will try to arrange it." },
    ],
    inCatalogue: true,
  },
  {
    slug: "corporate-commercial-law",
    title: "Corporate & Commercial Law",
    short: "Business registration, contracts and agreements.",
    tagline: "Help with registering a business and reviewing commercial contracts.",
    about: "Get guidance on choosing a business structure, the SECP or registrar process, and a review of one commercial contract, with comments marked on the document.",
    icon: WorkIcon,
    fee: 15000,
    delivery: "5 Working Days",
    includes: REVISION,
    included: ["Guidance on a suitable business structure", "Checklist for SECP or firm registration", "Review of one commercial contract", "One revision round on the comments"],
    whoFor: "Ideal for founders, small businesses, partners and companies entering commercial agreements.",
    needs: ["Business name and activity", "Names and CNICs of owners or directors", "Planned structure (sole proprietor, partnership, company)", "The contract to review (if any)", "Any questions you want answered"],
    steps: [
      { title: "Share Your Details", text: "Tell us about your business and the contract." },
      { title: "Lawyer Reviews", text: "A corporate lawyer prepares guidance and comments." },
      { title: "Receive Your Review", text: "Get the checklist and marked contract in PDF." },
    ],
    faqs: [
      { q: "Do you file the registration for me?", a: "Filing is not included. You receive a checklist and guidance; filing support can be quoted separately." },
      { q: "Are government fees included?", a: "No. SECP, registrar and other government fees are paid separately." },
      { q: "How long can the contract be?", a: "The fee covers one standard commercial contract. Longer or multiple documents may be quoted separately." },
    ],
    inCatalogue: true,
  },
  {
    slug: "criminal-law",
    title: "Criminal Law",
    short: "FIR, bail, defence and criminal cases.",
    tagline: "An early review of an FIR or criminal matter with a defence lawyer.",
    about: "A criminal lawyer reviews the FIR or charge and explains the process, including bail, in writing, so you understand where things stand and what to prepare.",
    icon: BalanceIcon,
    fee: 7000,
    delivery: "2 Working Days",
    includes: FOLLOW_UP,
    included: ["Review of the FIR or charge sheet", "Written explanation of the process", "Overview of bail procedure where relevant", "One follow-up call"],
    whoFor: "Ideal for people named in an FIR, their families, and complainants who want to understand the process.",
    needs: ["FIR number and police station", "Copy of the FIR (if available)", "Names of the people involved", "A short account of events", "Any court dates or orders received"],
    steps: [
      { title: "Share the Details", text: "Send the FIR and a short account of events." },
      { title: "Lawyer Reviews", text: "A criminal lawyer studies the case papers." },
      { title: "Receive Guidance", text: "Get a written note in PDF and a follow-up call." },
    ],
    faqs: [
      { q: "Is this an urgent bail service?", a: "No. For an arrest or urgent hearing, contact support so we can try to connect you with an advocate quickly." },
      { q: "Does the fee include court appearances?", a: "No. Representation in court is agreed with the advocate separately." },
      { q: "Is my information confidential?", a: "Yes. Your details are shared only with the advocate handling your matter." },
    ],
    inCatalogue: true,
  },
  {
    slug: "tax-fbr",
    title: "Tax & FBR",
    short: "Tax notices, appeals and FBR related matters.",
    tagline: "A drafted reply to an FBR or provincial tax notice.",
    about: "A tax advocate reviews the notice you received and drafts a reply for you to file, explaining what the notice asks for and which records support your response.",
    icon: ReceiptLongIcon,
    fee: 10000,
    delivery: "4 Working Days",
    includes: REVISION,
    included: ["Review of the tax notice", "Drafted reply ready for filing", "List of supporting records to attach", "One revision round"],
    whoFor: "Ideal for salaried individuals, business owners and companies who have received a tax notice.",
    needs: ["Copy of the notice", "NTN or CNIC", "Relevant tax returns", "Bank statements or records mentioned in the notice", "The reply deadline"],
    steps: [
      { title: "Share the Notice", text: "Upload the notice and your related records." },
      { title: "We Draft the Reply", text: "A tax advocate prepares your response." },
      { title: "Receive the Draft", text: "Get the reply in PDF and Word format." },
    ],
    faqs: [
      { q: "Do you file the reply on IRIS for me?", a: "Filing is not included. You receive the drafted reply to file yourself or through your tax adviser." },
      { q: "What if the deadline is very close?", a: "Mention the deadline when you order. Delivery times are counted in working days from when all records are received." },
      { q: "Does this cover appeals?", a: "No. Appeals before the Commissioner or tribunal are quoted separately." },
    ],
    inCatalogue: true,
  },
  {
    slug: "civil-litigation",
    title: "Civil Litigation",
    short: "Civil disputes, claims and lawsuits.",
    tagline: "An assessment of your civil dispute and the routes available.",
    about: "A civil lawyer reviews your documents and explains, in writing, the possible routes such as a legal notice, negotiation or a suit, and what each involves.",
    icon: GavelIcon,
    fee: 8000,
    delivery: "3 Working Days",
    includes: FOLLOW_UP,
    included: ["Review of your documents and claim", "Written assessment of possible routes", "Overview of court process and timelines", "One follow-up call"],
    whoFor: "Ideal for individuals and businesses with a civil claim, recovery, contract or injunction matter.",
    needs: ["Names of the parties", "A short account of the dispute", "Contracts, receipts or correspondence", "Amounts involved and key dates", "Any notices or court papers received"],
    steps: [
      { title: "Share Your Details", text: "Describe the dispute and upload documents." },
      { title: "Lawyer Assesses", text: "A civil lawyer reviews your claim." },
      { title: "Receive Assessment", text: "Get the assessment in PDF and a follow-up call." },
    ],
    faqs: [
      { q: "Will the assessment tell me if I will win?", a: "No lawyer can promise an outcome. The assessment explains the routes available and what each involves." },
      { q: "Can the same lawyer file my suit?", a: "Court work is not included, but you can discuss it with the advocate after the assessment." },
      { q: "Are court fees included?", a: "No. Court fees and other third-party charges are separate." },
    ],
    inCatalogue: true,
  },
  {
    slug: "banking-finance",
    title: "Banking & Finance",
    short: "Banking disputes, loan matters and finance law.",
    tagline: "Guidance on loan, recovery and banking disputes.",
    about: "A banking lawyer reviews your loan or account documents and any bank notices, and explains your position and the usual steps, including complaints to the bank or Banking Mohtasib.",
    icon: AccountBalanceIcon,
    fee: 9000,
    delivery: "3 Working Days",
    includes: FOLLOW_UP,
    included: ["Review of loan or account documents", "Written note on your position", "Guidance on complaint and recovery procedures", "One follow-up call"],
    whoFor: "Ideal for borrowers, account holders and businesses facing a bank notice, recovery or disputed charge.",
    needs: ["Bank name and account or loan type", "Loan agreement or account statements", "Notices or letters from the bank", "A short account of the dispute", "Amounts involved and key dates"],
    steps: [
      { title: "Share Your Details", text: "Upload the bank documents and notices." },
      { title: "Lawyer Reviews", text: "A banking lawyer studies your papers." },
      { title: "Receive Guidance", text: "Get a written note in PDF and a follow-up call." },
    ],
    faqs: [
      { q: "Can you deal with the bank on my behalf?", a: "Not as part of this service. Representation can be discussed with the advocate separately." },
      { q: "Does this cover Islamic banking products?", a: "Yes. Mention the product when you share your details." },
      { q: "What information is required to start?", a: "The documents listed above. Share what you have and the review will note anything missing." },
    ],
    inCatalogue: true,
  },
  {
    slug: "constitutional-law",
    title: "Constitutional Law",
    short: "Fundamental rights and constitutional matters.",
    tagline: "An assessment of a fundamental-rights or writ matter.",
    about: "A constitutional lawyer reviews your matter and explains whether a writ petition or another remedy may be available, what it would involve, and which documents are needed.",
    icon: MenuBookIcon,
    fee: 12000,
    delivery: "5 Working Days",
    includes: FOLLOW_UP,
    included: ["Review of your matter and documents", "Written note on possible remedies", "Overview of High Court procedure", "One follow-up call"],
    whoFor: "Ideal for citizens, employees and organisations affected by a government action or decision.",
    needs: ["The department or authority involved", "The order or decision being challenged", "A short account of events", "Related correspondence", "Key dates and any deadlines"],
    steps: [
      { title: "Share Your Details", text: "Describe the matter and upload the order." },
      { title: "Lawyer Assesses", text: "A constitutional lawyer reviews the remedies." },
      { title: "Receive Assessment", text: "Get the note in PDF and a follow-up call." },
    ],
    faqs: [
      { q: "Does this include filing a writ petition?", a: "No. Drafting and filing a petition is quoted separately after the assessment." },
      { q: "Are there time limits?", a: "Delays can affect remedies, so share any dates and deadlines when you order." },
      { q: "Are court fees included?", a: "No. Court fees and other third-party charges are separate." },
    ],
    inCatalogue: true,
  },
  {
    slug: "labour-law",
    title: "Labour Law",
    short: "Employment rights, labour disputes and HR law.",
    tagline: "Guidance on employment, termination and workplace disputes.",
    about: "A labour lawyer reviews your employment documents and explains your rights and obligations, and the usual routes such as a grievance notice or the labour court.",
    icon: BadgeIcon,
    fee: 6000,
    delivery: "3 Working Days",
    includes: FOLLOW_UP,
    included: ["Review of employment documents", "Written note on rights and obligations", "Guidance on grievance and labour court routes", "One follow-up call"],
    whoFor: "Ideal for employees, employers and HR teams dealing with termination, dues or workplace disputes.",
    needs: ["Employer and employee names", "Appointment letter or contract", "Termination or warning letters (if any)", "Salary slips or dues claimed", "A short account of the dispute"],
    steps: [
      { title: "Share Your Details", text: "Upload your employment documents." },
      { title: "Lawyer Reviews", text: "A labour lawyer studies your matter." },
      { title: "Receive Guidance", text: "Get a written note in PDF and a follow-up call." },
    ],
    faqs: [
      { q: "Is this for employees or employers?", a: "Both. Mention which side you are on when you share your details." },
      { q: "Does this include representation?", a: "No. Representation before the labour court is agreed with the advocate separately." },
      { q: "Can you review an HR policy?", a: "A short policy can be reviewed as part of this service; longer documents may be quoted separately." },
    ],
    inCatalogue: true,
  },
  {
    slug: "legal-documentation",
    title: "Legal Documentation",
    short: "Drafting and review of legal documents.",
    tagline: "Drafting or review of a standard legal document.",
    about: "Get an affidavit, undertaking, power of attorney, legal notice or similar document drafted from your instructions, or have an existing document reviewed.",
    related: "agreement-drafting",
    icon: DescriptionIcon,
    fee: 5000,
    delivery: "3 Working Days",
    includes: REVISION,
    included: ["Drafted from your instructions, not a generic template", "English or Urdu legal formatting", "Stamp-paper and attestation guidance", "One revision round"],
    whoFor: "Ideal for anyone who needs an affidavit, undertaking, power of attorney, legal notice or similar document.",
    needs: ["The type of document needed", "Names and CNICs of the people involved", "The purpose of the document", "Key facts, amounts and dates", "Any existing draft (if available)"],
    steps: [
      { title: "Share Your Details", text: "Tell us which document you need." },
      { title: "We Draft the Document", text: "A lawyer prepares or reviews your document." },
      { title: "Receive the Document", text: "Get your document in PDF and Word format." },
    ],
    faqs: [
      { q: "Can I get the document in Urdu or English?", a: "Yes. Choose the language when you share your details." },
      { q: "Do you provide stamp paper?", a: "No. You receive guidance on the stamp paper and attestation needed; those costs are separate." },
      { q: "Do you offer revisions?", a: "Yes. One revision round is included." },
    ],
    inCatalogue: true,
  },
  {
    slug: "consumer-rights",
    title: "Consumer Rights",
    short: "Consumer protection and complaints.",
    tagline: "A drafted complaint or legal notice for a consumer dispute.",
    about: "A lawyer reviews your purchase or service dispute and drafts a legal notice or consumer-court complaint for you, with guidance on where and how to file it.",
    icon: SellIcon,
    fee: 5000,
    delivery: "3 Working Days",
    includes: REVISION,
    included: ["Review of receipts and correspondence", "Drafted legal notice or complaint", "Guidance on the relevant consumer court", "One revision round"],
    whoFor: "Ideal for buyers of faulty products or poor services, and anyone with an unresolved complaint against a seller.",
    needs: ["Seller or service provider details", "Receipts, invoices or warranty cards", "Messages or emails with the seller", "A short account of the problem", "What you want as a resolution"],
    steps: [
      { title: "Share Your Details", text: "Describe the problem and upload receipts." },
      { title: "We Draft the Notice", text: "A lawyer prepares your notice or complaint." },
      { title: "Receive the Draft", text: "Get your document in PDF format." },
    ],
    faqs: [
      { q: "Do I need to send a legal notice first?", a: "Consumer laws usually expect a notice to the seller before a complaint. The lawyer will explain what applies to you." },
      { q: "Does this include filing in court?", a: "No. Filing and appearance are agreed with the advocate separately." },
      { q: "Do you offer revisions?", a: "Yes. One revision round is included." },
    ],
    inCatalogue: true,
  },
  {
    slug: "other-legal-services",
    title: "Other Legal Services",
    short: "Various other legal support services.",
    tagline: "A general consultation for matters not listed elsewhere.",
    about: "Not sure which service fits? Book a general consultation, and a lawyer will listen to your matter, explain it in plain words and suggest the right next step.",
    icon: MoreHorizIcon,
    fee: 4000,
    delivery: "2 Working Days",
    includes: FOLLOW_UP,
    included: ["Consultation with a suitable lawyer", "Plain-language explanation of your matter", "Suggested next steps in writing", "One follow-up call"],
    whoFor: "Ideal for anyone with a legal question who is unsure where to start.",
    needs: ["A short description of your matter", "Your city", "Any documents you already have", "Key dates and deadlines", "Your preferred language"],
    steps: [
      { title: "Share Your Matter", text: "Tell us briefly what you need help with." },
      { title: "We Match a Lawyer", text: "We find a lawyer suited to your matter." },
      { title: "Receive Guidance", text: "Get written next steps and a follow-up call." },
    ],
    faqs: [
      { q: "What kind of matters does this cover?", a: "Any matter not covered by the other services. If another service fits better, we will tell you." },
      { q: "Can I choose the lawyer?", a: "You can browse advocates on Find a Lawyer and mention a preference." },
      { q: "What information is required to start?", a: "A short description of your matter is enough to begin." },
    ],
    inCatalogue: true,
  },
  // The mockup's detail example (06). Not one of the 12 catalogue cards; linked from Legal Documentation.
  {
    slug: "agreement-drafting",
    title: "Agreement Drafting",
    short: "Custom agreements drafted around your needs.",
    tagline: "A custom agreement prepared around your needs.",
    about: "Agreements can cover rent, partnership, employment, sale, services or NDA arrangements. Get a professionally drafted agreement tailored to your specific needs.",
    icon: FactCheckIcon,
    fee: 12000,
    delivery: "4 Working Days",
    includes: REVISION,
    included: ["Drafted from your instructions, not a generic template", "English or Urdu legal formatting", "Stamp-duty and witnessing guidance", "One revision round"],
    whoFor: "Ideal for landlords, business partners, employers, employees, buyers and sellers, and service providers.",
    needs: ["Names of parties", "Purpose of agreement", "Key terms and responsibilities", "Payment/rent or other amounts and dates", "Any existing draft or supporting documents (if available)"],
    steps: [
      { title: "Share Your Details", text: "Tell us about your agreement needs." },
      { title: "We Draft the Agreement", text: "Our expert lawyer prepares your document." },
      { title: "Receive the Final Document", text: "Get your agreement in PDF format." },
    ],
    faqs: [
      { q: "Can I get the agreement in Urdu or English?", a: "Yes. Choose the language when you share your details; the agreement is formatted accordingly." },
      { q: "Do you offer revisions?", a: "Yes. One revision round is included. Further changes can be quoted separately." },
      { q: "What information is required to start?", a: "The names of the parties, the purpose, the key terms, any amounts and dates, and any existing draft." },
    ],
    inCatalogue: false,
  },
];

export function findService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
