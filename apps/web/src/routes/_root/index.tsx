import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { ErrorFallback } from "@/components/error-fallback";
import { PageHeader } from "@/components/page-header";

import { Directory } from "./-components/directory";

export const Route = createFileRoute("/_root/")({
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: "Grepedia · The Encyclopedia Of Tools" },
      {
        content:
          "Discover tools from around the world, curated and reviewed by the community.",
        name: "description",
      },
    ],
  }),
});

function RouteComponent() {
  return (
    <>
      <PageHeader
        description="Discover tools from around the world, curated and reviewed by the community."
        title="Grepedia"
      />
      <QueryErrorResetBoundary>
        {({ reset }) => (
          <ErrorBoundary
            FallbackComponent={({ resetErrorBoundary }) => (
              <ErrorFallback
                description="Something unexpected happened. Please try again."
                onRetry={resetErrorBoundary}
              />
            )}
            onReset={reset}
          >
            <Suspense>
              <Directory />
            </Suspense>
          </ErrorBoundary>
        )}
      </QueryErrorResetBoundary>
    </>
  );
}
