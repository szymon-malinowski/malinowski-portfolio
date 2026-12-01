import { createRootRoute, Outlet } from "@tanstack/react-router";

function RootLayout() {
  return <Outlet />;
}

export const Route = createRootRoute({
  component: RootLayout,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Malinowski Portfolio" },
    ],
  }),
});
