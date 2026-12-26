# Northbeam authentication setup

Northbeam uses a dedicated Supabase project in Mumbai. Google OAuth credentials are configured in Supabase Authentication → Sign In / Providers → Google.

## Project configuration

- Supabase project ref: `xjptljexnbseukdvutsd`
- Supabase URL: `https://xjptljexnbseukdvutsd.supabase.co`
- Vercel project: `northbeam`
- Vercel Development, Preview and Production environments contain:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

The publishable key is intended for browser use. Never put a Supabase service-role key in a `NEXT_PUBLIC_*` variable or commit any secret to Git.

## Google OAuth

- Google OAuth Web Client was created in the separate Northbeam Google Cloud project.
- Authorized redirect URI on the Google OAuth client:
  `https://xjptljexnbseukdvutsd.supabase.co/auth/v1/callback`
- Google provider credentials were entered in the Northbeam Supabase project.
- Do not commit the downloaded Google OAuth JSON or share the Client Secret.

## Supabase URL configuration still required

In Supabase Dashboard → Authentication → URL Configuration, set the Site URL to the Northbeam production origin and add these redirect URLs:

- `http://localhost:3000/auth/callback`
- `https://northbeam-eight.vercel.app/auth/callback`
- The current Vercel preview origin's `/auth/callback` URL.

If preview deployments use changing hostnames, add a narrowly scoped Vercel preview wildcard only if the Supabase URL allowlist accepts it. Do not use a broad `https://**` wildcard.

## Application flow

- Browser OAuth uses Supabase PKCE and redirects to `/auth/callback`.
- The callback exchanges the authorization code for a cookie-backed session.
- The legacy Next.js `middleware.ts` Edge convention refreshes sessions on requests. Next.js 16 deprecates this name in favor of `proxy.ts`; the Edge convention is retained here because the current OpenNext Cloudflare build path fails to bundle the Node.js Proxy output. Revisit the rename when the adapter's Proxy bundling path is stable for this app.
- Server layouts verify JWT claims and active workspace membership before rendering employee, staff or admin areas.
- A signed-in user without a membership is routed to workspace onboarding.
- Workspace creation is performed server-side through the authenticated `create_workspace` RPC; the database assigns the creator the admin role.
- No service-role key is used by the web application.

## Notes

- The current product screens still use demo ticket/request data. Authentication and workspace authorization do not make those demo records production data.
- Production deployment has not been triggered as part of this work.
