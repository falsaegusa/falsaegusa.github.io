# Dean Albert M. Jadormeo — Portfolio

Personal portfolio site. Built with the same stack I use in production:
**Vite · React 19 · TypeScript · Tailwind CSS v4 · motion · lucide-react.**

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build

```bash
npm run typecheck  # tsc --noEmit
npm run build      # → dist/
npm run preview    # serve the production build locally
```

## Editing content

All copy lives in [`src/data.ts`](src/data.ts) — profile, links, projects,
skills and stats. No component changes needed to update text.

- **LinkedIn:** replace the placeholder URL in `profile.links.linkedin`.
- **CV:** drop your PDF at `public/dean-jadormeo-cv.pdf` (the "Download CV"
  buttons already point there).

## Deploy — GitHub Pages

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which builds and publishes to GitHub Pages. In the repo:
**Settings → Pages → Build and deployment → Source: GitHub Actions.**

Because this is a user site (`falsaegusa.github.io`), the Vite `base` is `/`.
