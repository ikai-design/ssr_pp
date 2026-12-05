# SPEC — Homepage redesign, direction A "Jam energy"

Companion to `docs/PRD-homepage-redesign-2026-12.md`. Read the PRD first; it explains **why**. This document says exactly **what** to build, in which order, and how to check it.

---

## 0. Rules for the implementing agent (read before every task)

1. **One task = one commit** on branch `redesign/homepage-jam`. Commit message: `home: T<n> <short title>`. Don't push, merge or deploy unless Eugene asks.
2. **Do tasks in order.** Every task lists its prerequisites. Don't start task N+1 if task N's acceptance checks fail.
3. **Visual source of truth:** `prototypes/homepage-direction/index.html?v=a` (open it with `file://`) and `prototypes/homepage-direction/shots/a-1440.png` and `a-390.png`. When this SPEC and the prototype disagree, **this SPEC wins**. The prototype is a sketch; the SPEC fixes its mistakes.
4. **Never edit:** `index.html`, `scripts/prerender.mjs`, `src/seo/**`, `src/content/v2Faq.js`, `src/content/landingFaq.js`, `src/config.js`, `src/App.jsx` (routes), `src/main.jsx`, `src/entry-server.jsx`, `src/pages/LandingPage.jsx`, `src/pages/sandbox/**`, `src/legal.css`, `src/components/LegalDocumentLayout.jsx`, `src/components/ErrorShell.jsx`, `public/*-alternative/**`, `public/free-chrome-extension/**`, `public/blog/**`, `public/sitemap.xml`, `public/robots.txt`, `public/llms.txt`, `vercel.json`, `package.json` (no new dependencies).
5. **Never change these strings:** the H1 text, the hero subhead, the 8 FAQ items, the 4 compare link `href` values.
6. **Scope every new style to `.app-wrapper--home`.** ⚠️ `.app-wrapper--v2` is also used by `/privacy`, `/terms` and the error pages (`LegalDocumentLayout.jsx`, `ErrorShell.jsx`), and `v2lp.css` is bundled globally. Changing `.app-wrapper--v2` rules or tokens would restyle those pages, which the PRD forbids.
7. Copy marked `NEEDS APPROVAL` goes in exactly as drafted. Don't rewrite copy on your own.
8. If something is ambiguous, stop and ask. Don't guess facts (prices, ratings, competitor features).
9. After each task, run the **task check** (§9) and attach the screenshot paths in your report.
10. **Product UI = extension 2.7.0.** Any number, label or mock-up of the product (zoom depths, quality names, resolutions, aspect ratios, camera options) must come from PRD §6.4. Never use old-editor terms (Simple View, All Settings, Auto Spotlight) and never invent options.

Suggested model per task: **S** = Sonnet-class, **H** = Haiku-class is fine.

---

## 1. Repo facts

| Thing | Value |
|---|---|
| Stack | Vite 8, React 19, Tailwind 4 (used only by `src/pages/v2/animations/*`), `motion`, `lucide-react` |
| Dev | `npm run dev` → http://localhost:5173/ |
| Build | `npm run build` = `vite build` + `node scripts/prerender.mjs` (prerenders `/`, `/privacy`, `/terms` into `dist/`) |
| Homepage | Route `/` → `src/pages/v2/LandingPageV2.jsx` |
| Homepage styles | `src/App.css` (shared), `src/pages/v2/v2lp.css` (v2), `src/pages/v2/animations/animations.css` |
| Media paths | `src/pages/v2/v2Assets.js` → files in `public/demo/` and `public/v2/` |
| Scroll reveal | `src/components/ScrollReveal.jsx` (already respects reduced motion) |
| Config | `src/config.js` → `CHROME_WEB_STORE_URL`, `TALLY_FEEDBACK_URL`, `PRIVACY_POLICY_URL`, `TERMS_URL` |

---

## 2. Design tokens

Create **`src/pages/v2/home.css`** and import it in `LandingPageV2.jsx` **after** `./v2lp.css`. Add the class `app-wrapper--home` to the root `<div>` of `LandingPageV2` (keep the existing `app-wrapper app-wrapper--v2`).

### 2.1 Fonts
At the top of `home.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@500;600;700&family=JetBrains+Mono:wght@500&display=swap');
```
Inter is already loaded by `index.html`. Fraunces stays loaded by `v2lp.css`; leave it, since legal pages use it.

### 2.2 Token block (copy exactly)
```css
.app-wrapper--home {
  /* Colour */
  --h-bg: #f7f7f4;            /* page */
  --h-surface: #ffffff;       /* cards, frame */
  --h-surface-soft: #efefea;  /* media wells, chips */
  --h-ink: #121212;           /* text, CTA bg */
  --h-muted: #5b5b57;         /* secondary text: 6.35:1 on bg, 5.9:1 on surface-soft */
  --h-line: #e3e3dc;          /* hairlines, card borders (decorative) */
  --h-line-strong: #cfcfc6;
  --h-zoom: #ffd60a;          /* brand motif "zoom" – background only, ink text on top (13.3:1) */
  --h-zoom-soft: #fff1a8;     /* Free card bg; muted text on it 5.98:1 */
  --h-record: #e5372b;        /* decorative dot only – NEVER text (3.98:1) */
  --h-sticker-1: #c9ccff;     /* periwinkle */
  --h-sticker-2: #c8f2d3;     /* mint */
  --h-sticker-3: #ffd9c2;     /* peach */
  --h-sticker-4: #fff1a8;     /* butter */
  --h-grid: linear-gradient(rgb(0 0 0 / 0.045) 1px, transparent 1px) 0 0 / 32px 32px,
            linear-gradient(90deg, rgb(0 0 0 / 0.045) 1px, transparent 1px) 0 0 / 32px 32px;

  /* Type */
  --h-font-display: 'Instrument Sans', 'Inter', system-ui, sans-serif;
  --h-font-body: 'Inter', system-ui, -apple-system, sans-serif;
  --h-font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  --h-weight-display: 650;    /* Instrument Sans is variable 400–700 */
  --h-track-display: -0.045em;
  --h-type-h1: clamp(2.6rem, 1.2rem + 5.2vw, 5.4rem);
  --h-type-h2: clamp(2rem, 1.2rem + 2.8vw, 3.4rem);
  --h-type-h3: 1.3125rem;     /* 21px – card titles */
  --h-type-h3-sm: 1.0625rem;  /* 17px – small card titles */
  --h-type-lead: clamp(1.05rem, 0.95rem + 0.4vw, 1.25rem);
  --h-type-body: 1rem;
  --h-type-small: 0.875rem;
  --h-type-label: 0.75rem;    /* mono labels, uppercase, 0.06em tracking */

  /* Space */
  --h-section: 120px;
  --h-gap: 16px;
  --h-container: 1200px;

  /* Radius */
  --h-r-sm: 10px;
  --h-r-btn: 14px;
  --h-r-md: 16px;
  --h-r-lg: 24px;
  --h-r-xl: 32px;
  --h-r-pill: 999px;

  /* Shadow */
  --h-shadow-frame: 0 30px 80px -20px rgb(0 0 0 / 0.18), 0 2px 6px rgb(0 0 0 / 0.04);
  --h-shadow-sticker: 0 10px 24px -8px rgb(0 0 0 / 0.22), 0 0 0 1px rgb(0 0 0 / 0.05);
  --h-shadow-cta: 0 1px 0 rgb(255 255 255 / 0.15) inset, 0 4px 0 #000, 0 10px 24px rgb(0 0 0 / 0.14);

  /* Motion */
  --h-ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* Re-point legacy v2 tokens so restyled-but-unchanged sections pick up the new look */
  --v2-bg: var(--h-bg);
  --v2-bg-soft: var(--h-surface-soft);
  --v2-text: var(--h-ink);
  --v2-text-hover: #000;
  --v2-text-muted: var(--h-muted);
  --v2-border: var(--h-line);
  --v2-border-strong: var(--h-line-strong);
  --v2-display: var(--h-font-display);
  --v2-radius-lg: var(--h-r-lg);

  background: var(--h-bg);
  color: var(--h-ink);
}
@media (max-width: 600px) {
  .app-wrapper--home { --h-section: 80px; }
}
```
Also add, scoped: headings inside `.app-wrapper--home` (`.heading-1, .heading-2, .heading-3, .v2-display`) use `font-family: var(--h-font-display); font-weight: var(--h-weight-display); letter-spacing: var(--h-track-display);`.

### 2.3 Shared primitives (in `home.css`, all scoped under `.app-wrapper--home`)
| Class | Spec |
|---|---|
| `.h-container` | Same gutters as the v2 `.container`: `padding-inline: 60px`, `24px` at ≤ 639px (changed in T11 so new and restyled sections share one left edge; the original `min(1200px, …)` left new sections misaligned). Use it for new sections. Existing sections keep `.container`. |
| `.h-section` | `padding-top: var(--h-section);` The last section before the footer also gets `padding-bottom: var(--h-section)`. |
| `.h-label` | Mono label: `font: 500 var(--h-type-label)/1 var(--h-font-mono); letter-spacing: .06em; text-transform: uppercase; color: var(--h-muted);`. Text format: `[01] Use cases`. |
| `.h-h2` | `font-family: var(--h-font-display); font-weight: var(--h-weight-display); letter-spacing: var(--h-track-display); font-size: var(--h-type-h2); line-height: 1.05; text-wrap: balance; margin-top: 14px;` |
| `.h-h2 mark` | Yellow highlight word: `background: var(--h-zoom); color: var(--h-ink); padding: 0 .12em; border-radius: .18em; box-decoration-break: clone;` |
| `.h-lead` | `font-size: 18px; color: var(--h-muted); margin-top: 16px; max-width: 40rem;` |
| `.h-btn` | `display:inline-flex; align-items:center; gap:10px; min-height:52px; padding: 0 22px; border-radius: var(--h-r-btn); font: 600 16px/1 var(--h-font-body); transition: transform .18s var(--h-ease), box-shadow .18s var(--h-ease);` |
| `.h-btn--primary` | `background: var(--h-ink); color: #fff; box-shadow: var(--h-shadow-cta);` `:hover` → `transform: translateY(-1px)`; `:active` → `transform: translateY(3px); box-shadow: 0 1px 0 #000;` |
| `.h-btn--ghost` | `background: var(--h-surface); color: var(--h-ink); border: 1px solid var(--h-line);` `:hover` → `border-color: var(--h-ink)` |
| `.h-card` | `background: var(--h-surface); border: 1px solid var(--h-line); border-radius: var(--h-r-lg); padding: 26px; position: relative; overflow: hidden;` |
| Focus | `.app-wrapper--home :focus-visible { outline: 2px solid var(--h-ink); outline-offset: 3px; }` |
| Reduced motion | Inside `@media (prefers-reduced-motion: reduce)`, scoped to `.app-wrapper--home`: `animation: none !important; transition: none !important;` for `*, *::before, *::after`. |

Breakpoints (use only these): `≤ 480px` (small phone), `≤ 600px` (phone), `≤ 760px` (stickers off, tabs scroll), `≤ 960px` (tablet), `≥ 961px` desktop.

---

## 3. Final page order (in `LandingPageV2.jsx` `<main>`)

```
<HomeHero/>                     // T5 + T6
<ReviewWall/>                   // T15 – renders null when no reviews
<section id="use-cases">        // T7  label [01]
<section id="how-it-works">     // T8  label [02]
<FeatureBento/>  id="features"  // T9  label [03]
<FreeForever/>   id="free"      // T10 label [04]
<CompareSection/> id="compare"  // T11 label [05]
<section id="privacy">          // T12 label [06]
<section id="about">            // T13 label [07]
<section id="faq">              // T14 label [08]
<ClosingCta/>    id="get-started" // T16
```
Header nav (`HEADER_NAV_LINKS`): Use cases `#use-cases`, How it works `#how-it-works`, Features `#features`, Compare `#compare`, FAQ `#faq`.

---

## 4. Media

### 4.1 Files to produce (T2)
Create `public/v2/home/` and generate these. **Keep the originals; delete nothing.** No spaces in new filenames.

| Output | Source | Command |
|---|---|---|
| `tab-record.mp4` (placeholder until M3) | `public/demo/Demo_hero_June2026_New.mp4_OG.mp4` | `ffmpeg -y -i SRC -an -vf "scale=1600:-2:flags=lanczos,fps=30" -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart OUT` |
| `tab-zoom.mp4` (placeholder until M1) | `public/v2/compare/After.mp4` → later the **M1** clip | same |
| `tab-edit.mp4` (placeholder until M2; old editor, PRD R6) | `public/demo/Light_prod_demo_june_2026.mp4` | same |
| `use-client-handoff.mp4` | `public/v2/use-cases/Client handoff.mp4` | same, but `scale=1280:-2`, `-crf 28` |
| `use-product-walkthrough.mp4` | `public/v2/use-cases/Product walkthrough.mp4` | same as above |
| `use-bug-repro.mp4` | `public/v2/use-cases/Bug or support repro.mp4` | same as above |
| `*.jpg` poster for **each** mp4 above | the new mp4 | `ffmpeg -y -ss 1 -i OUT.mp4 -frames:v 1 -vf "scale=1280:-2" -q:v 5 OUT.jpg` |

Budgets: tab mp4 ≤ 1.5 MB and use-case mp4 ≤ 1.2 MB. If a file is over budget, raise `-crf` by 2 and retry (max `-crf 32`). Poster ≤ 80 KB; if over, use `-q:v 7`. This machine's ffmpeg has **no libwebp**, so posters are JPEG.

### 4.1b Screenshots from the 2.7.0 app (T2, and again whenever M2–M5 arrive)
Sources are Eugene's Retina PNGs (PRD §6.3, M2–M5), copied into `prototypes/homepage-direction/app-2.7.0/` (originals, untouched). Web files go to `public/v2/home/`.

1. **Crop** to the app window content (no macOS shadow, no desktop). Target ratio **16:9** for hero tabs (crop, don't stretch; keep the preview and the right panel fully visible).
2. **Camera bubble swap (only if PRD C8 says so):** Claude does this step, not the implementing model. Overlay the approved portrait with a circle mask at the bubble's exact position and size, then compare side by side with the original.
3. **Export two widths** as JPEG (this ffmpeg has no libwebp; it does have `libsvtav1`, but JPEG keeps it simple):
   `ffmpeg -y -i SRC.png -vf "scale=2000:-2:flags=lanczos" -q:v 3 OUT-2000.jpg` and `ffmpeg -y -i SRC.png -vf "scale=1000:-2:flags=lanczos" -q:v 3 OUT-1000.jpg`.
   Budgets: `-2000` ≤ 260 KB, `-1000` ≤ 90 KB. If over, raise `-q:v` by 1 (max 6). Check that small UI text stays legible at 1000 px.

| Output base name | Source | Used in |
|---|---|---|
| `tab-edit-shot` | M2 (Style tab + selected zoom block) | Tab 03 (replaces `tab-edit.mp4`) |
| `tab-record-shot` | M3 (recording in progress) | Tab 01 (replaces `tab-record.mp4`) |
| `tab-export-shot` | M4 (export popover, or progress state) | Tab 04 (replaces `ExportAnimation`) |
| `feat-ratios-shot` | M5 aspect-ratio dropdown *(optional)* | Bento "Crop and aspect ratios" (replaces `RatiosViz`) |

When M1 (the auto-zoom MP4) arrives, re-run the `tab-zoom.mp4` row of §4.1 with it as SRC; its poster must be an **unzoomed** frame (`-ss 0.5`).

### 4.2 `v2Assets.js` (T2)
Add a `home` key (keep existing keys untouched). A tab is either a **video** (`src` + `poster`) or a **shot** (`img` + `srcSet` + `width`/`height`). Swap an entry from video to shot when its M-item arrives; components must handle both.
```js
const H = `${import.meta.env.BASE_URL}v2/home/`;
const shot = (name) => ({ img: `${H}${name}-1000.jpg`, srcSet: `${H}${name}-1000.jpg 1000w, ${H}${name}-2000.jpg 2000w`, width: 2000, height: 1125 });
// …
home: {
  tabs: {
    record: { src: `${H}tab-record.mp4`, poster: `${H}tab-record.jpg` },   // → shot('tab-record-shot') when M3 arrives
    zoom:   { src: `${H}tab-zoom.mp4`,   poster: `${H}tab-zoom.jpg` },     // PLACEHOLDER – re-encode from M1; always a video
    edit:   { src: `${H}tab-edit.mp4`,   poster: `${H}tab-edit.jpg` },     // → shot('tab-edit-shot') when M2 arrives
    export: null,                                                          // → shot('tab-export-shot') when M4 arrives; null = ExportAnimation
  },
  useCases: {
    clientHandoff:      { src: `${H}use-client-handoff.mp4`,      poster: `${H}use-client-handoff.jpg` },
    productWalkthrough: { src: `${H}use-product-walkthrough.mp4`, poster: `${H}use-product-walkthrough.jpg` },
    bugSupportRepro:    { src: `${H}use-bug-repro.mp4`,           poster: `${H}use-bug-repro.jpg` },
  },
},
```

---

## 5. Components

All new components live in `src/pages/v2/home/`. Function components, named exports, no new dependencies. Icons come from `lucide-react` (already installed).

⚠️ `lucide-react` (this version) has **no `Chrome` icon** (brand icons were removed). Create `src/pages/v2/home/ChromeIcon.jsx` exporting an inline SVG (`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `strokeWidth=2`, `aria-hidden="true"`, `width/height` from a `size` prop, default 18) with exactly these shapes, copied from the prototype's `#i-chrome` symbol: `<circle cx="12" cy="12" r="9"/>`, `<circle cx="12" cy="12" r="3.5"/>`, `<path d="M12 8.5h8.5M9 14l-4.3-7.4M15 14l-4.2 7.4"/>`. Every `<Chrome …/>` in this SPEC means `<ChromeIcon/>`. Verified icon names that do exist: `ZoomIn`, `MousePointer2`, `Film`, `Mic`, `Image`, `Pause`, `FolderClosed`, `X`, `Check`, `ArrowRight`, `Star`.

### 5.1 `LazyVideo.jsx` (T3)
```jsx
<LazyVideo src poster label aspectRatio="16 / 9" active={true} className="" />
```
- Renders `<div class="h-video" style={{aspectRatio}}>` containing a `<video muted loop playsInline preload="none" poster={poster} aria-label={label}>`.
- **Loading:** `src` is assigned only when `active` is true **and** the element is within 200 px of the viewport (IntersectionObserver, `rootMargin: '200px'`) **and** `document.readyState === 'complete'` (otherwise wait for `window` `load`).
- **Playing:** play when `active` && ≥ 25 % visible && `document.visibilityState === 'visible'`. Otherwise pause. Listen to `visibilitychange`.
- **Reduced motion** (`matchMedia('(prefers-reduced-motion: reduce)')`, live-updating): never autoplay. Set `controls` so the user can play manually. Still assign `src` lazily on first `play` click (the poster shows meanwhile).
- **Error:** `onError`, then render `<img src={poster} alt="">` instead (keeps layout).
- SSR-safe: no `window` access during render (only in effects).
- CSS: `.h-video { position: relative; overflow: hidden; background: var(--h-surface-soft); } .h-video video, .h-video img { width: 100%; height: 100%; object-fit: cover; display: block; }`

**Acceptance:** on load of `/`, the Network tab shows **no** `.mp4` request until after the `load` event, and only for the active hero tab. Scrolling to use cases requests only the active use-case video.

### 5.2 Header (T4) — edit in `LandingPageV2.jsx`
- Nav links as in §3.
- Header CTA text: desktop `Add to Chrome — free`; at ≤ 480px show `Add to Chrome` only (wrap ` — free` in `<span className="h-hide-sm">`). `white-space: nowrap`. Keep `data-analytics-id="header-add-to-chrome"`. Add class `h-btn h-btn--primary` and keep `btn btn-primary btn-header-cta` for the existing layout rules. In the header only, reduce the size: `min-height: 40px; padding: 0 16px; font-size: 14px; border-radius: 11px; box-shadow: 0 3px 0 #000;`.
- Scrolled header background: `color-mix(in srgb, var(--h-bg) 82%, transparent)` with `backdrop-filter: blur(10px)`, scoped under `.app-wrapper--home`.
- Logo: unchanged SVG; text in `var(--h-font-display)` 600.
- Mobile menu: unchanged behaviour; update the link list to §3.

### 5.3 `HomeHero.jsx` (T5) — replaces `HeroOverlay` on the homepage
Leave `HeroOverlay.jsx` in the repo (unused is fine), and stop rendering it in `LandingPageV2`.

Markup (order matters):
```jsx
<section className="h-hero" aria-labelledby="hero-title">
  <div className="h-container">
    <p className="h-pill"><span className="h-rec-dot" aria-hidden="true" /><b>New</b> Webcam overlay and 4K export</p>
    <h1 id="hero-title" className="h-hero__title">
      Free screen recorder for Chrome with{' '}
      <span className="h-nowrap"><span className="h-chip"><ZoomIn aria-hidden="true" />automatic zoom</span>.</span>
    </h1>
    <p className="h-hero__sub">Every click becomes a smooth zoom. Add your webcam, trim, and export an MP4 — no watermark, no account, nothing uploaded.</p>
    <div className="h-hero__actions">
      <a href={CHROME_WEB_STORE_URL} target="_blank" rel="noreferrer" className="h-btn h-btn--primary" data-analytics-id="hero-add-to-chrome"><Chrome aria-hidden="true" />Add to Chrome — free</a>
      <a href="#features" className="h-btn h-btn--ghost" data-analytics-id="hero-see-features">See what it does<ArrowRight aria-hidden="true" /></a>
    </div>
    <ProofLine />
    <p className="h-hero__platforms">Works on Windows, macOS, Linux and ChromeOS</p>
    <HeroDemoTabs />     {/* T6 – leave a placeholder <div/> in T5 */}
  </div>
</section>
```
Check: `document.querySelector('h1').textContent === 'Free screen recorder for Chrome with automatic zoom.'` must be **true**.

Styles:
- `.h-hero`: `position: relative; padding: 72px 0 40px; text-align: center;`. A `::before` with `background: var(--h-grid)`, masked by `radial-gradient(ellipse 70% 80% at 50% 0%, #000 30%, transparent 75%)`, `inset: 0 0 30% 0`, `pointer-events: none`. Content above it (`position: relative`).
- `.h-pill`: inline-flex, gap 8px, padding `6px 14px 6px 8px`, pill radius, `var(--h-surface)` bg, 1px `var(--h-line)` border, 13px, `var(--h-muted)`. `b`: 12px, 600, ink, `var(--h-surface-soft)` bg, padding `3px 8px`, pill radius.
- `.h-rec-dot`: 8×8 circle `var(--h-record)`, `box-shadow: 0 0 0 4px color-mix(in srgb, var(--h-record) 18%, transparent)`.
- `.h-hero__title`: display font, `var(--h-type-h1)`, `line-height: 1.02`, `max-width: 15ch`, `margin: 28px auto 0`, `text-wrap: balance`. At ≤ 480px: `font-size: 2.3rem`.
- `.h-chip`: `display:inline-flex; align-items:center; gap:.14em; padding:0 .2em 0 .14em; background: var(--h-zoom); color: var(--h-ink); border-radius:.22em; transform: rotate(-2deg); box-shadow: 0 .06em 0 rgb(0 0 0 / .12);`. Icon `width/height: .7em`. At ≤ 480px: `font-size: .92em`. `.h-nowrap { white-space: nowrap; }`.
- `.h-hero__sub`: `max-width: 40rem; margin: 24px auto 0; font-size: var(--h-type-lead); color: var(--h-muted); text-wrap: pretty;`
- `.h-hero__actions`: flex, center, gap 12px, `margin-top: 36px`, wrap.
- `.h-hero__platforms`: 13px muted, `margin-top: 10px`.

#### 5.4 `ProofLine.jsx` + `src/content/homeProof.js` (T5)
`homeProof.js`:
```js
/** Update before each release. Source: public CWS listing. */
export const HOME_PROOF = {
  checkedAt: '2026-12-05',
  rating: 4.5,              // NEEDS APPROVAL (C1)
  ratingCount: 15,          // shown only if showRatingCount
  showRatingCount: false,
  users: 340,               // shown only if users >= 1000
  reviewsUrl: 'https://chromewebstore.google.com/detail/iohegjmhpfcldjhpjnafinbbjoaakooi/reviews',
  checks: ['No account', 'No watermark', 'Nothing uploaded'],
};
```
Rendering:
- Rating: `<a href={reviewsUrl} target="_blank" rel="noreferrer">` with a star icon and `{rating} on Chrome Web Store`, plus ` · {ratingCount} ratings` if enabled. Accessible name: `Rated {rating} out of 5 on Chrome Web Store`.
- Users: render `· {users.toLocaleString('en-US')}+ users` only when `users >= 1000`.
- Then a 4 px dot separator (`aria-hidden`), then each check as `<span>` with a `Check` icon (`aria-hidden`).
- Layout: flex, wrap, center, gap `8px 18px`, 14px, muted; rating text in ink, 600.
- Wrap it in `<p className="h-proof">` (not a list, so screen readers read it as one line).
- Props: `variant="hero" | "closing"` (closing = same content, centred, `margin-top: 18px`).

### 5.5 `HeroDemoTabs.jsx` (T6) — the most complex task, use **S**
Data (inside the file):
```js
const TABS = [
  { id: 'record', n: '01', label: 'Record',    caption: 'Record a tab, window or screen',       frame: 'recording · tab',             media: V2_ASSETS.home.tabs.record, desc: 'A Chrome tab being recorded.' },
  { id: 'zoom',   n: '02', label: 'Auto-zoom', caption: 'Every click becomes a zoom',           frame: 'auto-zoom · on every click',  media: V2_ASSETS.home.tabs.zoom,   desc: 'The recording zooms in on each click and back out.' },
  { id: 'edit',   n: '03', label: 'Edit',      caption: 'Background, frame, camera, zoom blocks', frame: 'editor · style, zoom, camera', media: V2_ASSETS.home.tabs.edit,   desc: 'The editor: a background, a window frame, the camera bubble and a selected zoom block on the timeline.' },
  { id: 'export', n: '04', label: 'Export',    caption: 'MP4 up to 4K, saved on your device',   frame: 'export · on your device',     media: V2_ASSETS.home.tabs.export /* null → <ExportAnimation/> */, desc: 'Export settings: Standard, High or Max quality, up to 4K, saved as an MP4 on the computer.' },
];
const ADVANCE_MS = 7000;
```
Structure:
```
.h-stage (position:relative; margin-top:56px)
  div role=tablist aria-label="Product demo" .h-tabs
    button role=tab id=`tab-${id}` aria-controls=`panel-${id}` aria-selected tabIndex .h-tab
      span.h-tab__n {n}  {label}  span.h-tab__progress (aria-hidden)
  div.h-frame
    div.h-frame__bar aria-hidden  (3 dots + mono text = active frame label)
    div role=tabpanel id=`panel-${id}` aria-labelledby=`tab-${id}` hidden={!active} .h-panel   ×4
      p.visually-hidden {desc}
      media.src  → LazyVideo(src,poster,label=desc,active)
      media.img  → <img className="h-shot" src={img} srcSet={srcSet} sizes="(max-width: 1100px) 100vw, 1060px" width height alt={desc} loading={first tab ? 'eager' : 'lazy'} decoding="async">
      media null → <ExportAnimation/>
      span.h-panel__caption {caption}
  Sticker ×4 (aria-hidden)
```
Behaviour:
- **Keyboard (ARIA Tabs, automatic activation):** Left and Right arrows move and select (wrapping); Home and End go to the first and last tab. Only the selected tab has `tabIndex=0`. Focus moves to the newly selected tab.
- **Auto-advance:** every `ADVANCE_MS` go to the next tab, **only if** none of these is true: reduced motion; the user has clicked or used a key on a tab (`userTookOver`, which is permanent for the session); the pointer is over `.h-stage`; focus is inside `.h-stage`; the stage is < 25 % visible; the document is hidden.
- **Progress bar:** `.h-tab__progress` on the selected tab animates `transform: scaleX(0→1)` over `ADVANCE_MS` (CSS animation; restart it by re-keying). It's hidden when auto-advance is off.
- Inactive panels: `hidden`. Their `LazyVideo` gets `active={false}` (so it pauses and doesn't load).
- **Mobile ≤ 760px:** the tablist becomes `display:flex; overflow-x:auto; scrollbar-width:none; max-width:100%`, and tabs `flex:none; padding: 9px 12px`. Scroll the selected tab into view (`scrollIntoView({block:'nearest', inline:'center'})`, only on user interaction).

Styles:
- `.h-tabs`: inline-flex, gap 4px, padding 5px, `var(--h-surface)` bg, 1px line border, pill radius, `box-shadow: 0 1px 2px rgb(0 0 0 / .04)`.
- `.h-tab`: inline-flex, gap 8px, `min-height: 44px`, padding `10px 16px`, pill radius, 14px/500, muted; hover ink. Selected: `background: var(--h-ink); color: var(--h-bg)`. `.h-tab__n`: mono 11px, opacity .7. `.h-tab__progress`: absolute, `left:12px; right:12px; bottom:4px; height:2px;`, bg `color-mix(in srgb, var(--h-bg) 35%, transparent)`, `transform-origin:left`.
- `.h-frame`: `max-width:1080px; margin:20px auto 0; text-align:left; background: var(--h-surface); border:1px solid var(--h-line); border-radius: var(--h-r-lg); padding:10px; box-shadow: var(--h-shadow-frame);`
- `.h-frame__bar`: flex, gap 6px, padding `4px 6px 10px`. Dots: 10px circles `var(--h-line)`. Text: mono 12px muted, `margin-left: 12px`.
- `.h-panel`: `aspect-ratio: 16/9; border-radius: 14px; overflow:hidden; position:relative; background: var(--h-surface-soft);`. For the export panel: `ExportAnimation` renders `.ssr-animation-shell`, which forces `aspect-ratio: 16 / 10` (see `animations.css`). Override it, scoped: `.app-wrapper--home .h-panel .ssr-animation-shell { position:absolute; inset:0; aspect-ratio:auto; height:100%; }`. Check that the export card is centred and not clipped at 1440 and 390.
- `.h-shot`: `position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position: top left; display:block;`. A shot panel's `desc` is its `alt`, so drop the visually hidden `<p>` for shot panels (no double announcement).
- `.h-panel__caption`: absolute, `left:16px; bottom:16px; padding: 8px 12px; border-radius:10px; background: rgb(18 18 18 / .82); color:#fff; font-size:13px; backdrop-filter: blur(6px);`

#### Stickers (part of T6)
`Sticker` = `<div className="h-sticker h-sticker--{n}" aria-hidden="true">`, containing an icon and `<span>` with a title and `<small>` subtitle.

| # | Icon (lucide) | Title | Small | Colour | Position (desktop) | Rotate | Bob delay |
|---|---|---|---|---|---|---|---|
| 1 | `MousePointer2` | Click | → zoom 1.5× | `--h-sticker-4` | `left:-18px; top:26%` | -6deg | 0s |
| 2 | `Film` | MP4 | up to 4K | `--h-sticker-1` | `right:-26px; top:14%` | 5deg | -2s |
| 3 | `X` | No watermark | ever | `--h-sticker-2` | `right:-10px; bottom:16%` | -4deg | -4s |
| 4 | `FolderClosed` | Stays on your device | — | `--h-sticker-3` | `left:2%; bottom:-18px` | 3deg | -1s |

`.h-sticker`: `position:absolute; z-index:2; display:flex; align-items:center; gap:8px; padding:10px 14px; border-radius:14px; font: 600 14px var(--h-font-display); color:#121212; box-shadow: var(--h-shadow-sticker); animation: h-bob 6s ease-in-out infinite;` Use `@keyframes h-bob { 50% { translate: 0 -6px; } }` (use `translate`, not `transform`, so the rotation stays). `small`: block, 12px Inter 500, opacity .7. Icon 20px.
At ≤ 1180px: stickers 1–3 use `left:0` / `right:0`. At **≤ 760px: `display:none`**.

### 5.6 `FeatureBento.jsx` (T9)
Reuse the existing `FEATURES` array text (move it to `src/pages/v2/home/features.js` with the same strings). If Eugene approves the optional 2.7.0 body tweaks (PRD §6.2), replace only those three bodies, word for word. "Microphone and system audio" depends on PRD C9. Layout config:

| Feature | Size | Visual |
|---|---|---|
| Auto zoom on clicks | **big** | `LazyVideo` with `V2_ASSETS.home.tabs.zoom` (active = in view), label "Auto zoom example". Mono label above the title: `The main trick` |
| Webcam overlay | mid | `WebcamViz` (CSS only, §below) |
| Crop and aspect ratios | mid | `RatiosViz` (CSS only) |
| Pause and resume | small | icon `Pause` |
| Backgrounds and browser frames | small | icon `Image` |
| MP4 up to 4K | small | icon `Film` |
| Recordings library | small | icon `FolderClosed` |
| Microphone and system audio | small | icon `Mic` |

Section header: `.h-label` `[03] Features`, then `<h2 class="h-h2">Everything you need for a <mark>clean</mark> demo video.</h2>`. The visible text equals the current H2 "Everything you need for a clean demo video.", so it's unchanged.

Grid:
- `.h-bento` (top part): `display:grid; grid-template-columns: repeat(6,1fr); gap: var(--h-gap); margin-top:48px;`. Big: `grid-column: span 4; grid-row: span 2; display:flex; flex-direction:column;`, with media `margin-top:22px; border-radius:14px; border:1px solid var(--h-line); flex:1; min-height: 0;`. Mid: `grid-column: span 2`.
- `.h-bento__small` (5 small cards, below): `display:grid; grid-template-columns: repeat(5,1fr); gap: var(--h-gap); margin-top: var(--h-gap);`. Small card padding 22px, title `var(--h-type-h3-sm)`, body 14px. Icon in a 36×36 `var(--h-surface-soft)` rounded-10 square, 18px icon.
- ≤ 960px: `.h-bento` 2 columns (big spans 2 and loses its row span; mids span 1). `.h-bento__small` 2 columns, and the last card spans 2.
- ≤ 600px: everything 1 column.
- Card titles are `<h3>`, card bodies `<p>`. Cards are `<article>`.

`WebcamViz` (aria-hidden): a 110px-high well `var(--h-surface-soft)`, radius 12. Two text bars (10px high, `var(--h-line)`, at top-left), and a 64px circle at bottom-right with a `linear-gradient(135deg, var(--h-sticker-1), var(--h-sticker-3))` fill, 3px white border and a soft shadow.
`RatiosViz` is replaced by the `feat-ratios-shot` image when M5 exists (same 110px-high well, `object-fit: cover`, `alt=""` because the card text already says it).
`RatiosViz` (aria-hidden): a row of 4 outlined boxes (1.5px ink border, radius 6, mono 11px labels) aligned at the bottom, 110px high: 16:9 (96×54, filled `var(--h-zoom)`, no border), 9:16 (40×72), 1:1 (60×60), 4:3 (72×54).

### 5.7 `FreeForever.jsx` (T10)
Header (centred): `.h-label` `[04] Pricing`, then `<h2 class="h-h2">Free. <mark>Forever.</mark> No catch.</h2>`, then `.h-lead` (centred) with `free.lead` from PRD §6.2.
Card `.h-free`: `margin-top:48px; background: var(--h-zoom-soft); border-radius: var(--h-r-xl); padding: clamp(28px,5vw,64px); display:grid; grid-template-columns: 1.1fr 1fr 1fr; gap:40px;`. ≤ 900px: 1 column, gap 28px.
- Column 1: price `$0` (display font, `clamp(4rem,3rem+4vw,7rem)`, line-height .9, tracking -0.06em), then `<small>/ forever</small>` (22% size, muted, 500), then a short lead "Install it, record, export. That's the whole deal." (16px muted, max 28ch), then the primary CTA `Add to Chrome — free` with `data-analytics-id="free-add-to-chrome"`.
- Column 2: `<h3 class="h-label">What you get</h3>` + `<ul>` of `free.get` items, each with a `Check` icon (20px, ink).
- Column 3: `<h3 class="h-label">What you won't get</h3>` + `<ul>` of `free.notGet` items, each with an `X` icon. **No strikethrough** (PRD A6). Text in muted.
- `li`: flex, gap 12px, 16px.

### 5.8 `CompareSection.jsx` + `src/content/homeCompare.js` (T11) — use **S**
Data (facts copied from `public/*-alternative/index.html`, checked Oct 2026; `null` renders "—"):
```js
export const COMPARE_CHECKED = 'October 2026';
export const COMPARE_COLUMNS = [
  { key: 'ssr',  name: 'Simple Screen Recorder', note: 'Free', brand: true },
  { key: 'loom', name: 'Loom',          note: 'Free plan',  href: '/loom-alternative/' },
  { key: 'ss',   name: 'Screen Studio', note: 'Paid',       href: '/screen-studio-alternative/' },
  { key: 'cap',  name: 'Cap',           note: 'Free plan',  href: '/cap-alternative/' },
];
// value: true = ✓, false = ✗, string = text, null = "—" (unknown, NEEDS VERIFICATION C6)
export const COMPARE_ROWS = [
  { label: 'Price',                 ssr: 'Free',                loom: '$0 / month',          ss: 'Paid subscription', cap: 'Free · Pro $12 / month' },
  { label: 'Runs on',               ssr: 'Anywhere Chrome runs', loom: null,                 ss: 'macOS only',        cap: 'macOS, Windows' },
  { label: 'Auto zoom on clicks',   ssr: true,                  loom: false,                 ss: true,                cap: true },
  { label: 'Recording length limit',ssr: 'No plan cap',          loom: '5 minutes',          ss: null,                cap: '5-minute share links' },
  { label: 'Account needed',        ssr: false,                 loom: true,                  ss: null,                cap: 'For cloud sharing' },
  { label: 'Where recordings live', ssr: 'On your device',      loom: 'Cloud storage',       ss: null,                cap: null },
  { label: 'Share by link',         ssr: false,                 loom: true,                  ss: null,                cap: true },
];
```
Note: "Account needed: ✗" is **good** for SSR. Render booleans as icons with text alternatives (`<span class="visually-hidden">Yes</span>` / `No`). Don't colour-code "good" vs "bad"; use neutral ink icons. The honest "Share by link ✗" row stays, matching the compare pages.

Markup:
- Header: `.h-label` `[05] Compare`, `<h2 class="h-h2">How it compares.</h2>`, `.h-lead` "Honest comparisons with the tools people usually look at — including when they are the better choice."
- `<div class="h-compare" role="region" aria-label="Comparison table" tabindex="0">`, then `<table>` with `<caption class="visually-hidden">Simple Screen Recorder compared with Loom, Screen Studio and Cap</caption>`, `<thead>` (`th scope=col`: an empty first cell plus a column name and a small note), and `<tbody>` (`th scope=row` label, then `td`s).
- SSR column: `background: var(--h-zoom-soft)` on all its cells, with the column header carrying a 3px `var(--h-zoom)` top border. This is the "brand column" (Better Stack reference).
- Table: `width:100%; border-collapse:separate; border-spacing:0; background: var(--h-surface); border:1px solid var(--h-line); border-radius: var(--h-r-lg); overflow:hidden;`. Cells: `padding:16px 18px; border-bottom:1px solid var(--h-line); font-size:15px; text-align:left;`. First column: 500, ink.
- ≤ 760px: the wrapper gets `overflow-x:auto`, the table `min-width: 720px`, and the first column `position: sticky; left:0; background: var(--h-surface); z-index:1`.
- Under the table: a small muted line "Based on public plan information checked in {COMPARE_CHECKED}. Each tool's pricing page has current limits."
- Then the **4 existing compare links** as a row of compact cards (keep the existing `COMPARE_LINKS` array, `href`s and texts unchanged). Grid of 4 → 2 columns ≤ 960px → 1 column ≤ 600px. Card: `.h-card` with padding 20px, title 600 16px with `ArrowRight`, body 14px muted. Hover: border ink.

### 5.9 `ReviewWall.jsx` + `src/content/homeReviews.js` (T15)
```js
/** Real quotes only, with permission. Empty array = section hidden. */
export const HOME_REVIEWS = [
  // { quote: '…', name: '…', handle: '@…' | null, role: '…' | null, source: 'Chrome Web Store' | 'X' | 'Email', avatar: '/v2/home/avatars/x.jpg' | null, url: '…' | null },
];
```
- If `HOME_REVIEWS.length < 3`, return `null`.
- Header: `.h-label` `What people say` (no number). `<h2 class="h-h2">Made for people who record a lot of walkthroughs.</h2>` (NEEDS APPROVAL).
- Grid (Plasticity reference): 3 columns at ≥ 961px, 2 at ≤ 960px, 1 at ≤ 600px. Cells share hairlines: wrapper `border-top/left: 1px solid var(--h-line)`, cells `border-right/bottom`, background `var(--h-surface)`, padding 24px, `min-height: 220px`, flex column with `justify-content: space-between`.
- Quote: `<blockquote><p>` 16px ink. Footer: `<figcaption>` with a 36px rounded-10 avatar (or initials on `var(--h-sticker-n)` cycling 1–4), the name 600 14px, and below it the handle or role in mono 12px muted, plus the source.
- Wrap each one in `<figure>`.

### 5.10 `ClosingCta.jsx` (T16)
- `<section id="get-started" class="h-section">` (with `padding-bottom: var(--h-section)`), containing a `.h-container` with a centred block: `background: var(--h-ink); color: #fff; border-radius: var(--h-r-xl); padding: clamp(40px,7vw,96px) 24px; position:relative; overflow:hidden;`. A faint grid overlay via `::before` with white lines at 6% opacity.
- `<h2 class="h-h2">` in white, `max-width: 18ch; margin-inline:auto`. Text: `closing.title` (NEEDS APPROVAL). Put the word "follow" in `<mark>` (yellow, ink text).
- CTA: a **yellow** variant `.h-btn--zoom` (`background: var(--h-zoom); color: var(--h-ink); box-shadow: 0 4px 0 #b39500, 0 10px 24px rgb(0 0 0 / .3)`), label `Add to Chrome — free`, `data-analytics-id="closing-add-to-chrome"`.
- `<ProofLine variant="closing" />` with colours overridden to white / `rgb(255 255 255 / .72)` (check contrast ≥ 4.5:1 on ink: .72 white on #121212 ≈ 9.9:1 ✓).

### 5.11 Footer (T17)
Replace the footer link list with 4 columns plus a bottom row (keep every existing link and `href`):
| Product | Compare | Resources | Legal |
|---|---|---|---|
| Use cases `#use-cases` · Features `#features` · Chrome Web Store (ext.) | Loom alternative · Screen Studio alternative · Cap alternative · Free Chrome screen recorder `/free-chrome-extension/` | Blog `/blog/` · Give feedback (Tally) · Contact (`SUPPORT_MAILTO`, `title=SUPPORT_MAILTO_TITLE`) | Privacy `/privacy` · Terms `/terms` |

- Column titles: `<p class="h-label">` (not headings, so the page outline stays clean). Each column is a `<nav aria-label="…">` holding a `<ul>` of links.
- Logo plus "Independent Craft Product." on the left; "© 2026 Simple Screen Recorder. All rights reserved." in the bottom row.
- Grid: `1.4fr repeat(4,1fr)` desktop, 2 columns ≤ 960px, 1 column ≤ 600px. Hairline top border. Padding `64px 0 40px`.

---

## 6. Restyled existing sections (no copy changes)

### T7 Use cases
- Add label `[01] Use cases` (replace the current `v2-section-label` text "Use cases" with the `.h-label` element and format). Keep the H2 "Built for browser-based work." and the intro text.
- Replace `RealMedia` for use cases with `LazyVideo` using `V2_ASSETS.home.useCases.*` (src + poster, `active` = the item is selected, aspect 16/10).
- Active item: left border 3px `var(--h-zoom)` (replace the existing active styling, scoped). Items are buttons with `aria-pressed`; keep the behaviour.
- Showcase frame: `.h-frame` look (surface, line border, radius 24, `--h-shadow-frame`, 10px padding).

### T8 How it works
- Label `[02] How it works`. Keep H2 "Record, polish, export — locally."
- Each `ContentRow`: add a `number` prop (`'01'`, `'02'`, `'03'`) rendered **above** the title as `<span class="h-label">Step 01</span>` (Aside reference). Rows get a hairline top border `1px solid var(--h-line)` and `padding-top: 32px`.
- **Remove the privacy `ContentRow` from this section** (it moves to T12).
- Animation wells: background `var(--h-surface-soft)`, radius `var(--h-r-lg)`, 1px line border.

### T12 Privacy (new standalone section, same copy)
- `<section id="privacy" class="h-section">`, using a `ContentRow` with the same title "Your recordings stay on your device.", the same body, the same "Full privacy details" link and `<PrivacyAnimation/>`. Label `[06] Privacy`. **The `id="privacy"` moves from the ContentRow to the section**, so make sure only one element has `id="privacy"`.

### T13 About
- Label `[07] Who makes it` (replace the existing label text). Copy unchanged. Card: `.h-card`, avatar 72px with radius 18px. Keep the links.
- Move it out of the compare section into its own `<section id="about" class="h-section">`.

### T14 FAQ
- Label `[08] FAQ`. Keep "Common questions" and all items. Keep the first item open by default.
- Accordion items: `.h-card`-like rows (surface, line border, radius 16, `margin-bottom: 8px`). The question button gets `min-height: 56px`, 17px/600 display font. Rotate the chevron 180° when open.
- The left promo CTA: `h-btn h-btn--primary`, keep `data-analytics-id="faq-add-to-chrome"`.

---

## 7. Analytics IDs (every "Add to Chrome" CTA)
`header-add-to-chrome` (existing) · `hero-add-to-chrome` (existing) · `hero-see-features` (new, secondary) · `free-add-to-chrome` (new) · `faq-add-to-chrome` (existing) · `closing-add-to-chrome` (new) · mobile menu CTA: add `mobile-nav-add-to-chrome`.

---

## 8. Tasks

| ID | Title | Model | Files | Depends |
|---|---|---|---|---|
| T0 | Branch + baseline screenshots | H | — | — |
| T1 | Tokens, fonts, primitives, `app-wrapper--home` | H | `home.css`, `LandingPageV2.jsx` | T0 |
| T2 | Media: re-encode, posters, `v2Assets.home` | H | `public/v2/home/*`, `v2Assets.js` | T0 |
| T3 | `LazyVideo` | S | `home/LazyVideo.jsx`, `home.css` | T1 |
| T4 | Header / nav | H | `LandingPageV2.jsx`, `home.css` | T1 |
| T5 | Hero (no tabs) + ProofLine | S | `home/HomeHero.jsx`, `home/ProofLine.jsx`, `content/homeProof.js` | T1, T3 |
| T6 | Hero demo tabs + stickers | S | `home/HeroDemoTabs.jsx`, `home.css` | T2, T3, T5 |
| T7 | Use cases restyle | H | `LandingPageV2.jsx`, `home.css` | T2, T3 |
| T8 | How it works numbered rows | H | `ContentRow.jsx`, `LandingPageV2.jsx`, `home.css` | T1 |
| T9 | Feature bento | S | `home/FeatureBento.jsx`, `home/features.js` | T2, T3 |
| T10 | Free, forever | H | `home/FreeForever.jsx` | T1 |
| T11 | Compare table + links | S | `home/CompareSection.jsx`, `content/homeCompare.js` | T1 |
| T12 | Privacy standalone | H | `LandingPageV2.jsx` | T8 |
| T13 | About standalone | H | `LandingPageV2.jsx`, `home.css` | T11 |
| T14 | FAQ restyle | H | `LandingPageV2.jsx`, `home.css` | T1 |
| T15 | Review wall (data-gated) | H | `home/ReviewWall.jsx`, `content/homeReviews.js` | T1 |
| T16 | Closing CTA | H | `home/ClosingCta.jsx` | T5 |
| T17 | Footer | H | `LandingPageV2.jsx`, `home.css` | T1 |
| T18 | QA pass: responsive, a11y, perf, build/prerender | S | any of the above | all |
| T19 | Before/after report | H | `docs/REPORT-homepage-redesign-2026-12.md` | T18 |

### Per-task detail

**T0 — Branch + baseline**
1. `git checkout main && git pull --ff-only` (skip the pull if there's no network) → `git checkout -b redesign/homepage-jam`. Don't touch the untracked files already in the repo (`PRD.md`, `assets/`, `.claude/`, …); stage only the files you change. Commit the `docs/` PRD/SPEC and `prototypes/homepage-direction/` as the first commit `home: T0 docs and prototype`.
2. `npm run dev`. Take screenshots of `/` at 1440×900 and 390×844, full page, to `prototypes/homepage-direction/shots/before-1440.png` and `before-390.png`.
✅ Branch exists; 2 before screenshots exist.

**T1 — Tokens and primitives**: implement §2 exactly. Add `app-wrapper--home` to the root div. Import `./home.css` after `./v2lp.css`.
✅ `/` background is `#f7f7f4` and headings use Instrument Sans. `/privacy` and `/terms` look **pixel-identical** to before (compare screenshots at 1440). Use `getComputedStyle(document.body)` and `getComputedStyle(document.querySelector('.app-wrapper'))` to confirm.

**T2 — Media**: §4. Print a size table (`ls -la public/v2/home`) in the task report.
✅ All 12 files exist (6 mp4 and 6 jpg) within budgets; `v2Assets.home` is exported.

**T3 — LazyVideo**: §5.1. Temporarily render one instance at the bottom of the page to test, then remove it.
✅ The network check in §5.1 passes. With reduced motion emulated (Playwright `emulateMedia({ reducedMotion: 'reduce' })`) the video shows the poster and controls and doesn't play.

**T4 — Header**: §5.2.
✅ At 390px the CTA is one line and reads "Add to Chrome". The nav order matches §3. The mobile menu opens and closes, traps focus and closes on Esc.

**T5 — Hero + ProofLine**: §5.3, §5.4. Leave an empty `<div className="h-stage" />` where the tabs go.
✅ The H1 `textContent` check passes. At 390px the chip with "automatic zoom." stays on one line (period included). The proof line wraps cleanly with no orphaned separators. Compare with the prototype `a-1440.png` hero.

**T6 — Tabs + stickers**: §5.5. Import `ExportAnimation` from `../animations`.
✅ Arrow, Home and End keys work. Auto-advance stops after the first click. With reduced motion there's no auto-advance and no bob. Stickers are hidden ≤ 760px. Only the active panel loads video (network). There are no console errors. With the axe-core quick check (inject from CDN in the Playwright page: `https://cdn.jsdelivr.net/npm/axe-core@4/axe.min.js` → `await axe.run()`), the stage area has 0 violations.

**T7–T17**: implement the sections as specified. After each one: screenshot that section at 1440 and 390 (element screenshot by `#id`), and check headings and anchors.

**T18 — QA**
1. Responsive sweep at 1440, 1280, 1024, 820, 600, 390 and 360. No horizontal scroll (`document.documentElement.scrollWidth <= innerWidth`).
2. Run axe over the full page: 0 violations (contrast, names, landmarks, list structure).
3. Keyboard-only pass: Tab through the whole page. Every focus is visible and the order is logical; the tabs work.
4. Reduced-motion pass: nothing moves on its own.
5. `npm run lint` passes with no new errors.
6. `npm run build`, then check `dist/index.html`:
   - It contains `Free screen recorder for Chrome with` and `automatic zoom`.
   - It contains all 8 FAQ questions (grep each `question` string from `v2Faq.js`).
   - It contains `/loom-alternative/`, `/screen-studio-alternative/`, `/cap-alternative/` and `/free-chrome-extension/`.
   - It contains exactly one `<h1`.
   - `<script type="application/ld+json" id="landing-json-ld">` is still present and byte-identical to the build before the redesign. Build `main` first and save `dist/index.html` as `prototypes/homepage-direction/shots/before-dist-index.html` for the diff, comparing only the JSON-LD block and `<head>`.
7. `npx vite preview` plus Lighthouse (Chrome DevTools or `npx -y lighthouse http://localhost:4173/ --preset=desktop` and the mobile default): record the scores. Targets are in PRD §2.
✅ All of the above pass, or a written list explains why not.

**T19 — Report**: `docs/REPORT-homepage-redesign-2026-12.md` with before/after screenshots (1440 and 390), the list of changes per section, the Lighthouse scores, and the open `NEEDS CONTENT` / `NEEDS APPROVAL` items from the PRD that are still open.

---

## 9. Task check (run after every task)

```js
// Playwright snippet (MCP browser_run_code or a temporary script)
async (page) => {
  const out = 'prototypes/homepage-direction/shots/';
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('http://localhost:5173/');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${out}T<n>-${w}.png`, fullPage: true });
  }
  return {
    h1: await page.evaluate(() => document.querySelector('h1')?.textContent),
    h1Count: await page.evaluate(() => document.querySelectorAll('h1').length),
    hScroll: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
    ids: await page.evaluate(() => ['use-cases','how-it-works','features','compare','privacy','about','faq'].filter(id => document.querySelectorAll('#'+id).length !== 1)),
  };
}
```
Pass = `h1` exact, `h1Count === 1`, `hScroll === false`, and `ids` empty (from the task that creates each section onward).
Also check the browser console: 0 errors.

Note: the `full-page` screenshot triggers lazy video loading as it scrolls; that's expected in screenshots and doesn't count against the network check.
