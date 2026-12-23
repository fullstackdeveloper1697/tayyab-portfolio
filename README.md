# Muhammad Tayyab — Portfolio

Next.js 15 · React 19 · TypeScript · Tailwind CSS

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Edit your content

Everything (text, links, projects, skills, timeline) is in **`lib/data.ts`**.

- **Profile photo:** save it as `public/profile.jpg` (a tall portrait works best). Until then a placeholder shows.
- **CV download:** `public/Muhammad_Tayyab_Resume.pdf` — replace with a newer version anytime.
- **Project images:** covers are generated in `components/ProjectCover.tsx`. To use screenshots, put them in `public/projects/` and render an `<img>` there.
- **Contact form:** opens the visitor's email app (mailto). Swap `onSubmit` in `components/sections/Contact.tsx` for Formspree / Resend / an API route for server-side delivery.

## Structure

```
app/            layout, page, global styles
components/     Sidebar (fixed profile card), SideNav (right nav + clock), helpers
components/sections/  Hero, About + Experience, Work, Services, TechStack, Highlights, Contact + Footer
lib/data.ts     all content
```

## Deploy

Push to GitHub and import the repo on vercel.com — no config needed.
