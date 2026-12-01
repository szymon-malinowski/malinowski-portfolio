# Malinowski Portfolio

Personal portfolio for Szymon Malinowski, built with React and Vite. The site presents a concise profile, experience, education, skills, contact details, and selected live projects.

## Visual direction

The interface uses a Linux Mint-inspired palette with charcoal backgrounds, gray surfaces, Mint green accents, high-contrast text, and restrained typography. It is mobile-first, responsive, and accessible.

## Live projects

- [Visit Poland](https://visit-poland.vercel.app/)
- [Web Snake](https://web-snake-delta.vercel.app/)

## Tech stack

- React
- TypeScript
- Vite
- TanStack Router
- `@tanstack/router-plugin` with file-based routing
- Tailwind CSS
- DaisyUI

## Development

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

## Routing

Routes use TanStack Router's file-based setup. The root layout lives at `src/routes/__root.tsx`, the home route at `src/routes/index.tsx`, and the generated route tree at `src/routeTree.gen.ts`. The Vite plugin keeps the generated route tree synchronized during development.

## Supabase


## Validation

Run the production build and linter before handoff:

```bash
npm run build
npm run lint
```
The home route loads records from the Supabase `todos` table through `src/utils/supabase.ts`. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_KEY` before starting the app. For Vercel, add the same variables in the project’s Environment Variables settings.
