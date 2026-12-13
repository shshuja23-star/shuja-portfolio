# Shuja Ur Rehman - Portfolio

A 3D scroll portfolio built with React, Three.js (React Three Fiber), GSAP ScrollTrigger, Lenis and Tailwind CSS v4.

## Run

```bash
npm install
npm run dev      # development
npm run build    # production build in dist/
npm run preview  # preview the build
```

## Make it yours

Everything editable is in `src/data/content.ts`: email, links, about text, skills and the project list.
Entries marked `sample: true` are placeholders; replace them with real projects.
Add a screenshot to `public/projects/` and set `image: "/projects/name.webp"` to show it on the 3D card.

## Notes

- Visitors with reduced-motion, data-saver or no WebGL get a lightweight simple view automatically.
  Anyone can switch views from the footer. Add `?static` or `?3d` to the URL to force a mode.
- The contact form opens the visitor's email app. Set `formEndpoint` (Formspree etc.) in `content.ts` to send directly.
- The previous static version is kept in `_backup-basic-v1/`.
