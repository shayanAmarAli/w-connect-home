import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/session";
import { ExpandMoreIcon, HomeIcon, LanguageIcon, LogoutIcon, SendIcon } from "./icons";
import { logOut } from "./site/auth/actions";
import { ResendVerification } from "./site/auth/resend-verification";
import { PersonPhoto } from "./site/person-photo";

// Header from the mockup: logo (from the Wakeel Connect site) | nav with the current section underlined | language, Login
// (or the signed-in user), Post a Brief. Only the account parts read the session; they stream in behind <Suspense> with
// the Login link as fallback, so the rest of the header stays in the static shell.
const NAV = [
  { key: "find-a-lawyer", label: "Find a Lawyer", href: "/find-a-lawyer", menu: true },
  { key: "services", label: "Our Services", href: "/services", menu: true },
  { key: "how-it-works", label: "How It Works", href: "/how-it-works" },
  { key: "about", label: "About Us", href: "/about" },
  { key: "blogs", label: "Blogs", href: "/blogs" },
] as const;

export type NavKey = "home" | (typeof NAV)[number]["key"] | "none";

export function SiteHeader({ active = "home" }: { active?: NavKey }) {
  return (
    <header className="relative z-20 bg-white">
      {/* The header's rounded bottom-right corner with dark green behind it; on the home page the green carries on into
          the hero's corner bands (hero.tsx). */}
      <svg aria-hidden viewBox="0 0 120 68" preserveAspectRatio="none" className="pointer-events-none absolute top-0 right-0 hidden h-full w-[120px] xl:block">
        <defs>
          <linearGradient id="swoosh-header" gradientUnits="userSpaceOnUse" x1="0" x2="120" y1="0" y2="0">
            <stop offset="0" stopColor="#1d7a55" />
            <stop offset="1" stopColor="#02533c" />
          </linearGradient>
        </defs>
        <path d="M0,68 C66,68 120,30.4 120,0 V68 Z" fill="url(#swoosh-header)" />
      </svg>
      <div className="relative mx-auto flex h-[68px] max-w-[1160px] items-center justify-between gap-4 px-5">
        <div className="flex items-center gap-6">
          <Link href="/" aria-label="WakeelConnect home" className="shrink-0">
            <Image src="/images/wakeel-connect-logo.png" alt="WakeelConnect" width={155} height={50} sizes="155px" preload className="h-auto w-[132px] sm:w-[155px]" />
          </Link>
          <span aria-hidden className="hidden h-9 w-px bg-line xl:block" />
          <nav aria-label="Main" className="hidden items-center gap-5 xl:flex">
            <Link href="/" aria-current={active === "home" ? "page" : undefined} className={`relative flex items-center gap-1.5 py-2 text-[13px] whitespace-nowrap ${active === "home" ? "font-semibold text-brand" : "font-medium text-ink hover:text-brand"}`}>
              <HomeIcon size={18} />
              Home
              {active === "home" && <span aria-hidden className="absolute inset-x-0 -bottom-1.5 h-0.5 rounded-full bg-brand" />}
            </Link>
            {NAV.map((item) => {
              const current = item.key === active;
              return (
                <Link key={item.label} href={item.href} aria-current={current ? "page" : undefined} className={`relative flex items-center gap-0.5 py-2 text-[13px] whitespace-nowrap ${current ? "font-semibold text-brand" : "font-medium text-ink hover:text-brand"}`}>
                  {item.label}
                  {"menu" in item && item.menu && <ExpandMoreIcon size={16} />}
                  {current && <span aria-hidden className="absolute inset-x-0 -bottom-1.5 h-0.5 rounded-full bg-brand" />}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <details className="group relative hidden xl:block">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink hover:bg-mint [&::-webkit-details-marker]:hidden">
              <LanguageIcon size={20} />
              EN
              <ExpandMoreIcon size={16} />
            </summary>
            <ul className="absolute top-full right-0 mt-2 w-36 rounded-xl border border-line bg-white p-1 text-sm shadow-card">
              <li>
                <span aria-current="true" className="block rounded-lg bg-mint px-3 py-2 font-semibold text-brand">English</span>
              </li>
            </ul>
          </details>
          <Suspense fallback={<LoginLink />}>
            <Account />
          </Suspense>
          {/* Under 400px the logo, this button and the menu don't fit side by side, so the label becomes screen-reader only
              and the button shows just its icon. */}
          <Link href="/post-a-brief" className="inline-flex items-center gap-2 rounded-full bg-brand px-3 py-2 font-heading text-sm font-bold whitespace-nowrap text-white shadow-soft hover:bg-brand-deep min-[400px]:px-4 sm:px-5">
            <span className="sr-only min-[400px]:not-sr-only min-[400px]:whitespace-nowrap">Post a Brief</span> <SendIcon size={18} className="-rotate-[25deg]" />
          </Link>
          {/* Below xl the nav doesn't fit, so it moves into this menu (not in the mockup). */}
          <details className="group relative xl:hidden">
            <summary aria-label="Menu" className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full border border-line text-ink [&::-webkit-details-marker]:hidden">
              <svg width="18" height="18" viewBox="120 -840 720 720" fill="currentColor" aria-hidden className="group-open:hidden">
                <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z" />
              </svg>
              <svg width="14" height="14" viewBox="200 -760 560 560" fill="currentColor" aria-hidden className="hidden group-open:block">
                <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z" />
              </svg>
            </summary>
            <nav aria-label="Main" className="absolute top-full right-0 mt-3 flex w-56 flex-col gap-1 rounded-2xl border border-line bg-white p-2 shadow-card">
              {[{ key: "home", label: "Home", href: "/" }, ...NAV].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={item.key === active ? "page" : undefined}
                  className={`rounded-xl px-4 py-2.5 text-sm ${item.key === active ? "bg-mint font-semibold text-brand" : "font-medium text-ink hover:bg-mint"}`}
                >
                  {item.label}
                </Link>
              ))}
              <Suspense fallback={<MobileLoginLink />}>
                <MobileAccount />
              </Suspense>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

const LoginLink = () => (
  <Link href="/login" className="hidden rounded-full border-[1.5px] border-brand px-5 py-2 font-heading text-sm font-semibold whitespace-nowrap text-brand hover:bg-mint sm:inline-flex">
    Login
  </Link>
);

const MobileLoginLink = () => <Link href="/login" className="rounded-xl px-4 py-2.5 text-sm font-medium text-ink hover:bg-mint sm:hidden">Login</Link>;

// shortcut: a backend failure shows the Login link instead of breaking every page's header; the gated pages and Server
// Actions still check the session themselves.
const signedInUser = () => getCurrentUser().catch(() => null);

async function Account() {
  const user = await signedInUser();
  if (!user) return <LoginLink />;
  const name = user.name || user.email || "Your account";
  return (
    <details className="group relative hidden sm:block">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-line py-1 pr-2.5 pl-1 text-sm font-semibold text-ink hover:bg-mint [&::-webkit-details-marker]:hidden">
        <PersonPhoto name={name} photoUrl={user.photoUrl} px={30} className="size-[30px] rounded-full" />
        {/* Beside the full nav (xl) there is no room for the name, so it stays for screen readers only; the menu shows the
            account. */}
        <span className="max-w-[140px] truncate xl:sr-only">{name}</span>
        <ExpandMoreIcon size={16} />
      </summary>
      <div className="absolute top-full right-0 mt-2 w-60 rounded-xl border border-line bg-white p-2 text-sm shadow-card">
        <p className="truncate px-3 pt-1.5 pb-2 text-body">
          Signed in as <span className="font-semibold text-ink">{user.email ?? name}</span>
        </p>
        {user.emailVerified === false && <ResendVerification className="mb-1 border-b border-line pb-1.5" />}
        <form action={logOut}>
          <button type="submit" className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-semibold text-ink hover:bg-mint">
            <LogoutIcon size={18} /> Log out
          </button>
        </form>
      </div>
    </details>
  );
}

async function MobileAccount() {
  const user = await signedInUser();
  if (!user) return <MobileLoginLink />;
  const name = user.name || user.email || "Your account";
  return (
    <div className="mt-1 border-t border-line pt-2 sm:hidden">
      <p className="flex items-center gap-2.5 px-4 py-2 text-sm font-semibold text-ink">
        <PersonPhoto name={name} photoUrl={user.photoUrl} px={28} className="size-7 rounded-full" />
        <span className="truncate">{name}</span>
      </p>
      {user.emailVerified === false && <ResendVerification className="px-1 text-sm" />}
      <form action={logOut}>
        <button type="submit" className="flex w-full items-center gap-2 rounded-xl px-4 py-2.5 text-left text-sm font-medium text-ink hover:bg-mint">
          <LogoutIcon size={18} /> Log out
        </button>
      </form>
    </div>
  );
}
