import Image from "next/image";
import Link from "next/link";
import { FacebookIcon, LinkedinIcon, XLogoIcon, YoutubeIcon } from "./icons";

// Footer from the mockup: white logo (the Wakeel Connect site's logo on dark), links, social icons, legal row.
const LINKS = [
  { label: "Home", href: "/" },
  { label: "Find a Lawyer", href: "/find-a-lawyer" },
  { label: "Our Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];
const SOCIAL = [
  { label: "Facebook", icon: <FacebookIcon size={20} /> },
  { label: "YouTube", icon: <YoutubeIcon size={22} /> },
  { label: "LinkedIn", icon: <LinkedinIcon size={19} /> },
  { label: "X", icon: <XLogoIcon size={18} /> },
];

export function SiteFooter() {
  return (
    <footer className="bg-footer text-white">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="flex flex-col gap-6 border-b border-white/10 py-6 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" aria-label="WakeelConnect home" className="shrink-0">
            <Image src="/images/wakeel-connect-logo-white.png" alt="WakeelConnect" width={180} height={53} className="h-auto w-[180px]" />
          </Link>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-y-2 text-[13px] text-white/90">
            {LINKS.map((l, i) => (
              <span key={l.label} className="flex items-center">
                {i > 0 && <span aria-hidden className="mx-3 h-3.5 w-px bg-white/30" />}
                <Link href={l.href} className="hover:text-white hover:underline">{l.label}</Link>
              </span>
            ))}
          </nav>
          {/* No profile URLs were provided, so the icons are labelled but not yet linked. */}
          <ul className="flex items-center gap-6" aria-label="Social media">
            {SOCIAL.map((s) => (
              <li key={s.label} aria-label={s.label} title={`${s.label} (link coming soon)`}>
                {s.icon}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2 py-3.5 text-xs text-white/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 WakeelConnect. All rights reserved.</p>
          <p className="flex items-center gap-3">
            <Link href="/privacy" className="hover:text-white hover:underline">Privacy Policy</Link>
            <span aria-hidden className="h-3.5 w-px bg-white/30" />
            <Link href="/terms" className="hover:text-white hover:underline">Terms &amp; Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
