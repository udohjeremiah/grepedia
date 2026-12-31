import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/page-header";

import { SignUpForm } from "./-components/sign-up-form";

export const Route = createFileRoute("/_auth/signup/")({
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: "Create Account • Grepedia" },
      {
        content:
          "Create your Grepedia account to contribute tools, share feedback, and build your public profile.",
        name: "description",
      },
    ],
  }),
});

function RouteComponent() {
  return (
    <>
      <PageHeader
        description="Create your Grepedia account to contribute tools, share feedback, and build your public profile."
        title="Create Account"
      />
      <main className="w-full max-w-sm">
        <SignUpForm />
      </main>
    </>
  );
}
