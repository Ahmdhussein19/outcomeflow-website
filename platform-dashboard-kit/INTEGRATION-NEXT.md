# Next.js integration guide

## 1. Path alias

In your project `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@platform-kit/*": ["./platform-dashboard-kit/src/*"]
    }
  }
}
```

If the kit lives elsewhere, adjust the path accordingly.

## 2. Environment

```env
NEXT_PUBLIC_PLATFORM_BASE_PATH=/platform
```

All kit routes are prefixed with this value. Omit for the default `/platform`.

## 3. Fonts

In your platform layout (`app/platform/layout.tsx`):

```tsx
import { DM_Mono, DM_Sans } from "next/font/google"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
})

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
})
```

Apply `className={`${dmSans.variable} ${dmMono.variable}`}` on `<html>` or the shell wrapper.

## 4. Global CSS

```css
@import "tailwindcss";
@import "../platform-dashboard-kit/src/styles/platform-tokens.css";
```

Ensure your Tailwind content paths include the kit:

```css
@source "../platform-dashboard-kit/src/**/*.{ts,tsx}";
```

## 5. App Router structure

```
app/
  platform/
    layout.tsx              # PlatformShell + fonts
    dashboard/
      layout.tsx            # PlatformSubNav + scroll area
      page.tsx              # Overview
      submissions/page.tsx
      sessions/page.tsx
      payments/page.tsx
```

Copy the reference implementations from `next-example/app/platform/`.

## 6. Static assets

Copy these files to your Next.js `public/` directory:

- `platform-dashboard-kit/public/07-mark-white.svg`
- `platform-dashboard-kit/public/brand-mark-light.svg`

## 7. Peer dependencies

```bash
npm install recharts lucide-react clsx tailwind-merge class-variance-authority radix-ui
```

Match versions with your existing stack where possible.

## 8. Validation checklist

- [ ] All 4 dashboard routes render with mock data
- [ ] Sub-nav tab switching works via client navigation
- [ ] Sparklines use chart-1 primary + varied chart-2/3/4 colors
- [ ] Payment volume chart shows both series with distinct legend colors
- [ ] Tenant programs chart `fillHeight` aligns with program cards
- [ ] Sidebar shows full nav; only Dashboard is clickable
- [ ] Dark + light mode toggle updates tokens correctly
- [ ] `npx tsc --noEmit` passes
- [ ] No imports outside `platform-dashboard-kit/` except npm peers

## 9. Troubleshooting

**Charts not rendering:** Ensure dashboard page files and chart components are under a `"use client"` boundary (reference routes import client page components directly).

**Broken styles:** Confirm `platform-tokens.css` is imported after Tailwind and kit paths are in `@source`.

**404 on dashboard tabs:** Verify `NEXT_PUBLIC_PLATFORM_BASE_PATH` matches your route prefix.

**Brand mark missing:** Confirm SVG files exist in `public/` at the paths used by `BrandMark.tsx`.
