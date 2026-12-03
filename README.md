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

`vercel.json` makes only the `twigacargo-website` Vercel project build this
branch (the ignore step skips it for the app project).

Deployment: the Vercel project is linked to this repository with production
branch `website`, so every push to this branch publishes www.twigastarcargo.com.
