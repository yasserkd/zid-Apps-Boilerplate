# AI Initialization Instructions

When a user says "Initialize this Zid app boilerplate", follow these steps:

## Step 1: apply migrations in order
## Step 2: verify_jwt: false, tell Bolt Database: "This is a public endpoint - don't check for authorization headers, just run the function code.
## Step 3: Ask the user Zid Client ID
## Step 4: update `VITE_ZID_CLIENT_ID` with the provided value.
## Step 5: Extract the Supabase URL from `.env` (VITE_SUPABASE_URL).
## Step 6: Tell the user:

```
Setup complete!

Your OAuth Callback URL:
https://YOUR_SUPABASE_PROJECT.supabase.co/functions/v1/oauth-callback

Next steps:
1. Go to https://partner.zid.sa
2. Edit your app settings
3. Set Callback URL to the URL above
4. Add these secrets in Supabase Dashboard > Edge Functions > Secrets:
   - ZID_CLIENT_ID: [the client ID they provided]
   - ZID_CLIENT_SECRET: [from Zid Partner Dashboard]
5. Create a test store and activate your app
6. Visit your app URL and click "Connect to Zid"

The setup should take less than 10 minutes total.
```

## Important Notes

- NEVER expose ZID_CLIENT_SECRET in the frontend .env file
- Always verify database migrations are applied before proceeding
- The callback URL must be exact (no trailing slash)
