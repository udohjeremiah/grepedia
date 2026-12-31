import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/page-header";

import { RequestPasswordResetForm } from "./-components/request-password-reset-form";

export const Route = createFileRoute("/_auth/request-password-reset/")({
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: "Reset Password • Grepedia" },
      {
        content:
          "Request a password reset link to regain access to your Grepedia account.",
        name: "description",
      },
    ],
  }),
});

function RouteComponent() {
  return (
    <>
      <PageHeader
        description="Request a password reset link to regain access to your Grepedia account."
        title="Reset Password"
      />
      <main className="w-full max-w-sm">
        <RequestPasswordResetForm />
      </main>
    </>
  );
}
