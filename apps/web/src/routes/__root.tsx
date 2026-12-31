import type { QueryClient } from "@tanstack/react-query";
import type { ReactNode } from "react";

import { AuthQueryProvider } from "@daveyplate/better-auth-tanstack";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";
import {
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TooltipProvider } from "@workspace/ui/components/tooltip";
import { useState } from "react";

import { DefaultError } from "@/components/default-error";
import { DefaultNotFound } from "@/components/default-not-found";
import { GlobalBanner } from "@/components/global-banner";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { ThemeProvider } from "@/providers/theme-provider";
import appCss from "@/styles/globals.css?url";
import { getTheme } from "@/utils/get-theme";

export interface MyRouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  errorComponent: DefaultError,
  head: () => ({
    links: [
      { href: appCss, rel: "stylesheet" },
      { href: "/favicon.svg", rel: "icon", type: "image/svg+xml" },
    ],
    meta: [
      { charSet: "utf8" },
      { content: "width=device-width, initial-scale=1", name: "viewport" },
      { content: "light dark", name: "color-scheme" },
      {
        title:
          "Grepedia • The Encyclopedia Of Tools Powered By Collective Wisdom",
      },
      {
        content:
          "Grepedia is the encyclopedia of tools around the world, powered by collective wisdom. Discover, compare, and contribute trusted tool knowledge.",
        name: "description",
      },
    ],
  }),
  notFoundComponent: DefaultNotFound,
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: ReactNode }) {
  const theme = getTheme();
  const [currentYear] = useState(() => new Date().getFullYear());

  return (
    <html data-theme={theme} lang="en" suppressHydrationWarning={true}>
      <head>
        <HeadContent />
      </head>
      <body>
        <AuthQueryProvider>
          <ThemeProvider>
            <TooltipProvider>
              <GlobalBanner />
              <div className="mx-auto flex min-h-svh max-w-[60rem] flex-col gap-(--padding-y) px-(--padding-x) py-(--padding-y)">
                {children}
                <footer className="flex flex-wrap items-center justify-between text-xs text-muted-foreground">
                  <div>
                    &copy; {currentYear} Created by{" "}
                    <a
                      className="transition-colors hover:text-foreground"
                      href="https://udohjeremiah.com"
                      rel="noreferrer"
                      target="_blank"
                    >
                      Udoh Jeremiah
                    </a>
                  </div>
                  <ThemeSwitcher />
                </footer>
              </div>
            </TooltipProvider>
          </ThemeProvider>
        </AuthQueryProvider>
        <TanStackDevtools
          config={{ position: "bottom-right" }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
            {
              name: "Tanstack Query",
              render: <ReactQueryDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
}
