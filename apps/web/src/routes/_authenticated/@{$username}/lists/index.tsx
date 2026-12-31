import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { ErrorFallback } from "@/components/error-fallback";
import { listsQueryOptions } from "@/routes/lists/-queries/lists";

import { UserLists } from "./-components/user-lists";

export const Route = createFileRoute("/_authenticated/@{$username}/lists/")({
  component: RouteComponent,
  head: ({ params }) => ({
    meta: [
      { title: "Lists • Grepedia" },
      {
        content: `Manage curated lists created by @${params.username} on Grepedia.`,
        name: "description",
      },
    ],
  }),
  loader: ({ context }) => {
    context.queryClient.prefetchInfiniteQuery(
      listsQueryOptions({ createdBy: context.userId }),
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
              description="Something unexpected happened, so we couldn't load your lists. Click the button below to try again."
              onRetry={resetErrorBoundary}
            />
          )}
          onReset={reset}
        >
          <Suspense>
            <UserLists />
          </Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}
