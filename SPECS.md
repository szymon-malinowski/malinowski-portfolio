# Malinowski Portfolio — Specifications

## Product

- Personal portfolio for Szymon Malinowski
- Browser title: `Malinowski Portfolio`
- Mobile-first, responsive, and accessible
- English-language content
- Resume information must remain factual and sourced from the supplied resume PDF

## Visual system

- Linux Mint-inspired gray-and-green palette
- Charcoal canvas and dark gray cards
- Mint green accent: `#a4d65e`
- High-contrast text and visible keyboard-focus states
- Restrained typography with a technical monospace accent

## Page structure

- Top navigation with About, Experience, Education, Projects, and Contact
- Hero with portrait, internship availability, and contact actions
- GitHub and LinkedIn links directly below the portrait
- Contact and Get in touch links open a new email addressed to Szymon
- Profile, skills, languages, and certificates
- Experience timeline
- Education list
- Projects section with verified live deployments
- Hobbies and footer

## Live projects

- Visit Poland: https://visit-poland.vercel.app/
- Web Snake: https://web-snake-delta.vercel.app/

## Technology

- Node.js
- React
- TypeScript
- Vite
- TanStack Router
- Tailwind CSS
- DaisyUI
- Vercel

## Project conventions

- Atomic components live under `src/components`
- File-based routes live under `src/routes`
- The root layout lives in `src/routes/__root.tsx`
- The generated route tree is `src/routeTree.gen.ts`
- The router is created in `src/router.tsx` from the generated route tree
- Keep the standard Vite React plugin configured in `vite.config.ts`
- Mount the app from `src/main.tsx` into the `#root` element in `index.html`
- Keep reusable SVG icons in atomic components
- Use real links for contact and social profiles
- Keep Jest tests in `tests/` and run them with `npm test`
- Do not include Supabase, Todo data loading, contact forms, or SQL schemas

## Validation

```bash
npm run build
npm run lint
```

```bash
npm test
```
