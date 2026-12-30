import Image from "next/image";
import { BalanceIcon, GavelIcon, GroupsIcon, HomeIcon, ReceiptLongIcon, VerifiedUserIcon, WorkIcon } from "../../icons";

// Blog topics come from the API as free text; these maps give the known ones an icon and a thumbnail (the API has no
// images). Unknown topics fall back to the defaults. Kept out of blog.tsx ("use client") so server pages can call them.

const ICONS: Record<string, React.ReactNode> = {
  "Family Law": <GroupsIcon size={30} />,
  "Property & Real Estate": <HomeIcon size={30} />,
  "Criminal Law": <GavelIcon size={30} />,
  "Labour & Employment Law": <WorkIcon size={30} />,
  "Tax Law": <ReceiptLongIcon size={30} />,
  "Using Wakeel Connect": <VerifiedUserIcon size={30} />,
};

const THUMBS: Record<string, string> = {
  "Family Law": "/images/articles/family.webp",
  "Property & Real Estate": "/images/articles/property.webp",
  "Criminal Law": "/images/articles/rights.webp",
  "Labour & Employment Law": "/images/articles/business.webp",
  "Tax Law": "/images/articles/tax.webp",
};

export const topicIcon = (topic: string) => ICONS[topic] ?? <BalanceIcon size={30} />;

/** Publish dates are UTC instants; show the day it was in Pakistan. */
export const formatPostDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "Asia/Karachi" });

// Article thumbnail: the topic's photo, with the topic icon on mint behind it while it loads.
export function Thumb({ topic, className = "" }: { topic: string; className?: string }) {
  return (
    <span aria-hidden className={`relative flex items-center justify-center overflow-hidden bg-linear-to-br from-mint to-mint-strong text-brand [&_svg]:size-1/3 [&_svg]:max-h-16 [&_svg]:max-w-16 ${className}`}>
      {topicIcon(topic)}
      <Image src={THUMBS[topic] ?? "/images/articles/civil.webp"} alt="" fill sizes="(min-width: 1024px) 360px, 100vw" className="object-cover" />
    </span>
  );
}
