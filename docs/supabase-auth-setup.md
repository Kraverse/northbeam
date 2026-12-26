# Northbeam authentication setup

Northbeam uses the dedicated Supabase project in Mumbai.

## Project configuration

- Supabase project ref: `xjptljexnbseukdvutsd`
- Supabase URL: `https://xjptljexnbseukdvutsd.supabase.co`
- Vercel project: `northbeam`
- Vercel environment variables already configured:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

The publishable key is intended for browser use. Never put a Supabase service-role key in a `NEXT_PUBLIC_*` variable or commit any secret to Git.

## Google OAuth still requires owner-provided credentials

The Google provider cannot be enabled until an OAuth client is created in the Google Cloud project that should own Northbeam's sign-in identity.

1. In Google Cloud Console, create an OAuth 2.0 Client ID of type **Web application**.
2. Add this authorized redirect URI exactly:
   `https://xjptljexnbseukdvutsd.supabase.co/auth/v1/callback`
3. In Supabase Dashboard → Authentication → Providers → Google, enable Google and enter the Google Client ID and Client Secret.
4. Set the Supabase Site URL to the eventual Northbeam production URL.
5. Add the local and Vercel preview/production callback URLs to Supabase Authentication → URL Configuration.

Do not send credentials in a GitHub issue or commit. Supply them through the Supabase dashboard's provider settings or a secure secret manager.

## Current state

- Dedicated Supabase project is active and separate from Dhobixpert.
- Identity and tenant foundation migration has been applied.
- Vercel project is linked to `Kraverse/northbeam`.
- Supabase public connection values are present in Vercel Development, Preview and Production environments.
- Google OAuth is not enabled yet; no Google credentials were supplied.
- No production deployment has been triggered by this setup.
