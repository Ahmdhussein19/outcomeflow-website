# Platform Dashboard Kit

Self-contained Outcomeflow dashboard demo you can paste into a **Next.js + Tailwind CSS v4** site. Renders the full app shell (sidebar, top bar, dashboard sub-nav) with **mock data** — only dashboard routes are interactive.

## What's included

- 4 dashboard pages: Overview, Submissions, Sessions, Payments
- Vendored UI primitives (card shell, sparklines, tables, badges)
- Design tokens (`src/styles/platform-tokens.css`)
- Demo shell (`PlatformShell`, sidebar, top bar, sub-nav)
- Reference Next.js app in `next-example/`

## Quick start

1. Copy the entire `platform-dashboard-kit/` folder into your Next.js repo.
2. Add the path alias to `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@platform-kit/*": ["./platform-dashboard-kit/src/*"]
    }
  }
}
```

3. Install peer dependencies:

```bash
npm install recharts lucide-react clsx tailwind-merge class-variance-authority radix-ui
```

4. Import kit tokens in your global CSS (after Tailwind):

```css
@import "tailwindcss";
@import "../platform-dashboard-kit/src/styles/platform-tokens.css";
```

5. Copy brand assets from `platform-dashboard-kit/public/` into your app's `public/` folder.
6. Add App Router routes — see `INTEGRATION-NEXT.md` or copy from `next-example/app/platform/`.
7. Optional: set `NEXT_PUBLIC_PLATFORM_BASE_PATH=/platform` (default).

## Embed in a marketing canvas

Wrap the platform layout in a sized container on your page:

```tsx
<div className="h-[800px] overflow-hidden rounded-lg border border-border shadow-[var(--shadow-card)]">
  <PlatformShell>{children}</PlatformShell>
</div>
```

## Interactive vs preview-only

| Area | Kit behavior |
|------|----------------|
| Dashboard pages + sub-nav | Fully interactive (mock data) |
| Sidebar Dashboard | Links to dashboard |
| Programs, Sessions, Trainers, DD, Admin, Platform | Visible, not clickable |
| Top bar search, filters, notifications, + New | Visual only |
| Auth / Supabase / gateway | Not included |

See `INTEGRATION-NEXT.md` for detailed wiring.
