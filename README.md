# Zid App Boilerplate

Production-ready starter for Zid Partner Apps. Includes auth, OAuth, secure token storage, and Zid design system.

**Stack:** React 19, TypeScript, Vite, Tailwind, Supabase

---

## Quick Start for New Developers

### AI Setup Prompt

Paste this into your AI assistant to initialize the app:

```
Initialize this Zid app boilerplate. Set up the database and ask me for my Zid Client ID to configure the environment.
```

The AI will:
1. Create the database schema
2. Ask for your Zid Client ID
3. Configure your `.env` file
4. Provide the OAuth callback URL for your Zid Partner Dashboard

---

## Manual Setup Steps

### 1. Create Zid Partner App

Go to [partner.zid.sa](https://partner.zid.sa) and create a new app:

**Required Fields:**
- Application Name (AR/EN)
- Application URL: Your deployed app URL
- App Categories
- Application Language
- Maintainer Email
- Icon: 250x250 image

**Important URLs:**
- Application Website: `https://your-app-url.com`
- Application URL: `https://your-app-url.com`
- Redirection URL: `https://your-app-url.com`
- Callback URL: `https://YOUR_SUPABASE_PROJECT.supabase.co/functions/v1/oauth-callback`

Save and copy your Client ID and Client Secret.

### 2. Configure Environment

Add to `.env`:
```
VITE_ZID_CLIENT_ID=your-zid-client-id
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Add to Supabase Edge Function Secrets:
- `ZID_CLIENT_ID`
- `ZID_CLIENT_SECRET`

### 3. Test

1. Create a test store in Zid Partner Dashboard
2. Activate your app on the test store
3. Open your app and sign up
4. Click "Connect to Zid"
5. Authorize the test store
6. Verify the connection works

---

## Architecture

**Database:**
- `stores` table: OAuth tokens (server-side only)
- `stores_safe` view: Safe frontend view (no tokens)

**Edge Functions:**
- `oauth-callback`: Handles Zid OAuth
- `refresh-token`: Refreshes expired tokens

**Security:**
- RLS enabled on all tables
- Tokens never exposed to frontend
- All Zid API calls via edge functions

---

## Development Prompt

When building features, use this AI prompt:

```
I have a Zid Partner App boilerplate.

STRUCTURE:
- src/components/ui/ - Button, Card, Input, Badge, Spinner
- src/features/ - Feature modules (auth, store)
- src/lib/supabase.ts - Supabase client

DATABASE:
- Query stores_safe view from frontend (never stores table)
- stores_safe columns: store_id, store_name, user_id, token_expiry, webhook_id, created_at, updated_at

ZID API (server-side only):
- Authorization: Bearer {authorization_token}
- X-Manager-Token: {access_token}
- Always create edge functions for Zid API calls

DESIGN:
- Zid colors: zid-lavender, zid-desert, zid-gold, zid-sky, zid-emerald, zid-dates
- Use showToast() for notifications
- Import from @/components/ui

I want to build: [YOUR FEATURE HERE]
```

See [ZID_RESOURCES.md](./ZID_RESOURCES.md) for design tokens and API reference.
