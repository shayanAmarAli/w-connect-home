import Image from "next/image";
import { Suspense } from "react";
import { BalanceIcon, BoltIcon, VerifiedUserIcon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LoginCard, LoginCardFromParams } from "@/components/site/login";

export const metadata = {
  title: "Login — WakeelConnect",
  description: "Sign in to WakeelConnect, your trusted partner for legal help in Pakistan.",
};

const FEATURES = [
  { title: "Find Verified Advocates", text: "Get help from trusted and verified lawyers.", icon: <BalanceIcon size={28} /> },
  { title: "Get Expert Advice", text: "Simple, fast and hassle-free.", icon: <BoltIcon size={28} /> },
  { title: "Your Privacy Matters", text: "Your data is always secure with us.", icon: <VerifiedUserIcon size={28} /> },
];

// Screen 11. ?next= (a same-site path) is where the user returns after logging in.
export default function LoginPage() {
  return (
    <>
      <SiteHeader active="none" />
      <main className="bg-linear-to-b from-white via-band to-white">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-stretch gap-6 px-5 py-8 lg:grid-cols-[1.35fr_1fr] lg:py-10">
          <section className="relative overflow-hidden rounded-3xl border border-line bg-linear-to-br from-mint via-white to-white">
            <div className="absolute inset-y-0 right-0 hidden w-[55%] md:block">
              <Image src="/images/heroes/login.webp" alt="" fill preload sizes="(min-width: 1024px) 680px, 85vw" className="object-cover [mask-image:linear-gradient(to_right,transparent,black_40%)]" />
            </div>
            <div className="relative p-6 sm:p-8 md:max-w-[60%] lg:max-w-[64%]">
              <p className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[13px] font-semibold text-brand shadow-soft">
                <VerifiedUserIcon size={16} /> Secure &amp; Trusted Platform
              </p>
              <h1 className="mt-4 font-heading text-[28px] leading-[1.08] font-extrabold tracking-[-0.02em] text-brand-deep sm:text-[40px] lg:text-[46px]">Welcome to WakeelConnect</h1>
              <p className="mt-3 font-heading text-lg font-bold text-navy">Your trusted partner for legal help in Pakistan.</p>
              <ul className="mt-6 flex flex-col">
                {FEATURES.map((f, i) => (
                  <li key={f.title} className={`flex items-center gap-4 py-3 ${i > 0 ? "border-t border-line" : ""}`}>
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-mint text-brand">{f.icon}</span>
                    <span>
                      <span className="block font-heading text-base font-bold text-navy">{f.title}</span>
                      <span className="block text-sm text-body">{f.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 -rotate-6 font-heading text-3xl font-extrabold text-brand italic">
                Legal Help.
                <span className="block pl-6">Made Easy.</span>
                <svg aria-hidden viewBox="0 0 200 16" className="mt-1 h-3 w-48 text-brand">
                  <path d="M4 12 C60 2 140 2 196 8" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </p>
            </div>
            <div className="relative h-[220px] md:hidden">
              <Image src="/images/heroes/login.webp" alt="" fill sizes="100vw" className="object-cover" />
            </div>
          </section>
          <Suspense fallback={<LoginCard />}>
            <LoginCardFromParams />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
