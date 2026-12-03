# BOTX GT Series Product Pages Agent Handoff

- Last verified: December 3, 2026
- Repository: `/Users/mikema/mooc/website-projects/botx/botx-web`
- Current branch: `main`
- Current HEAD: `17cdb95016ba310929926edf9a9d35810bf344a8` (`update`)
- Repository status at the time of this handoff: clean, with local `main` matching `origin/main`

## 1. Purpose and Current State

This document gives a new AI agent enough context to continue work on the BOTX product pages without reconstructing the requirements from chat history.

The following product pages have been implemented and committed:

- PUDU GT7
- PUDU GT5
- PUDU GT3

Each product is available in English and Simplified Chinese. The implementation reuses the existing ET1 product-detail architecture, uses direct PUDU CDN media, preserves the official English content order, and converts PUDU's full-width or text-over-image feature blocks into alternating two-column BOTX sections.

The repository is synchronized with `origin/main`, but this does not prove that the current commit has been deployed to Vercel or that the production site is serving it. Deployment must be verified separately before claiming that these pages are live.

## 2. Project Scope and Instructions

This work belongs only to the BOTX MOOC website project.

### Repository

```text
/Users/mikema/mooc/website-projects/botx/botx-web
```

Do not implement BOTX changes in the separate scaffold at:

```text
/Users/mikema/Documents/ChatGPT/botx
```

### Required stack

- Next.js 16.4 App Router
- TypeScript strict mode
- Tailwind CSS v4
- shadcn/ui with the base-nova style
- `motion` from `motion/react`
- `lucide-react`
- `next-intl` with `en` and `zh`
- npm only
- Node.js 22

### Required agent behavior

Read the repository `AGENTS.md` before doing any work. Important rules include:

- Communicate with the user in Simplified Chinese by default.
- Summarize the user's intent before responding substantively.
- Keep BOTX isolated from other clients and repositories.
- Inspect and propose code changes first. Do not modify code until the user explicitly approves a follow-up such as `开始`, `可以`, `yes`, or `go ahead`.
- Before generating a new deliverable file, confirm whether it should be Chinese, English, or bilingual unless the language is already specified.
- Avoid unrelated refactors and dependency changes.
- Use Lucide icons for UI icons. Do not use emoji as UI icons.
- Do not push the frontend to Vercel on the user's behalf.
- Read the relevant local Next.js 16 documentation under `node_modules/next/dist/docs/` before changing Next.js-specific code.

## 3. Original User Requirements

The GT Series work was requested with the following non-negotiable requirements:

1. Use the existing ET1 product page as the implementation and visual reference.
2. Build GT7, GT5, and GT3 from their official PUDU product pages.
3. Keep the official content sequence for each product.
4. Do not delete or condense feature content.
5. Use official PUDU images and videos directly from `cdn.pudutech.com`.
6. Keep the existing BOTX header, footer, brand colors, typography, CTA treatment, and site navigation.
7. Except for the hero, display detailed features as two-column rows.
8. Alternate every desktop row:
   - Row 1: media left, text right
   - Row 2: text left, media right
   - Continue alternating for the entire product page
9. On mobile, stack each row into one column.
10. When PUDU displays text on top of a large image or video, move the complete text into its own column and the official media into the other column.
11. For GT7, the desktop hero must use:

```text
https://cdn.pudutech.com/s1_head_pc_799074e916.webp
```

The mobile hero uses PUDU's matching official H5 asset so the robot remains visible at narrow viewport widths.

## 4. Official Content Sources

- GT7: https://www.pudurobotics.com/en/products/pudu-gt7
- GT5: https://www.pudurobotics.com/en/products/pudu-gt5
- GT3: https://www.pudurobotics.com/en/products/pudu-gt3

The official pages expose structured product content in the page's `__NEXT_DATA__` JSON. The implementation was based on that structured data rather than guessed file names or only the visible HTML.

If PUDU updates a product page, inspect `document.getElementById('__NEXT_DATA__').textContent`, parse the JSON, and review:

```text
props.pageProps.productBaseData
props.pageProps.productDetailData
```

Useful component types observed in PUDU's data include:

- `product-info.f0`: hero image, mobile hero, subtitle, and main video
- `product-info.icon-*`: highlight icons and titles
- `product-info.f1-1`, `product-info.f1-2`, `product-info.f1-3`, `product-info.f2-1`: detailed feature content and media
- `product-info.c3`: product image and specification rows
- `product-info.c7`: request-demo content

Do not assume that visible page link numbering maps directly to feature media. Use the structured product data to preserve the correct title, description, and media relationship.

## 5. Implemented Routes

Primary routes:

| Product | English | Simplified Chinese |
| --- | --- | --- |
| GT7 | `/products/gt7` | `/zh/products/gt7` |
| GT5 | `/products/gt5` | `/zh/products/gt5` |
| GT3 | `/products/gt3` | `/zh/products/gt3` |

The Products Overview cards now link to these localized product routes. The routes are also included in `src/app/sitemap.ts`.

## 6. Page Architecture

Each GT page is assembled in this order:

1. BOTX site header
2. Full-height product hero
3. PUDU highlight icon grid
4. Complete feature rows in official order
5. Product Overview specifications section
6. BOTX Book a Demo CTA
7. BOTX site footer

### Shared GT page component

```text
src/components/products/detail/gt-product-page.tsx
```

This server component:

- Loads the selected `Gt7`, `Gt5`, or `Gt3` translation namespace.
- Loads common BOTX labels from `Common`.
- Renders the hero, highlights, feature rows, specifications, and CTA.
- Alternates media positions with `index % 2`.

### Shared detail components

```text
src/components/products/detail/product-hero-section.tsx
src/components/products/detail/product-highlights-section.tsx
src/components/products/detail/product-feature-section.tsx
src/components/products/detail/product-specifications-section.tsx
src/components/products/detail/product-cta-section.tsx
src/components/products/detail/product-types.ts
```

Notable behavior:

- `ProductHeroSection` supports an optional mobile hero image.
- Responsive hero art direction uses Next.js `getImageProps()` and a `<picture>` element.
- The desktop hero is selected from 640 px upward.
- The PUDU H5 hero is selected below 640 px.
- Highlight descriptions are optional because PUDU's GT icon rows contain titles but no descriptions.
- Feature eyebrows are optional because GT feature rows use the official feature title directly.
- Specification labels and descriptions can be omitted to avoid adding unnecessary secondary copy.
- Feature video elements autoplay, loop, remain muted, and use `playsInline`.

## 7. Product Page Files

```text
src/app/[locale]/products/gt7/page.tsx
src/app/[locale]/products/gt5/page.tsx
src/app/[locale]/products/gt3/page.tsx
```

Each file defines:

- Desktop hero URL
- Mobile hero URL
- Specification image URL
- Localized Metadata
- The namespace passed to `GtProductPage`

## 8. Localization and Content Ownership

All visible product copy is stored in both locale files:

```text
src/messages/en.json
src/messages/zh.json
```

Namespaces:

```text
Gt7
Gt5
Gt3
```

The English feature titles and descriptions follow the official PUDU source. The Chinese locale contains complete translations rather than shortened summaries.

When changing a feature:

1. Update both `en.json` and `zh.json`.
2. Preserve the array order in both locales.
3. Keep the same media type and media URL in both locales.
4. Preserve every factual qualifier, number, unit, safety statement, and operating condition.
5. Do not add marketing copy that is not present in the source unless the user explicitly approves it.

## 9. PUDU GT7 Media Map

### Hero and specifications

| Role | URL |
| --- | --- |
| Desktop hero | `https://cdn.pudutech.com/s1_head_pc_799074e916.webp` |
| Mobile hero | `https://cdn.pudutech.com/S1_H5_a7e33cc92e.webp` |
| Main product video | `https://cdn.pudutech.com/PUDU_GT_7_EN_1080_P_24d21e241a.mp4` |
| Specifications image | `https://cdn.pudutech.com/S14_b6ef147a61.png` |

### Highlight icons

| Order | Highlight | URL |
| --- | --- | --- |
| 1 | Multi-sensor Fusion & Precision Positioning | `https://cdn.pudutech.com/S2_1_eef66d6adf.svg` |
| 2 | Precision Mowing & Advanced Pattern Control | `https://cdn.pudutech.com/S2_2_967f87a075.svg` |
| 3 | Autonomous Cross-Zone Transit | `https://cdn.pudutech.com/S2_3_d84782694d.svg` |
| 4 | Broad Coverage, Tight-Space Agility | `https://cdn.pudutech.com/S2_4_e4aadc9f96.svg` |
| 5 | 4WD Traction, Conquer Uneven Turf | `https://cdn.pudutech.com/S2_5_9e32fe3760.svg` |
| 6 | Extended Run-time | `https://cdn.pudutech.com/S2_6_27af99968f.svg` |
| 7 | Low-Noise Electric Operation | `https://cdn.pudutech.com/S2_7_c146c2ab6b.svg` |
| 8 | Contour-Following Floating Cutting Units | `https://cdn.pudutech.com/S2_8_8346545243.svg` |

### Detailed features

| Order | Official feature title | Type | URL |
| --- | --- | --- | --- |
| 1 | Multi-sensor Fusion & Precision Positioning | Image | `https://cdn.pudutech.com/S3_ec9fbe7bd7.webp` |
| 2 | Precision Mowing & Advanced Pattern Control | Video | `https://cdn.pudutech.com/S4_c88937d4df.mp4` |
| 3 | Autonomous Cross-Zone Transit | Image | `https://cdn.pudutech.com/S5_4ec29a7468.webp` |
| 4 | Broad Coverage, Tight-Space Agility | Video | `https://cdn.pudutech.com/S6_1_492d34d588.mp4` |
| 5 | 4WD Traction, Conquer Uneven Turf | Image | `https://cdn.pudutech.com/S6_2_d9669bf24a.webp` |
| 6 | Low-Noise Electric Operation | Image | `https://cdn.pudutech.com/S7_86a5a00b14.webp` |
| 7 | Extended Run-time | Image | `https://cdn.pudutech.com/S8_9bc3dc5fe8.webp` |
| 8 | Dual-Mode Flexibility | Video | `https://cdn.pudutech.com/S9_157ef77427.mp4` |
| 9 | Boosted Vacuum Collection | Video | `https://cdn.pudutech.com/S10_c8a3ee345e.mp4` |
| 10 | Contour-Following Floating Cutting Units | Video | `https://cdn.pudutech.com/S11_ce593ad114.mp4` |
| 11 | 360° Omnidirectional Awareness | Video | `https://cdn.pudutech.com/S12_1_e097f84cc9.mp4` |
| 12 | Adaptive Obstacle Avoidance | Image | `https://cdn.pudutech.com/S12_2_9840061ea0.webp` |
| 13 | Remote Fleet Management | Image | `https://cdn.pudutech.com/S12_3_e453731acc.webp` |
| 14 | Toolless Dial-In Height Adjustment | Image | `https://cdn.pudutech.com/S13_75f02cad9e.webp` |

GT7 includes 8 highlights, 14 detailed features, 7 video sources including the main product video, and 12 specification rows.

## 10. PUDU GT5 Media Map

### Hero and specifications

| Role | URL |
| --- | --- |
| Desktop hero | `https://cdn.pudutech.com/s1_head_pc_621c5f87c8.webp` |
| Mobile hero | `https://cdn.pudutech.com/S1_h5_51ad7d3665.webp` |
| Main product video | `https://cdn.pudutech.com/PUDU_GT_5_EN_1080p_bda11133cc.mp4` |
| Specifications image | `https://cdn.pudutech.com/S13_33310d1107.png` |

### Highlight icons

| Order | Highlight | URL |
| --- | --- | --- |
| 1 | One-Pass Cutting & Collection | `https://cdn.pudutech.com/S2_1_03f592e3f6.svg` |
| 2 | Auto-Dump & Task Resumption | `https://cdn.pudutech.com/S2_2_9e7368d393.svg` |
| 3 | Extended Run-time | `https://cdn.pudutech.com/S2_3_0fe886cf4f.svg` |
| 4 | Auto Mapping & Rapid Deployment | `https://cdn.pudutech.com/S2_4_5c22583d5a.svg` |
| 5 | Autonomous Cross-Zone Transit | `https://cdn.pudutech.com/S2_5_a16696c4a1.svg` |
| 6 | 360° Omnidirectional Awareness | `https://cdn.pudutech.com/S2_6_02b9063adb.svg` |

### Detailed features

| Order | Official feature title | Type | URL |
| --- | --- | --- | --- |
| 1 | One-Pass Cutting & Collection | Image | `https://cdn.pudutech.com/S3_b592761d1a.webp` |
| 2 | Auto-Dump & Task Resumption | Image | `https://cdn.pudutech.com/S4_f7523e2299.webp` |
| 3 | Extended Run-time | Image | `https://cdn.pudutech.com/S5_42508be632.webp` |
| 4 | 60-Inch Wide-area Mowing | Image | `https://cdn.pudutech.com/S6_9902f0749a.webp` |
| 5 | Autonomous Cross-Zone Transit | Image | `https://cdn.pudutech.com/S7_be2e5b33f5.webp` |
| 6 | Auto Mapping & Rapid Deployment | Image | `https://cdn.pudutech.com/S8_c1104c07da.webp` |
| 7 | Precision Tracking & Edge Trim. | Image | `https://cdn.pudutech.com/S9_8f9feb92fe.webp` |
| 8 | 360° Omnidirectional Awareness | Image | `https://cdn.pudutech.com/S10_1_e62cdb7111.webp` |
| 9 | Adaptive Obstacle Avoidance | Image | `https://cdn.pudutech.com/S10_2_5b07b069a8.webp` |
| 10 | Active Anti-Fall Protection | Image | `https://cdn.pudutech.com/S11_2970361930.webp` |
| 11 | All-Metal Chassis & IP66 Protection | Image | `https://cdn.pudutech.com/S12_c7b14bf19c.webp` |

GT5 includes 6 highlights, 11 detailed features, 1 main product video, and 11 specification rows.

PUDU's official GT5 specification source currently contains the value:

```text
26 mm~15 2 mm / 1 in ~ 6 in
```

The spacing in `15 2 mm` appears to be an upstream typo. It was preserved because the user explicitly asked not to alter or reduce the official content. Do not silently change it. If normalization to `152 mm` is desired, ask the user for approval first.

## 11. PUDU GT3 Media Map

### Hero and specifications

| Role | URL |
| --- | --- |
| Desktop hero | `https://cdn.pudutech.com/s1_head_pc_4ff68ee999.webp` |
| Mobile hero | `https://cdn.pudutech.com/S1_4ee05db53f.webp` |
| Main product video | `https://cdn.pudutech.com/PUDU_GT_3_EN_1080_P_05580a2b43.mp4` |
| Specifications image | `https://cdn.pudutech.com/S9_2502e32a2a.webp` |

### Highlight icons

| Order | Highlight | URL |
| --- | --- | --- |
| 1 | One-Pass Cutting & Collection | `https://cdn.pudutech.com/S2_1_2a159773a5.svg` |
| 2 | Mowing & Sweeping | `https://cdn.pudutech.com/S2_2_6f395fbaaf.svg` |
| 3 | Auto-Dump & Task Resumption | `https://cdn.pudutech.com/S2_3_b07704513b.svg` |
| 4 | Auto Mapping & Border Recognition | `https://cdn.pudutech.com/S2_4_183d41dc39.svg` |
| 5 | Autonomous Cross-Zone Transit | `https://cdn.pudutech.com/S2_5_694e8d9517.svg` |
| 6 | Ultimate Edge Sweeping | `https://cdn.pudutech.com/S2_6_4ac9ba857f.svg` |

### Detailed features

| Order | Official feature title | Type | URL |
| --- | --- | --- | --- |
| 1 | One-Pass Cutting & Collection | Image | `https://cdn.pudutech.com/S3_9a91ecea8c.webp` |
| 2 | Mowing & Sweeping | Image | `https://cdn.pudutech.com/S4_c60403abec.webp` |
| 3 | Auto-Dump & Task Resumption | Image | `https://cdn.pudutech.com/S5_ea441dba46.webp` |
| 4 | Auto Mapping & Border Recognition | Image | `https://cdn.pudutech.com/S6_1_473f4e2e83.webp` |
| 5 | Autonomous Cross-Zone Transit | Image | `https://cdn.pudutech.com/S6_2_f9a9595ed5.webp` |
| 6 | Ultimate Edge Sweeping | Image | `https://cdn.pudutech.com/S6_3_1c7f4aab79.webp` |
| 7 | Adaptive Obstacle Avoidance | Image | `https://cdn.pudutech.com/S7_8eba56fc74.webp` |
| 8 | IP66 Protection & Multi-Layered Safety | Image | `https://cdn.pudutech.com/S8_f4232fdf46.webp` |

GT3 includes 6 highlights, 8 detailed features, 1 main product video, and 9 specification rows.

## 12. Other Modified Files

### Products Overview links

```text
src/components/products/overview/products-overview-section.tsx
src/components/products/overview/product-card.tsx
```

Changes:

- Added GT7, GT5, and GT3 detail-page hrefs.
- Expanded the typed product-link union.
- Existing localized navigation behavior remains in place through `@/i18n/navigation`.

### Sitemap

```text
src/app/sitemap.ts
```

Added:

```text
/products/gt7
/products/gt5
/products/gt3
```

### Image configuration

PUDU CDN support already exists in:

```text
next.config.ts
```

The current remote image pattern allows:

```text
https://cdn.pudutech.com/**
```

Do not download or duplicate PUDU assets unless the user changes the asset-hosting requirement.

## 13. Verification Already Performed

The following checks were completed during implementation:

### Content checks

- English and Chinese JSON parsed successfully.
- GT7 counts matched in both locales: 8 highlights and 14 features.
- GT5 counts matched in both locales: 6 highlights and 11 features.
- GT3 counts matched in both locales: 6 highlights and 8 features.

### Static checks

```bash
PATH=/Users/mikema/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH npm run typecheck
PATH=/Users/mikema/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH npm run lint
git diff --check
```

Results:

- TypeScript passed.
- ESLint reported no errors.
- `git diff --check` passed.

The repository had six pre-existing ESLint warnings unrelated to the GT changes:

- `src/app/[locale]/page.tsx`: unused `CategoriesSection`
- `src/components/about/sections/about-hero-section.tsx`: unused `Building2`
- `src/components/about/sections/about-hero-section.tsx`: unused `MapPin`
- `src/components/home/clients-slider.tsx`: unused `CirclePause`
- `src/components/home/clients-slider.tsx`: unused `Play`
- `src/components/home/clients-slider.tsx`: unused `setIsPaused`

Do not modify these unrelated files as part of GT work unless the user asks for lint cleanup.

### Build checks

This command compiled successfully and generated all GT routes:

```bash
PATH=/Users/mikema/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH npm run build -- --webpack
```

However, treat this as a compile and route-generation check, not complete production visual validation. The local `next start` preview produced from the webpack build did not apply the project's Tailwind styling correctly because the current CSS loader configuration is Turbopack-specific.

The default Turbopack production build could not complete inside the restricted execution environment because its CSS processing subprocess attempted to bind an internal local port and received `Operation not permitted`. This was an environment restriction, not a TypeScript or page-data error.

A future agent should run the normal command in an unrestricted environment before claiming production readiness:

```bash
npm run build
```

### Browser checks

The pages were visually checked using the project's default Turbopack development server:

```bash
PATH=/Users/mikema/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH npm run dev -- --port 3001
```

Verified:

- English and Chinese routes rendered.
- Hero titles and Metadata were correct.
- No broken product images were found.
- GT7 exposed the expected main and feature video sources.
- GT5 and GT3 exposed their expected main product videos.
- GT7 alternated all 14 desktop rows correctly.
- Mobile layout collapsed to one column.
- The 390 px viewport had no material horizontal overflow.
- The official H5 hero assets loaded for GT7, GT5, and GT3.
- The local preview server was stopped after validation.

Port 3000 was occupied by a different project during testing. Do not assume a server already running on port 3000 belongs to `botx-web`.

## 14. Current Git and Deployment Boundary

Current verified state:

```text
Branch: main
HEAD: 17cdb95016ba310929926edf9a9d35810bf344a8
Subject: update
Commit date: 2026-12-03T07:37:38-05:00
Local main versus origin/main: 0 ahead, 0 behind
Worktree: clean before this handoff document was added
```

The GT implementation is part of that commit and is present in `origin/main`.

Do not infer any of the following without separate verification:

- Vercel deployment succeeded.
- The production domain serves commit `17cdb95`.
- Client review is complete.
- The user has approved the final visual result.

Git synchronization, Vercel deployment health, live-domain behavior, and client approval are separate states.

## 15. Recommended Next-Agent Workflow

Before making further changes:

1. Read `AGENTS.md`.
2. Run `git status --short --branch`.
3. Confirm that the task belongs to BOTX.
4. Inspect the relevant GT page, shared component, and both translation files.
5. Summarize the proposed change to the user.
6. Ask for explicit approval before editing code.

After approved changes:

1. Change only the required files.
2. Preserve the official feature order.
3. Update English and Chinese together.
4. Keep PUDU media URLs paired with the correct feature.
5. Run typecheck, lint, and `git diff --check`.
6. Run the normal Turbopack build in an unrestricted environment when possible.
7. Visually verify desktop and 390 px mobile layouts.
8. Distinguish local validation from commit, push, deployment, live verification, and client approval.

## 16. High-Risk Regression Areas

Pay special attention to these areas during future changes:

- Reordering one locale but not the other
- Assigning a PUDU media URL to the wrong feature
- Replacing direct CDN assets with screenshots or unrelated stock media
- Reintroducing text overlays instead of two-column rows
- Breaking the even/odd media alternation
- Removing stats from GT7 Extended Run-time
- Cropping the robot out of mobile heroes by reusing only the desktop banner
- Adding unnecessary overview descriptions or labels
- Using `next/link` instead of `@/i18n/navigation`
- Forgetting Products Overview links or sitemap entries
- Claiming deployment or client approval based only on a local preview

## 17. Completion Definition for Future GT Work

A future GT change is complete only when all applicable items are true:

- The requested content is present in English and Chinese.
- The official source order is preserved.
- No requested content is removed or condensed.
- Every media URL is official and mapped correctly.
- Desktop rows alternate correctly.
- Mobile layout is readable and has no horizontal overflow.
- Images and videos load.
- TypeScript passes.
- ESLint has no new errors or warnings.
- The normal production build is verified when the environment permits it.
- The agent reports the exact boundary reached: local only, committed, pushed, deployed, live-verified, or user-approved.
