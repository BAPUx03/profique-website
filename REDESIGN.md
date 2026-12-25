# PROFIQUE website redesign

What the site is today, what stays, and what changes in the new UI, motion and scroll design.

Status: **all six phases built.** Ready to launch on Vercel once it is committed and the environment variables below are set.

Phase 6 results (production build, tested in Edge, Firefox and WebKit, at phone and desktop sizes):
- **Every page, every mode:** no page errors and no sideways scrolling, with normal motion, reduced motion and scripts off. With reduced motion every page reads top to bottom with nothing hidden. With scripts off all text is there; the animated brand scenes stay empty, as they did before the redesign.
- **Accessibility (axe):** fixed contrast in the discipline rows, labels on decorative scenes and the 2D tub, and keyboard access to the tickers when they scroll by hand. One finding is left on purpose: yellow-on-red lettering inside Dhaasu's own scene artwork.
- **Speed (Lighthouse, phone settings):** main content shows in 1.2–1.5 s on most pages, layout shift is 0 everywhere, and best practices and SEO score 100. Changes made:
  - The hero's 3D mark builds after the first paint and without the costly studio-room lighting.
  - The finale sphere builds only when it comes near.
  - The ten cinema scenes start only when the cinema comes near.
  - Devices that draw WebGL in software get the 2D version.
  - Three.js is not in the first download.
- **What remains:** about 1.4 s of blocking time on the homepage under Lighthouse's 4× slowed phone, from setting up the scroll animations. This is normal for an animation-led site. Check it on a real mid-range phone after launch.

Launch on Vercel:
1. Commit and push to the branch Vercel deploys from.
2. In Vercel, Project Settings, Environment Variables, set the variables listed in `.env.example`: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `BREVO_API_KEY`, `NEXT_PUBLIC_SITE_URL` (the live address, no trailing slash) and `CRON_SECRET`.
3. Deploy, then open the preview: send a test brief, check the lead mail, and try the 3D on a real phone.

Phase 5 notes, where the build differs from section 4.4:
- **Services:** the peeling title uses six short words (Identity, Packaging, Posters, Films, Websites, PR), so it fits any screen. The service names themselves head each colour chapter.
- **Process:** the pinned timeline is the homepage process line again, with each phase's outputs as stickers (wide screens). The detailed phases follow below.
- **About:** no team photo strip, because there are no photos yet. The logo construction moved up to follow the opening, and the numbers use the homepage odometer.
- **PR:** the 3D reel carousel is built in CSS, not Three.js: lighter, and it settles with one phone facing you after a drag.
- **Careers:** the dot of the opening line chases the mouse. Roles stay in the existing open-and-close rows; there are none open right now, so the page invites portfolios.
- **Contact:** the brief keeps its existing step-by-step form and progress dot, on a wider stage of its own.

Phase 4 notes, where the build differs from section 4.4:
- **3D packs use only real artwork.** Pick & Bite's flat label is wrapped on a 3D tub that turns all the way round. The other packs exist only as front photos, so they are shown as pouches that tilt up to about 50° and spring back, never showing an invented back. Tubs, cans, boxes and drinks are left out of the pouch spread. Flat print labels for more packs would let them turn fully.
- **The index preview** shows each project's first design, not its live scene, so hovering stays instant.
- **Next project does not open by itself.** The scene grows to fill the screen as you scroll and is one click away; opening it automatically would cut visitors off from the contact section and footer.
- **The archive** keeps every panel on the page and opens the right tab from addresses like /work#films, which the footer uses.

Phase 3 notes, where the build differs from section 4.3:
- **Numbers:** the four counted on the About page (brands, packs, design pieces, films and reels), computed from the work on the site so they stay true. No "years", because no founding year is on the site.
- **Hero:** the 3D mark replaces the "window into the work reel". The mark flies the visitor through the counter of the p into the manifesto, and the headline letters scatter on the way. The work reel section is gone from the home page.
- **Disciplines:** the four services plus PR & marketing (five rows), each with a strip of real work.
- **PR stage:** kept as it was. The 3D reel carousel moves to the PR page in phase 5.
- **Removed from the home page:** brand marquee, poster marquee, websites shelf, capability cards, horizontal process track and journal preview. Their components stay where other pages use them; the ones nothing used any more were deleted.
- **3D:** Three.js loads only when a 3D piece is needed. With reduced motion, data saver, low device memory or no WebGL 2, the 2D mark and the 2D full stop stay.

Phase 2 notes, where the build differs from section 4.2:
- **Logo ring as a scroll dial: dropped.** Drawing the ring by scroll would show a broken logo at the top of every page, and the logo is used as delivered. Reading progress stays in the lime line under the header.
- **Shared-element morph:** brand cards open the gallery on the spot instead of navigating, so the morph runs where a page really leads to a case study. That is the "Next project" scene, which grows into the next case study's hero.
- **Menu preview:** it shows the existing picture of each page, not a live scene, so the menu opens instantly.
- **No availability claim in the menu.** The badge says "We usually reply within 24 hours", which the site already promises. The clock shows India time (IST), because the studio's city is not on the site.
- **The page "falling" into the footer:** the footer content rises into place as it scrolls in. This uses CSS view timelines, so it plays in Chrome, Edge and Safari; Firefox shows the footer still.

Phase 1 notes:
- The running chapter index lives in the header ("02 Manifesto"), not in the corner of each section. One live label reads cleaner than a number in every corner.
- Chapters name themselves from `data-chapter` or their first heading (`src/lib/chapters.ts`). Turning a chapter's page colour soft or lime takes one attribute, `data-tone`.
- The pF mark, menu and footer are untouched until phase 2.

---

## 1. The rules of the redesign

**The theme stays exactly as it is.**

| Kept | Value |
|---|---|
| Colours | Lime `#d7ff00`, black `#0b0b0b`, white, charcoal `#424242`, soft `#f4f4f1`, surface `#171717`, muted `#8a8a8a` |
| Fonts | Rubik for headings, Inter for body text (the same families; new weights may be added) |
| Logo and marks | The wordmark, the pF mark, the icon with its hand-drawn ring, used as delivered |
| The lime dot | The full stop that ends headings, fills buttons and opens the menu |
| Easing | `cubic-bezier(0.22, 1, 0.36, 1)` (`ease: "brand"`) as the house curve |
| Voice | The tagline "Make it unmistakable." and all existing copy |
| Dark by default | Black page, with soft and lime sections as accents |

**Also kept, because they work:**
- All content: projects, posters, films, reels, journal, services, process, careers, legal pages.
- The animated brand scenes: Khakhra, Dhaasu, Frylo, Samrat, Sky Choice, Gulaloo, Jupi, websites, poster fans. They are the best thing on the site. They get a better stage, not a rewrite.
- The brief form, the lead e-mails, the admin panel, Supabase, the vCard and the visiting card.
- SEO: metadata, sitemap, Open Graph images.
- The speed work just done: WebP, lazy images, lazy videos, caching.
- Accessibility: keyboard use, focus rings, skip link and reduced-motion fallbacks.

**What changes:** layout, composition, typography scale, the motion language, scroll choreography, navigation and transitions on every public page.

---

## 2. What is there today

### 2.1 Site structure

| Page | Sections, top to bottom |
|---|---|
| **Home** `/` | Hero ("Make it unmistakable." + drawing pF mark + throwable dot) → brand name marquee → manifesto (soft background, words fill on scroll) → 10 project cards stacked → WorkReel (all work thrown out of the icon) → PR stage (triangles close and open) → poster marquee (two tilted rows) → websites shelf → capabilities (4 sticky stacking cards) → process (horizontal pinned track) → journal preview → lime CTA |
| **Work** `/work` | Giant title → project grid → pack shelf → PR showcase → poster wall → logo wall → web shelf → films (filtered) → reels carousel → CTA |
| **Case study** `/work/[slug]` | Title + brand scene → BrandTale (words light up) → chapters (title left, text right) → brand story → BrandFlow steps → films → colours → ideas → next project → CTA |
| **Services** | Giant title → service accordion → 3 ways to work → FAQ accordion → CTA |
| **Process** | Giant title → horizontal process track → phase timeline (line draws down) → CTA |
| **About** | Hero with mark → marquee → scrub statement + count-up numbers → offers → brand index (picture rides along) → logo wall → logo construction (p + F slide together) → steps → visiting card → CTA |
| **PR** | Full PR stage → reels carousel → CTA |
| **Journal** | Giant title → filter + article list (cover follows the cursor) → CTA |
| **Careers** | Giant title → perks → roles accordion → CTA |
| **Contact** | Giant title → book a call + visiting card (tilts, flips to QR) → brief form (chips, flying dots on send) |
| **404, Privacy, Terms** | Giant title + text |

### 2.2 Global layer (on every page)

| Piece | What it does now |
|---|---|
| Preloader | Once per session, counts up while fonts and first images load, then hands over to the hero intro |
| Smooth scroll | Lenis on desktop, native on touch and with reduced motion |
| Header | Logo with self-drawing ring, "Start a project", round menu button; glass after scrolling, hides on scroll down, lime reading line at the bottom edge |
| Menu | Full screen; a lime dot grows from the button, links rise from masks, a work picture per link opens as a circle |
| Page transition | Lime circle grows from the clicked point with the mark in the middle, then lifts off the new page |
| Footer | Big statement, contact list, links, full-width wordmark whose letters rise and stretch toward the pointer |
| Film grain | 4% noise overlay on desktop |
| Live favicon | Animated tab icon that takes the colour of the brand on screen |

### 2.3 Motion library (`src/components/motion`)

| Component | Effect |
|---|---|
| SplitReveal | Heading characters or words slide up from masks, then the lime dot drops in |
| ScrubText | Words fill from 20% to 100% opacity with scroll |
| SlideLines | Two lines slide in from opposite sides with scroll |
| TiltIn | Starts tilted in 3D, straightens at the centre |
| ClipReveal / DotOpen | Window grows to full size / content opens from a dot |
| Parallax | Travel and rotation with scroll |
| RevealItems | Children rise in one after another |
| StackCards / PhoneStack | Sticky cards; the covered one shrinks and darkens |
| HorizontalPin | Section sticks and vertical scroll moves it sideways |
| Marquee | Endless row that speeds up and reverses with scroll |
| Magnetic | Buttons lean toward the cursor |
| CountUp | Numbers count up once in view |

GSAP 3.15 is installed with ScrollTrigger, SplitText, Flip and CustomEase registered in `src/lib/gsap.ts`.

### 2.4 Honest diagnosis: what holds it back

The parts are high quality, so the problem is direction, not craft.

1. **Every section speaks the same sentence.** Almost every block is "SplitReveal heading, then content rises in". After the third section the visitor knows what will happen, so nothing surprises.
2. **Every inner page opens the same way.** Work, Services, Process, Journal, Careers and Contact all start with one giant word and a paragraph. The pages feel like one template.
3. **The home page is too long and has no arc.** It has 12 sections of equal weight. There is no build-up, peak and release, and the strongest work (the scenes) is buried in a stack of 10 equal cards.
4. **No hero moment that belongs only to PROFIQUE.** The hero is a big headline and a mark. It is good, but a world-class studio site has one first-five-seconds idea people talk about.
5. **The layout is boxed.** Content sits in one centred 1280px container. There is little editorial tension: no oversized type bleeding off edges, no asymmetry, no full-bleed changes of colour.
6. **Typography has one register.** Everything is Rubik Bold at different sizes. There is no contrast between display, editorial and small mono-style labels.
7. **Navigation breaks continuity.** The lime wipe is nice, but a card and its case study have no visual connection; the page is simply replaced.
8. **The services, process and careers pages are lists and accordions.** They are the weakest pages and the ones clients read before calling.
9. **Interaction is mouse-only in spirit.** Hover effects carry a lot. On phones, where most Indian traffic is, some of the delight disappears.

---

## 3. The new direction: "The Unmistakable Dot"

One idea runs through the whole site: **the lime dot is the protagonist.** It is already the brand's full stop. In the new site it becomes the guide that travels with the visitor:
- it is the cursor;
- it loads the site;
- it carries you between pages;
- it marks where you are;
- it ends every sentence.

Everything else gets quieter so the dot and the work can be loud.

Three principles:

1. **Editorial, not template.** Layouts are composed like magazine spreads: huge type against small labels, asymmetric grids, full-bleed colour chapters, generous black space.
2. **Every section has its own move.** No motion pattern is used twice in a row. Each section is designed as a scene with a beginning, middle and end tied to scroll.
3. **Continuity.** Nothing just disappears. Cards become case studies, the dot becomes the transition, and colours flow from one chapter into the next.

---

## 4. What will change, piece by piece

### 4.1 Design system

| Area | Today | New |
|---|---|---|
| Type scale | Rubik Bold in 4 sizes | Three registers:<br>- **Display**: Rubik 800, up to 22vw, tight tracking, allowed to bleed off the edges.<br>- **Editorial**: Rubik 400 for large calm statements.<br>- **Label**: Inter 600, small caps, wide tracking, for numbers, indexes and meta.<br>Same font families, so the theme is kept. |
| Grid | One centred 1280px container | 12-column editorial grid with intentional offsets, full-bleed chapters and a wider 1600px frame on large screens |
| Section rhythm | Same padding everywhere | Three section sizes:<br>- **Chapter**: full screen, its own colour.<br>- **Spread**: tall, editorial.<br>- **Beat**: short break, such as a quote, number or marquee. |
| Colour flow | Fixed background per section | The page background itself shifts between black, soft and lime as chapters enter, so colour changes feel like lighting, not boxes |
| Labels | None | Running index in the corner of every chapter ("02 / Work"), live section name in the header |
| Buttons | Dot fills the pill | Kept and refined: the dot grows from the exact entry point of the cursor, and the label rolls |
| Radius and shadows | Mixed | One radius scale and no drop shadows except on the scene cards |

### 4.2 Global layer

| Piece | Today | New |
|---|---|---|
| **Cursor** | System cursor | A lime dot that follows with spring physics. It grows into a "View", "Play", "Drag" or "Open" label over interactive things, turns into a ring over text links, and blends (`mix-blend-mode: difference`) over images. Desktop only; touch keeps native behaviour. |
| **Preloader** | Counter | The dot draws the pF ring, the counter runs inside it, then the dot drops and becomes the full stop of the hero headline. One continuous move into the site. |
| **Page transitions** | Lime wipe | Two kinds:<br>1. **Shared element**: a project card morphs into its case-study hero, using React `<ViewTransition>`, which Next 16 supports without configuration.<br>2. **Dot transition** for everything else: the cursor dot swells to fill the screen and shrinks into the new page's heading dot.<br>The lime wipe stays as a fallback. |
| **Header** | Logo, CTA, menu button | Slimmer. It shows the live section name ("Selected work · 03"), and the logo ring doubles as a scroll-progress dial. It hides on scroll down and returns on scroll up. |
| **Menu** | Full-screen list + picture | Large staggered display links with a live preview: hovering a link plays that page's signature scene in a window that follows the pointer. On phones, swipeable chapters. It also shows current time in Ahmedabad, an availability badge and quick contact. |
| **Smooth scroll** | Lenis | Lenis kept and tuned per device. Adds scroll velocity effects: headings skew slightly and marquees stretch with speed. |
| **Footer** | Statement, list, wordmark | It becomes a finale: the page "falls" into the footer, and the wordmark is a physics toy (letters drop in and can be thrown with mouse or finger, using the existing throw-dot code). The contact details become a large email that copies on click. |
| **Grain** | Static noise | Kept, but subtly animated, and dropped completely on low-power devices |

### 4.3 Home page (new story, 8 chapters instead of 12 sections)

The home page becomes one arc: **promise → proof → how → invitation.**

| # | Chapter | What happens |
|---|---|---|
| 01 | **Hero: "Make it unmistakable."** | The headline fills the screen edge to edge in display type. The dot from the preloader lands as its full stop and can still be thrown. As you scroll, the headline splits apart letter by letter, and the gap opens into a window showing the work reel playing behind it. |
| 02 | **Manifesto** | The page turns soft. The statement is set large in editorial weight, and words light up one by one with scroll. Key words ("noticed", "picked up", "remembered") are replaced inline by tiny looping work clips. |
| 03 | **Selected work: the gallery** | The 10 brand scenes become a pinned, horizontal cinema. One scene fills the screen at a time, the brand's colour floods the background, and the name runs huge behind it. Scrolling moves to the next brand with a masked wipe. Clicking morphs straight into the case study. On phones, a full-screen swipe deck. |
| 04 | **Numbers beat** | A short black beat: three numbers (brands, pieces made, years) counted with odometer digits. |
| 05 | **Disciplines** | Packaging, posters, logos, films, websites, PR. Each is a row of huge text; hovering or tapping a row expands it into a strip of real work that slides with the cursor. Replaces both the capability cards and the poster/web shelves on the home page. |
| 06 | **PR stage** | Kept (the triangle reveal is strong), tightened to one screen, with the reels in a 3D carousel. |
| 07 | **Process** | Four phases as one scroll-scrubbed line: the dot travels along a path that draws itself, and each phase card unfolds as the dot reaches it. |
| 08 | **Invitation** | The CTA becomes the finale. The screen turns lime from the dot outward, "Have an idea? Let's make it real." is set in giant type, and the cursor turns into a "Start" button anywhere on the section. |

Journal preview and the brand marquee move off the home page. The journal keeps its own page, and the brand names move into the work gallery.

### 4.4 Inner pages

Every page gets its **own opening**, not the shared giant word.

| Page | New opening | New body |
|---|---|---|
| **Work** | Index view: every project as a row of huge names. Hovering shows the scene in a floating window, and a switch flips it to a grid view. | Filters by discipline animate with GSAP Flip, so cards travel to their new place instead of jumping. Shelves (packs, posters, logos, films, reels) become tabs of one "Archive" section instead of seven stacked sections. |
| **Case study** | The card from the previous page morphs into a full-screen scene hero, with the name in display type over it. | Editorial spreads: the challenge on the left with a pinned picture on the right, a colour palette that fills the screen chip by chip, big before/after or process strips, films inline. Next project is a full-screen teaser you scroll into, so you keep going without clicking. |
| **Services** | The six disciplines as giant stacked words. Scrolling peels them off one by one. | Each service is a chapter with its own colour, its deliverables as a ticker, real projects as a strip, and "ways to work" as three cards that flip. The FAQ becomes a clean two-column accordion. |
| **Process** | The four phase numbers drawn as outlined giant digits that fill with lime as you scroll. | One continuous pinned timeline where the dot moves through the phases, with outputs appearing as stickers. |
| **About** | Studio statement in editorial type with the pF mark building itself from the p and F (the existing AboutLogo, promoted to the hero). | Numbers beat, brand index kept and enlarged, values as a horizontal accordion, the team or studio as a photo strip if photos exist (see open questions), visiting card at the end. |
| **PR** | The triangle stage, kept as the hero | Reels in a 3D carousel, clients as cards with stacked covers (kept, restyled) |
| **Journal** | Featured article as a large editorial cover | List kept with the cursor-follow cover. Article pages get a reading progress dot, larger editorial type and pull quotes. |
| **Careers** | "Come make it unmistakable." with the cursor as the dot | Perks as a bento grid, roles as rows that open into a detail panel with an "Apply" button |
| **Contact** | The visiting card as the hero, large, tilting and flipping | The brief form as a conversation: one question per screen with big chips, progress shown by the dot, and the existing flying-dots send animation kept |
| **404** | The dot falls off the screen and can be thrown back | One button home |

### 4.5 Motion language (rules for every animation)

| Rule | Detail |
|---|---|
| One house curve, three speeds | Brand curve; 300ms for UI, 800ms for reveals, 1200ms for chapter moves |
| Scroll owns story, time owns UI | Section choreography is scrubbed to scroll, so it can be reversed. Hovers, clicks and the cursor are time-based. |
| No pattern twice in a row | Each section is assigned one signature move (mask, scrub, pin, morph, flip, physics) and neighbours must differ |
| Continuity over appearance | Things move from somewhere to somewhere; avoid fade-in-from-nothing |
| Velocity aware | Marquees, skews and parallax respond to how fast you scroll |
| Reduced motion | Every effect has a still, complete version (this is already the case and stays a hard rule) |
| Touch first | Each hover idea has a tap or swipe equivalent designed for phones, not just removed |

### 4.6 3D: where it earns its place

The rule: 3D only where it shows something a flat picture cannot. PROFIQUE makes packs people hold, posters people walk past and a mark people should remember, and those are physical things. Everywhere else, 3D would be decoration that costs speed.

**Real 3D (WebGL), three places only:**

| Where | What | Why it matters |
|---|---|---|
| **Home hero: the pF mark in 3D** | The mark becomes a solid, extruded object: lime with a soft satin finish and the hand-drawn ring around it. It turns slowly toward the cursor (on phones, toward the tilt of the device). The throwable dot can hit it and make it spin. On scroll, it moves forward and the camera flies through the counter of the p into the manifesto. | This is the first-five-seconds moment the site is missing (2.4, point 4). It is unmistakably PROFIQUE, not a stock 3D blob. |
| **Case studies: the pack you can pick up** | For packaging projects (Pick & Bite tub, Dhaasu, Frylo, Krinks packs), the real label art wrapped on a 3D tub, pouch or box. It turns as you scroll; drag to spin it, and pinch on phones. `TurningTub` and `draw-tub.ts` already wrap labels in 2D, so this is the same idea with real depth and light. | Packaging is the studio's core product. Letting a client "hold" the pack is the strongest proof of work possible, and no competitor site in India does it. |
| **The finale: the 3D dot** | In the invitation chapter, the lime dot becomes a glossy sphere that follows the cursor. Clicking it bursts it into the lime screen that leads to contact. | It ends the story told by the dot (section 3) in the same object that started it. |

**3D feeling with plain CSS (no extra download):**

| Where | Effect |
|---|---|
| Work gallery | Scene cards sit on a curved stage; the one in front faces you, its neighbours turn away in perspective as you scroll |
| Poster walls | Posters hang at slight angles and swing toward the cursor, with light sliding across them (like the visiting card shine) |
| PR reels | 3D carousel ring of phones (already in 4.3) |
| Process | The four phase cards stand in depth, and the dot travels "into" the screen from one to the next |
| Contact | The visiting card, already tilting and flipping in 3D, is kept and made larger |

**How it stays fast:**
- **Download:** Three.js is the one new dependency, about 150 KB, used directly without wrappers. It loads only after the page has appeared and only on the three sections above, never on first paint.
- **Fallback:** every 3D piece has the current 2D version as its fallback. That fallback is used:
  - before the 3D loads;
  - with reduced motion on;
  - on phones that report low memory;
  - where WebGL is unavailable.
- **Rendering:** it stops while off screen, and pixel density is capped at 2.
- **Models:** small (glTF, under 300 KB each). The packs are built from the label artwork that already exists, so no new photography is needed.

---

## 5. Guardrails

| Guardrail | Target |
|---|---|
| Performance | LCP under 2.5s, CLS under 0.1, INP under 200ms on a mid-range Android phone over 4G. Animate only `transform`, `opacity` and `clip-path`, and pause anything off screen. |
| Dependencies | One new library: Three.js, loaded only for the 3D pieces in 4.6. GSAP (ScrollTrigger, SplitText, Flip, CustomEase) + Lenis + React `<ViewTransition>` + CSS scroll-driven animations cover everything else. |
| Accessibility | Keyboard reachable, visible focus, real links (cards stay `<a>`), `prefers-reduced-motion` respected, text contrast AA on all three backgrounds |
| SEO | All text rendered on the server. Animation is applied on top, never required to read the page. |
| Vercel | Static and partial prerendering stay. Images go through `next/image`, and the caching rules stay. |

---

## 6. Phases

| Phase | Scope | Result you can review |
|---|---|---|
| 1. Foundation | Type registers, grid, section sizes, colour-flow background, labels, cursor, button refinements | Every page looks refreshed with nothing broken |
| 2. Global chrome | Preloader, header, menu, dot and shared-element transitions, footer finale | The site feels new on every click |
| 3. Home | The 8-chapter story, the 3D pF mark and the 3D dot finale | The flagship page done |
| 4. Work and case study | Index/grid work page, archive tabs, case-study spreads, 3D packs, next-project scroll | Portfolio done |
| 5. Remaining pages | Services, process, about, PR, journal, careers, contact, 404 | Whole site done |
| 6. Polish | Phone pass, reduced-motion pass, performance audit, cross-browser (Chrome, Safari, Firefox, iOS, Android) | Ready to launch on Vercel |

Each phase ends with a production build and a Vercel preview to review before the next one starts.

---

## 7. Open questions for you

1. **Photos of the team or studio.** Do you have any? They would make the About and Careers pages far stronger. Without them, those pages stay typographic.
2. **Numbers for the home page.** How many brands, pieces made and years are true and safe to show?
3. **The custom cursor.** It is a strong signature, but some people dislike it. Keep it, or limit it to the work sections?
4. **Home page length.** Is it fine to move the journal preview and brand marquee off the home page?
5. **Packs in 3D.** Which packaging projects should get the 3D pack first? Do you have the flat label files (print artwork) for them, beyond the pictures already on the site?
6. **Phases.** Build all six in one go, or review each on a Vercel preview first? Phase-by-phase review is recommended.
