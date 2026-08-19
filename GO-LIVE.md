# Going live — the checklist

Do not switch the domain until every line here is ticked. The old site stays
online and untouched the whole time, so there is no risk in taking this slowly.

---

## Stage 1 — Content complete

- [ ] All six room rates entered in `src/data/rooms.ts`
- [ ] All day outing package prices, child rates and age bands in `src/data/packages.ts`
- [ ] Activity extra-cost prices in `src/data/activities.ts`
- [ ] Venue areas in sq ft, and theatre / U-shape / cluster capacities
- [ ] `PROPERTY.acres`, `restaurants`, `guestsHostedPerYear` filled in `src/config/site.ts`
- [ ] GPS coordinates of the gate in `ADDRESS.latitude` / `ADDRESS.longitude`
- [ ] All 39 `[[CONFIRM]]` markers in `src/data/faqs.ts` and `src/data/rooms.ts` resolved
- [ ] At least 6 real testimonials in `src/data/testimonials.ts`, each with a name, occasion and date
- [ ] Real menus written into `/dine/` and `/sunday-brunch/`
- [ ] Founder story written into `/about/`
- [ ] Legal pages reviewed — cancellation windows, advance percentages, refund timelines
- [ ] Social media URLs in `SOCIAL`, or left PENDING so they are omitted

## Stage 2 — Media

- [ ] Every `<Figure>` has a real photograph. `npm run build` reports how many remain.
- [ ] Hero poster image is under 200 KB, in AVIF or WebP
- [ ] Hero video under 4 MB, encoded with `-movflags +faststart`, no audio track
- [ ] Logo replaced with the real SVG
- [ ] A purpose-built 1200×630 social share image at `public/images/og-default.jpg`
- [ ] Favicon replaced

## Stage 3 — Connections

- [ ] Web3Forms access key set, and a test enquiry received in the right inbox
- [ ] Test the form for EVERY occasion option
- [ ] GA4 measurement ID set in `ANALYTICS.ga4Id`
- [ ] Microsoft Clarity ID set (optional but recommended)
- [ ] WhatsApp number confirmed, on a WhatsApp **Business** account
- [ ] Every WhatsApp link tested on a real phone — each must open with the correct pre-filled message

## Stage 4 — Build gate

- [ ] `npm run build -- --strict` passes with zero blockers AND zero warnings
- [ ] Every page renders completely with JavaScript disabled in the browser
- [ ] Lighthouse on mobile: Performance ≥ 95, Accessibility 100, Best Practices ≥ 95, SEO 100
- [ ] Tested on a real iPhone and a real Android phone, not just a desktop browser
- [ ] Tested on a genuinely slow connection

## Stage 5 — Deploy (before touching the domain)

1. Push the project to a GitHub repository.
2. Create a free Cloudflare Pages project connected to that repo.
   - Build command: `npm run build`
   - Output directory: `dist`
3. Cloudflare gives you a temporary address like `goldcoins.pages.dev`.
4. **Send that address to management and the team.** Everyone reviews it there.
5. Fix whatever comes back. Repeat until signed off.

- [ ] Preview URL reviewed and approved by management
- [ ] Reviewed by at least three people who are not involved in building it

## Stage 6 — The switch

**Do this on a weekday morning, not a Friday evening.**

1. Before anything: crawl the old site (Screaming Frog, free up to 500 URLs) and
   export every URL. Keep that list.
2. Verify every line of `public/_redirects` resolves in ONE hop to a 200.
3. **Check your email first.** If `@goldcoinsresort.in` email runs on the same
   server as the website, note the MX records BEFORE changing anything. Do not
   break the resort's email.
4. Point `goldcoinsresort.in` at Cloudflare Pages.
5. Set up a separate 301 from `goldcoinsresort.com` to `goldcoinsresort.in`.
6. In Google Search Console:
   - Verify the property
   - Submit `https://goldcoinsresort.in/sitemap-index.xml`
   - File a Change of Address for the `.com` → `.in` move
7. **Do not delete the old WordPress site yet.** Keep it running, unpublished
   or password-protected, for at least 30 days as a fallback.

- [ ] Old site crawled and URL list saved
- [ ] Email records checked and safe
- [ ] Domain pointed
- [ ] `.com` redirect live
- [ ] Sitemap submitted
- [ ] All old URLs spot-checked in a browser

## Stage 7 — First two weeks

- [ ] Check Search Console coverage and 404 reports **daily**
- [ ] Watch Clarity session recordings of the first 50 visitors
- [ ] Confirm enquiries are arriving and being answered within the promised 2 hours
- [ ] Re-run Lighthouse on the live site weekly
- [ ] After 30 days with no problems: take the old WordPress site down

---

## The things the website cannot fix — do these in parallel

1. **Resolve the Thrillophilia ₹499 listing.** It undercuts the site by 3×.
2. **Google Business Profile** — category, hours, 15–20 new photos a month.
3. **Reviews** — target 10–15 new Google reviews a month. TripAdvisor sits at
   2.9 from only 18 reviews, which is fixable by volume alone.
4. **One brand name everywhere** — "Gold Coins Club & Resort". Five variants
   are currently in circulation.
5. **Merge the duplicate Justdial listings.**
6. **Fix what the reviews complain about** — pool cleanliness, room condition,
   security. A better website pointed at an unfixed problem just produces more
   one-star reviews, faster.
