# WakeelConnect — website

The public WakeelConnect website. The homepage is built from its own full-page mockup; the other pages are built from
screens 01–11 in `website-dashboard-design/` (see `docs/` there, including the design decisions in
`design-variants.md`). The dashboards are a separate project, `wakeel-connect-dashboard`.

| Page | Route |
|---|---|
| Home | `/` |
| Find a Lawyer (01) | `/find-a-lawyer` (filters live in the URL: `?specialization=&city=&court=&fee=&minYears=&language=&minRating=&sort=&page=`) |
| Lawyer Profile (02) | `/lawyers/[id]` (the lawyer's UUID; legacy slugs also work) |
| Book a Consultation (03) | `/book-consultation?lawyer=<id>` (optional `&date=&slot=&mode=` prefill) |
| Post a Legal Brief (04) | `/post-a-brief` |
| Our Services (05), Service detail (06) | `/services`, `/services/[slug]` |
| How It Works (07) | `/how-it-works` |
| About (08) | `/about` |
| Blogs (09), Article (10) | `/blogs`, `/blogs/[slug]` |
| Login (11) | `/login` (one form for log in and sign up; forgot password) |
| Reset password, verify email | `/reset-password?token=`, `/verify-email?token=` (links from the backend's emails) |

## Backend

All data comes from the WakeelConnect API (`wakeel-connect-backend`, REST under `/api/v1`). Set `WAKEEL_API_URL` to
its base URL; it defaults to `http://localhost:8080/api/v1`. The browser never calls the API directly (it has no CORS
policy): pages fetch in Server Components behind `<Suspense>`, and writes go through Server Actions.

- `src/lib/api/http.ts` client (10 s deadline, problem-detail errors) · `types.ts` response shapes · `public.ts` reads.
- `src/lib/session.ts` keeps the login tokens in httpOnly cookies (`wc_at` 15 min, `wc_rt` 30 days, or the browser
  session without Remember Me) and refreshes them.
- Wired: lawyer search, profiles and reviews, booking slots, booking + wallet payment (with polling), Post a Brief,
  service catalogue and guest orders, blog, login / sign up / reset / verify, header sign-in state.
- Run the backend locally with `./mvnw spring-boot:run` in `wakeel-connect-backend` (Docker starts Postgres + MinIO;
  demo data is seeded; demo client `sara@demo.wakeelconnect.com`, password `wakeel123`).

Shared page parts: `src/components/site/ui.tsx`; lawyer, service, blog, auth and booking pieces live in subfolders of
`src/components/site/`.

**Not wired yet:**
- **No API for:** the contact form (`/contact` isn't designed either), the newsletter, the homepage testimonials and
  stats, and Google/Microsoft sign-in (shown as "Coming soon").
- **Images:** generated with Gemini. Hero photos are in `public/images/heroes/`, article thumbnails in
  `public/images/articles/`, the robot mascot in `public/images/mascot/`, plus `faisal-mosque.webp`. Find a Lawyer,
  Booking and Services reuse the homepage courthouse photos. Official partner logos (JazzCash, Easypaisa, Visa,
  Mastercard, Google, Microsoft) are still needed; they're shown as names with a generic icon.

**Stack:** Next.js 16.5.3 (App Router), React 19, TypeScript, Tailwind CSS 4. No other runtime dependencies.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Structure

```
src/app/layout.tsx              fonts (Inter + Manrope), metadata
src/app/page.tsx                homepage, sections in mockup order
src/app/globals.css             colour tokens and shadows
src/components/site-header.tsx  logo, nav, language, Login, Post a Brief, phone menu
src/components/hero.tsx         headline, intro, search (specialization + city from the API)
src/components/sections.tsx     categories, how it works, advocates, why choose, verification,
                                testimonials + FAQ, call-to-action banner
src/components/site-footer.tsx  footer
src/components/icons.tsx        inline SVG icons
public/images/                  logos and photos
```

## Where the design values come from

- **Layout, sizes and colours** are measured from the mockup image (853 × 1280px, treated as a 1280px-wide desktop
  page, i.e. ×1.5). There is no design file, so values are close but not exact.
- **Fonts and logos** come from the Wakeel Connect site: Inter (body), Manrope (headings), the colour logo and the
  white logo for the footer. The mockup's own logo is different; the Wakeel Connect logo is used on purpose.
- **Photos:** the hero photo (`header_image.jpeg`) and the advocate and client portraits are generated
  full-resolution images, as are the CTA courthouse (`cta-court.webp`) and the Tax & FBR icon. The skyline
  (`skyline-left.webp`, `skyline-right.webp`, one generated panorama split in two) and the verification illustration
  (`verification.webp`) are generated transparent images.
- **Icons** are Material Symbols Rounded (Apache-2.0) and Simple Icons 13.21.0 (CC0), with paths copied verbatim.

## Placeholders to replace

- Links to pages that don't exist yet (Find a Lawyer, Our Services, About Us, Blogs, Login, Post a Brief, FAQs,
  Contact, Privacy, Terms) point at planned URLs and currently return 404. The search form submits to
  `/find-a-lawyer?q=…&city=…`.
- "Find a Lawyer" and "Our Services" show a dropdown chevron in the mockup, but no menu content was supplied, so they
  are plain links. The language menu has English only.
- FAQ answers: the mockup shows only the questions; the answers restate what the page itself says.
- Social icons link to each platform's home page as a placeholder; replace with WakeelConnect's profile URLs.
- The advocate carousel shows one dot per scroll position. With the four advocates in the mockup, all fit on desktop
  (one dot); the mockup's three dots imply more advocates.
- The footer says "© 2025", as in the mockup.

## Responsive behaviour (not in the mockup)

The mockup is desktop only. Below 1280px the nav moves into a menu, grids drop to two columns and then one, the hero
photo sits under the search, the carousel arrows move beside the dots, and the call-to-action photo shows from
1024px. Checked at 320, 375, 390, 412, 768, 820, 1024, 1280, 1440 and 1920px: no sideways scroll, no overflow and no
overlapping controls.
