# SSM INFOTECH — Website & Demo API

Modern multi-page 3D web platform for **SSM INFOTECH** (`@ssm_infotech`, Moradabad, India).

## Stack
- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router, Three.js + React Three Fiber, Framer Motion, GSAP, Lucide Icons
- **Backend:** Node.js, Express 5, Zod validation, built-in `node:sqlite` (`server/data/ssm_infotech.db`)

## Running Locally
```bash
npm install
npm run dev
```
- Frontend (Vite): `http://localhost:5173`
- Backend API (Express): `http://localhost:4000` (proxied automatically under `/api/*`)

## Production Build
```bash
npm run typecheck
npm run build
```

## Integration Points & Placeholders
1. **Logo:** Currently uses `public/logo.svg` + `src/components/ui/SsmLogo.tsx`. Swap with the exact brand mark file if desired.
2. **Contact Details & Map:** Editable placeholders are centralized in `BRAND_INFO` inside `src/data/catalog.ts` and the Google Maps embed slot in `src/pages/ContactPage.tsx`.
3. **Demo Product Catalogue:** Seeded in `server/db.js` and mirrored in `src/data/catalog.ts` (`isDemo: true`). Replace with live inventory or connect to MongoDB/PostgreSQL in `server/db.js`.
4. **Testimonials:** Clearly labeled sample placeholders in `TESTIMONIAL_PLACEHOLDERS` inside `src/data/catalog.ts`.
