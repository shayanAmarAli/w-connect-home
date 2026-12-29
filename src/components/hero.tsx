import Image from "next/image";
import { CitySelect } from "./city-select";
import { ArrowForwardIcon, GavelIcon, LocationOnIcon, SearchIcon } from "./icons";

// Hero: headline, intro and search on the left; courthouse photo on the right (4:3 source, focused slightly below
// centre so the entrance and steps stay in view when the box is wider than tall).
const CITIES = ["Lahore", "Karachi", "Islamabad", "Rawalpindi"];

export function Hero() {
  // No overflow-hidden on this section: the city list must be able to drop over the section below.
  return (
    <section className="relative bg-linear-to-b from-white via-[#f4f9fd] via-35% to-white">
      {/* Layered mint waves rising from the bottom-left corner, behind the text and search; they run 48px past the
          bottom so the categories section's curved top edge (painted over them) has no gap at the corner. */}
      <svg aria-hidden viewBox="0 0 600 240" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-12 left-0 hidden h-[calc(46%+48px)] w-[48%] lg:block">
        <path d="M0,40 C140,150 360,225 600,240 H0 Z" fill="#eaf3ee" />
        <path d="M0,120 C110,185 260,228 420,240 H0 Z" fill="#036343" fillOpacity="0.12" />
        <path d="M0,178 C70,212 150,233 240,240 H0 Z" fill="#036343" fillOpacity="0.22" />
      </svg>
      <div className="relative mx-auto max-w-[1160px] px-5 pt-10 pb-14 lg:min-h-[360px] lg:pt-12 lg:pb-16">
        <div className="relative z-10 max-w-[663px]">
          <h1 className="font-heading font-extrabold tracking-[-0.02em]">
            <span className="block text-[40px] leading-[1.05] text-brand-deep sm:text-[54px] lg:text-[66px]">Need a Lawyer?</span>
            <span className="block text-[34px] leading-[1.1] text-navy sm:text-[44px] lg:text-[53px]">We&apos;re Here to Help.</span>
          </h1>
          <p className="mt-4 text-base leading-[26px] text-body sm:text-[17px]">
            Find the right lawyer for your legal matter.
            <br />
            Get trusted advice and support — all in one place.
          </p>

          <form action="/find-a-lawyer" className="mt-7 flex flex-col gap-3 rounded-3xl bg-white p-3 shadow-card sm:flex-row sm:items-center sm:gap-4 sm:rounded-full sm:py-2 sm:pr-2 sm:pl-6">
            <label className="flex min-w-0 flex-[1.3] items-center gap-3">
              <GavelIcon size={24} className="shrink-0 text-brand" />
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-[13px] font-bold whitespace-nowrap text-ink">What do you need help with?</span>
                <input name="q" placeholder="e.g. Property dispute, family matter" className="w-full bg-transparent text-[11px] text-ink outline-none placeholder:text-muted" />
              </span>
            </label>
            <span aria-hidden className="hidden h-8 w-px bg-line sm:block" />
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <LocationOnIcon size={22} className="shrink-0 text-brand" />
              <CitySelect cities={CITIES} name="city" />
            </div>
            <button type="submit" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 py-2.5 font-heading text-[15px] font-bold whitespace-nowrap text-white hover:bg-brand-deep">
              <SearchIcon size={20} /> Find a Lawyer <ArrowForwardIcon size={18} />
            </button>
          </form>
        </div>
      </div>

      {/* Desktop: the photo fills the right edge and fades into the page on its left, as in the mockup. It runs 48px past
          the hero's bottom (offset by -mb-12) so the categories section's curved top covers its straight bottom edge. */}
      <div className="relative -mt-6 -mb-12 h-[272px] sm:h-[336px] lg:absolute lg:-top-0.5 lg:right-0 lg:-bottom-12 lg:mt-0 lg:mb-0 lg:h-auto lg:w-[534px] xl:w-[45%] 2xl:right-[max(0px,calc((100%-1600px)/2))] 2xl:w-[720px]">
        <Image
          src="/images/header_image.jpeg"
          alt="Sandstone courthouse with a columned entrance"
          fill
          preload
          sizes="(min-width: 1536px) 720px, (min-width: 1280px) 45vw, (min-width: 1024px) 534px, 100vw"
          className="object-cover object-[50%_60%] lg:[mask-image:linear-gradient(to_right,transparent,black_28%)] 2xl:[mask-image:linear-gradient(to_right,transparent,black_28%,black_88%,transparent)]"
        />
      </div>

      {/* Green swoosh down the right edge, continuing the header's corner (site-header.tsx), with a mint band inside it.
          It and the photo start 2px under the opaque header so fractional display scaling can't open a seam at the joint. */}
      <svg aria-hidden viewBox="0 0 140 600" preserveAspectRatio="none" className="pointer-events-none absolute -top-0.5 right-0 -bottom-12 hidden w-[140px] xl:block">
        <defs>
          <linearGradient id="swoosh-hero" gradientUnits="userSpaceOnUse" x1="68" x2="140" y1="0" y2="0">
            <stop offset="0" stopColor="#1d7a55" />
            <stop offset="1" stopColor="#02533c" />
          </linearGradient>
        </defs>
        <path d="M0,0 H140 V600 C130,420 20,200 0,0 Z" fill="#dbeee3" fillOpacity="0.85" />
        <path d="M68,0 H140 V600 C136,430 68,220 68,0 Z" fill="url(#swoosh-hero)" />
      </svg>
    </section>
  );
}
