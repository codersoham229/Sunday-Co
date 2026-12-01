# Sunday & Co. Café — Smritora Showcase

An independent contemporary café website built for **Smritora** using Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

> **Showcase Note:** All brand details, Indiranagar demo address, illustrative INR (`₹`) prices, and table inquiry flow are fictional showcase content. Reservations are inquiry previews and are not automatically confirmed without a backend.

---

## Visual Direction & Typography

- **Color System:** Warm Ivory (`#F2EEE5`), Soft Cream (`#FAF8F3`), Deep Olive (`#26352D`), Muted Terracotta (`#A66F50`), Warm Sandstone (`#C6B99E`), Charcoal (`#292824`).
- **Typography:** Self-hosted `@fontsource/bricolage-grotesque` for expressive display headings paired with `@fontsource/plus-jakarta-sans` for body and UI.
- **Photography:** Local bespoke café, beverage, brunch, pastry, and lifestyle photography stored in `public/images/`.

---

## Key Sections & Routes

- **`/` (Homepage):** Image-led split hero, interactive visual menu preview (`Coffee`, `Matcha & Tea`, `Breakfast & Brunch`, `Bakery & Desserts`, `Cold Drinks`), Deep Olive *Our Story* feature, asymmetrical editorial gallery with modal lightbox, Visit & Table Inquiry section, compact Deep Olive footer, and floating WhatsApp bubble.
- **`/menu` (Visual Menu):** Category tabs, dietary filters (`House Picks`, `Vegetarian`, `Vegan`), live search, and 4:3 visual product cards.
- **`/gallery` (Editorial Gallery):** Asymmetrical 12-column photo grid with category filters and keyboard-accessible Lightbox (`Escape`, `ArrowLeft`, `ArrowRight`).
- **`/reserve` (Visit & Reserve):** Fictional demo address, Google Maps link, opening hours, click-to-call, configurable WhatsApp link (`NEXT_PUBLIC_WHATSAPP_NUMBER`), and validated 7-field table inquiry form.
- **`/robots.txt`, `/sitemap.xml`, `icon.svg`:** Built-in App Router metadata routes configured via `getSiteUrl()`.

---

## Local Development

```bash
cd cafe-demo
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables (Optional)

Copy `.env.example` to `.env.local` to customize:
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits with country code, e.g. `919876500000`)
- `NEXT_PUBLIC_SITE_URL` (custom canonical URL; on Vercel, `VERCEL_PROJECT_PRODUCTION_URL` and `VERCEL_URL` are resolved automatically)

---

## Deploying to Vercel

`cafe-demo` is pre-configured with `vercel.json`, `.vercelignore`, Node `>=20.0.0`, self-hosted fonts, and zero external font/image build dependencies:

1. **Via Vercel Dashboard:** Import the repository, set **Root Directory** to `cafe-demo` (if deploying from a parent folder) or deploy `cafe-demo` directly as its own repo. Framework Preset is auto-detected as **Next.js**.
2. **Via Vercel CLI:**
   ```bash
   cd cafe-demo
   npx vercel
   ```
   Use `npx vercel --prod` when ready for production.
3. **Environment Variables (Optional):** Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in Vercel Project Settings if you want a custom WhatsApp contact number.

---

## Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Verified screenshots across desktop (`1440×900`) and mobile (`390×844`) viewports are saved in `docs/screenshots/`.
