import { createRootRoute, Outlet } from "@tanstack/react-router";
import "../index.css";

function RootLayout() {
  return <Outlet />;
}

export const Route = createRootRoute({
  component: RootLayout,
});
