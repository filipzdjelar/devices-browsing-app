

## Overview

This app is a small **Next.js (App Router) + TypeScript** demo that consumes the public API from `https://restful-api.dev/`.

It demonstrates:

- Server-side data fetching in App Router `page.tsx` (no `useEffect` fetching)
- Simple, reusable table UI components
- Friendly handling of slow/upstream failures (including **HTTP 504 Gateway Timeout**) with a Retry button
- Route-level loading UIs (`loading.tsx`)

## Images

### Main products page

<img width="1435" height="500" alt="Screenshot 2026-03-31 at 15 34 07" src="https://github.com/user-attachments/assets/83347137-5180-43c6-8150-35824ba07142" />

### Single product page

<img width="1436" height="500" alt="Screenshot 2026-03-31 at 15 34 44" src="https://github.com/user-attachments/assets/487c9d9d-c357-4519-b31e-fb961e959c90" />

## Getting Started

Install deps and run the dev server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Routes

- **`/`**: Product list (table)
- **`/product/[id]`**: Single product details (key/value table)

## Data Fetching (Next.js “recommended” approach)

Data fetching is done **server-side** inside the route `page.tsx` files using `fetch()`:

- `src/app/page.tsx` fetches all products (`/objects`)
- `src/app/product/[id]/page.tsx` fetches a single product (`/objects/:id`)

Both use:

- **`next: { revalidate: 60 }`**: cache + revalidate roughly every 60 seconds (good default for public demo data)
- Route-level loading UI:
  - `src/app/loading.tsx` (reused for all routes)

## Error Handling (including 504)

The app explicitly handles:

- **HTTP 504 Gateway Timeout**: shows a clear message + **Retry**
- Other non-2xx responses: shows status + message
- Network failures: shows a “Network error” message

Retry/refresh is implemented via a small client component:

- `src/app/components/RetryButton.tsx` calls `router.refresh()` to re-run the server fetch.

## UI / Component Structure

Shared layout:

- `src/app/layout.tsx`: wraps all pages, includes the shared header and centered content width
- `src/app/components/Header.tsx`: shared header/nav

Navigation helpers:

- `src/app/components/BackButton.tsx`: back button on product details (uses `router.back()` + Home link fallback)

Product UI:

- `src/app/components/products/ProductsTable.tsx`: table for the list page
- `src/app/components/products/ProductDetails.tsx`: details view for a single product

Reusable UI primitives:

- `src/app/components/ui/SimpleTable.tsx`: generic table component

Types:

- `src/app/interfaces/device.ts`: `Device` interface with flexible `data?: Record<string, string> | null`

## Notes

- The external API’s `data` shape is not guaranteed. We treat it as an unstructured record and render it safely as key/value pairs.

## Production build

```bash
npm run build
npm start
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
