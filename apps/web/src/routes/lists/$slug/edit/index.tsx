import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";

import { PageHeader } from "@/components/page-header";

import { EditList } from "./-components/edit-list";

export const Route = createFileRoute("/lists/$slug/edit/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <PageHeader title="Edit List" />
      <Suspense>
        <EditList />
      </Suspense>
    </>
  );
}
