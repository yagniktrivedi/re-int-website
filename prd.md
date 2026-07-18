# RV International FZCO — Corporate Website

## Product Requirements Document (PRD)

**Design Direction:** Midnight Bullion — near-black navy with warm gold, ultra-premium institutional confidence.

|                          |                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------- |
| **Prepared for**         | RV International FZCO — Dubai, UAE                                              |
| **Document type**        | Website PRD — Content, UX, Design System, Interaction & Technical Spec          |
| **Source content**       | RV-WEBSITE Content (Most Updated).xlsx                                          |
| **Source design system** | RV International — Midnight Bullion Design System.pdf                           |
| **Tech stack**           | Next.js, deployed on Vercel                                                     |
| **Scope note**           | Market Watch page is explicitly excluded from this phase per client instruction |
| **Status**               | Draft v1.0 — For Review                                                         |

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Target Audience & Tone](#2-target-audience--tone)
3. [Sitemap & Navigation](#3-sitemap--navigation)
4. [Design System — Midnight Bullion](#4-design-system--midnight-bullion)
5. [Page-by-Page Content & Structure](#5-page-by-page-content--structure)
6. [Motion & Interaction Guidelines](#6-motion--interaction-guidelines)
7. [Technology Stack & Architecture](#7-technology-stack--architecture)
8. [Functional Requirements](#8-functional-requirements)
9. [Non-Functional Requirements](#9-non-functional-requirements)
10. [Open Questions & Assumptions](#10-open-questions--assumptions)
11. [Acceptance Criteria](#11-acceptance-criteria)
12. [Appendix — Source Files](#12-appendix--source-files)

---

## 1. Project Overview

RV International FZCO is commissioning a new corporate website to reflect its position as a disciplined, institutional-grade precious metals trading company headquartered in DMCC, Dubai, with operations extending to Hong Kong and India. The website's role is to build credibility with institutional counterparties (refineries, banks, brokers, jewelers) and to communicate trust, stability and global reach — not to function as a retail or e-commerce platform.

The visual language is defined by the supplied Midnight Bullion design system: a near-black navy paired with warm gold, serif display headlines, and clean sans-serif body text. The site should feel premium, confident and "institutional" rather than flashy, while still feeling alive through restrained, purposeful motion (see Section 6, Motion & Interaction).

### 1.1 Objectives

- Establish immediate credibility and institutional trust within the first screen (hero section).
- Clearly communicate what RV International offers (products), what it does (trading, delivery, logistics, liquidity) and why it's a trustworthy partner (compliance, track record).
- Present the AML / Responsible Gold compliance framework transparently, in a structured, easy-to-navigate format.
- Provide clear, low-friction paths to contact the business (general enquiry, careers, tailored service request).
- Ship a design-system-consistent, responsive, accessible site with tasteful motion that reinforces the premium tone without feeling gimmicky.
- Build on Next.js and deploy on Vercel for performance, SEO, and ease of ongoing content updates (see Section 7).

### 1.2 Explicitly Out of Scope for This Phase

- **Market Watch page** — excluded per client instruction; a placeholder route/nav item may be reserved but no content build is required now.
- **E-commerce / online transaction capability** (no checkout, no live pricing/trading engine).
- **Client login portal / client area** (not present in supplied content; flag if required in a later phase).

---

## 2. Target Audience & Tone

| Audience                                                  | What they need from the site                                                                           |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Institutional counterparties (banks, refineries, brokers) | Evidence of compliance rigor, track record since 2015, global reach, and professional credibility.     |
| Traders & jewelers                                        | Clear view of products (gold, silver, platinum, palladium bars), purity standards, and markets served. |
| Prospective partners / press                              | Company story, leadership philosophy, and a simple way to get in touch.                                |
| Prospective employees                                     | A clear, low-friction careers path.                                                                    |

Tone of voice: measured, confident, precise — no hype language, no exclamation marks, no consumer-style marketing gimmicks. Copy as supplied in the content sheet should be preserved verbatim; this PRD does not propose new copy.

---

## 3. Sitemap & Navigation

Primary navigation (header, sticky on scroll):

1. Home
2. About Us — dropdown → Company · AML Policy
3. Services — dropdown → Services · Why Choose Us
4. Contact Us

_Market Watch is intentionally omitted from primary navigation for this phase._ Footer navigation mirrors the client-supplied Quick Links: About RV International, Services, Compliance & AML Policy, Careers, Contact Us.

### 3.1 URL Structure (proposed, Next.js App Router)

| Page         | Route           | Notes                                                                         |
| ------------ | --------------- | ----------------------------------------------------------------------------- |
| Home         | `/`             | Primary landing page                                                          |
| About Us     | `/about`        | Includes AML Policy accordion section, anchor-linkable (`/about#aml-policy`)  |
| Services     | `/services`     | Includes Why Choose Us accordion, anchor-linkable (`/services#why-choose-us`) |
| Contact Us   | `/contact`      | Includes map, enquiry form, careers block                                     |
| Market Watch | `/market-watch` | Reserved, not built — nav item hidden until scoped                            |

---

## 4. Design System — Midnight Bullion

The visual system below is taken directly from the supplied "Midnight Bullion" design system PDF and is the binding source of truth for color, type and tokens.

### 4.1 Color Palette

| Hex         | Name           | Role                                                   |
| ----------- | -------------- | ------------------------------------------------------ |
| `#0D1B2A`   | Midnight Navy  | Primary — navbars, hero backgrounds, footer            |
| `#D4A843`   | Warm Gold      | Secondary/accent — buttons, highlights, icons, borders |
| `#F8F4EC`   | Warm Ivory     | Background — page background, light section fills      |
| `#1A2E45`   | Deep Navy      | Dark-section alternate backgrounds, card backgrounds   |
| `#8AACCC`   | Steel Blue     | Muted — subtext, captions, placeholder text            |
| `#1A1A2E`   | Body Text      | Paragraph and body copy                                |
| `#E8BC55`   | Hover Gold     | Button hover state                                     |
| `#C0392B`   | Error / Alert  | Form errors, warnings                                  |
| `#2E7D62`   | Success        | Confirmations, success states                          |
| `#FFFFFF15` | Subtle Overlay | Dark section dividers, overlays                        |

### 4.2 Color Combinations by Section Type

| Context              | Background | Headline/Heading  | Body/Subtext | Accent    |
| -------------------- | ---------- | ----------------- | ------------ | --------- |
| Hero / Dark Sections | `#0D1B2A`  | `#D4A843`         | `#8AACCC`    | `#F8F4EC` |
| Light Sections       | `#F8F4EC`  | `#0D1B2A`         | `#1A1A2E`    | `#D4A843` |
| Mid / Card Sections  | `#1A2E45`  | `#F8F4EC`         | `#8AACCC`    | `#D4A843` |
| Footer               | `#0D1B2A`  | `#F8F4EC` (links) | `#8AACCC`    | `#D4A843` |

### 4.3 Buttons

| Style   | Fill/Border      | Text      | Hover Fill/BG | Hover Text |
| ------- | ---------------- | --------- | ------------- | ---------- |
| Primary | Fill `#D4A843`   | `#0D1B2A` | `#E8BC55`     | `#0D1B2A`  |
| Outline | Border `#0D1B2A` | `#D4A843` | BG `#1A2E45`  | `#E8BC55`  |

### 4.4 Typography

| Role              | Typeface                 | Weights used                                                                                     |
| ----------------- | ------------------------ | ------------------------------------------------------------------------------------------------ |
| Heading / Display | Playfair Display (serif) | 700 Bold (Display/H1) · 600 SemiBold (H2/H3) · 500 Medium (H4) · 400 Italic (quotes/pull-quotes) |
| Body / UI         | Inter (sans-serif)       | 400 Regular (body/paragraphs) · 500 Medium (UI labels) · 600 SemiBold (nav/tags)                 |
| Labels / Buttons  | Montserrat (sans-serif)  | 600 SemiBold (buttons/CTAs, ALL CAPS, 0.1em tracking) · 500 Medium (nav links)                   |

### 4.5 Type Scale

| Level           | Size    | Font / Weight                 | Example                                       |
| --------------- | ------- | ----------------------------- | --------------------------------------------- |
| Display / H1    | 52–64px | Playfair Display Bold 700     | Sovereign Wealth                              |
| H2 Section      | 36–42px | Playfair Display SemiBold 600 | Our Core Services                             |
| H3 Card         | 22–26px | Playfair Display Medium 500   | Market Expertise                              |
| Body Text       | 15–16px | Inter Regular 400             | Trusted by refineries and institutions…       |
| Caption / Small | 12–13px | Inter Regular 400             | © 2026 RV International. All rights reserved… |
| Button / Label  | 12–14px | Montserrat SemiBold 600 CAPS  | EXPLORE SERVICES                              |

### 4.6 CSS Design Tokens

`styles/tokens.css` (as provided — developer-ready):

```css
:root {
  --color-primary: #0d1b2a;
  --color-secondary: #d4a843;
  --color-bg: #f8f4ec;
  --color-dark-section: #1a2e45;
  --color-muted: #8aaccc;
  --color-body-text: #1a1a2e;
  --color-hover: #e8bc55;
  --color-error: #c0392b;
  --color-success: #2e7d62;
  --color-border: #d4a84330;
  --font-heading: "Playfair Display", Georgia, serif;
  --font-body: "Inter", system-ui, sans-serif;
  --font-label: "Montserrat", sans-serif;
}
```

Google Fonts import:
`https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&family=Inter:wght@400;500;600&family=Montserrat:wght@500;600&display=swap`

_(In the Next.js build, prefer `next/font/google` over a manual `<link>` import — see Section 7.3.)_

---

## 5. Page-by-Page Content & Structure

The following sections translate the supplied content spreadsheet into buildable page structures. All copy is client-supplied and should be used as-is; layout, component and interaction notes are this document's additions.

### 5.1 Home (`/`)

#### 5.1.1 Hero Section

| Element      | Content                                                                                                                                                                                                                                                                                                                      |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Headline     | Sovereign Wealth, Tangible Stability, Timeless Value.                                                                                                                                                                                                                                                                        |
| Sub-headline | Global Gold Trading \| Strategic Market Presence \| Structured Delivery                                                                                                                                                                                                                                                      |
| Body copy    | RV International was founded on the principle that credibility in precious metals is earned through consistent, structured execution — not short-term trading. Our leadership combines decades of market insight, disciplined execution, and strategic foresight to maintain a strong presence in the global gold ecosystem. |
| Pull-quote   | "In a market where trust is the currency of long-term success, RV International stands as a partner of choice for serious institutional engagements." — styled as an italic Playfair Display pull-quote, gold accent rule.                                                                                                   |
| Background   | Midnight Navy (`#0D1B2A`) hero with subtle bullion/vault imagery or abstract gold-line texture; headline in Warm Gold; body in Steel Blue.                                                                                                                                                                                   |
| Primary CTA  | EXPLORE SERVICES → `/services` (gold-fill button)                                                                                                                                                                                                                                                                            |

#### 5.1.2 Company Introduction — "RV INTERNATIONAL FZCO"

Since 2015, we have earned the trust of industry professionals by delivering consistent execution, reliable market access, and a standard of professionalism that speaks for itself. With a focused approach and a commitment to precision, RV International FZCO stands as a steady, competent partner in an ever‑evolving market.

From our early beginnings in precious metals trading, we have expanded our capabilities to serve a diverse network of traders, jewelers, refineries & institutional banks across the Middle East, Asia, Europe and Africa.

Our commitment to grow has allowed us to build long-standing relationships and partnership presence in international markets, combined with modern trading infrastructure, real-time market intelligence and a robust compliance framework that unleashed limitless opportunities.

_Layout: light section (Ivory background), two-column — copy left, supporting image/stat block right (e.g. "Since 2015", "4 Continents"). Optional counters can animate on scroll._

#### 5.1.3 "What We Offer" — Products

| Card                     | Description                                                                     | Asset need                                                                                                                            |
| ------------------------ | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Physical Precious Metals | LBMA and UAEGD bars (Gold, Silver, Platinum, Palladium).                        | Sample bar images — one per metal type (client to confirm final imagery; use placeholder/stock in interim per note in Services sheet) |
| Global Logistics         | Secure supply chains across major vaulting hubs (LDN, ZRH, DXB, HKG, SING, NY). | World-map or route-line graphic highlighting the six hubs                                                                             |

#### 5.1.4 "What We Do" — Capabilities

| Card              | Description                                                              |
| ----------------- | ------------------------------------------------------------------------ |
| Trading           | Through OTC and all the major commodity trading exchanges globally.      |
| Delivery          | Secured and insured delivery options to various international locations. |
| Liquidity Network | Partnerships with refineries, banks, and brokers.                        |

_Layout: "What We Offer" and "What We Do" render as 2–4 up icon/image card grids on Deep Navy (`#1A2E45`) card backgrounds with gold-line icon accents, per the Mid/Card color combination. Cards raise slightly and their icon accent brightens to Hover Gold on hover._

---

### 5.2 About Us (`/about`)

#### 5.2.1 Company Story

RV International FZCO is a Dubai‑based precious metals trading company headquartered in the Dubai Multi Commodities Centre (DMCC), one of the world's leading hubs for global commodities. Established in 2015, the company has steadily built a reputation for integrity, disciplined operations, and consistent performance in the international bullion market.

From the outset, RV International FZCO focused on developing a transparent and reliable bullion trading business, specializing in precious metals. Over the years, we have expanded our reach across key global markets, supported by strong relationships with refineries, bullion institutions, and international banking partners. Our presence extends beyond the UAE, with an operational office in Hong Kong, and India, that strengthens our connectivity across Asia and enhances our ability to serve clients in multiple time zones.

Our growth has been driven by a commitment to professional execution, secure settlements, and a deep understanding of global market dynamics. We operate with a robust compliance framework and a disciplined approach to risk, ensuring that every transaction meets the highest standards of governance and transparency.

Today, RV International FZCO stands as a trusted partner for traders, jewelers, and institutional clients seeking dependable access to global bullion markets. Our team of experienced professionals brings market insight, operational expertise, and a client‑first mindset to every engagement, reinforcing our long‑standing commitment to excellence.

RV International FZCO continues to evolve with the market while staying true to the principles that have defined us since 2015.

_Layout: single-column editorial layout on Ivory background, generous line-height, gold section-divider rule between paragraphs 2 and 3 for readability. Consider a subtle scroll-reveal (fade/rise) per paragraph block (see Section 6)._

#### 5.2.2 AML Policy (dropdown / sub-section)

Navigation: "About Us" is a dropdown containing Company (above) and AML Policy (below). AML Policy can be its own in-page anchor section or its own sub-route (`/about#aml-policy`), consistent site-wide.

**AML — Overview**

RV International FZCO is firmly committed to full compliance with all regulatory requirements related to Anti‑Money Laundering (AML) and Combating the Financing of Terrorism (CFT), as mandated by the UAE and leading international regulatory bodies. We align our practices with global standards established by organizations such as the Financial Action Task Force (FATF), the United Nations, the European Union, the Organization of American States, the Office of Foreign Assets Control (OFAC), and relevant UAE regulatory authorities, including the Central Bank of the UAE.

Within the UAE, AML oversight is led by the Central Bank's Anti‑Money Laundering and Suspicious Cases Unit (AMLSCU), which sets the framework for monitoring, reporting, and preventing illicit financial activity. The UAE Government has continuously strengthened its AML/CFT regime since 2001, enhancing transparency, improving financial monitoring, and supporting global efforts to combat money laundering and terrorist financing.

RV International FZCO upholds these standards through strict internal controls, rigorous due‑diligence procedures, and a zero‑tolerance approach toward any activity that may facilitate financial crime. Our policies ensure that all employees, partners, and associated persons operate with the highest level of integrity and in full alignment with both national and international AML/CFT regulations.

The UAE has enacted two laws that serve as the foundation for the country's Anti Money Laundering (AML) and counterterrorist financing (CTF) efforts: Law No 4/2002, the Anti-Money Laundering law, and Law No. 1/2004, the counterterrorism law. Although the Anti-Money Laundering law criminalizes money laundering, it is administrative Regulation No. 24/2000 that provides guidelines for how financial institutions are to monitor for money laundering activity.

**AML — Accordion Items** _(client note: "all below AML options should be in accordion")_

| Accordion item                                     | Content                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AML Policy Statement                               | RV International FZCO is committed to complying with all applicable local and international regulations aimed at preventing money laundering and the financing of terrorism. We maintain strict procedural and control measures to support global efforts against illicit financial activity. Our AML framework is reviewed regularly to ensure it remains aligned with evolving regulatory requirements and industry best practices.                                                                                                                                                                                                                                              |
| Enhanced Due Diligence                             | Enhanced Due Diligence (EDD) is applied whenever a transaction or customer profile presents elevated risk or appears unusual. In such cases, additional documentation, clarification, or verification is requested before any transaction proceeds.                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Responsible Gold Policy Statement — Our Commitment | RV International FZCO adheres to the OECD Due Diligence Guidance for Responsible Supply Chains of Minerals from Conflict‑Affected and High‑Risk Areas, including the Gold Supplement. We do not engage with, or support, any entity involved in forced labor, child labor, human rights abuses, corruption, or misrepresentation of mineral origin, taxes, or royalties. We are committed to maintaining the highest ethical standards across our operations and ensuring that our sourcing practices reflect integrity, transparency, and responsible conduct. Our Responsible Gold Policy operates in alignment with our AML framework and applicable international regulations. |
| Escalation System                                  | RV International maintains an independent escalation mechanism that allows employees, partners, and supply‑chain participants to report any irregularities. Concerns may include suspected money laundering, potential terrorist financing, or questionable sourcing practices. Where necessary, such matters are escalated to the appropriate regulatory authorities.                                                                                                                                                                                                                                                                                                             |

_Interaction spec: accordion items default collapsed, single-open-at-a-time (optional), gold chevron rotates 180° on expand with a smooth height transition (~250ms ease). Expanded panel background steps to Deep Navy or a tinted Ivory card, per section context._

---

### 5.3 Services (`/services`)

#### 5.3.1 Section Intro

Eyebrow: WHAT WE OFFER · H1: SERVICES

#### 5.3.2 Services (3 cards)

| Service                          | Description                                                                                                                                                             |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Secure Global Logistics          | Coordinates the secure movement, handling, and shipment of precious metals across global destinations through recognized international contract carriers.               |
| Physical Precious Metals Trading | Support for holding, purchasing, and selling physical precious metals in bulk form, including gold and silver kilobars, investment bars, silver grain, scrap, and dore. |
| Location Swaps                   | Facilitate location swaps by accepting precious metals locally on behalf of clients and providing corresponding credit at designated global locations.                  |

#### 5.3.3 Products

| Product                     | Spec                                              |
| --------------------------- | ------------------------------------------------- |
| Gold Bars                   | LBMA and UAEGD brands of minimum 99.5% purity.    |
| Silver Bars / Grains        | LBMA and non-LBMA brands of minimum 99.9% purity. |
| Platinum and Palladium Bars | LPPM brands of minimum 99.9% purity.              |

> Client note (verbatim from source sheet): _"PHOTOS ARE EXAMPLES ONLY. USE Different visual but similar."_ — treat every product/market image as a placeholder to be swapped for approved photography before launch.

#### 5.3.4 Markets

| Region                | Locations                                                                 |
| --------------------- | ------------------------------------------------------------------------- |
| Asia & MEA            | UAE, India, Hong Kong                                                     |
| Europe & USA          | USA, UK, Switzerland                                                      |
| South America, Africa | Ability to trade physical precious metals across various global locations |

_Layout: consider an interactive/illustrated world map with highlighted markets (hover or scroll-triggered pins) as the centerpiece of this section, consistent with the "institutional global reach" narrative._

#### 5.3.5 Why Choose Us (dropdown / accordion sub-section)

| Point                                | Description                                                        |
| ------------------------------------ | ------------------------------------------------------------------ |
| Proven Track Record                  | A decade of consistent performance in global bullion markets.      |
| Integrity at the Core                | Every transaction is built on transparency and trust.              |
| Global Market Reach                  | Strong presence across the UAE, Asia, Africa, and Europe.          |
| Institutional-Grade Relationships    | Established relationships with leading banks and bullion partners. |
| Specialized Bullion Expertise        | Focused proficiency in precious metals trading.                    |
| Client-Centric Approach              | Personalized support designed for long‑term partnerships.          |
| Disciplined, Professional Operations | Disciplined processes backed by strong compliance.                 |

_Layout: 6–7 item icon grid (3 columns desktop / 1 column mobile) on Midnight Navy background; each item's gold icon subtly scales/brightens on hover; stagger-fade items into view on first scroll into viewport._

---

### 5.4 Contact Us (`/contact`)

#### 5.4.1 Map

Embed Google Map (client-supplied link) styled to match the Midnight Bullion palette where the embed API allows (custom map styling optional / nice-to-have); otherwise a Deep Navy frame around a standard embed.

#### 5.4.2 General Enquiries

For business enquiries, partnership opportunities, or service information, please contact our team:

- Email: admin@rvinternationaldmcc.com
- Phone: +971 4 558 6867 · Fax: +971 4 558 6889
- Office Hours: Monday – Saturday | 10:00 AM – 6:00 PM (GST)

#### 5.4.3 Our Location

RV International FZCO — Unit No: 47-J, ALMAS Tower, Plot No: JLT-PH1-A0, Jumeirah Lakes Towers, Dubai, UAE, P.O. Box: 357520

#### 5.4.4 Send Us a Message — Form Fields

- Full Name (required, text)
- Company Name (optional, text)
- Email Address (required, email, validated)
- Phone Number (required, tel, validated)
- Service of Interest (required, select — options mirror the 3 Services + "Other")
- Message (required, textarea)

_Form behavior: inline validation on blur; submit button shows a loading state; on success, replace form with a confirmation message (Success `#2E7D62` accent) and clear fields; on error, show inline messaging in Error `#C0392B`. Recommend spam protection (honeypot field or reCAPTCHA) since this is a public lead-gen form._

#### 5.4.5 Careers

We're growing! If you're driven by the dynamics of global bullion markets, digital trading, or international finance, we'd like to hear from you. RV International values people who bring discipline, curiosity, and a commitment to excellence.

Send your resume and a brief introduction to careers@rvinternational.ae. Let's explore how your strengths can align with our growth.

_Layout: two-column desktop layout — left column: map + location + general enquiries; right column: contact form. Careers renders as a distinct closing band (Deep Navy) with a single "Email Us" mailto CTA button._

---

### 5.5 Global Footer

| Column           | Content                                                                                                                                                         |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RV International | RV International FZCO established in 2015 in Dubai – UAE, providing clients with a full-service precious metal trading capability.                              |
| Quick Links      | About RV International · Services · Compliance & AML Policy · Careers · Contact Us                                                                              |
| Contact Info     | Office Unit 47-J, Almas Tower, Jumeirah Lake Towers, Cluster D, Dubai, UAE – P.O. Box 357520 · +971 4 558 6867 · +971 4 558 6889 · info@rvinternationaldmcc.com |

> Note: the footer contact email in the source content (info@rvinternationaldmcc.com) differs from the general-enquiries email used elsewhere (admin@rvinternationaldmcc.com). Flagged for client confirmation — see Section 10, Open Questions.

_Footer background: Midnight Navy; links in Warm Ivory transitioning to Warm Gold on hover with an underline-draw animation; a thin gold divider separates columns on desktop._

---

## 6. Motion & Interaction Guidelines

The brief calls for a site that "should not look flat" but is also explicitly not to be over-animated: motion should read as confidence and polish, not decoration. The rule of thumb is restraint — every animation should clarify hierarchy, guide attention, or confirm an action, never purely decorate.

### 6.1 Principles

- **Subtle over showy**: prefer opacity/transform-based transitions (fade, slide 8–16px, scale 0.98→1) over bouncy or elastic easing.
- **Consistent timing**: 200–350ms for micro-interactions (hover, focus), 400–600ms for section reveals, using an ease-out curve (e.g. `cubic-bezier(0.16, 1, 0.3, 1)`).
- **Motion supports the brand**: gold accents animate in (underline draws, icon glows) more than layout jumps.
- **Respect accessibility**: honor `prefers-reduced-motion` — disable non-essential motion for users who request it.
- **Performance first**: animate `transform`/`opacity` only where possible; avoid animating layout-triggering properties (`width`, `top`, `left`) at scroll scale.

### 6.2 Component-Level Motion Spec

| Component                          | Interaction / Trigger    | Motion                                                                                            |
| ---------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------- |
| Sticky header                      | On scroll past hero      | Background fades from transparent to Midnight Navy with a soft shadow; height compresses slightly |
| Hero content                       | Page load                | Staggered fade + rise-in for eyebrow → headline → sub-copy → CTA (80–120ms stagger)               |
| Section headings & copy blocks     | Scroll into view (once)  | Fade + rise 12px, 450ms, triggered once per element (IntersectionObserver, ~20% visibility)       |
| Cards (offer / do / why-choose-us) | Scroll into view + hover | Staggered entrance; on hover: lift 4–6px with soft shadow, gold accent brightens to Hover Gold    |
| Buttons                            | Hover / focus / active   | Color swap per Section 4.3 tokens over 200ms; slight scale 1.0→1.02 on hover, 0.98 on press       |
| Nav links / footer links           | Hover                    | Underline draws left-to-right in Warm Gold, 200ms                                                 |
| Accordions (AML, Why Choose Us)    | Click                    | Height auto-transition ~250ms ease, chevron rotates 180°                                          |
| Stats / counters                   | Scroll into view (once)  | Numbers count up over ~1.2s if used for "Since 2015" style stats                                  |
| Map & imagery                      | Scroll into view         | Simple fade/scale-in from 0.97 to 1.0, no parallax overuse                                        |
| Form                               | Submit                   | Button shows spinner state; success message cross-fades in                                        |

Explicitly avoid: full-page scroll-jacking, heavy parallax layering, auto-playing carousels with motion the user can't pause, and text that flies/spins in. These read as dated or gimmicky for an institutional-finance audience.

---

## 7. Technology Stack & Architecture

### 7.1 Core Stack

| Layer                | Choice                                                                                                                                                                                             | Notes                                                                                                                                                                                                 |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework            | **Next.js** (App Router, latest stable)                                                                                                                                                            | Server Components by default for content pages; enables strong SEO (SSR/SSG), fast page loads, and file-based routing that maps cleanly to Section 3's sitemap.                                       |
| Hosting / Deployment | **Vercel**                                                                                                                                                                                         | Native fit for Next.js — automatic preview deployments per PR, edge caching, image optimization, zero-config CI/CD from Git.                                                                          |
| Language             | TypeScript                                                                                                                                                                                         | Type safety for content models (page data, form payloads) and fewer runtime bugs.                                                                                                                     |
| Styling              | Tailwind CSS, configured with the Section 4.6 tokens as theme variables                                                                                                                            | Keeps design tokens (colors, fonts, spacing) as a single source of truth; supports rapid, consistent styling across pages.                                                                            |
| Animation            | Framer Motion (`motion` for React)                                                                                                                                                                 | Handles scroll-triggered reveals, staggered entrances, accordion height transitions, and hover states described in Section 6; has built-in `prefers-reduced-motion` support via `useReducedMotion()`. |
| Fonts                | `next/font/google` for Playfair Display, Inter, Montserrat                                                                                                                                         | Self-hosts and preloads fonts automatically, avoiding layout shift and the render-blocking behavior of a manual Google Fonts `<link>`.                                                                |
| Images               | `next/image`                                                                                                                                                                                       | Automatic responsive sizing, lazy loading, and modern formats (WebP/AVIF) — directly supports the FR/NFR performance targets in Sections 8–9.                                                         |
| Forms                | React Hook Form + Zod (client validation) → Next.js Route Handler (`/api/contact`)                                                                                                                 | Server-side validation mirrors client-side; keeps the six Contact form fields (Section 5.4.4) type-safe end to end.                                                                                   |
| Form delivery        | Transactional email via **Resend** or **SendGrid** from the Route Handler                                                                                                                          | Vercel-friendly, serverless-compatible; avoids running a persistent mail server. Alternative: forward to a CRM webhook if the client has one.                                                         |
| Spam protection      | Cloudflare Turnstile or hCaptcha, or a honeypot field                                                                                                                                              | Lightweight, privacy-respecting option compatible with a serverless form handler.                                                                                                                     |
| Content management   | Structured content as local MDX/JSON initially; can graduate to a headless CMS (e.g. Sanity, Contentful) in a later phase if the client wants non-developer content edits (see Open Question 10.5) | Keeps v1 scope lean while leaving a clear upgrade path.                                                                                                                                               |
| Map                  | Google Maps embed (iframe) using the client-supplied link, or `@vis.gl/react-google-maps` if custom map styling is required                                                                        | iframe embed is simplest and meets FR-05 with no API key management.                                                                                                                                  |
| Analytics            | Vercel Analytics (Web Vitals) + optional Google Analytics/Tag Manager                                                                                                                              | Vercel Analytics gives Core Web Vitals monitoring out of the box, directly supporting the NFR performance targets.                                                                                    |

### 7.2 Suggested Project Structure (App Router)

```
app/
  layout.tsx              # Root layout: fonts, header, footer, design tokens
  page.tsx                # Home (/)
  about/
    page.tsx              # About Us + AML Policy accordion
  services/
    page.tsx              # Services + Why Choose Us accordion
  contact/
    page.tsx              # Contact page
  api/
    contact/
      route.ts            # Form submission handler (validation + email send)
  market-watch/
    page.tsx              # Reserved placeholder, not linked in nav (FR-09)
components/
  layout/                 # Header, Footer, MobileNav, Dropdown
  sections/                # HeroSection, CompanyIntro, OfferGrid, WhyChooseUs, etc.
  ui/                      # Button, Accordion, Card, FormField (design-system primitives)
lib/
  content/                 # Structured page copy (JSON/TS/MDX), sourced from the content sheet
  validation/               # Zod schemas for the contact form
styles/
  tokens.css               # Section 4.6 tokens, mapped into tailwind.config
public/
  images/                   # Placeholder product/market imagery per Section 5.3.3 note
```

### 7.3 Deployment & Environments

- **Git-based deploys on Vercel**: `main` branch → Production; every PR/branch → automatic Preview Deployment for client review before merge.
- **Environment variables** (set in Vercel Project Settings, not committed): email API key (Resend/SendGrid), spam-protection site/secret keys, and any analytics IDs.
- **Custom domain**: point the client's production domain to Vercel via DNS (A/ALIAS + CNAME per Vercel's instructions); enable automatic HTTPS (provided by Vercel).
- **Preview-to-production workflow**: content and design QA happens on Preview Deployments; only approved changes are merged to `main`.

### 7.4 Why This Stack Fits the Brief

- Next.js's hybrid rendering (static generation for mostly-static marketing pages, server rendering where needed) gives strong SEO and fast first paint — important for an institutional audience doing due diligence before first contact.
- Vercel's image optimization and edge network directly support the Core Web Vitals targets in Section 9.
- Framer Motion's declarative API and built-in reduced-motion support make it straightforward to implement the restrained motion spec in Section 6 consistently across components, without hand-rolled scroll listeners.
- The stack has a clean upgrade path (headless CMS, i18n, client portal) if RV International's needs grow in later phases, without a rebuild.

---

## 8. Functional Requirements

| ID    | Requirement                                                                                                                 | Priority |
| ----- | --------------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-01 | Responsive layout supporting desktop, tablet, and mobile breakpoints                                                        | Must     |
| FR-02 | Sticky header navigation with dropdown menus for About Us (Company / AML Policy) and Services (Services / Why Choose Us)    | Must     |
| FR-03 | Accordion component for AML Policy sub-items and Why Choose Us section                                                      | Must     |
| FR-04 | Contact form with the six specified fields, client-side + server-side validation, and spam protection                       | Must     |
| FR-05 | Embedded Google Map on Contact page using the supplied place link                                                           | Must     |
| FR-06 | Mailto CTA for Careers linking to careers@rvinternational.ae                                                                | Must     |
| FR-07 | Scroll-triggered reveal animations per Section 6, with `prefers-reduced-motion` fallback                                    | Must     |
| FR-08 | Global footer with three-column layout (company blurb, quick links, contact info)                                           | Must     |
| FR-09 | Placeholder route for Market Watch reserved in routing but hidden from navigation                                           | Should   |
| FR-10 | Product/market imagery treated as a swappable content block given confirmed placeholder imagery                             | Should   |
| FR-11 | Basic on-page SEO: meta titles/descriptions per page (via Next.js Metadata API), semantic heading structure, image alt text | Should   |
| FR-12 | Cookie / privacy notice if analytics or third-party embeds (e.g. Google Maps) require it under applicable law               | Should   |

---

## 9. Non-Functional Requirements

| Category        | Requirement                                                                                                                                                                                                                      |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Performance     | Core Web Vitals targets: LCP < 2.5s, CLS < 0.1, INP < 200ms on 4G; images served responsively via `next/image` (WebP/AVIF with fallback), lazy-loaded below the fold.                                                            |
| Accessibility   | WCAG 2.1 AA target: sufficient color contrast (verify Warm Gold on Midnight Navy and Steel Blue on Ivory meet AA for body text sizes), keyboard-navigable menus/accordions/forms, visible focus states, alt text on all imagery. |
| Browser support | Latest two versions of Chrome, Safari, Edge, Firefox; iOS Safari and Chrome Android.                                                                                                                                             |
| Responsiveness  | Breakpoints for mobile (≤480px), tablet (≤1024px), desktop (≥1025px); navigation collapses to a mobile menu below tablet.                                                                                                        |
| Security        | HTTPS everywhere (via Vercel), form submissions validated and spam-protected server-side, no sensitive data stored client-side, secrets kept in Vercel environment variables.                                                    |
| Compliance tone | AML/Compliance content must remain unedited from client-approved wording; any future edits to this section should go through compliance sign-off.                                                                                |
| Maintainability | Content (text, images, AML accordion items) should be editable without deep code changes; structured content model in `lib/content/`, with an upgrade path to a headless CMS if needed.                                          |

---

## 10. Open Questions & Assumptions

### 10.1 Open Questions for Client

1. **Contact email inconsistency**: general enquiries use admin@rvinternationaldmcc.com; the footer lists info@rvinternationaldmcc.com. Please confirm which is authoritative, or whether both should be used in their respective contexts.
2. **Careers email** uses a different domain (careers@rvinternational.ae) than the rest of the site (rvinternationaldmcc.com). Please confirm this is intentional.
3. **Product and market imagery** in the source sheet is marked as placeholder/example only — please confirm the source or approval process for final photography.
4. **Market Watch**: please confirm whether the nav item should be hidden entirely for this phase, or shown with a "Coming Soon" state.
5. Please confirm whether a **CMS** (e.g. for the AML accordion, careers listings, or blog/news in future) is required for this phase or a later one.
6. Please confirm the preferred **form-delivery method** — email inbox, CRM integration, or both.
7. Please confirm target launch **markets/languages** — is English the sole language for v1?
8. Please confirm the **domain** to be connected on Vercel and who holds DNS access.

### 10.2 Assumptions

- All copy supplied in the content spreadsheet is final/approved and should be reproduced verbatim; this PRD does not rewrite client copy.
- Market Watch is fully excluded from build scope for this phase, per explicit client instruction.
- No client login / account area is required, as none is referenced in the supplied content.
- Site will launch in English only unless otherwise specified.
- Next.js + Vercel is the confirmed stack for this build, per client direction.

---

## 11. Acceptance Criteria

- All pages (Home, About Us incl. AML Policy, Services incl. Why Choose Us, Contact Us, Footer) are built using only the client-supplied copy from the content spreadsheet.
- Visual design matches the Midnight Bullion tokens (Section 4) — colors, type scale, and button states verified against the supplied hex values and CSS tokens.
- Navigation includes working dropdowns for About Us and Services, and Market Watch is not visible in primary nav.
- AML Policy sub-items and Why Choose Us render as functioning accordions.
- Contact form captures all six specified fields, validates on client and server, and successfully delivers submissions (email/CRM, per Open Question 10.1.6).
- Site is responsive across mobile, tablet and desktop with no layout breakage.
- Motion is present and purposeful per Section 6, but never blocks or delays access to content, and honors `prefers-reduced-motion`.
- Site meets the non-functional performance and accessibility targets in Section 9, verified via Vercel Analytics / Lighthouse.
- Production deployment is live on Vercel, connected to the client's domain, with automatic HTTPS.

---

## 12. Appendix — Source Files

- `RV-WEBSITE_Content_Most_Updated.xlsx` — sheets: HOME, ABOUT US, SERVICES, MARKET WATCH (excluded), CONTACT US, FOOTER.
- `RV_International_Midnight_Bullion_Design_System.pdf` — Option 02 design system: color, typography, tokens.

## check for any speling or grammer error in content and update i
