# VOIDWEAR — Clothing Brand Website

A premium, production-ready clothing brand website built with **Next.js 14**, **Tailwind CSS**, and modern design patterns.

## ✦ Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS v3**
- **Framer Motion** (installed, available for extra animations)
- **Lucide React** (icons)
- **Google Fonts** — Playfair Display, Syne, DM Mono

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17+ 
- npm or yarn

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

### Production Build

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, metadata, fonts
│   ├── page.tsx            # Main page (assembles all sections)
│   └── globals.css         # Global styles, CSS variables, animations
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Fixed navbar with scroll effect + mobile menu
│   │   └── Footer.tsx      # Footer with links and social
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx         # Full-screen hero with parallax
│   │   ├── MarqueeSection.tsx      # Gold ticker strip
│   │   ├── AboutSection.tsx        # Brand story editorial layout
│   │   ├── CollectionSection.tsx   # Product grid (with Coming Soon)
│   │   ├── StatsSection.tsx        # Brand metrics / numbers
│   │   ├── LookbookSection.tsx     # Editorial photo grid
│   │   ├── ComingSoonSection.tsx   # Countdown + waitlist signup
│   │   └── NewsletterSection.tsx   # Email capture (gold bg)
│   │
│   └── ui/
│       ├── CustomCursor.tsx        # Custom gold cursor
│       └── GrainOverlay.tsx        # Film grain texture overlay
│
└── hooks/
    └── useInView.ts        # Intersection Observer hook for scroll animations
```

---

## 🎨 Customization

### 1. Brand Name
Search and replace `VOIDWEAR` / `VOID` in:
- `src/app/layout.tsx` (metadata)
- `src/components/layout/Navbar.tsx`
- `src/components/layout/Footer.tsx`

### 2. Colors
Edit CSS variables in `src/app/globals.css`:
```css
:root {
  --bg-primary: #111110;         /* Main background */
  --accent-gold: #c9a96e;        /* Brand accent color */
  --text-primary: #e8e6e0;       /* Primary text */
  /* ... etc */
}
```

### 3. Products
Edit the `products` array in `src/components/sections/CollectionSection.tsx`:
```ts
const products = [
  {
    id: 1,
    name: "Your Product Name",
    category: "Category",
    price: "₹X,XXX",
    tag: "New",             // "New" | "Bestseller" | "Coming Soon"
    available: true,        // false = shows Coming Soon overlay
    image: "your-image-url",
  },
  // ...
];
```

### 4. Launch Date (Countdown)
In `src/components/sections/ComingSoonSection.tsx`:
```ts
const launchDate = new Date("2025-10-01T00:00:00");
// Change to your actual launch date
```

### 5. Images
Replace Unsplash URLs with your own product/editorial images.
Recommended size: **800×1000px** for product cards, **1800×1200px** for hero.

### 6. Social Links
Update Instagram/Twitter URLs in `src/components/layout/Footer.tsx`.

---

## 📱 Pages & Sections

| Section | Purpose |
|---|---|
| **Navbar** | Fixed, scroll-aware, mobile menu |
| **Hero** | Full-screen, parallax, animated text reveal |
| **Marquee** | Gold ticker with brand phrases |
| **About** | Brand story, editorial image, stats |
| **Collection** | Product grid with Coming Soon overlays |
| **Stats** | Brand metrics (100% premium, 12 pieces, etc.) |
| **Lookbook** | Bento photo grid with hover effects |
| **Coming Soon** | Countdown timer + waitlist email form |
| **Newsletter** | Email subscribe on gold background |
| **Footer** | Links, social, legal |

---

## ⚡ Performance

- All scroll animations use `IntersectionObserver` (no layout thrashing)
- Parallax via `transform` (GPU-accelerated, not `top`/`left`)
- Images use `object-fit: cover` with natural lazy loading
- Fonts loaded via Google Fonts with `display=swap`
- CSS animations use `will-change: transform` only where needed

---

## 🏦 For Bank Presentation

This website demonstrates:
- **Professional online presence** for the brand
- **E-commerce readiness** (product cards, cart flow)
- **Marketing infrastructure** (newsletter, waitlist)
- **Brand identity** (lookbook, editorial content)
- **Mobile responsive** on all screen sizes

---

## 📄 License
MIT — free to use and modify for commercial projects.
