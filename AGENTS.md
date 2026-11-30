# Portfolio implementation notes

- Use a mobile-first, responsive, and accessible approach.
- Use an atomic component pattern under `src/components`, and keep routes in `src/routes`.
- Keep all portfolio copy in English.
- Preserve factual resume details from `notes/Szymon_Malinowski_FlowCV_Resume_2026-06-19.pdf`; do not invent employers, dates, qualifications, or experience.
- My Linkedin: `https://www.linkedin.com/in/szymon-malinowski-89605b382/`
- My GitHub: `https://github.com/szymon-malinowski`
- Use the existing React + Vite setup with TanStack Router, Tailwind CSS, and DaisyUI.
- Implement TanStack Router fully with a file-based route tree, a root route/layout at `src/routes/__root.tsx`, generated `src/routeTree.gen.ts`, and `TanStackRouterVite()` in `vite.config.ts`.
- Keep the browser/page title as `Malinowski Portfolio`.
- Keep the Linux Mint-inspired visual direction: charcoal backgrounds, gray surfaces, Mint green accents (`#a4d65e`), high contrast, and restrained typography.
- Keep the portrait near the top of the page, with real links to GitHub, LinkedIn, email, and phone contact.
- Keep the Projects section linked from the navbar and preserve verified live project links:
  - `https://visit-poland.vercel.app/`
  - `https://web-snake-delta.vercel.app/`
- Validate changes with `npm run build` and `npm run lint` before handoff.
