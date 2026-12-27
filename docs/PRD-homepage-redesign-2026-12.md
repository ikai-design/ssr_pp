# PRD — Homepage redesign, direction A "Jam energy"

**Status:** Approved direction (2026-12-05). Copy marked `NEEDS APPROVAL` and content marked `NEEDS CONTENT` are still open.
**Updated 2026-12-05 for the extension 2.7.0 editor** (tabbed Style / Zoom / Camera panel, new timeline, new export popover, Library). Every product visual and every product claim on the homepage must match §6.4. Footage of the old editor (Simple View / All Settings / Auto Spotlight) is placeholder only.
**Owner:** Eugene (ikai design)
**Applies to:** `simple-screen-recorder.com/` only, which is the `/` route rendered by `src/pages/v2/LandingPageV2.jsx` in this repo.
**Implementation guide:** `docs/SPEC-homepage-redesign-2026-12.md` (granular tasks; written so a smaller model can implement it task by task).
**Visual source of truth:** `prototypes/homepage-direction/index.html?v=a` and the screenshots in `prototypes/homepage-direction/shots/a-1440.png` and `a-390.png`.
**Research:** `~/Downloads/ssr-references.md` (reference list) and `prototypes/homepage-direction/refs/` (downloaded reference screenshots).

---

## 1. Why

The current homepage is clear but quiet. Research (Dec 2026) found four gaps:

1. **No social proof.** There's no rating, no review and no number anywhere.
2. **"Free" is buried.** It shows up only in the H1 and the FAQ. Free with no watermark, account or upload is SSR's biggest advantage, and the page doesn't sell it.
3. **Flat feature hierarchy.** Eight equal cards, so auto-zoom (the hook) doesn't stand out.
4. **No visual signature.** It looks like a generic SaaS page next to Loom, Screen Studio and Cap.

## 2. Goals and non-goals

### Goals
- G1. Make the page **energetic and memorable** in the spirit of jam.dev: playful, tactile, product-led.
- G2. **Sell auto-zoom first.** Visitors should understand "click → zoom" within the first screen.
- G3. **Show proof** right under the main CTA.
- G4. **Turn "free" into a promise**, with a dedicated "Free, forever" section.
- G5. **Bring the comparisons onto the homepage** as an honest table that links to the existing compare pages.
- G6. Keep or improve **SEO, accessibility (WCAG 2.2 AA) and performance**.

### Non-goals
- No changes to SEO/compare/blog pages, routes, URLs, meta tags, structured data, `index.html`, `scripts/prerender.mjs`, `src/seo/*` or `public/*-alternative/`.
- No change to the H1 text, hero subhead text or FAQ content (`src/content/v2Faq.js`).
- No new paid plan messaging and no pricing table.
- `/v1` (`LandingPage.jsx`), `/sandbox`, `/privacy` and `/terms` stay visually unchanged.
- No dark mode.

### How we'll know it worked
- Primary: clicks on any "Add to Chrome" CTA per homepage visit. Existing `data-analytics-id` attributes must be kept, and new CTAs get new IDs (see SPEC §7).
- Secondary: CWS installs per week (from the CWS dashboard), compared over the 4 weeks before and after release.
- Guardrails: Lighthouse mobile Performance ≥ 90, Accessibility = 100, SEO = 100, CLS ≤ 0.02. Prerendered `/` still contains the full page text.

No baseline numbers exist in this repo. Eugene records the current values before launch.

## 3. Audience
Product people, founders, support and agencies who record **browser walkthroughs**: client handoffs, product walkthroughs and bug repros. They're on any OS with Chrome. They want a polished MP4 without an account, upload or watermark.

## 4. Locked decisions

| # | Decision | Notes |
|---|---|---|
| D1 | Direction **A · Jam energy**: cool paper background with a faint grid, **zoom-yellow** brand motif, pastel "stickers", tactile black CTA | Chosen 2026-12-05 over B "Warm craft". |
| D2 | Fonts: **Instrument Sans** (display), **Inter** (body, already used), **JetBrains Mono** (labels) | Replaces Fraunces on the homepage only. |
| D3 | Yellow = "zoom". Yellow appears only where it signals zoom or emphasis (H1 chip, H2 highlights, the "Free" card). | It becomes the brand motif. |
| D4 | H1 text stays: "Free screen recorder for Chrome with automatic zoom." | The chip is markup around "automatic zoom" only. `textContent` must be identical. |
| D5 | Hero demo is a **4-tab player**: 01 Record · 02 Auto-zoom · 03 Edit · 04 Export | Pattern from zero.inc. A tab shows either a looping clip or a still screenshot of the 2.7.0 UI (see M1–M4). 02 Auto-zoom **must** be a clip. Export falls back to the coded `ExportAnimation` until M4 exists. |
| D6 | **Proof line** under the CTA shows the CWS rating. **User count is hidden** while it's below 1,000. | The public listing showed about 340 users and 4.5★ from 15 ratings on 2026-12-05. |
| D7 | FAQ keeps all **8** questions with identical text. | It feeds the FAQPage JSON-LD in prerender. |
| D8 | Compare table cells come **only** from the existing compare pages. Missing facts show "—" and stay on the verify list. | Keeps the honest-comparison positioning. |
| D9 | The review wall renders **only** when real quotes exist with permission. | No placeholder quotes in production. |
| D10 | Work happens on branch `redesign/homepage-jam`. Nothing is merged or deployed to production without Eugene's OK. | A Vercel preview is fine. |

## 5. Page structure (final order)

| # | Section | Anchor `id` | Purpose | Content source |
|---|---|---|---|---|
| 1 | Header / nav | — | Navigation plus a persistent CTA | Existing; nav links updated |
| 2 | Hero | (none; `h1#hero-title`) | Promise, CTA, proof, product demo | H1 and subhead unchanged; pill, proof line and tab captions are new |
| 3 | Review wall | `reviews` | Social proof | `NEEDS CONTENT`; hidden until provided |
| 4 | Use cases | `use-cases` | "Is it for me?" | Existing copy and videos |
| 5 | How it works | `how-it-works` | Three steps with UI | Existing copy and animations; numbered rows |
| 6 | Features bento | `features` | Rank features, auto-zoom first | Existing 8 feature texts |
| 7 | Free, forever | `free` | Make "free" a promise | New copy, `NEEDS APPROVAL` |
| 8 | Compare | `compare` | Honest comparison plus links to compare pages | Compare pages (facts as of Oct 2026) |
| 9 | Privacy | `privacy` | "Nothing leaves your computer" | Existing copy and `PrivacyAnimation` |
| 10 | Who makes it | `about` | Indie trust | Existing copy |
| 11 | FAQ | `faq` | Objections | `v2Faq.js`, unchanged |
| 12 | Closing CTA | `get-started` | Last push, repeats proof | New copy, `NEEDS APPROVAL` |
| 13 | Footer | — | Navigation, compare links, legal | Existing links regrouped into columns |

Existing anchors (`#use-cases`, `#how-it-works`, `#features`, `#privacy`, `#faq`, `#compare`, `#about`) must keep working, because external links may point to them.

## 6. Content inventory

### 6.1 Reused unchanged
H1, hero subhead, platform line ("Works on Windows, macOS, Linux and ChromeOS"), the 3 use cases, the 3 how-it-works steps, the 8 feature titles and bodies, the privacy row copy, the "Who makes it" text, all FAQ items, and all compare-page link titles and descriptions.

### 6.2 New copy (drafts; Eugene approves before merge)

| Key | Draft | Status |
|---|---|---|
| `hero.pill` | "New · Webcam overlay and 4K export" | NEEDS APPROVAL. Eugene must confirm that this is the latest notable feature, or give a newer one. |
| `hero.secondaryCta` | "See what it does" (scrolls to `#features`) | NEEDS APPROVAL |
| `proof.rating` | "4.5 on Chrome Web Store" (links to CWS reviews) | NEEDS APPROVAL. Value lives in a config file, see SPEC §5.4. |
| `proof.checks` | "No account" · "No watermark" · "Nothing uploaded" | OK, these are existing claims |
| `tabs` captions | 01 Record: "Record a tab, window or screen" · 02 Auto-zoom: "Every click becomes a zoom" · 03 Edit: "Background, frame, camera, zoom blocks" · 04 Export: "MP4 up to 4K, saved on your device" | NEEDS APPROVAL |
| `stickers` | "Click → zoom 1.5×" (the default auto-zoom depth, "Subtle") · "MP4 up to 4K" · "No watermark" · "Stays on your device" | NEEDS APPROVAL |
| Feature body tweaks (optional, 2.7.0) | **Auto zoom on clicks:** "Every click becomes a smooth zoom — Subtle, Medium or Strong. Each one is a block on the timeline you can move, resize, change or delete." · **Webcam overlay:** "Your camera records as a separate track. Place it in any corner, pick a size and a circle, rounded or square shape, or hide it after recording." · **MP4 up to 4K:** "Standard, High or Max quality from 720p to 4K, exported on your computer. No watermark. Need the raw take? Download the original too." | NEEDS APPROVAL. If not approved, keep the current text (§6.1); it is still true. |
| `free.title` | "Free. **Forever.** No catch." | NEEDS APPROVAL. See risk R1. |
| `free.lead` | "Recording, editing and MP4 export are free — no trial, no watermark to pay off. An independent tool made by one product designer." | NEEDS APPROVAL. See R1. |
| `free.get` | Auto zoom on every click · Webcam, mic and system audio · Timeline editor and crop · MP4 export up to 4K · On-device recordings library | OK, all existing features |
| `free.notGet` | Watermark · Account or sign-up · Cloud upload · Time-limited trial | NEEDS APPROVAL |
| `compare.title` | "How it compares." Lead: "Honest comparisons with the tools people usually look at — including when they are the better choice." | Lead is existing copy |
| `closing.title` | "Make your next walkthrough the one people actually follow." | NEEDS APPROVAL. Alternative: "Your demos deserve better than a watermark." |
| Section labels | `[01] Use cases` … `[08] FAQ` in mono | OK |

### 6.3 Content and assets Eugene must provide (`NEEDS CONTENT`)

| # | Item | Spec | Blocks |
|---|---|---|---|
| C1 | Confirm the rating text and whether to show the rating count ("15 ratings") | — | Proof line, closing CTA |
| C2 | **6–9 user quotes** with name, handle or role, source (CWS / X / email) and permission. Avatar optional. | 1–3 sentences each | Review wall (hidden until provided) |
| C3 | Replaced by **M1** below | — | — |
| C4 | Replaced by **M4** below | — | — |
| C5 | Replaced by **M3** below | — | — |
| C6 | Verify the **Screen Studio** cells marked "—" in the compare table (account needed, where recordings live, share by link) | Facts with a date | Compare table |
| C7 | Decision on risk R1 (Pro fake door vs "free forever") | — | Free section copy |
| C8 | **Camera bubble image.** Either keep Eugene's face (maker story) or send a stock portrait (Unsplash: square, face centred, plain background). Claude swaps it into the screenshots with a circle mask. In **clips** a still photo looks dead: use a short stock talking-head video (Pexels/Mixkit licence) or record with the camera off. | Decision + file | M2, M3, M4, bento webcam card |
| C9 | Confirm that **system audio** can still be recorded in 2.7.0 (the start screen only shows "Microphone audio"). If not, change the feature title to "Microphone and tab audio" or drop the claim. | Yes / no | Feature card, `free.get` |

#### Media from the 2.7.0 app (`NEEDS CONTENT`)

All screenshots: **PNG, Retina (2×)**, browser window about **1440×900**, light mode. Nothing personal in frame: no email, bookmarks bar, other tabs, notifications or real customer data. Record or screenshot the bright sites already in the Library (Stack Health, Ditto, etc.), never our own site and never a dark UI.

| # | Item | What exactly | Used in | Fallback until provided |
|---|---|---|---|---|
| **M1** | **Auto-zoom clip** (required) | A bright site, 2–3 clicks with visible zoom-in and zoom-out at Subtle/Medium (1.5–2×). Exported from SSR: 1080p MP4, 16:9, 8–15 s, no audio, loops cleanly (starts and ends unzoomed). Vivid gradient background, Window frame. | Tab 02, bento big card | `public/v2/compare/After.mp4` (shows our old website — R4) |
| **M2** | **Hero editor shot** (required) | The editor with a bright recording on a **vivid gradient** (not the default grey-blue), Window frame, camera bubble on, the **Style** tab open, one zoom block **selected** on the timeline so the "Depth 1.25× 1.5× 2× 3× · Delete" popover shows. Optionally a second shot with the **Zoom** tab open. | Tab 03 | Old-editor clip `public/demo/Light_prod_demo_june_2026.mp4` (R6) |
| **M3** | **Recording in progress** | The SSR recorder window showing "Recording", the timer and Pause / Stop, next to (or over) the tab being recorded. One shot of the start screen ("Choose what to record", Microphone and Camera toggles) is already provided. | Tab 01 | Current record clip (dark dashboard) |
| **M4** | **Export** | Two shots: the export popover (Quality Standard/High/Max/Custom, Resolution) **and** the progress state ("Exporting…" with a percentage), plus, if one exists, the finished state. A 6–10 s clip of the same flow is a nice-to-have. | Tab 04 | Coded `ExportAnimation` |
| M5 | *(Optional)* extras | Aspect-ratio dropdown open (9:16 highlighted), Crop mode active (crop handles on the preview), Zoom tab with "More" open. | Bento cards (Crop and aspect ratios; Auto zoom) | CSS visuals (`RatiosViz`) |
| — | Already provided (2026-12-05) | Style tab (swatches, full background picker, Layout expanded), Zoom tab, Camera tab, export popover, Library (2 shots), start screen. Stored by Eugene; copy them into `prototypes/homepage-direction/app-2.7.0/` before T2. | Reference + M4 popover | — |

### 6.4 Product facts (extension 2.7.0) — copy and mock-ups must match

Checked in the extension source on 2026-12-05. A smaller model must not invent UI that is not listed here.

| Area | Facts |
|---|---|
| Editor header | Library ‹ · recording name and length · **Export MP4** split button |
| Right panel | Three tabs: **Style · Zoom · Camera** |
| Style | Background: quick swatches + full picker (Gradient / Color / Image / Hidden, hex input, Upload image). Frame: **Window / Clean / None**. Layout: aspect ratio (**Same as recording, 16:9, 9:16, 1:1, 4:3, 3:4**), Padding, Corners, Shadow, Border |
| Zoom | "Zoom in on clicks" toggle. Strength **Subtle / Medium / Strong** = 1.5× / 2× / 2.5×. "More": Every click · Whole frame. Per-block depth on the timeline: **1.25× · 1.5× · 2× · 3×** |
| Camera | Show camera · Position (3×3 grid, or drag in the preview) · Size **S / M / L / Custom** · Shape **Circle / Rounded / Square / Custom** · Mirror camera |
| Timeline | + Add (Trim, Zoom) · undo / redo · timeline zoom · zoom blocks · hatched trim block · "Drag the ends of the timeline to trim" |
| Preview bar | Play, time, scrubber, **Crop** button, volume |
| Export | MP4, saved on your computer. Quality **Standard / High / Max / Custom**. Resolution **Original / 720p / 1080p / 1440p / 4K**. **Download original · MP4** (raw capture: no background, zoom, camera or trims) |
| Recording | Start screen: Microphone audio and Camera toggles, "Choose what to record". While recording: "Recording", timer, **Pause / Stop** |
| Library | Grid of recordings with thumbnail and date, "Open in editor", delete, "+ New recording", count |
| Limits | Auto-zoom needs a **tab** recording (R3). Zoom depth numbers on the page must be one of the values above. |

## 7. Requirements

### 7.1 Functional
- F1. Every "Add to Chrome" CTA opens `CHROME_WEB_STORE_URL` in a new tab (`target="_blank" rel="noreferrer"`) and has a unique `data-analytics-id`.
- F2. Hero tabs follow the WAI-ARIA Tabs pattern: arrow keys, Home and End, roving `tabindex`. They auto-advance every 7 s until the user interacts, pause while hovered or focused, and **never** auto-advance with `prefers-reduced-motion: reduce`.
- F3. Only the visible tab's video loads and plays. Offscreen and background-tab videos pause.
- F4. The review wall, user count and any optional section render nothing when their data is empty (no empty headings).
- F5. The compare table is keyboard-scrollable on narrow screens and keeps the feature column visible.
- F6. All existing anchors keep working, and the header nav links to the new order.

### 7.2 SEO
- S1. `/` prerender output still contains: the H1 with identical text, all section H2s, all FAQ Q&As, and all four compare-page links with the same `href` values.
- S2. Heading order: one H1, then H2 per section, then H3 inside. No skipped levels.
- S3. No change to `<head>` content or to JSON-LD.

### 7.3 Accessibility (WCAG 2.2 AA)
- A1. Text contrast ≥ 4.5:1 (≥ 3:1 for ≥ 24 px or bold ≥ 18.66 px). Record red `#e5372b` is decorative only and never used for text.
- A2. Visible focus on every interactive element: 2 px ink outline, 3 px offset.
- A3. `prefers-reduced-motion: reduce` means no autoplay, no auto-advance, no sticker bob and no scroll reveal. Videos show the poster and native controls.
- A4. Decorative elements (stickers, grid, viz art) are `aria-hidden`. Every video has an accessible name, and each tab panel has a visually hidden description.
- A5. Touch targets are ≥ 44×44 px on mobile.
- A6. Lists that mean "not included" use an icon plus text, never strikethrough-only meaning.

### 7.4 Performance
- P1. No video bytes load before the page's `load` event, except the active tab's poster.
- P2. Every video has a JPEG **poster** (≤ 80 KB) and `preload="none"`, and its container has a fixed `aspect-ratio` (no CLS).
- P3. Re-encoded loops: H.264, `+faststart`, no audio, ≤ 1.5 MB each (hero tabs) and ≤ 1.2 MB (use cases).
- P4. Added JS ≤ 8 KB gzipped (no new dependencies).
- P5. Fonts use `display=swap`. Only the weights actually used are loaded.

## 8. Risks and open questions

| ID | Risk | Recommendation |
|---|---|---|
| **R1** | The extension shows a **Pro fake door** (a future $5/mo share-link feature). "Free forever / no paywall" could later read as untrue. | Promise exactly what stays free: "Recording, editing and MP4 export are free. Forever." Avoid "no paid plan ever" and "no paywall". Eugene decides (C7). |
| R2 | Rating and ratings count change over time | Keep them in one config file (`src/content/homeProof.js`) with a `checkedAt` date. Update before each release. |
| R3 | Auto-zoom works on **tab** recordings only | Captions and stickers must not imply zoom on window or screen capture. Tab 01 caption says "tab, window or screen" (true for recording); tab 02 says "Every click becomes a zoom" (same claim as the existing subhead). |
| R4 | The placeholder auto-zoom clip shows our old website | Ship with the placeholder only if C3 isn't ready, and replace it soon after. |
| R5 | Google Fonts via CSS `@import` delays font discovery | Acceptable for now (same as today). Follow-up: self-host the fonts. |
| R6 | Existing demo footage shows the **old editor** (Simple View / All Settings / Auto Spotlight). A visitor who installs sees a different UI. | Use old footage only as a placeholder; replace with M1–M4 before release if possible. Don't describe old UI terms in copy. |
| R7 | The camera bubble in screenshots shows Eugene's face | Decision C8. A real maker face can add trust; a stock face must be licensed for commercial use. |

## 9. Rollout
1. Implement on `redesign/homepage-jam` following the SPEC, one task per commit.
2. After each task: screenshots at 1440 and 390 px compared with the prototype.
3. At the end: `npm run build` → prerender check → Lighthouse run → before/after screenshots → list of open content items.
4. Vercel preview for Eugene. Merge to `main` only on Eugene's explicit OK.
