# Kasam's House — Pet Care Landing Page

Responsive landing page for a pet boarding business, with a small pet food shop (filtering, sorting and shopping cart) backed by a Next.js API route.

## Screenshots

| Desktop (1440 px) | Mobile (390 px) |
| :---: | :---: |
| <img src="docs/screenshots/desktop.webp" alt="Desktop view" width="640"> | <img src="docs/screenshots/mobile.webp" alt="Mobile view" width="200"> |

<details>
<summary>Full page</summary>

| Desktop | Mobile |
| :---: | :---: |
| <img src="docs/screenshots/desktop-full.webp" alt="Full page on desktop" width="600"> | <img src="docs/screenshots/mobile-full.webp" alt="Full page on mobile" width="240"> |

</details>

### Shop

<img src="docs/screenshots/shop.webp" alt="Shop page" width="640">

## Features

- Hero, activities, services, testimonial, pricing and check-in sections
- Booking quote form with a live total
- Shop page at `/shop` with category filter and shopping cart
- Product data served from `/api/pet_food`
- Mobile and desktop navigation

## Tech stack

Next.js 11 · React 17 · Chakra UI · Framer Motion · AOS · Animate.css

## Project structure

```text
.
├── components/
│   ├── clouds/            # SVG blob shapes that frame the photos
│   ├── icons/             # Inline SVG icons
│   ├── layout/            # Header, footer and navigation
│   ├── sections/          # One folder per landing page section (1–8)
│   ├── shop/              # Product card, cart and rating
│   ├── social_networks/   # Social links
│   └── useNearViewport.js # Lazy loading for SVG and CSS backgrounds
├── database/              # Static product data
├── pages/
│   ├── api/               # API routes
│   ├── shop/              # /shop
│   └── index.js           # Landing page
├── public/pet_food/       # Product images (WebP)
├── resources/images/      # Page images (WebP)
└── styles/                # Global CSS and animations
```

## Getting started

> Next.js 11 does not build on Node 18 or newer. Use Node 16.

```bash
yarn install
yarn dev        # http://localhost:3000
yarn build
yarn start
```

Without switching your Node version:

```bash
npx -p node@16 node node_modules/next/dist/bin/next dev
```

## Image loading

- Images are served as WebP, and oversized originals were resized.
- Off-screen images use native `loading="lazy"` with intrinsic dimensions to avoid layout shift.
- Off-screen background images load through the `useNearViewport` hook (`IntersectionObserver`).

Image data downloaded on first load, measured on a local production build without scrolling:

| Viewport | Before | After |
| --- | ---: | ---: |
| Desktop 1440×900 | 2,642 KB | 369 KB |
| Mobile 390×844 | 2,642 KB | 252 KB |
