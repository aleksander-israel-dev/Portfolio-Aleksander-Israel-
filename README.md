# Aleksander Israel — Portfolio

Built with Next.js 15, Tailwind CSS v4 and shadcn/ui. Mobile first, with day and night mode.

## Run it on your computer

```bash
npm install
npm run dev
```

Open http://localhost:3000. When you save a file, the page updates by itself.

## Edit your info

**Everything you see on the site lives in one file: `src/data/portfolio.ts`.**

- Search the file for `TODO`. Those are the things I didn't know. Fill them in or delete them.
- **Links:** set `url` in the `links` list. An empty `""` hides the button.
  - Email: `"mailto:you@example.com"`
  - Phone: `"tel:+3725xxxxxxx"`
  - CV: put `cv.pdf` in the `public/` folder and write `"/cv.pdf"`
- **New project:** copy a whole `{ ... }` block in `projects`, change the `slug` (lowercase, no spaces). Its page appears at `/projects/<slug>` automatically.
- **Featured project:** `featured: true` puts it first, with a highlight.
- **New skill or language:** add a line to `skillGroups` or `languages`.

If you change the shape of the data (add a new field), update `src/data/types.ts` and the component that shows it.

## Where things are

| What | File |
| --- | --- |
| Your data | `src/data/portfolio.ts` |
| Home page (all sections) | `src/app/page.tsx` |
| Project detail page | `src/app/projects/[slug]/page.tsx` |
| Header + phone menu | `src/components/site-header.tsx` |
| Day/night switch | `src/components/theme-toggle.tsx` |
| Colors (day and night) | `src/app/globals.css` (`:root` = day, `.dark` = night) |
| shadcn components | `src/components/ui/` |

### Add more shadcn components

```bash
npx shadcn@latest add dialog tabs
```

## Put it online with Vercel (free)

1. Create a new **public** repo on GitHub and push this folder:
   ```bash
   git add .
   git commit -m "Portfolio first version"
   git branch -M main
   git remote add origin https://github.com/<your-name>/portfolio.git
   git push -u origin main
   ```
2. Go to https://vercel.com, sign in with GitHub, click **Add New → Project**, pick the repo, click **Deploy**. No settings needed.
3. You get a link like `portfolio-xyz.vercel.app`. Rename it in Project → Settings → Domains.

Every time you `git push`, Vercel rebuilds the site by itself.

## Before you send it

- [ ] No `TODO` left on the site (search `portfolio.ts`)
- [ ] All links work, including GitHub repos for each project
- [ ] Repos are public and each one has its own README
- [ ] Checked it on your phone, in day and night mode
