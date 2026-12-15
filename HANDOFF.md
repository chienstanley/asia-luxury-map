# Asia Luxury Map — Comprehensive Project Handoff & Enhancement Guide

**Prepared:** 2026-12-14  
**Project:** Asia Luxury Hotels & Resorts — Interactive Map (`亞洲頂級酒店地圖`)  
**GitHub Repository:** `https://github.com/chienstanley/asia-luxury-map` (branch: `main`, local folder name on owner's Mac: `japan-luxury-map`)  
**Live Production URL (GitHub Pages):** `https://chienstanley.github.io/asia-luxury-map/`  
**Firestore Database ID:** `ai-studio-asialuxuryhotels-25eba1ff-c3d1-4d01-b976-698fb2acda24`  

> **How to use this document in a new chat session:** Upload or paste this `HANDOFF.md` (along with the accompanying `asia-luxury-map-full-handoff-export.tar.gz` code package, or connect the GitHub repo) at the start of a new chat so the next session has complete architectural context, verified audit history, strict Target Audience (Taiwan) standards, and hard-won lessons learned.

---

## 0. Current Codebase & Dataset Snapshot (Verified)

### Catalog & Bilingual Content Counts
- **Total Properties:** **376** luxury hotels, resorts, and traditional ryokans across **12 Asian countries**
  - **Japan:** 178
  - **Thailand:** 82
  - **Singapore:** 23
  - **South Korea:** 19
  - **Indonesia:** 18
  - **Taiwan:** 16
  - **Malaysia:** 15
  - **Vietnam:** 10
  - **Philippines:** 9
  - **Cambodia:** 4
  - **Laos:** 1
  - **Bhutan:** 1
- **Property Types:** 228 Hotels · 95 Resorts · 53 Ryokans (50 with `privateOnsen: true`)
- **Prestige Programs & Michelin Keys:**
  - **Michelin Keys (284 total):** 17 Three-Key · 58 Two-Key · 209 One-Key · 92 non-Key curated luxury properties
  - **Amex Fine Hotels + Resorts (FHR):** 176
  - **Chase The Edit:** 67
  - **Other Luxury:** 19
- **Bilingual Seasonal & Cultural Guides:** **752 JSON files** (`376` English in `public/seasonal/guides/*.json` + `376` Traditional Chinese in `public/seasonal/guides-zh/*.json`), indexed by `public/seasonal/index.json`
- **Localization Completeness:** `0` missing `nameZh`, `cityZh`, or `highlightZh` fields in both `public/data.js` and `public/hotels-database.json`.

### Repository File Map
| Path | Purpose |
|---|---|
| `index.html` | Current production HTML + inline CSS + SEO/OG/Twitter/JSON-LD + Leaflet/MapLibre/MarkerCluster CDN imports (~1,925 lines). Loads `data.js`, `script.js`, and `/src/firebaseCloud.ts`. |
| `public/script.js` | Current production vanilla JS application logic: map rendering, clustering, filters, search, 12-month calendar, detail drawer, seasonal guides, Travel Passport, Trip Shortlist, CSV/JSON export, deep-linking, and cloud sync UI (~3,507 lines). |
| `public/data.js` | Canonical JS dataset defining global `var asiaLuxuryProperties = [...]` (376 properties). |
| `public/hotels-database.json` | JSON mirror of `public/data.js` (kept 100% in sync; 376 entries, `missingZh: 0`). |
| `public/current-hotels-list.csv` / `.md` | Generated tabular exports of the 376 properties for quick inspection/audits. |
| `public/seasonal/index.json` | Lightweight 12-month rating/status/tag index for fast client-side month filtering across all 376 properties. |
| `public/seasonal/guides/{id}.json` | Deep-research English 12-month seasonal & cultural guides (376 files). |
| `public/seasonal/guides-zh/{id}.json` | Deep-research Taiwan `zh-TW` 12-month seasonal & cultural guides (376 files). |
| `src/firebaseCloud.ts` | TypeScript Firebase Auth + Firestore cloud sync bridge; registers `window.AsiaLuxuryCloud`. |
| `firebase-applet-config.json` | Public client Firebase web config + `firestoreDatabaseId`. |
| `firebase-blueprint.json` | Canonical Firestore entity schemas (`UserProfile`, `StayRecord`, `ShortlistItem`). |
| `firestore.rules` | Production hardened Firestore security rules (default-deny, verified owner-only access, strict field validation, anti-update-gap checks). |
| `public/og-card.jpg`, `public/robots.txt`, `public/sitemap.xml` | SEO social share card and crawler configuration. |
| `.github/workflows/deploy.yml` | GitHub Actions pipeline: pushes to `main` run `npm install --legacy-peer-deps && npm run build` (Node 22) and deploy `./dist` to GitHub Pages. |
| `vite.config.ts`, `package.json`, `tsconfig.json` | Vite 8 + React 19 + Tailwind v4 + Motion + Lucide-React build tooling (`base: './'` for GitHub Pages subpath compatibility). |
| `scripts/qwen-audit.mjs`, `scripts/qwen_audit.py`, `scripts/QWEN_AUDIT_PROMPT.md` | Local LLM (Ollama / LM Studio) + deterministic audit tooling used for Pass 1 & Pass 2 QA. |
| `UPGRADE_PROGRESS.md` / `.json` | Historical tracker confirming 376/376 bilingual guide completion. |

---

## 1. Features: Implemented vs. Yet to Be Done

### A. Implemented & Working in Production
1. **Interactive Multi-Style Spatial Map (`Leaflet` + `MapLibre GL` + `MarkerCluster`)**
   - 6 selectable map styles (`positron`, `liberty`, `street`, `bright`, `fiord`, `satellite`) persisted in `localStorage` (`asia-luxury-map-style-v2`).
   - Category-colored pins + visited markers (`pushpin` or `seal`), marker clustering, hover tooltips, click-to-open detail drawer, right-click quick stay/rating menu, and **Focus My Stays** map mode.
2. **Comprehensive Discovery & Filtering**
   - Instant keyword search across English & Traditional Chinese names, cities, regions, highlights, and chains.
   - Multi-select filters: **Country** (12 countries), **Region**, **Prestige Program** (Michelin Keys, Amex FHR, Chase The Edit, Other Luxury), **Michelin Key Tier** (1/2/3 Keys), **Property Type** (Hotel / Resort / Ryokan), **Loyalty Chain**, **Private Onsen**, and **Stayed Only**.
   - **12-Month Travel Calendar Filter** powered by `public/seasonal/index.json` (filter by month and prime/best months).
   - Multi-mode sorting (Michelin Keys, Name, Country, City, Newest, Oldest, My Rating).
3. **Bilingual Property Details & 12-Month Deep-Research Seasonal Guides**
   - Slide-out property detail panel with metadata, highlight summary, direct official website link, and Google Maps link.
   - Lazy-loaded 12-month seasonal & cultural guide per hotel (EN + Taiwan `zh-TW`): annual overview, best/shoulder/avoid months, monthly visit rating, weather (min/max °C, rainfall level), crowd level, seasonal tags, narrative highlights, dated 2027 local festivals/events, curated on-property/concierge/nearby activities, and insider concierge tips.
4. **Personal Asia Luxury Travel Passport & Trip Shortlist**
   - Guest-first local persistence (`localStorage`) with zero mandatory login wall.
   - "Been There" check-ins with optional 1–5 star ratings, stay month (`YYYY-MM`), collector rank progression, country completion tracking, visited pin style switcher (`pushpin` / `seal`), and CSV / JSON export.
5. **Optional Cloud Sync (Firebase Auth + Firestore)**
   - Google Sign-In via popup (`src/firebaseCloud.ts`) with automatic guest-to-cloud merge on sign-in (batch writes local stays & shortlist into Firestore without losing existing cloud records).
   - Hardened owner-only Firestore security rules (`firestore.rules`).
6. **Bilingual Switching, Deep-Linking & SEO**
   - Live English / Traditional Chinese (`zh-TW`) switcher (`?lang=zh-TW` or `en`, persisted in `asia-luxury-lang`).
   - Shareable property deep-links (`?hotel=<id>`).
   - Full OpenGraph, Twitter Card, hreflang, canonical URL, and Schema.org JSON-LD (`WebApplication`, `ItemList`, `FAQPage`).

### B. Yet to Be Done / Enhancement Backlog
1. **UI / UX Modernization (Requires Upfront Aesthetic Alignment First!)**
   - The owner noted the current vanilla UI feels somewhat amateur and wants it to look more professional, polished, and user-friendly.
   - **Important:** A previous ground-up rewrite into an alabaster "museum editorial" React theme was rolled back because the owner didn't like that look/feel.
   - **Recommended next step:** Before rewriting UI code, ask 2–3 quick visual preference questions or show/agree on concrete design direction (e.g., refined dark-luxury vs. crisp modern travel app like Airbnb/Google Maps/Michelin Guide vs. boutique hospitality aesthetic, and whether to modernize incrementally inside the familiar map+sidebar workflow).
2. **Real Hotel Imagery / Visual Richness**
   - Detail drawers and hotel cards currently lack real hotel photography (only a patterned gradient hero).
   - Explore curated visual enrichment options (e.g., verified destination imagery, official links/open-graph previews if feasible, or architectural icon/card polish—always respecting TA imagery rules).
3. **Enhanced Trip Planning & Personal Journal Features**
   - Named multi-trip folders/itineraries (e.g., "2027 Kyoto Autumn", "Bali Honeymoon") instead of a single flat shortlist.
   - Personal stay notes, custom stay dates (multiple stays per hotel), room category, and booking channel notes (Amex FHR / Chase Edit / Points). *(Note: Extending Firestore fields requires updating `firebase-blueprint.json`, `firestore.rules`, and deploying rules via Firebase tools.)*
   - Side-by-side property comparison (2–3 hotels across seasonal weather, Michelin Keys, FHR/Edit perks, and onsen).
   - Shareable read-only Trip Shortlist or Travel Passport link/card image.
4. **Catalog & Metadata Expansion**
   - Ongoing maintenance of 2026/2027 Michelin Key awards, Amex FHR / Chase The Edit roster updates, and new luxury openings.
   - Rolling dated seasonal events forward from 2027 to 2028+ annually.
   - Adding practical luxury planning metadata: approximate nightly rate tier, nearest international airport & transfer time, room/villa count, family-friendly vs. adults-only.
5. **Apple Sign-In Activation**
   - `signInWithApple` is already implemented in `src/firebaseCloud.ts`, and the button exists (`hidden`) in `index.html`; needs Apple Developer + Firebase Console provider configuration to enable.
6. **Code Maintainability & Automated QA**
   - `index.html` (~1,925 lines) and `public/script.js` (~3,507 lines) are large monoliths; refactoring cleanly into modular files (only after agreeing on UI direction) will speed up development.
   - Add an automated validation script (run in CI or pre-commit) to verify `data.js` ↔ `hotels-database.json` parity, EN/ZH guide schema parity, Taiwan `zh-TW` prohibited-term linting, and zero broken coordinates/IDs.

---

## 2. Lessons Learned — What Works & What Doesn't Work

### What Works Well
1. **Deterministic Script + Local LLM Hybrid Auditing (`scripts/qwen-audit.mjs`)**
   - Running fast deterministic checks first (broken markup, Simplified Chinese leaks, coordinate sanity, EN/ZH parity, expired event dates) and then using local Qwen (Ollama / LM Studio) to flag semantic/factual candidates, followed by AI Studio web verification + batch fixes, scaled cleanly across all 376 hotels & 752 JSON guides.
2. **Single Source of Truth Sync (`public/data.js` → derived files)**
   - Treating `public/data.js` (`var asiaLuxuryProperties = [...]`) as canonical and generating `public/hotels-database.json`, `current-hotels-list.csv`, and `current-hotels-list.md` programmatically keeps everything 100% consistent.
3. **Guest-First LocalStorage + `window.AsiaLuxuryCloud` Bridge**
   - Users get instant value with zero friction; signing in with Google merges guest data into Firestore cleanly. Keeping `src/firebaseCloud.ts` decoupled behind `window.AsiaLuxuryCloud` allows UI refactors without touching Firestore logic or breaking existing user accounts.
4. **Vite `base: './'` + GitHub Pages Workflow**
   - Relative asset paths (`./seasonal/...`, `./hotels-database.json`) work seamlessly on both `http://localhost:3000/` and `https://chienstanley.github.io/asia-luxury-map/`.
5. **Clean `zsh` Commands Without `#` Comments**
   - The owner deploys from macOS `zsh`, where pasting `# comment` lines fails with `zsh: command not found: #`. Always provide bare, copy-pasteable `zsh` commands with zero `#` comments.
6. **Verifying Export Tarballs Over HTTP After Restarting Dev Server**
   - Because `DISABLE_HMR=true` disables Vite file watching, newly created `.tar.gz` files in `public/` may serve `index.html` (`text/html`) until `restart_dev_server` is run. Always check `curl -sI http://localhost:3000/<archive>.tar.gz` for `Content-Length` before sharing a download link.

### What Doesn't Work / Pitfalls to Avoid
1. **Big-Bang Aesthetic Rewrites Without Confirming Taste First**
   - Rewriting the entire app in one shot into a drastically different "museum editorial alabaster" React UI caused an immediate rollback. Always align on layout density, color palette, and interaction feel (or iterate in focused, reviewable steps) before replacing working UI.
2. **Assuming `public/data.js` Exports `PROPERTIES`**
   - It does **not**. It declares `var asiaLuxuryProperties = [...]`. Any Node parser script must target `asiaLuxuryProperties`.
3. **Trusting Unfiltered/Filtered Mainland-Trained LLM Output for `zh-TW`**
   - Qwen models (especially non-unfiltered builds) frequently introduce PRC political phrasing ("中國台灣", "台灣省", "國家/地區") and Mainland vocabulary (`大堂`, `空調`, `蘇梅島`, `甲米`, `琅勃拉邦`). Every LLM-generated Chinese text MUST pass a Taiwan `zh-TW` linguistic & political audit.
4. **Uninspected AI-Generated "Asian City" Imagery**
   - An AI-generated "luxury Asian metropolis suite" image put Shanghai's Oriental Pearl Tower in the window—inappropriate for a Taiwan-focused catalog that doesn't even include Mainland China. Always visually inspect any generated or stock imagery.
5. **Reusing Export Tarball Filenames or Including `.aistudio/`**
   - Reusing an old tarball filename causes confusion with previously downloaded files in `~/Downloads/`. Always use a **fresh, uniquely named** `.tar.gz` file and ALWAYS exclude `.aistudio`, `node_modules`, `dist`, `.git`, `public/assets/aistudio`, and `public/*.tar.gz`.
6. **Map Filter & Marker Rebuild Bugs**
   - **Clear Filter bug (fixed in `9a8a60f`):** Always test resetting filters to confirm all 376 pins reappear cleanly.
   - **Hover rebuild jank:** Never clear & re-add all 376 Leaflet markers on hover; update only the hovered/selected marker icon in O(1).
   - **Hidden map container bug:** Whenever toggling map visibility or sidebar width, call `map.invalidateSize()` (or dispatch `resize`) so Leaflet tiles render without grey blanks.

---

## 3. Critical Target Audience (TA) Watch-Outs — Taiwanese Readers

Taiwanese travelers are the **primary target audience** (with bilingual English readers as secondary). Every single UI string, hotel description, seasonal guide, SEO tag, and visual asset MUST respect these non-negotiable standards:

### 1. Political & Geographic Integrity (Zero Tolerance in Both EN & `zh-TW`)
- **Taiwan is an independent country.** NEVER mark Taiwan as part of China (`Taiwan, China`, `中國台灣`, `台灣省`, `中國台北`, `中華台北`, `台灣地區`, `兩岸三地`).
- Always use **「國家」 (Countries)** — NEVER use 「國家 / 地區」 or "Countries / Regions" to hedge Taiwan's status.
- Use natural Taiwanese maritime names: **東海** (prefer over `東中國海`), **南海**.
- Avoid Mainland China iconography/landmarks (e.g., Shanghai skyline) in branding or hero visuals (Mainland China is not part of the 12-country catalog).

### 2. Authentic Taiwan Traditional Chinese (`zh-TW`) Terminology
Avoid PRC (`zh-CN`) and Hong Kong (`zh-HK`) wording and ensure **zero Simplified Chinese character leaks**:
- **Hospitality & UI:** Use `飯店` / `旅宿` (and `酒店` only where it is the official TW brand name, e.g., 台北文華東方酒店), `大廳` (NOT `大堂`), `冷氣` (NOT `空調`), `資訊` (NOT `信息`), `體驗/活動` (NOT `項目`), `網路` (NOT `網絡`), `米其林星鑰` (NOT `米芝蓮` or `米其林鑰匙`), `溫泉旅館` (ryokan).
- **Place Names (Taiwan Standard):**
  - Koh Samui → **蘇美島** (NOT `蘇梅島`)
  - Krabi → **喀比** (NOT `甲米`)
  - Luang Prabang → **龍坡邦** (NOT `琅勃拉邦`)
  - Phuket → **普吉島** (NOT `布吉島`)
  - Langkawi → **蘭卡威**
  - Kyoto / Tokyo / Hokkaido / Okinawa / Seoul / Busan / Taipei / Nantou / Yilan / Beitou / Wulai — verify Taiwan-standard kanji/translations.

### 3. Taiwanese Luxury Traveler Priorities
- High affinity for **Japan** (especially luxury ryokans with private onsen—178 properties & 50 private onsen), **Thailand**, **Singapore**, **South Korea**, **Bali**, **Vietnam**, and domestic **Taiwan** luxury stays (16 properties).
- Strong interest in **Michelin Keys**, **Amex FHR**, **Chase The Edit** (especially for US-based Taiwanese travelers), loyalty chains (Hyatt, Marriott, Hilton, IHG, Accor, SLH, LHW), and seasonal timing (cherry blossom, autumn foliage, snow onsen, dry-season island escapes, Lunar New Year / Golden Week crowd avoidance).

---

## 4. Work Completed, Audited & Verified

| Milestone | Status | Summary of What Was Done & Verified |
|---|---|---|
| **Bilingual 12-Month Guide Generation** | Completed | Deep-research 12-month guides created for all **376 / 376** hotels (**752 JSON files**) across 12 countries (`UPGRADE_PROGRESS.md`). |
| **Firebase Auth & Hardened Cloud Sync** | Completed & Audited | Implemented `src/firebaseCloud.ts`, `firebase-blueprint.json`, and hardened `firestore.rules` (default-deny, verified email owner checks, field whitelisting, anti-update-gap checks, server timestamps). |
| **SEO & Social Metadata** | Completed | Added OpenGraph (`og-card.jpg`), Twitter Cards, hreflang (`en` / `zh-Hant`), canonical URLs, Schema.org JSON-LD (`WebApplication`, `ItemList`, `FAQPage`), `robots.txt`, and `sitemap.xml`. |
| **Map Filter Reset Fix (`9a8a60f`)** | Fixed & Pushed | Resolved bug where clicking the map "Clear filter" button hid all properties. |
| **Pass 1 Audit Cleanup (`4751c15`)** | Audited & Pushed | Fixed seasonal guide markup issues, verified 2027 event dates, backfilled missing `zh-TW` fields, and resolved verified hotel metadata bugs. |
| **Pass 2 Full Audit (`081839d`)** | Audited & Pushed | Audited all 376 hotels & 752 guides via `scripts/qwen-audit.mjs` + web verification: verified 2027 event dates, removed LLM/prompt leakage, polished `zh-TW`, fixed property distinctions (e.g., Amanoi Vinh Hy Bay vs. Six Senses Ninh Van Bay), coordinates, and metadata. |
| **Taiwan-Respectful Localization Audit** | Audited & Packaged | Audited all **764 files** (`index.html`, `public/script.js`, `public/data.js`, `public/hotels-database.json`, 752 seasonal guides; updated 90+ ZH guides + UI + data). Confirmed zero Taiwan-as-China phrasing, unified `國家`, authentic Taiwan `zh-TW`, and synced `hotels-database.json` (`missingZh: 0`). *(Verify whether `asia-tw-localization-export.tar.gz` has been pushed to `origin/main` before making new commits!)* |
| **UI Redesign Trial & Rollback** | Rolled Back Cleanly | Tested a full React/Tailwind museum-editorial redesign, rolled back cleanly to the proven classic UI + Taiwan localization baseline, verified `vite build` and `tsc --noEmit` both pass. |

---

## 5. Compatibility Contracts & Guardrails for Future Sessions

Before making any code changes in a new session, **preserve these contracts**:

1. **Preserve `localStorage` Keys (Do Not Rename):**
   - `asia-luxury-lang` (`'en' | 'zh-TW'`)
   - `asia-luxury-shortlist` (`number[]`)
   - `asia-luxury-stays` (`Record<string, { rating: number; date: string }>`)
   - `asia-luxury-pin-style` (`'pushpin' | 'seal'`)
   - `asia-luxury-map-style-v2` (`'positron' | 'liberty' | 'street' | 'bright' | 'fiord' | 'satellite'`)
2. **Preserve Firestore Schema & Security Rules:**
   - Paths: `/users/{userId}`, `/users/{userId}/stays/{propertyId}`, `/users/{userId}/shortlist/{propertyId}`.
   - If modifying any Firestore fields/collections, **load the Firebase integration skill first**, update `firebase-blueprint.json`, `firestore.rules`, and `src/firebaseCloud.ts` together, and deploy rules.
3. **Preserve URL Parameters:**
   - `?hotel=<id>` opens that property's detail panel and flies the map to it.
   - `?lang=zh-TW` or `?lang=en` sets the initial language.
4. **Keep `public/data.js` and `public/hotels-database.json` Identical:**
   - Whenever editing hotel data, update both (plus `current-hotels-list.csv` and `current-hotels-list.md`).
5. **GitHub Pages Build Requirements:**
   - `npm run build` must output a self-contained static bundle to `./dist` with `base: './'`.
   - Never rely on runtime backend servers for GitHub Pages deployment.

---

## 6. Full Code Package & Suggested Starter Prompt for a New Chat

### Repository & Archive Pointers
- **GitHub Repo:** `https://github.com/chienstanley/asia-luxury-map`
- **Full Codebase Export Archive:** `asia-luxury-map-full-handoff-export.tar.gz` (contains `HANDOFF.md`, `index.html`, `package.json`, `tsconfig.json`, `vite.config.ts`, `.github/workflows/deploy.yml`, `metadata.json`, `firebase-applet-config.json`, `firebase-blueprint.json`, `firestore.rules`, `src/firebaseCloud.ts`, `scripts/`, `public/script.js`, `public/data.js`, `public/hotels-database.json`, `public/current-hotels-list.*`, `public/og-card.jpg`, `public/robots.txt`, `public/sitemap.xml`, and all 752 files in `public/seasonal/`).

### Suggested Prompt to Start Your Next Chat Session
```text
I am continuing development on Asia Luxury Map (https://github.com/chienstanley/asia-luxury-map).
Please read HANDOFF.md carefully before proposing or changing any code.

Key rules to follow strictly:
1. Taiwanese readers are our primary target audience — always treat Taiwan as an independent country ("國家", never "國家/地區" or part of China) and use authentic Taiwan zh-TW vocabulary.
2. Preserve all existing localStorage keys, Firestore schemas/rules (src/firebaseCloud.ts), deep links (?hotel= & ?lang=), and GitHub Pages relative paths (base: './').
3. Before doing any major UI redesign, align with me first on the visual direction and layout preferences (we previously rolled back a museum-editorial alabaster redesign).
4. Whenever providing terminal commands for me to run on macOS zsh, never include # comments.

Today I would like to work on: [DESCRIBE YOUR NEXT GOAL HERE — e.g., UI polish with a specific reference style, itinerary folders, hotel comparison, or data updates].
```
