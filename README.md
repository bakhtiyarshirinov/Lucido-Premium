# LUCIDO Premium — Veb Sayt

<div align="center">

![LUCIDO Premium](https://lucido-premium.vercel.app/opengraph-image)

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-black?style=flat-square&logo=framer)](https://framer.com/motion)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed-Vercel-black?style=flat-square&logo=vercel)](https://vercel.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-C9A84C?style=flat-square)](LICENSE)

Luxury men's fashion boutique website built for **LUCIDO Premium**, Baku, Azerbaijan.
Dark, editorial aesthetic inspired by Milanese luxury retail — fully in Azerbaijani language.

**[lucido-premium.vercel.app →](https://lucido-premium.vercel.app)**

</div>

---

## ✨ Features

- 🇦🇿 **Full Azerbaijani language** — all UI copy, metadata, and structured data
- 🎨 **Dark luxury editorial design** — Cormorant Garamond serif + DM Sans, Italian tricolor accent
- 🎬 **Framer Motion animations** — staggered hero entrance, scroll-reveal, animated filter transitions
- 📦 **Animated catalog** — category filter tabs with spring-animated indicator, `AnimatePresence` grid transitions
- 📱 **Mobile-first responsive** — tested at 375px / 390px / 768px with touch-friendly tap targets
- 🔍 **SEO optimized** — full `metadata` export, canonical, `hreflang`, robots, `og:locale: az_AZ`
- 🖼 **Dynamic OG image** — generated via `next/og` at `/opengraph-image`
- 🏪 **JSON-LD structured data** — `ClothingStore` schema with address, hours, brands
- 🏷 **Infinite brand marquee** — CSS animation, edge fade, hover-pause
- 💬 **WhatsApp integration** — floating FAB on mobile, per-product deep-link messages
- ✨ **Favicon** — dynamic 32×32 PNG via `app/icon.tsx`

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion 11 |
| Fonts | Cormorant Garamond + DM Sans via `next/font` |
| Deployment | Vercel |

## 🏗 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, full metadata, JSON-LD
│   ├── page.tsx            # Home page
│   ├── globals.css         # CSS variables, marquee animation, base styles
│   ├── icon.tsx            # Dynamic favicon (next/og)
│   └── opengraph-image.tsx # Dynamic OG image 1200×630 (next/og)
├── components/
│   ├── Navbar.tsx          # Fixed, scroll-blur, mobile fullscreen overlay
│   ├── Hero.tsx            # Full-screen, staggered entrance, tricolor stripe
│   ├── Categories.tsx      # 3-col grid, hover gold border animation
│   ├── Catalog.tsx         # Filter tabs + AnimatePresence product grid
│   ├── Brands.tsx          # Infinite CSS marquee
│   ├── About.tsx           # 2-col layout, gold geometric CSS art
│   ├── Footer.tsx          # 3-col, Italian stripe, WhatsApp CTA
│   └── WhatsAppFAB.tsx     # Mobile floating action button
└── data/
    ├── products.ts         # 9 products (Loro Piana, Hermès, EA, Billionaire, Brioni)
    └── brands.ts           # Brand list for marquee
```

## 📸 Screenshots

![Deployed on Vercel](https://img.shields.io/badge/Deployed-Vercel-black?style=flat-square&logo=vercel)

> Live screenshots available at **[lucido-premium.vercel.app](https://lucido-premium.vercel.app)**

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# → http://localhost:3000

# Production build
npm run build
npm start
```

## 🌐 Brands Featured

| Brand | Category |
|---|---|
| Loro Piana | Footwear, Clothing |
| Hermès | Footwear |
| Emporio Armani | Clothing |
| Billionaire | Clothing |
| Brioni | Clothing |
| Zilli | Marquee |

## 📄 License

[MIT](LICENSE) — © 2026 LUCIDO Premium
