# Portfolio-Site | Jil Patel

A responsive, light-first portfolio built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui components built on Radix, and Motion. A dark-mode toggle is intentionally deferred.

## Development

```sh
npm install
npm run dev
```

Open http://127.0.0.1:3000. Run `npm run typecheck` and `npm run build` to validate. The build produces a static website in `out/`.

## Content

- Edit `src/data/portfolio.ts` for the profile, certifications, recommendations, skills, and combined experience/education timeline. Project content is in `src/data/projects.ts`; the logo strip is in `src/data/technologies.ts`.
- The resume is served from `public/jil_patel.pdf`.
- Project cards and detail pages use optimized screenshots of the four public websites, stored in `public/projects/`. Their source URLs and capture date are recorded in `public/projects/README.md`. These website previews show current public product presentations; contribution notes describe Jil's recorded development work. Healthcare remains a text-based project without a fabricated interface.
- `src/components/coming-content.tsx` displays certifications and LinkedIn recommendations. Edit their details in `src/data/portfolio.ts`; images are in `public/certifications/` and `public/testimonials/`.
- The resume supplies the LinkedIn and email links. A GitHub link is omitted until the correct profile is provided.
- Contact links open the visitor's email application. No contact data is collected or stored.
- Production SEO settings use `https://www.jilpatel.site` from `src/data/site.ts`. The static export includes `robots.txt`, a sitemap of the homepage and project pages, and a canonical URL for each page. The homepage includes Person and WebSite JSON-LD.
- The sharing image is `public/social-preview.png`; its editable source is `public/social-preview.svg`.
- After deploying SEO updates, verify the domain in Google Search Console, submit `https://www.jilpatel.site/sitemap.xml`, and request homepage indexing. Configure the non-www redirect in Vercel.

The original resume and Word document remain in the parent folder. No hosting account or deployment is required for local development.

## Verification in this workspace

- TypeScript validation and the production static export pass.
- The homepage and all five project routes passed browser checks at 320, 390, 768, and 1440 pixels, with no horizontal overflow or browser errors. All project previews loaded.
- Project navigation, the return-to-projects link, and the unknown-project 404 response passed.
- Certification previews, the AWS PDF, and logo-strip controls were checked in Chrome against the local Next.js server.
- Browser scripts and review screenshots are stored in the ignored `.verification/` directory.
- The installed Next.js version reports a security upgrade recommendation; address that before publishing.
