# Tanaka Makaya, portfolio

Next.js (App Router), TypeScript and Tailwind CSS v4. Fonts are self-hosted through Fontsource, so there are no runtime font requests.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit your content

Everything on the site lives in `src/content.ts`: your details, projects, skills, and optional experience and education sections. Components never need to change for content edits.

- **CV link:** put a PDF in `public/` (for example `public/Tanaka-Makaya-CV.pdf`), then set `cvUrl: "/Tanaka-Makaya-CV.pdf"`. The button appears in the hero and the contact section.
- **Experience and education:** add entries to the `experience` and `education` arrays. The section stays hidden while they are empty.
- **Project images:** add files to `public/projects/` and point `image.src` at them. Keep real width and height values.
- **Add a project case study:** add an entry to `featured`. The page `/projects/<slug>` is generated automatically.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose Add New Project, import the repository, and deploy. No settings need changing.
3. Add your domain under Project Settings, then Domains.
4. Set `NEXT_PUBLIC_SITE_URL` (for example `https://tanakamakaya.dev`) so share cards, the sitemap and canonical URLs use your real address.

## Design notes

Colours come from South African freeway signage: gantry green, sign white, road-marking yellow and asphalt grey. Headlines use Barlow Condensed and body text uses Barlow. The only automatic motion is the hero sign border drawing once on load, and it switches off for people who prefer reduced motion.
