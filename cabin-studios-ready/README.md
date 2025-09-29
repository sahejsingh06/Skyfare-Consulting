# Cabin Studios — Multipage Next.js + Tailwind (Deploy‑Ready)

## Run locally
```
npm install
npm run dev
# open http://localhost:3000
```

## Deploy on Vercel
1) Push this folder to a GitHub repo.
2) Vercel → New Project → Import → Deploy.
3) (Optional) Connect your custom domain in Settings → Domains.

## Make it fully functional
- **Calendly:** edit `app/book/page.tsx` and paste your URL.
- **Contact email:** replace `action="#"` in `app/contact/page.tsx` with your Formspree endpoint.
- **Payments:** add Stripe/Shopify Payment Links in `app/services/page.tsx`.
