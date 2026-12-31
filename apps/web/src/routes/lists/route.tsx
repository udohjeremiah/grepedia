import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/lists")({
  component: LayoutComponent,
});

function LayoutComponent() {
  return <Outlet />;
}
