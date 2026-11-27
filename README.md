# CASTORA — Casting & Talent Agency (Portfolio Demo)

A coded Next.js website with a Framer-inspired look and feel. It is NOT a native Framer project. All talent, productions and contact details are fictional.

Stack: Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide icons, local JSON data.

## Run locally (Windows, beginner)
1. Install Node.js LTS from https://nodejs.org (choose the "LTS" button, accept defaults, restart your PC).
2. Unzip this folder, e.g. to `C:\Projects\castora`.
3. Open the folder in File Explorer, click the address bar, type `cmd`, press Enter.
4. Run: `node -v` (you should see v18 or higher).
5. Run: `npm install` (takes a few minutes).
6. Run: `npm run dev`, then open http://localhost:3000 in your browser. Press Ctrl+C in the window to stop.
7. Production check: `npm run build` then `npm start`.

## Pages
Home `/`, Talent `/talent`, Profile `/talent/[slug]`, Casting `/casting`, Submit `/submit`, About `/about`, Contact `/contact`.

## Edit talent and castings
- Talent: `data/talent.json`. Copy one block, change `slug` (the URL, lowercase with hyphens), name, category (Model, Actor, Presenter or Creator), location, and text. Save; the site updates.
- Castings: `data/castings.json`, same idea. Deadlines use `YYYY-MM-DD`.

## Images (see IMAGES.md for the exact file list)
The site ships with generated placeholder portraits (`components/Portrait.tsx`) because no licensed photos are bundled. To use real photos:
1. Source licensed images, e.g. Unsplash (https://unsplash.com) or Pexels (https://pexels.com). Check each licence and keep a credit list.
2. Put files in `public/talent/` (portrait ratio 4:5, e.g. 1600x2000).
3. Add `"image": "/talent/amara-voss.jpg"` to a profile in `talent.json`, then update `Portrait` usage in `TalentCard.tsx` and `app/talent/[slug]/page.tsx` to render `<img src={t.image} ...>` when present.

## Deploy (recommended: Vercel)
1. Create a free GitHub account and upload this project (without `node_modules`) to a new repository.
2. Sign in at https://vercel.com with GitHub, choose "Add New Project", import the repo, keep defaults, click Deploy.
3. You get a `.vercel.app` URL. Netlify and Cloudflare Pages also work with Next.js.
Note: standard GoDaddy shared hosting generally cannot run a Next.js server. Host the app on Vercel (or similar) and use GoDaddy only for the domain.

## Connect a GoDaddy domain
1. In Vercel: Project > Settings > Domains > add `yourdomain.com` and `www.yourdomain.com`.
2. In GoDaddy: My Products > your domain > DNS > Manage DNS.
3. Add the records Vercel shows you. Typically: an `A` record for `@` pointing to `76.76.21.21`, and a `CNAME` record for `www` pointing to `cname.vercel-dns.com`. Always use the exact values Vercel displays, as they can change. Remove any conflicting default `A` or `CNAME` records for the same names.
4. Wait for DNS to propagate (minutes to 48 hours). Vercel shows a green check when ready.
5. SSL/HTTPS: Vercel issues and renews certificates automatically once DNS is correct. No GoDaddy SSL purchase is needed for this setup.

## Demo vs real backend
Working in the demo: navigation, mobile menu, category filters, search, dynamic profiles, galleries (placeholders), loading/empty states, form validation, application flow and confirmation screens.
Not connected: forms do not send, store or upload anything. To go live, connect a service such as Formspree or your own API route (see `.env.example`), and add storage for image uploads.
