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
- TanStack Start with file-based routing
- Tailwind CSS
- DaisyUI
- Jest and React Testing Library

## Development

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

## Routing

Routes use TanStack Router's file-based setup. The root layout lives at `src/routes/__root.tsx`, the home route at `src/routes/index.tsx`, and the generated route tree at `src/routeTree.gen.ts`. The Vite plugin keeps the generated route tree synchronized during development.

## Supabase

The home route loads records from the Supabase `todos` table through `src/utils/supabase.ts`. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_KEY` before starting the app. These values are also required in Vercel Environment Variables.

## Contact form

The contact form is located in the Contact section. “Get in touch” scrolls to it, and submitting the form inserts the name, email, and message into Supabase. Run [`contact_messages.sql`](contact_messages.sql) in the Supabase SQL Editor once before using the form.

## Testing

Run the Jest test suite:

```bash
npm test
```

## Validation

Run the production build and linter before handoff:

```bash
npm run build
npm run lint
```
