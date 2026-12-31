import { createFileRoute, notFound } from "@tanstack/react-router";
import { Separator } from "@workspace/ui/components/separator";

import { getSession } from "@/utils/get-session";

import { Moderation } from "./-components/moderation";

export const Route = createFileRoute(
  "/_authenticated/@{$username}/moderation/",
)({
  beforeLoad: async () => {
    const session = await getSession();
    const role = session?.user.role;

    if (!role || role !== "moderator") throw notFound();
  },
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: "Moderation • Grepedia" },
      {
        content:
          "Manage role progression, moderation queue, and flagged activity on Grepedia.",
        name: "description",
      },
    ],
  }),
});

function RouteComponent() {
  return (
    <div className="flex flex-1 flex-col gap-6 border p-6">
      <Separator />
      <Moderation />
    </div>
  );
}
