# DiligenceDE portfolio website

A responsive, mobile-first consultancy portfolio built with Next.js 14, React and plain CSS. No paid theme, component library, database or backend is required.

## Run locally

Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
```

The static site is generated in the `out/` folder.

## Free deployment with Cloudflare Pages

This project is configured for a static export (`output: 'export'`), so it can be hosted as static files without a paid server or database.

1. Create a free GitHub account (if needed) and a new repository named `diligencede-portfolio`.
2. Upload the contents of this folder to the repository (the files inside this folder, not the outer ZIP folder).
3. Create a free Cloudflare account and open **Workers & Pages → Create → Pages → Connect to Git**.
4. Select the GitHub repository. Set the build command to `npm run build` and the build output directory to `out`.
5. Save and deploy. Cloudflare will provide a temporary `pages.dev` address.
6. In the Pages project, open **Custom domains** and add `diligencede.com` and (optionally) `www.diligencede.com`.
7. Follow the exact DNS instructions Cloudflare shows. If your registrar is external, add the requested records there; do not guess DNS values.
8. Choose your preferred primary hostname and configure the other hostname to redirect to it if desired.

Cloudflare Pages currently documents a Free plan with up to 500 builds per month and up to 100 custom domains per project. Check its current limits before launch. Vercel Hobby is not the best fit for a consultancy site used commercially: Vercel explicitly limits Hobby to personal, non-commercial use.

## Before launch — important edits

- Replace `hello@diligencede.com` in `app/page.tsx` with an email inbox you have created and can receive mail at. The current contact CTA uses `mailto:` and does not submit to a server.
- Add your real LinkedIn and GitHub profile links when ready.
- Add only project screenshots and architecture diagrams you own or are allowed to publish. Label demo/reference implementations accurately.
- Review all service claims, project details and contact information before publishing.

## Notes

- The site is responsive and includes an installable PWA manifest.
- It currently uses no database, analytics, paid APIs or external form provider.
- Google Fonts are loaded from Google Fonts; system fallbacks are included.
- Search-engine metadata and Open Graph metadata are configured for `https://diligencede.com`.
