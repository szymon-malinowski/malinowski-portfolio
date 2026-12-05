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
- TanStack Router with file-based routing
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

Routes use TanStack Router's file-based setup. The root route lives at `src/routes/__root.tsx`, the home route at `src/routes/index.tsx`, and the generated route tree at `src/routeTree.gen.ts`. Vite owns the browser entry in `src/main.tsx`, while `src/router.tsx` creates the router.

Global styles are imported by the root route and the app is mounted into the `#root` element in `index.html`.

## Contact

The Contact and Get in touch links open a new email addressed to `szymon.malinowski@gmx.de`. There is no contact form or database integration.

## Testing

Run the Jest test suite:

```bash
npm test
```

Start the production preview after building:

```bash
npm run build
npm start
```

## Validation

Run the production build and linter before handoff:

```bash
npm run build
npm run lint
```
