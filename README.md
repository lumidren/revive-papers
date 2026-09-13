# 🌿 Revive Papers — Sustainable Handcrafted Paper & Packaging Egypt

> **From the Earth to the Earth** | **من الأرض إلى الأرض**  
> Rethinking Egypt's resources. Upcycling agricultural waste into luxury handcrafted paper and bespoke sustainable branding solutions that leave zero trace and infinite impact.

---

## 📖 Overview

Revive Papers transforms Egypt's agricultural waste crisis (Nile Delta rice straw, Sinai banana tree trunks, Upper Egypt sugarcane bagasse, and date palm fronds) into premium, bio-circular paper and packaging products. 

This repository contains the complete next-generation web platform, featuring:
- **Populated Product Catalog**: 12+ handcrafted products across B2B luxury packaging, consumer goods, and event stationery.
- **Interactive Brand Mockup Studio (`/visualize`)**: Real-time canvas preview of brand logos on textured agricultural paper with finishes like Blind Letterpress Deboss, Metallic Gold Hot Foil, and Matte Charcoal Screenprint.
- **Dynamic ESG Impact Calculator**: Real-time modeling of agricultural waste saved from open-air burning, water conserved, CO₂e emissions avoided, and trees preserved.
- **Curated Portfolio & Impact Case Studies**: Real-world circular case studies from El Gouna luxury eco-resorts, Zamalek roasteries, sustainable fashion ateliers, and climate summits.
- **Bilingual Experience (English & Egyptian Arabic)**: Full RTL support and culturally authentic Egyptian Arabic copy.
- **Frictionless WhatsApp Ordering**: Direct quotation and order dispatch to `+20 120 238 6180`.
- **Integrated AI Sales Concierge**: Smart floating assistant for instant specs, MOQs, and pricing.

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/) with custom paper textures & deboss/foil design tokens
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations / Effects**: Canvas Confetti & custom CSS tactile paper shaders
- **Fonts**: Playfair Display (Serif), Inter (Sans), Cairo (Arabic)

---

## 🚀 Quick Start

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/lumidren/revive-papers.git
cd revive-papers
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
npm run preview
```

---

## 📂 Project Structure

```
revive-papers/
├── index.html                   # HTML entry with Google fonts & leaf favicon
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Brand design tokens (colors, shadows, typography)
├── package.json                 # Dependencies and build scripts
├── src/
│   ├── main.jsx                 # React root mount
│   ├── App.jsx                  # Main router & state orchestrator
│   ├── index.css                # Tactile paper textures & deboss/foil styles
│   ├── context/
│   │   ├── LanguageContext.jsx  # Bilingual EN/AR state & RTL management
│   │   └── CartContext.jsx      # Shopping cart & WhatsApp generator
│   ├── data/
│   │   ├── products.js          # Catalog of 12+ handcrafted products
│   │   ├── portfolio.js         # Authentic Egyptian case studies
│   │   └── translations.js      # Complete bilingual dictionary
│   ├── components/
│   │   ├── Navbar.jsx           # Responsive header with cart count & language toggle
│   │   ├── Footer.jsx           # Brand story, contact info & quick links
│   │   ├── ProductCard.jsx      # Tactile product card with specs & quick add
│   │   ├── ProductDetailModal.jsx # Comprehensive technical specs modal
│   │   ├── EsgCalculator.jsx    # Interactive impact slider & WhatsApp ESG certificate
│   │   ├── MockupCanvas.jsx     # Live canvas & CSS textured mockup generator
│   │   ├── ChatBot.jsx          # Bilingual AI sales assistant widget
│   │   ├── CartDrawer.jsx       # Slide-over cart with live totals
│   │   └── SwatchKitModal.jsx   # Material sample kit request modal
│   └── pages/
│       ├── Home.jsx             # Hero, Pillars, Fibers, Calculator, Featured Products
│       ├── Shop.jsx             # Filterable catalog with search & GSM sorting
│       ├── Portfolio.jsx        # Case studies & before/after material comparison
│       ├── Visualizer.jsx       # Dedicated Mockup Studio
│       └── Cart.jsx             # Dedicated checkout view
```

---

## 📞 Contact & Direct Studio

- **WhatsApp**: [+20 120 238 6180](https://wa.me/201202386180)
- **Location**: Cairo & South Sinai, Egypt
- **License**: MIT
