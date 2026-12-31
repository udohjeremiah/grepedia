import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { ErrorFallback } from "@/components/error-fallback";
import { PageHeader } from "@/components/page-header";

import { Leaderboard } from "./-components/leaderboard";
import { usersLeaderboardQueryOptions } from "./-queries/users-leaderboard";

export const Route = createFileRoute("/leaderboard/")({
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: "Leaderboard • Grepedia" },
      {
        content: "Explore the Grepedia leaderboard and see top contributors.",
        name: "description",
      },
    ],
  }),
  loader: ({ context }) => {
    context.queryClient.prefetchInfiniteQuery(usersLeaderboardQueryOptions());
  },
});

function RouteComponent() {
  return (
    <main className="flex flex-1 flex-col gap-6">
      <PageHeader
        description="Top contributors ranked by the number of tools submitted to the platform."
        title="Leaderboard"
      />
      <QueryErrorResetBoundary>
        {({ reset }) => (
          <ErrorBoundary
            FallbackComponent={({ resetErrorBoundary }) => (
              <ErrorFallback
                description="Something unexpected happened, so we couldn't load the leaderboard. Click the button below to try again."
                onRetry={resetErrorBoundary}
              />
            )}
            onReset={reset}
          >
            <Suspense>
              <Leaderboard />
            </Suspense>
          </ErrorBoundary>
        )}
      </QueryErrorResetBoundary>
      <div className="border px-4 py-3">
        <p className="text-center text-xs leading-relaxed text-muted-foreground">
          Rankings are based on all-time contributions. Only users with at least
          one contribution are listed. Refresh periodically to see the latest
          updates.
        </p>
      </div>
    </main>
  );
}
