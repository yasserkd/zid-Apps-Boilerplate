# Zid Design & Developer Resources

Quick reference for teams building on the Zid App Boilerplate. This file contains official brand tokens, design patterns, and links so you don't have to look them up.

---

## Brand Colors

All colors are available as Tailwind utility classes prefixed with `zid-`.

| Name | Role | Hex | Tailwind Class | Usage |
|------|------|-----|----------------|-------|
| **Lavender** | Primary | `#8F54DB` | `zid-lavender-500` | Buttons, links, primary actions, brand accents |
| **Desert** | Accent / CTA | `#FF8C3A` | `zid-desert-400` | Call-to-action highlights, notifications |
| **Gold** | Status / Highlight | `#F9E683` | `zid-gold-300` | Warnings, highlights, badges |
| **Sky** | Info / Secondary | `#6BE3E3` | `zid-sky-300` | Info states, illustrations, secondary accents |
| **Emerald** | Success | `#9EEC98` | `zid-emerald-300` | Success states, active indicators |
| **Dates** | Dark / Text | `#54421C` | `zid-dates-800` | Dark text, dark backgrounds, secondary buttons |

Each color has a full ramp (50-900) in `tailwind.config.js`. Example:

```html
<button class="bg-zid-lavender-500 hover:bg-zid-lavender-600 text-white">
  Primary Action
</button>

<span class="bg-zid-emerald-50 text-zid-emerald-700 border border-zid-emerald-200">
  Active
</span>
```

---

## Typography

| Weight | Font | Tailwind | Use For |
|--------|------|----------|---------|
| Display / Headings | Codec Pro | `font-display` | Page titles, hero text |
| Body / UI | Sohne | `font-sans` (default) | Body text, labels, inputs |
| Code / Mono | Sohne Mono | `font-mono` | Code snippets, technical values |

Note: Codec Pro and Sohne are Zid's licensed fonts. The config falls back to `system-ui` if they're not installed. If your team has access to these fonts, add the font files to `public/fonts/` and import them in `index.css`.

---

## UI Components

The boilerplate ships with reusable primitives in `src/components/ui/`:

| Component | File | Props |
|-----------|------|-------|
| `Button` | `Button.tsx` | `variant` (primary, secondary, outline, ghost), `size` (sm, md, lg), `loading` |
| `Card` | `Card.tsx` | `CardHeader`, `CardBody` sub-components |
| `Input` | `Input.tsx` | `label`, `error`, `helper` |
| `Badge` | `Badge.tsx` | `variant` (success, warning, error, neutral), `dot` |
| `Spinner` | `Spinner.tsx` | `size` (sm, md, lg) |

Import from the barrel:
```tsx
import { Button, Card, CardBody, Input, Badge, Spinner } from '@/components/ui';
```

---

## Animations

Available Tailwind animation classes (defined in `tailwind.config.js`):

| Class | Effect | Use For |
|-------|--------|---------|
| `animate-fade-in` | Opacity 0 to 1 | Page transitions |
| `animate-fade-in-up` | Slide up + fade | Card/section entrances |
| `animate-slide-in-right` | Slide from right + fade | Toast notifications |
| `animate-scale-in` | Scale up + fade | Modals, popovers |
| `animate-pulse-soft` | Gentle pulse | Loading indicators |
| `animate-shimmer` | Shimmer effect | Skeleton loading |

---

## Folder Structure Convention

```
src/
  components/
    ui/             Reusable primitives (Button, Card, Input, etc.)
    layout/         Page shells (AppLayout, AuthLayout, LoadingScreen)
  features/
    auth/           Authentication (AuthForm, AuthContext)
    store/          Store connection (ConnectStore, StoreConnected)
    [your-feature]/ Add new features here as self-contained folders
  hooks/            Shared custom hooks
  services/         Edge function callers / API wrappers
  lib/              Third-party clients (supabase.ts)
  types/            TypeScript interfaces
  utils/            Pure utility functions
```

**Rules for scaling:**
1. Each feature folder should be self-contained (components, hooks, types that are only used by that feature)
2. Only put things in `components/ui/` if they are used by 2+ features
3. Only put things in `hooks/` if they are used by 2+ features
4. Use `@/` path alias for all imports (e.g., `import { Button } from '@/components/ui'`)

---

## Zid API Quick Reference

### Authentication Headers

Every Zid API call needs two headers:

```
Authorization: Bearer {authorization_token}
X-Manager-Token: {access_token}
```

- `authorization_token` = Partner Token (JWT) -- stored in `stores.authorization_token`
- `access_token` = Manager Token -- stored in `stores.access_token`

**Important:** Never call Zid APIs from the frontend. Always create edge functions that read tokens from the database server-side.

### Common Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `https://api.zid.sa/v1/managers/account/profile` | GET | Store profile |
| `https://api.zid.sa/v1/managers/store/orders` | GET | List orders |
| `https://api.zid.sa/v1/managers/store/products` | GET | List products |
| `https://api.zid.sa/v1/managers/store/customers` | GET | List customers |

### Token Refresh

The `refresh-token` edge function handles automatic token refresh:

```typescript
const response = await fetch(
  `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/refresh-token`,
  {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ store_id: 'your-store-id' }),
  }
);
```

---

## Official Links

| Resource | URL |
|----------|-----|
| Zid Brand Guide | https://brand.zid.sa/ |
| Zid API Documentation | https://docs.zid.sa/ |
| Zid Developer Portal | https://developers.zid.sa/ |
| Zid Partner Dashboard | https://partner.zid.sa/ |
| Zid Partner Help Center | https://help-partner.zid.sa/ |
| Zid Changelog | https://changelog.partner.zid.sa/ |
