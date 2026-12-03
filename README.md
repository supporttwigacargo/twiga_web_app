# Twiga Star Cargo public website (www.twigastarcargo.com)

Next.js marketing site, deployed to the Vercel project `twigacargo-website`.
It is kept on this `website` branch so it stays separate from the management
app on `main` (app.twigastarcargo.com).

Cargo tracking (`/tracking` and the home page widget) reads the management
app's Supabase project through the public RPC `get_public_shipment_tracking`,
which only returns customer-safe fields (no names, contacts, prices or notes).
Deep link: `/tracking?number=TSC-SHP-20261201-0001`.

Env vars (see `.env.example`): `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_ANON_KEY` (publishable key), `NEXT_PUBLIC_WHATSAPP_NUMBER`.

`vercel.json` turns off automatic Git deployments for this branch, so the app
project does not try to build it; deploy the website from the Vercel dashboard.
