import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { ErrorFallback } from "@/components/error-fallback";

import { UserBookmarks } from "./-components/user-bookmarks";
import { userBookmarksQueryOptions } from "./-queries/user-bookmarks";

export const Route = createFileRoute("/_authenticated/@{$username}/bookmarks/")(
  {
    component: RouteComponent,
    head: ({ params }) => ({
      meta: [
        { title: "Bookmarks • Grepedia" },
        {
          content: `View bookmarked tools saved by @${params.username} on Grepedia.`,
          name: "description",
        },
      ],
    }),
    loader: ({ context }) => {
      context.queryClient.prefetchInfiniteQuery(
        userBookmarksQueryOptions({ userId: context.userId }),
      );
    },
  },
);

function RouteComponent() {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          FallbackComponent={({ resetErrorBoundary }) => (
            <ErrorFallback
              description="Something unexpected happened, so we couldn't load your bookmarks. Click the button below to try again."
              onRetry={resetErrorBoundary}
            />
          )}
          onReset={reset}
        >
          <Suspense>
            <UserBookmarks />
          </Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}
