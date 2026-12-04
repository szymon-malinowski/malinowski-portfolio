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
- Contact form with name, email, and message fields
- Contact form submissions stored in the Supabase `contact_messages` table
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
- TanStack Start
- TanStack Start Vite plugin
- Tailwind CSS
- DaisyUI
- Vercel

## Project conventions

- Atomic components live under `src/components`
- File-based routes live under `src/routes`
- The root layout lives in `src/routes/__root.tsx`
- The generated route tree is `src/routeTree.gen.ts`
- The router is created in `src/router.tsx` from the generated route tree
- Keep the TanStack Start Vite plugin configured in `vite.config.ts`
- Keep reusable SVG icons in atomic components
- Use real links for contact and social profiles
- Keep Jest tests in `tests/` and run them with `npm test`

## Validation

```bash
npm run build
npm run lint
```

```bash
npm test
```
