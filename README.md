# 🌿 Revive Papers (ورق ريفايف)
### *From the Earth to the Earth — Sustainable Handcrafted Paper & Packaging Egypt*

[![Live Demo](https://img.shields.io/badge/Live_Site-GitHub_Pages-1b451e?style=for-the-badge&logo=github)](https://lumidren.github.io/revive-papers/)
[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.1.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Bilingual](https://img.shields.io/badge/Bilingual-English_%26_العربية_(RTL)-c5a574?style=for-the-badge)](https://lumidren.github.io/revive-papers/)
[![Bio-Circular](https://img.shields.io/badge/Eco--Impact-100%25_Egyptian_Crop_Residues-2d6a4f?style=for-the-badge)](https://wa.me/201202386180)

> **"من الأرض إلى الأرض"**  
> We upcycle Egypt’s agricultural waste — Nile Delta rice straw, Sinai banana fibers, and sugarcane bagasse — into tactile, chemical-free luxury paper and bespoke packaging that leaves zero toxic footprint.

---

## 🌐 Live Website & Demo

- **Production URL**: [https://lumidren.github.io/revive-papers/](https://lumidren.github.io/revive-papers/)
- **Instagram**: [@revive_papers](https://www.instagram.com/revive_papers/)
- **WhatsApp Concierge**: [+20 120 238 6180](https://wa.me/201202386180)
- **Local Standalone**: Double-click `Click_To_Open_Website.html` or `start.bat` to launch instantly offline.

---

## ✨ Key Platform Features

### 1. 🧮 Interactive ESG Carbon Footprint Calculator
Inspired by enterprise sustainability reporting, clients and procurement teams can calculate their exact environmental savings in real time:
- **Order Volume Controller**: Stepper controls (`-` / `+`), number input, smooth range slider, and quick-select presets (`100`, `250`, `500`, `1,000`, `2,500`, `5,000`, `10,000`).
- **Dynamic Ecological Metrics**:
  - 🔥 **Agricultural Waste Rescued**: `0.025 kg` per unit diverted from Delta open-field fires.
  - 💧 **Freshwater Conserved**: `1.5 L` per unit saved compared to chemical bleaching of imported wood pulp.
  - 🍃 **CO₂ Emissions Avoided**: `0.015 kg` per unit direct greenhouse gas mitigation, actively fighting Egypt’s seasonal "Black Cloud".
  - 🌲 **Living Trees Preserved**: Equivalent mature forest trees spared from commercial felling.
- **1-Click WhatsApp ESG Report**: Generates an authenticated inquiry message pre-populated with calculated volume and impact figures.

```
┌─────────────────────────────────────────────────────────────┐
│                    ESG Impact Calculator                     │
│  [ - ]   [       500 units       ]   [ + ]                  │
│  ───●────────────────────────────────────────────────────   │
│                                                             │
│   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐    │
│   │   12.5 kg    │   │    750 L     │   │    7.5 kg    │    │
│   │ Waste Rescued│   │ Water Saved  │   │ CO₂ Prevented│    │
│   └──────────────┘   └──────────────┘   └──────────────┘    │
│                                                             │
│   [ Request Official ESG Report with this Order (WhatsApp) ] │
└─────────────────────────────────────────────────────────────┘
```

---

### 2. 📦 Dual-Market Catalog (Retail vs. Enterprise)
A segmented shopping experience tailored to both direct consumers and business clients:
- **Retail & Stationery**: Single-unit stationery sheets, artisan sketchbooks, wildflower plantable seed-paper cards, and botanical gift envelopes.
- **Enterprise & Brand Packaging**: Custom-die shipping mailers, embossed coffee cup heat sleeves, heavy-duty shopping bags, and bespoke retail hang tags with low MOQs starting at 25–100 units.
- **Full Specs Display**: Dimensions (cm), GSM weight ratings, fiber source tags, and minimum order requirements clearly labeled.

---

### 3. 🛍️ Seamless Basket & WhatsApp Checkout
- Frictionless Slide-over Cart Drawer (`CartDrawer.jsx`).
- Dynamic pricing, item quantities, and optional notes (custom debossing, sizing).
- **Direct WhatsApp Payload**: Auto-formats a clean order summary with order ID (`#REV-XXXX`), customer name, delivery city, itemized list, and total in Egyptian Pounds (EGP).

---

### 4. 🤫 Headless "Silent Sync" Architecture (Admin Order Tracking)
Maintains boutique aesthetic perfection while providing enterprise-grade analytics behind the scenes:
- **Zero Public Admin Clutter**: No login buttons, admin bars, or technical dashboard links visible to customers.
- **Silent Background Webhook**: When an order is completed, the site fires a lightweight background `POST` request to the owner's private Google Sheet / Airtable endpoint.
- **Mobile-Friendly Operations**: The brand owner monitors orders, cities, quantities, and turnover directly from the Google Sheets app on their smartphone.

> *For setup details, see the included [Order Tracking and Sheet Export Guide](./Revive_Papers_Order_Tracking_and_Sheet_Export_Guide.pdf).*

---

### 5. 🌍 Full Bilingual Support (English & Arabic RTL)
- Native Egyptian Arabic terminology crafted for local brands and procurement managers.
- Automatic document direction (`dir="rtl"` / `dir="ltr"`) and Cairo typography.
- Persistent language state stored in `localStorage`.

---

### 6. 🎨 Bespoke Finishes & Egyptian Heritage Showcase
- Highlighting artisan techniques: **Blind Letterpress Debossing**, **Metallic Gold Foil Stamping**, and **Botanical Non-Toxic Soy Inks**.
- Celebrating the circular economy partnership with the **Green Sharm** initiative in South Sinai and Nile Delta farm collectives.

---

## 📂 Repository Structure

```tree
revive-papers/
├── dist/                                     # Production distribution bundle
│   ├── index.html                           # Inlined self-contained single-page web app
│   └── .nojekyll                            # Bypass GitHub Pages Jekyll build
├── src/
│   ├── components/
│   │   ├── CarbonCalculator.jsx             # ESG footprint interactive calculator
│   │   ├── CartDrawer.jsx                   # Slide-over shopping bag drawer
│   │   ├── Contact.jsx                      # Studio contacts, InstaPay/Vodafone Cash
│   │   ├── CustomBranding.jsx               # Artisan finishes & deboss showcase
│   │   ├── FAQ.jsx                          # Accordion answering common order questions
│   │   ├── FloatingWhatsApp.jsx             # Bottom-corner sticky WhatsApp badge
│   │   ├── Footer.jsx                       # Brand links & legal disclosures
│   │   ├── Hero.jsx                         # Main value proposition & CTA
│   │   ├── Impact.jsx                       # 4 core ecological metrics & ESG cert banner
│   │   ├── Navbar.jsx                       # Luxury header, announcement strip & bag trigger
│   │   ├── Portfolio.jsx                    # Client showcase (hotels, roasters, fashion)
│   │   ├── Products.jsx                     # Segmented Retail & Enterprise catalog
│   │   └── Story.jsx                        # The circular journey: field waste to fine paper
│   ├── context/
│   │   ├── CartContext.jsx                  # Cart state, item counters & webhook sync
│   │   └── LanguageContext.jsx              # English / Arabic switcher & RTL handler
│   ├── data/
│   │   └── content.js                       # Comprehensive bilingual content dictionary
│   ├── App.jsx                              # Root layout assembly
│   ├── index.css                            # Tailwind directives & brand font imports
│   └── main.jsx                             # React DOM entry point
├── Click_To_Open_Website.html               # 1-click browser launcher
├── start.bat                                # Windows 1-click dev launcher & server
├── Revive_Papers_Production_Grade_Roadmap.pdf   # Architectural scaling roadmap
├── Revive_Papers_Order_Tracking_and_Sheet_Export_Guide.pdf # Google Sheet sync guide
├── tailwind.config.js                       # Brand color palette & shadow definitions
├── vite.config.js                           # Singlefile bundler configuration
└── package.json                             # Dependencies and npm scripts
```

---

## 🛠️ Technology Stack

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Framework** | [React 18](https://react.dev/) | Component architecture, responsive state management |
| **Build Tool** | [Vite 6](https://vitejs.dev/) | Instant HMR, lightning-fast production bundling |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) | Bespoke color tokens, micro-interactions, dark/light tones |
| **Bundling** | [`vite-plugin-singlefile`](https://github.com/richardtallent/vite-plugin-singlefile) | Inlines all JS & CSS into a portable standalone `.html` |
| **Icons** | [Lucide React](https://lucide.dev/) | Crisp, modern minimalist SVG icons |
| **Fonts** | Playfair Display & Cairo | Editorial luxury serif paired with contemporary Arabic typography |
| **Hosting** | GitHub Pages (`gh-pages`) | 100% free, automated zero-maintenance static CDN hosting |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18 or newer)
- npm (comes bundled with Node.js)

### Quick Start (Local Development)

```bash
# 1. Clone repository
git clone https://github.com/lumidren/revive-papers.git
cd revive-papers

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

### Building for Production

```bash
# Hosted build: dist/index.html + cacheable dist/assets/*.js and *.css
npm run build

# Offline build: one self-contained dist/index.html
npm run build:single
```

`npm run build` is what GitHub Pages deploys. The JS and CSS ship as separate, hashed files, so returning visitors get them from cache.

`npm run build:single` inlines everything into a **standalone `dist/index.html`** that can be sent as an email attachment or double-clicked from a USB drive with zero web server dependencies.

---

### Deploying to GitHub Pages

To deploy the latest build from `dist/` directly to `gh-pages`:

```bash
# Deploy dist folder to origin/gh-pages
node -e "
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const tempIndex = path.join(process.cwd(), '.git', 'temp_index');
if (fs.existsSync(tempIndex)) fs.unlinkSync(tempIndex);
process.env.GIT_INDEX_FILE = tempIndex;
execSync('git --work-tree=dist add -A');
const tree = execSync('git write-tree', { encoding: 'utf8' }).trim();
if (fs.existsSync(tempIndex)) fs.unlinkSync(tempIndex);
delete process.env.GIT_INDEX_FILE;
const commit = execSync(\`git commit-tree \${tree} -p origin/gh-pages -m \"deploy: update site\"\`, { encoding: 'utf8' }).trim();
execSync(\`git push origin \${commit}:refs/heads/gh-pages\`);
console.log('Deployed successfully!');
"
```

---

## 📑 Included Documentation Guides

In the root directory, you will find two executive PDF manuals created specifically for the Revive Papers brand:

1. **[`Revive_Papers_Order_Tracking_and_Sheet_Export_Guide.pdf`](./Revive_Papers_Order_Tracking_and_Sheet_Export_Guide.pdf)**  
   *Step-by-step instructions on configuring the Headless Silent Webhook, connecting Google Sheets Apps Script, securing the webhook endpoint, and viewing real-time order analytics on iOS/Android.*

2. **[`Revive_Papers_Production_Grade_Roadmap.pdf`](./Revive_Papers_Production_Grade_Roadmap.pdf)**  
   *A structured scaling blueprint covering headless CMS integration, multi-currency payment gateways (Paymob / Fawry), ERP inventory syncing, and automated ESG certification APIs.*

---

## 💳 Payment Methods Supported in Egypt

- **InstaPay** (National instant payment network)
- **Vodafone Cash** (Mobile wallet transfer)
- **Bank Transfer** (CIB / National Bank of Egypt)
- **Cash on Delivery (COD)** (Available for verified corporate & sample orders)

---

## 🌿 The Revive Mission

Egypt produces over **40 million tons of agricultural residues** each year. When farmers have no viable economic alternative, residues are burned in open fields, creating the dense autumnal smoke haze known as the **"Black Cloud"**.

Revive Papers establishes a **bio-circular economy**:
1. **Rescuing Waste**: We collect rice straw from Nile Delta farms and banana trunks from Sinai plantations.
2. **Artisan Pulping**: Using mechanical, chemical-free processing without toxic chlorine bleach.
3. **Local Empowerment**: Partnering with Bedouin women in South Sinai and local printing houses to craft tactile, world-class paper.
4. **Zero Waste**: When discarded, Revive paper decomposes into nutrient-rich compost in 60–90 days.

---

## 📞 Studio & Inquiries

- **WhatsApp**: [+20 120 238 6180](https://wa.me/201202386180)
- **Instagram**: [@revive_papers](https://www.instagram.com/revive_papers/)
- **Locations**: Cairo Hub (Maadi & New Cairo) • South Sinai Workshop (Green Sharm)
- **License**: MIT License © 2026 Revive Papers Egypt
