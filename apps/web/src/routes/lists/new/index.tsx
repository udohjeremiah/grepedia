import { createFileRoute, redirect } from "@tanstack/react-router";

import { PageHeader } from "@/components/page-header";
import { getSession } from "@/utils/get-session";

import { SaveListForm } from "../-components/save-list-form";

export const Route = createFileRoute("/lists/new/")({
  beforeLoad: async () => {
    const session = await getSession();
    if (!session) throw redirect({ replace: true, to: "/signin" });
  },
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: "Create Curated List • Grepedia" },
      {
        content: "Create a curated list of Grepedia tools.",
        name: "description",
      },
    ],
  }),
});

function RouteComponent() {
  return (
    <main className="flex flex-1 p-4 sm:px-8 md:px-16">
      <div className="flex size-full flex-col gap-6">
        <PageHeader
          description="Drafts are private. Published lists are public and locked from edits."
          title="Create curated list"
        />
        <SaveListForm />
      </div>
    </main>
  );
}
