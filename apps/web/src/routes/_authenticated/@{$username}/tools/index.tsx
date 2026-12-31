import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { ErrorFallback } from "@/components/error-fallback";

import { UserTools } from "./-components/user-tools";
import { userToolsQueryOptions } from "./-queries/user-tools";

export const Route = createFileRoute("/_authenticated/@{$username}/tools/")({
  component: RouteComponent,
  head: ({ params }) => ({
    meta: [
      { title: "Tools • Grepedia" },
      {
        content: `Browse tools associated with @${params.username}, including added, upvoted and downvoted tools.`,
        name: "description",
      },
    ],
  }),
  loader: ({ context }) => {
    context.queryClient.prefetchQuery(
      userToolsQueryOptions({ userId: context.userId }),
    );
  },
});

function RouteComponent() {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          FallbackComponent={({ resetErrorBoundary }) => (
            <ErrorFallback
              description="Something unexpected happened, so we couldn't load your tools. Click the button below to try again."
              onRetry={resetErrorBoundary}
            />
          )}
          onReset={reset}
        >
          <Suspense>
            <UserTools />
          </Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}
