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
// Placeholder destinations: replace with WakeelConnect's own profile URLs when they exist.
const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/", icon: <FacebookIcon size={20} /> },
  { label: "YouTube", href: "https://www.youtube.com/", icon: <YoutubeIcon size={22} /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: <LinkedinIcon size={19} /> },
  { label: "X", href: "https://x.com/", icon: <XLogoIcon size={18} /> },
];

export function SiteFooter() {
  return (
    <footer className="bg-footer text-white">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="flex flex-col gap-7 border-b border-white/10 py-10 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" aria-label="WakeelConnect home" className="shrink-0">
            <Image src="/images/wakeel-connect-logo-white.png" alt="WakeelConnect" width={180} height={53} sizes="180px" className="h-auto w-[180px]" />
          </Link>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-y-2 text-[13px] text-white/90">
            {LINKS.map((l, i) => (
              <span key={l.label} className="flex items-center">
                {i > 0 && <span aria-hidden className="mx-3 h-3.5 w-px bg-white/30" />}
                <Link href={l.href} className="hover:text-white hover:underline">{l.label}</Link>
              </span>
            ))}
          </nav>
          <ul className="-mx-2 flex items-center gap-2" aria-label="Social media">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WakeelConnect on ${s.label}`}
                  className="flex size-10 items-center justify-center rounded-full text-white/90 transition duration-200 hover:-translate-y-0.5 hover:bg-white/15 hover:text-white focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3 py-5 text-xs text-white/80 sm:flex-row sm:items-center sm:justify-between">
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
