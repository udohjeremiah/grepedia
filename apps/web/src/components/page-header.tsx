import type { ReactNode } from "react";

import { GitHubLink } from "@/components/github-link";
import { UserProfile } from "@/components/user-profile";

interface PageHeaderProps {
  children?: ReactNode;
  description?: string;
  title: string;
}

export function PageHeader({ children, description, title }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-2">
      <div className="flex items-start justify-between gap-4">
        <hgroup className="space-y-1.5">
          <h1 className="text-3xl font-semibold">{title}</h1>
          {description && (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </hgroup>
        <div className="flex shrink-0 items-center gap-4">
          {children}
          <UserProfile />
          <GitHubLink />
        </div>
      </div>
    </header>
  );
}
