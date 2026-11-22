# AXS Labs — Restaurant Technology & Digital Infrastructure Web Portal

A premium, conversion-focused agency web application built for **AXS Labs**, a Kolkata-based digital infrastructure and growth agency for restaurants.

## 🎨 Design System & Strict Hex Palette (Quiet Luxury / Soft Tech)

| Role | Color Name | Hex Code | Implementation in UI |
|---|---|---|---|
| **Main Background** | Cream Ivory | `#FAF0E6` | Body background, card insets, contrast text |
| **Secondary Background** | Sand Beige | `#E1C7BA` | Ecosystem section backing, footer background |
| **Primary Brand Accent** | Mauve Pink | `#C77389` | Popular badges, glow effects, interactive highlights |
| **Secondary Accent** | Rose Blush | `#D8959B` | Scrollbars, floating decorative orbs |
| **Strong Emphasis** | Deep Mauve | `#8E4A4D` | Primary CTAs, active legal tabs, brand badge |
| **Success / Botanical** | Sage Green | `#AEBF97` | Status pings, verified checks, metric highlights |
| **Borders & Subtle Details** | Slate Grey | `#8F8A87` | Glass dividers, micro-copy, card outlines |
| **High-Contrast Text** | Darkened Slate | `#4A4644` | WCAG AA compliant descriptive text (9.5:1+ contrast) |
| **Primary Headings** | Charcoal | `#2E2E2E` | Headings & primary typography |

## 🛠 Tech Stack

- **Framework**: React 18 + Vite
- **Routing**: `react-router-dom` (Clean SPA routing between `/` and `/services`)
- **Styling**: Tailwind CSS (custom soft-tech rounded glassmorphism configuration)
- **Animations**: Framer Motion (fluid stagger reveals, floating cards, subtle hover physics)
- **Icons**: Lucide React (thin, modern stroke icons)

## 📁 Routes & Page Architecture

### 1. Home Page (`/`)
- Sticky glassmorphic navigation bar
- Hero section with live status pill and floating glass preview cards
- Core services overview with hover liquid-lift
- Tri-Pillar Architecture (AXS Lync, AXS Studio, AXSessories)
- Interactive Aggregator Commission Audit Calculator
- Founder Affan Danish & agency mission
- Compliance & Legal Hub
- Floating WhatsApp quick-connect action

### 2. Services & Pricing Page (`/services`)
- **Architectural Page Hero**: Badge, headline, subhead, and interactive UI mockups (WhatsApp ordering flow, live CRM dashboard, and Smart NFC Standee).
- **The 4 Integrated Infrastructure Pillars**:
  1. `AXS Lync` — Operations & Ordering
  2. `AXS CRM` — Customer Intelligence
  3. `AXS Studio` — Marketing & Growth
  4. `AXS Intelligence` — Business Insights
- **Unified Automation Engine**: All 11 automations structured in 5 strict priority levels.
- **Transparent Investment Plans (`/services#pricing`)**:
  - Basic Plan (₹35,000)
  - Growth Plan (₹50,000 — Most Popular)
  - Business Plan (₹65,000)
- **CTA Block with Integrated Policies (`/services#policies`)**:
  - Payment & policy summary (50% advance non-refundability, final handover, monthly retainers, 100% data ownership).
  - Interactive tabbed legal agreement viewer (Refund Policy, Terms & Conditions, Privacy Policy).

## 🛡 Security & Web Check Compliance

- `vercel.json`: Strict Content Security Policy (CSP), HSTS preload, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP, CORP, and SPA rewrite rule (`{"source": "/(.*)", "destination": "/index.html"}`).
- `public/.well-known/security.txt`: Security contact disclosure (`mailto:contact.axslabs@gmail.com`, Expires 2027-12-31).
- `public/og-banner.png` & `public/og-banner.svg`: 1200x630 social preview image.
- WCAG AA color contrast compliant (`#4A4644` / `#2E2E2E`).
- Sequential heading hierarchy (`h1` -> `h2` -> `h3` -> `h4`).
- Non-render-blocking Google Fonts with async preload.
- Official Agency Inquiries: `contact.axslabs@gmail.com`

## 🚀 Running Locally

```bash
# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```
