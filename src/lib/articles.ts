import {
  AccountBalanceWalletIcon,
  AssignmentIcon,
  BadgeIcon,
  BalanceIcon,
  CurrencyExchangeIcon,
  DescriptionIcon,
  FavoriteIcon,
  ForumIcon,
  GavelIcon,
  GroupsIcon,
  HomeIcon,
  InfoIcon,
  KeyIcon,
  LocationOnIcon,
  PaidIcon,
  PaymentsIcon,
  ReceiptIcon,
  ReceiptLongIcon,
  SupportAgentIcon,
  WarningIcon,
  WorkIcon,
} from "@/components/icons";

// Blog articles for Blogs & Legal Guides (09) and the article page (10). The client dashboard's Legal Guides (19) links
// here by slug, so the six dashboard slugs must not change (design-variants B11: one copy of each article).
// General information written for the public site, not legal advice. Sample content until there is a CMS.

export type Topic = "Property Law" | "Family Law" | "Business Law" | "Criminal Law" | "Tax & FBR" | "Civil Law" | "Legal Process" | "Fundamental Rights";

type Icon = typeof HomeIcon;

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  topic: Topic;
  date: string; // date only, YYYY-MM-DD
  readTime: number; // minutes
  thumb: string; // generated thumbnail (assets T1–T9)
  intro: string;
  typesTitle: string;
  types: { label: string; icon: Icon }[];
  rightsTitle: string;
  rights: string[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  takeaways: string[];
};

// Newest first; the grid on 09 and the Related Articles rail on 10 keep this order.
export const ARTICLES: Article[] = [
  {
    thumb: "/images/articles/property.webp",
    slug: "property-dispute-in-pakistan",
    title: "Property Dispute? Know Your Legal Rights",
    excerpt: "Learn how to handle property disputes and protect your rights under Pakistani law.",
    topic: "Property Law",
    date: "2025-12-10",
    readTime: 5,
    intro:
      "Property disputes are common in Pakistan — whether it's a family home, a plot of land, or a commercial property. Knowing your legal rights can save you time, money, and stress. In this guide, we'll walk you through the key steps to deal with property disputes confidently and legally.",
    typesTitle: "Common Types of Property Disputes",
    types: [
      { label: "Ownership Disputes", icon: HomeIcon },
      { label: "Boundary Issues", icon: LocationOnIcon },
      { label: "Sale & Purchase Problems", icon: DescriptionIcon },
      { label: "Rental Disputes", icon: KeyIcon },
    ],
    rightsTitle: "Your Legal Rights",
    rights: [
      "Right to clear ownership and possession.",
      "Right to seek legal remedy through courts.",
      "Right to fair and transparent property transactions.",
      "Right to file a complaint against fraud or illegal occupation.",
    ],
    stepsTitle: "Steps to Resolve a Property Dispute",
    steps: [
      { title: "Gather Evidence", text: "Keep all documents like title deeds, sale agreements, land record extracts and correspondence." },
      { title: "Consult a Lawyer", text: "Get expert advice on the best legal approach." },
      { title: "File a Case", text: "If needed, file a case in the appropriate court." },
      { title: "Follow the Process", text: "Attend hearings and present your case." },
    ],
    takeaways: [
      "Know your property rights under Pakistani law.",
      "Keep proper documents for any property deal.",
      "Consult a qualified lawyer for professional guidance.",
    ],
  },
  {
    thumb: "/images/articles/civil.webp",
    slug: "understanding-fbr-appeals-process",
    title: "Understanding FBR Appeals Process",
    excerpt: "A step-by-step guide to file an appeal with FBR and your rights.",
    topic: "Tax & FBR",
    date: "2025-12-08",
    readTime: 6,
    intro:
      "If you disagree with an assessment, penalty or other order from an Inland Revenue officer, the law gives you the right to appeal. Appeals usually go first to the Commissioner Inland Revenue (Appeals) and then to the Appellate Tribunal Inland Revenue, with further remedies in the higher courts on questions of law. The exact route can depend on the type and amount of the case, and the deadlines are short, so it pays to act quickly.",
    typesTitle: "Common Reasons for a Tax Appeal",
    types: [
      { label: "Income Assessments", icon: AssignmentIcon },
      { label: "Penalties & Surcharges", icon: WarningIcon },
      { label: "Refund Rejections", icon: CurrencyExchangeIcon },
      { label: "Sales Tax Orders", icon: ReceiptIcon },
    ],
    rightsTitle: "Your Rights as a Taxpayer",
    rights: [
      "Right to receive a written order that explains its reasons.",
      "Right to be heard before an order is made against you.",
      "Right to appeal within the time the law allows.",
      "Right to be represented by a lawyer or authorised tax practitioner.",
    ],
    stepsTitle: "Steps to File an FBR Appeal",
    steps: [
      { title: "Read the Order", text: "Note the date you received it, the tax year and the amount in dispute." },
      { title: "Gather Records", text: "Collect your returns, the notices, your replies and supporting documents." },
      { title: "File on Time", text: "Submit the appeal with clear grounds before the deadline, which is often around 30 days." },
      { title: "Attend Hearings", text: "Present your case, and ask about a stay of recovery while the appeal is pending." },
    ],
    takeaways: [
      "Count appeal deadlines from the date you receive an order.",
      "Always reply to notices; silence can lead to an order against you.",
      "A tax lawyer can help you frame strong grounds of appeal.",
    ],
  },
  {
    thumb: "/images/articles/family.webp",
    slug: "family-law-in-pakistan",
    title: "Family Law in Pakistan: Key Things to Know",
    excerpt: "Get familiar with family law and your legal options in Pakistan.",
    topic: "Family Law",
    date: "2025-12-05",
    readTime: 5,
    intro:
      "Family law in Pakistan covers marriage, divorce, khula, dower, maintenance and child custody. Most of these matters are heard by Family Courts, which follow a simpler procedure than ordinary civil courts and try to reconcile the parties before deciding a case. Knowing the basics helps you protect yourself and your children.",
    typesTitle: "Common Types of Family Matters",
    types: [
      { label: "Nikah & Registration", icon: FavoriteIcon },
      { label: "Divorce & Khula", icon: DescriptionIcon },
      { label: "Maintenance", icon: PaymentsIcon },
      { label: "Child Custody", icon: GroupsIcon },
    ],
    rightsTitle: "Your Legal Rights",
    rights: [
      "Right to have your nikah registered and to keep a copy of the nikahnama.",
      "A wife's right to the dower (haq mehr) agreed in the nikahnama.",
      "Right to claim maintenance for a wife and children as the law provides.",
      "Right to approach the Family Court for khula, dissolution of marriage or custody.",
    ],
    stepsTitle: "Steps to Resolve a Family Dispute",
    steps: [
      { title: "Keep Your Documents", text: "Nikahnama, CNICs, children's birth records and proof of any payments." },
      { title: "Try Reconciliation", text: "The law provides for reconciliation efforts, through the union council or the Family Court." },
      { title: "Consult a Family Lawyer", text: "Understand your options, the right court and what to claim." },
      { title: "File in the Family Court", text: "Attend hearings and follow the court's directions on evidence and mediation." },
    ],
    takeaways: [
      "Register your nikah and keep the nikahnama safe.",
      "Custody decisions are guided by the welfare of the child.",
      "Get advice before signing any settlement or divorce papers.",
    ],
  },
  {
    thumb: "/images/articles/tax.webp",
    slug: "fbr-tax-guide",
    title: "Tax Filing in Pakistan: Simple Guide",
    excerpt: "Understand tax filing requirements and avoid common mistakes.",
    topic: "Tax & FBR",
    date: "2025-12-02",
    readTime: 6,
    intro:
      "Income tax returns in Pakistan are filed online with the Federal Board of Revenue (FBR) through its IRIS portal. The tax year runs from 1 July to 30 June, and FBR announces each year's filing deadline and any extension. Filing on time puts you on the Active Taxpayers List, which usually means lower withholding tax on transactions such as property, vehicles and banking.",
    typesTitle: "Common Types of Tax Matters",
    types: [
      { label: "Income Tax Returns", icon: DescriptionIcon },
      { label: "Wealth Statements", icon: AccountBalanceWalletIcon },
      { label: "Withholding Tax", icon: ReceiptLongIcon },
      { label: "Sales Tax Registration", icon: ReceiptIcon },
    ],
    rightsTitle: "Your Rights as a Taxpayer",
    rights: [
      "Right to file your return yourself or through an authorised representative.",
      "Right to know the reasons for any notice or assessment issued to you.",
      "Right to revise your return to correct genuine mistakes, within the rules.",
      "Right to appeal an assessment you disagree with.",
    ],
    stepsTitle: "Steps to File Your Tax Return",
    steps: [
      { title: "Register on IRIS", text: "Create your account on FBR's online portal; for individuals, the CNIC number serves as the tax number." },
      { title: "Collect Your Records", text: "Salary certificates, bank statements, withholding tax certificates and details of property or vehicles." },
      { title: "File the Return", text: "Declare your income, tax paid and, where required, your wealth statement before the deadline." },
      { title: "Keep Acknowledgements", text: "Save the filing receipts and reply to any FBR notice on time." },
    ],
    takeaways: [
      "If you are required to file, file on time every year.",
      "Keep your wealth statement consistent from year to year.",
      "Get professional help for notices or complex income.",
    ],
  },
  {
    thumb: "/images/articles/contract.webp",
    slug: "how-to-draft-a-legal-agreement",
    title: "How to Draft a Legal Agreement",
    excerpt: "Important tips for drafting a valid legal agreement.",
    topic: "Business Law",
    date: "2025-11-28",
    readTime: 5,
    intro:
      "Agreements in Pakistan are governed mainly by the Contract Act, 1872. An agreement is generally enforceable when it is made by parties who are legally able to contract, with their free consent, for a lawful purpose and lawful consideration. A clear written agreement on the correct stamp paper avoids most disputes before they start.",
    typesTitle: "Common Types of Agreements",
    types: [
      { label: "Sale Agreements", icon: HomeIcon },
      { label: "Rent Agreements", icon: KeyIcon },
      { label: "Partnership Deeds", icon: GroupsIcon },
      { label: "Service Contracts", icon: WorkIcon },
    ],
    rightsTitle: "Essentials of a Valid Agreement",
    rights: [
      "Parties who are adults, of sound mind and legally able to contract.",
      "Free consent, without force, fraud or misrepresentation.",
      "A lawful purpose and lawful consideration.",
      "Clear terms that both sides understand and accept.",
    ],
    stepsTitle: "Steps to Draft an Agreement",
    steps: [
      { title: "Identify the Parties", text: "Write full names, CNIC numbers and addresses of everyone involved." },
      { title: "Write Clear Terms", text: "Price, payment schedule, duties, duration, termination and how disputes will be resolved." },
      { title: "Use the Correct Stamp Paper", text: "Stamp duty depends on the type of document and the province." },
      { title: "Sign Before Witnesses", text: "Have witnesses sign, and register the document where the law requires it." },
    ],
    takeaways: [
      "Never rely on a verbal promise for an important deal.",
      "Read every clause before you sign, and keep a signed copy.",
      "Have a lawyer review agreements involving property or large sums.",
    ],
  },
  {
    thumb: "/images/articles/rights.webp",
    slug: "your-rights-under-pakistani-law",
    title: "Your Rights Under Pakistani Law",
    excerpt: "Know your fundamental rights and how to protect them.",
    topic: "Fundamental Rights",
    date: "2025-11-25",
    readTime: 5,
    intro:
      "The Constitution of Pakistan guarantees every citizen a set of fundamental rights, including security of person, dignity, a fair trial, equality before the law and freedom of speech, movement and religion. Laws that conflict with these rights can be challenged, and the High Courts and the Supreme Court can enforce them.",
    typesTitle: "Key Fundamental Rights",
    types: [
      { label: "Life & Liberty", icon: FavoriteIcon },
      { label: "Fair Trial", icon: BalanceIcon },
      { label: "Freedom of Expression", icon: ForumIcon },
      { label: "Equality", icon: GroupsIcon },
    ],
    rightsTitle: "Your Legal Rights",
    rights: [
      "If arrested, the right to be told the grounds and to consult a lawyer of your choice.",
      "The right to be produced before a magistrate within 24 hours of arrest.",
      "The right to a fair trial and due process.",
      "The right to free and compulsory education for children aged 5 to 16.",
    ],
    stepsTitle: "Steps to Protect Your Rights",
    steps: [
      { title: "Know Your Rights", text: "Understand which right applies to your situation." },
      { title: "Keep a Record", text: "Note dates, names, documents and witnesses." },
      { title: "Use the Right Forum", text: "Complain to the department concerned, an ombudsman or the court, as appropriate." },
      { title: "Get Legal Help", text: "A lawyer can advise whether a constitutional petition or another remedy fits." },
    ],
    takeaways: [
      "Your fundamental rights are guaranteed by the Constitution.",
      "Stay calm and ask for a lawyer if you are arrested.",
      "Courts can enforce your rights when authorities do not.",
    ],
  },
  {
    thumb: "/images/articles/civil.webp",
    slug: "consumer-rights",
    title: "Consumer Rights",
    excerpt: "Know your rights as a consumer in Pakistan.",
    topic: "Civil Law",
    date: "2025-11-20",
    readTime: 6,
    intro:
      "Every province, and the Islamabad Capital Territory, has its own consumer protection law. These laws protect buyers against faulty products, poor services and misleading claims, and Consumer Courts in many districts hear complaints through a simpler process than an ordinary civil suit.",
    typesTitle: "Common Types of Consumer Complaints",
    types: [
      { label: "Defective Products", icon: WarningIcon },
      { label: "Poor Services", icon: SupportAgentIcon },
      { label: "Overcharging", icon: PaidIcon },
      { label: "Misleading Claims", icon: InfoIcon },
    ],
    rightsTitle: "Your Legal Rights",
    rights: [
      "Right to products that are safe and match what was promised.",
      "Right to clear information about price, quality and terms.",
      "Right to services provided with reasonable care and skill.",
      "Right to seek repair, replacement, refund or compensation through the proper forum.",
    ],
    stepsTitle: "Steps to Resolve a Consumer Complaint",
    steps: [
      { title: "Keep Proof", text: "Receipts, warranty cards, photos, messages and advertisements." },
      { title: "Contact the Seller", text: "Raise the problem in writing; consumer laws often expect a written notice before a claim." },
      { title: "File a Complaint", text: "If it isn't resolved, file a claim with the Consumer Court or consumer authority for your area." },
      { title: "Act Within Time", text: "Claims must be filed within a time limit, so don't wait too long." },
    ],
    takeaways: [
      "Always ask for a receipt and keep it.",
      "Put complaints in writing and keep copies.",
      "Check the time limit for complaints in your province.",
    ],
  },
  {
    thumb: "/images/articles/business.webp",
    slug: "business-legal-essentials",
    title: "Business Legal Essentials",
    excerpt: "Important legal tips for running your business in Pakistan.",
    topic: "Business Law",
    date: "2025-11-14",
    readTime: 6,
    intro:
      "Starting a business in Pakistan begins with choosing a structure: a sole proprietorship, a partnership registered with the Registrar of Firms, or a company registered with the Securities and Exchange Commission of Pakistan (SECP). Each brings different registration, tax and filing duties, and getting them right early prevents costly problems later.",
    typesTitle: "Key Legal Areas for a Business",
    types: [
      { label: "Registration", icon: BadgeIcon },
      { label: "Contracts", icon: DescriptionIcon },
      { label: "Employment", icon: GroupsIcon },
      { label: "Tax Compliance", icon: ReceiptLongIcon },
    ],
    rightsTitle: "Your Rights as a Business Owner",
    rights: [
      "Right to run your business under a lawful structure of your choice.",
      "Right to enforce contracts through the courts or agreed arbitration.",
      "Right to protect your brand by registering a trademark.",
      "Right to appeal tax and regulatory decisions you disagree with.",
    ],
    stepsTitle: "Steps to Set Up Legally",
    steps: [
      { title: "Choose a Structure", text: "Weigh liability, cost and paperwork for each option." },
      { title: "Register", text: "SECP for companies, the Registrar of Firms for partnerships, and FBR for tax." },
      { title: "Put Agreements in Writing", text: "Partnership deeds, supplier contracts and employment letters." },
      { title: "Stay Compliant", text: "File tax returns and annual filings and renew licences on time." },
    ],
    takeaways: [
      "Pick the business structure that fits your risk and growth plans.",
      "Written contracts protect you with partners, suppliers and staff.",
      "Missed filings can lead to penalties, so keep a compliance calendar.",
    ],
  },
  {
    thumb: "/images/articles/contract.webp",
    slug: "court-process-guide",
    title: "Court Process Guide",
    excerpt: "Step-by-step guide to court procedures in Pakistan.",
    topic: "Legal Process",
    date: "2025-11-10",
    readTime: 7,
    intro:
      "Pakistan's courts include civil and sessions courts in each district, a High Court in each province and in Islamabad, and the Supreme Court, alongside special courts and tribunals for family, banking, tax and other matters. Civil cases follow the Code of Civil Procedure and criminal cases the Code of Criminal Procedure. Knowing the main stages helps you prepare and keep track of your case.",
    typesTitle: "Common Types of Court Cases",
    types: [
      { label: "Civil Suits", icon: DescriptionIcon },
      { label: "Criminal Cases", icon: GavelIcon },
      { label: "Family Cases", icon: GroupsIcon },
      { label: "Appeals & Petitions", icon: BalanceIcon },
    ],
    rightsTitle: "Your Rights in Court",
    rights: [
      "Right to be represented by a lawyer of your choice.",
      "Right to be heard before a decision is made against you.",
      "Right to obtain certified copies of orders and judgments.",
      "Right to appeal or seek revision as the law allows.",
    ],
    stepsTitle: "Main Stages of a Court Case",
    steps: [
      { title: "Filing", text: "A civil case starts with a plaint; a criminal case usually starts with an FIR or a complaint." },
      { title: "Notice and Reply", text: "The other side is summoned and files a written statement or reply." },
      { title: "Evidence and Arguments", text: "Witnesses are examined and cross-examined, followed by final arguments." },
      { title: "Judgment and Appeal", text: "The court decides, and a party may appeal within the time limit." },
    ],
    takeaways: [
      "Keep track of every hearing date.",
      "A case can be dismissed if you fail to appear.",
      "Timelines vary, so ask your lawyer for a realistic estimate.",
    ],
  },
];

export function findArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}

// "Dec 10, 2025". Formatted in UTC so a date-only value never shifts a day.
export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" });
}
