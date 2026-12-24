# Rak Studios Website

Brand-new website for Rak Studios, Annanagar, Madurai — maternity, newborn, toddler and family photography, plus Whitespace studio hire.

## Run locally
Open `index.html` in a browser, or serve the folder with any static server.

## Admin / Studio Manager
Open `admin.html`. In this static repo version, photo uploads are stored in the browser (localStorage) for preview. For production hosting, connect GitHub SSO:
1. Create a GitHub OAuth App.
2. Homepage URL: `https://rakstudios.in`
3. Authorization callback URL: `https://rakstudios.in/api/auth/callback/github` (adjust to your host/framework).
4. Put client ID/secret in hosting environment variables — never commit secrets.
5. Allowlist only `rakstudiosin`.

## Hosting
Deploy this folder to Vercel/Netlify/Cloudflare Pages or similar, then point `rakstudios.in` DNS to the host. Keep Google Sites live until the new site is verified.

## Content source
Pricing/services scraped from the previous rakstudios.in on 25 Dec 2026. Verify before publishing changes.
