# Off Script

Front-end storefront for **Off Script**, a merch brand by SS Infinity Tech Solutions.

This is a front-end only preview: no backend, no payments. The cart lives in the browser's `localStorage`, and checkout shows a "coming soon" notice.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- React Router

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Pages

- `/` home: announcement bar, hero with floating 3D logo, tape marquees, Drop 01 grid, category tiles, "The Mark" 3D logo showcase, reviews carousel, stories
- `/shop` all products with category filter and sort
- `/product/:slug` product page with sizes, quantity, add to cart, details accordion
- `/about`, `/contact` (with FAQ), and a 404 page
- Slide-out menu and cart drawer on every page

## Placeholders to replace

- **Logo**: the official Off Script mark is in. Web versions are in `public/brand/` (2D print + 3D views, WebP); full-size cut-outs and the original logo sheet are in `brand-assets/`. Favicon: `public/favicon.png`.
- **Products**: `src/data/products.ts` (names, prices, copy). Product images are generated SVG mockups in `src/components/ProductArt.tsx`; swap for real photos when ready.
- **Photos**: hero background, stories and About use random stock from `picsum.photos`.
- **Reviews**: placeholder quotes in `src/pages/Home.tsx`.

## Deploy

Ready for Vercel: import the repo, framework preset "Vite". `vercel.json` handles SPA routing.
