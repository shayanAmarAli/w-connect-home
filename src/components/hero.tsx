import Image from "next/image";
import { Suspense } from "react";
import { getLookups, getOfferedSpecializations } from "@/lib/api/public";
import { HeroCorner, HeroWaves } from "./hero-patterns";
import { ArrowForwardIcon, GavelIcon, LocationOnIcon, SearchIcon } from "./icons";
import { FilterForm } from "./site/lawyers/filter-form";
import { apiErrorDetail } from "./site/lawyers/load-error";
import { SelectField } from "./site/lawyers/search-fields";

// Hero: headline, intro and search on the left; courthouse photo on the right (4:3 source, focused slightly below
// centre so the entrance and steps stay in view when the box is wider than tall).

// The search: a specialization lawyers offer and a city from the API's lookups, submitted to Find a Lawyer. The options
// stream in; until then (or if they fail to load) the fields are disabled and Find a Lawyer opens unfiltered.
function HeroSearch({ specializations = [], cities = [], placeholder }: { specializations?: string[]; cities?: string[]; placeholder?: string }) {
  return (
    <FilterForm role="search" className="mt-7 flex flex-col gap-3 rounded-3xl bg-white p-3 shadow-card sm:flex-row sm:items-center sm:gap-4 sm:rounded-full sm:py-2 sm:pr-2 sm:pl-6">
      <SelectField icon={<GavelIcon size={24} className="shrink-0 text-brand" />} label="What do you need help with?" name="specialization" placeholder={placeholder ?? "All legal issues"} options={specializations} disabled={!!placeholder} className="flex-[1.3]" />
      <span aria-hidden className="hidden h-8 w-px bg-line sm:block" />
      <SelectField icon={<LocationOnIcon size={22} className="shrink-0 text-brand" />} label="Select City" name="city" placeholder={placeholder ?? "All cities"} options={cities} disabled={!!placeholder} />
      <button type="submit" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 py-2.5 font-heading text-[15px] font-bold whitespace-nowrap text-white hover:bg-brand-deep">
        <SearchIcon size={20} /> Find a Lawyer <ArrowForwardIcon size={18} />
      </button>
    </FilterForm>
  );
}

async function HeroSearchWithOptions() {
  let options;
  try {
    options = await Promise.all([getOfferedSpecializations(), getLookups()]);
  } catch (e) {
    apiErrorDetail(e); // rethrows anything that isn't an API failure
    return <HeroSearch placeholder="Unavailable right now" />;
  }
  const [specializations, lookups] = options;
  return <HeroSearch specializations={specializations} cities={lookups.cities.map((c) => c.name)} />;
}

export function Hero() {
  return (
    <section className="relative bg-linear-to-b from-white via-[#f4f9fd] via-35% to-white">
      {/* The waves run 48px past the bottom so the categories section's curved top edge (painted over them) has no gap at
          the corner. */}
      <HeroWaves className="-bottom-12 h-[calc(46%+48px)] w-[48%]" />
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

          <Suspense fallback={<HeroSearch placeholder="Loading…" />}>
            <HeroSearchWithOptions />
          </Suspense>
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

      <HeroCorner />
    </section>
  );
}
