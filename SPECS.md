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
- Contact strip with email, phone, location, LinkedIn, and GitHub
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
- `@tanstack/router-plugin` with `TanStackRouterVite()`
- Tailwind CSS
- DaisyUI
- Vercel

## Project conventions

- Atomic components live under `src/components`
- File-based routes live under `src/routes`
- The root layout lives in `src/routes/__root.tsx`
- The generated route tree is `src/routeTree.gen.ts`
- The router is created in `src/router.tsx` from the generated route tree
- Keep `TanStackRouterVite()` configured in `vite.config.ts`
- Keep reusable SVG icons in atomic components
- Use real links for contact and social profiles

## Validation

```bash
npm run build
npm run lint
```
