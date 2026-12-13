# Growth Adda — 4 Days • 35 Powerful Alankars

A multi-page Vite + JavaScript + Tailwind CSS storefront and student portal for the **Growth Adda** Harmonium & Keyboard Alankar course, built from the **Course Sales Landing Page** Stitch project using the **Growth Adda — Swara & Craft** design system.

## Tech Stack

- **Build Tool:** [Vite](https://vitejs.dev/) (`vite@^6.0.11`)
- **Language:** Vanilla JavaScript (ES Modules)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) (`tailwindcss@^3.4.17`) with `@tailwindcss/forms` and `@tailwindcss/container-queries`
- **Typography:** Plus Jakarta Sans, Inter, JetBrains Mono, and Material Symbols Outlined

## Pages

| Page | File | Description |
| :--- | :--- | :--- |
| Course Landing | `index.html` | Hero, 12-note & 3-Saptak overview, interactive Harmonium/Keyboard fingering tabs, gated 4-day Alankar curriculum preview, benefits, testimonials, pricing card, FAQ accordion, and checkout modal. |
| Payment Callback | `payment-callback.html` | Payment verification receipt (reads `name` and `txn` query parameters), webhook re-check simulation, quick-start checklist, and PDF workbook download. |
| Contact Support | `contact-support.html` | Student helpdesk contact info and support ticket submission form. |
| Privacy Policy | `privacy-policy.html` | Data collection, payment security, and update preferences. |
| Terms of Service | `terms-of-service.html` | Personal learning license, intellectual property, and lifetime updates. |
| Refund Policy | `refund-policy.html` | 7-day satisfaction guarantee, duplicate payment handling, and refund instructions. |
| Community Guidelines | `community-guidelines.html` | Practice community expectations and sharing rules. |

## Project Structure

```text
.
├── index.html
├── payment-callback.html
├── contact-support.html
├── privacy-policy.html
├── terms-of-service.html
├── refund-policy.html
├── community-guidelines.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   ├── downloads/
│   │   └── 4-days-35-powerful-alankars.pdf
│   └── images/
│       ├── community_practice_illustration.jpg
│       ├── faq_music_notes_illustration.jpg
│       ├── finger_posture_illustration.jpg
│       ├── four_day_journey_illustration.jpg
│       ├── hero_harmonium_player.jpg
│       ├── mastery_performance_illustration.jpg
│       └── swar_scale_illustration.jpg
└── src/
    ├── main.js
    ├── payment-callback.js
    ├── support.js
    ├── subpage.js
    └── styles/
        └── main.css
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build all pages for production into dist/
npm run build

# Preview the production build locally
npm run preview
```
