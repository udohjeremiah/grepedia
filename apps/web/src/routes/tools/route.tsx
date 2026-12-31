import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/tools")({
  component: LayoutComponent,
});

function LayoutComponent() {
  return <Outlet />;
}
