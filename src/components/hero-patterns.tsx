// Decorations shared by the homepage hero (hero.tsx) and the inner-page heroes (site/ui.tsx PageHero).

// Corner bands under the header's rounded corner (site-header.tsx): pale mint, translucent green and dark green arcs that
// sweep from the header's bottom edge down to the right edge, over the photo. Starts 2px under the opaque header so
// fractional display scaling can't open a seam at the joint. Render it after the photo so it paints on top.
export function HeroCorner() {
  return (
    <svg aria-hidden viewBox="0 0 240 270" className="pointer-events-none absolute -top-0.5 right-0 hidden h-[270px] w-[240px] xl:block">
      <defs>
        <linearGradient id="hero-corner-dark" gradientUnits="userSpaceOnUse" x1="90" x2="240" y1="0" y2="0">
          <stop offset="0" stopColor="#1d7a55" />
          <stop offset="1" stopColor="#02533c" />
        </linearGradient>
      </defs>
      <path d="M0,0 C132,0 240,121.5 240,270 V0 Z" fill="#dcefe4" fillOpacity="0.85" />
      <path d="M50,0 C155,0 240,101 240,224 V0 Z" fill="#2f8a62" fillOpacity="0.6" />
      <path d="M90,0 C173,0 240,81 240,180 V0 Z" fill="url(#hero-corner-dark)" />
    </svg>
  );
}

// Layered mint waves rising from the bottom-left corner, behind the text. `className` sets where it sits and how big it is.
export function HeroWaves({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 600 240" preserveAspectRatio="none" className={`pointer-events-none absolute left-0 hidden lg:block ${className}`}>
      <path d="M0,40 C140,150 360,225 600,240 H0 Z" fill="#eaf3ee" />
      <path d="M0,120 C110,185 260,228 420,240 H0 Z" fill="#036343" fillOpacity="0.12" />
      <path d="M0,178 C70,212 150,233 240,240 H0 Z" fill="#036343" fillOpacity="0.22" />
    </svg>
  );
}
