import type { ReactNode } from "react";

import { useParams } from "@tanstack/react-router";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Separator } from "@workspace/ui/components/separator";
import { format } from "date-fns";
import {
  ClockIcon,
  ExternalLinkIcon,
  FolderOpenIcon,
  GlobeIcon,
  type LucideIcon,
  TagIcon,
  UserCircleIcon,
} from "lucide-react";

import { categoryVariants } from "@/constants/category";
import { getInitials } from "@/utils/get-initials";

import { useTool } from "../-queries/tool";

export function ToolSidebar() {
  const { slug } = useParams({ from: "/tools/@{$slug}" });

  const { data: tool } = useTool({ slug });

  return (
    <aside>
      <div className="flex flex-col overflow-hidden border">
        <div className="border-b px-6 py-4">
          <h2 className="text-sm font-semibold tracking-wide uppercase">
            Information
          </h2>
        </div>
        <div className="flex flex-col px-6 py-4">
          <Section icon={FolderOpenIcon} label="Categories">
            <div className="flex flex-wrap gap-1.5">
              {tool.categories.map((category, index) => (
                <Badge key={category} variant={categoryVariants[index]}>
                  {category}
                </Badge>
              ))}
            </div>
          </Section>
          <Section icon={TagIcon} label="Tags">
            <div className="flex flex-wrap gap-1.5">
              {tool.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </Section>
          <Section icon={UserCircleIcon} label="Added by">
            <span className="min-w-0 truncate text-sm">@{tool.addedBy}</span>
          </Section>
          <Section icon={ClockIcon} label="Added">
            <span className="text-sm">
              {format(new Date(tool.addedAt), "MMM d, yyyy")}
            </span>
          </Section>
          {tool.releasedAt && (
            <Section icon={GlobeIcon} label="Released">
              <span className="text-sm">
                {format(new Date(tool.releasedAt), "MMM d, yyyy")}
              </span>
            </Section>
          )}
        </div>
        {tool.externalUrls && tool.externalUrls.length > 0 && (
          <>
            <Separator />
            <div className="flex flex-col gap-1.5 px-6 py-4">
              <Section icon={ExternalLinkIcon} label="Links">
                <div className="flex flex-col gap-1.5">
                  {tool.externalUrls.map((externalUrl) => (
                    <Button
                      asChild
                      className="gap-2.5"
                      key={externalUrl}
                      variant="outline"
                    >
                      <a href={externalUrl} rel="noreferrer" target="_blank">
                        <Avatar className="after:border-none" size="sm">
                          <AvatarImage
                            alt={externalUrl}
                            className="rounded-none"
                            src={`https://www.google.com/s2/favicons?domain=${externalUrl}&sz=64`}
                          />
                          <AvatarFallback className="rounded-none text-base">
                            {getInitials(new URL(externalUrl).hostname)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="flex-1 truncate">
                          {new URL(externalUrl).hostname}
                        </span>
                      </a>
                    </Button>
                  ))}
                </div>
              </Section>
            </div>
          </>
        )}
        <Separator />
        <div className="px-6 py-4">
          <Button
            asChild
            className="gap-2 bg-primary/5 text-primary hover:bg-primary/10"
            variant="outline"
          >
            <a href={tool.officialUrl} rel="noreferrer" target="_blank">
              <GlobeIcon className="size-4" />
              <span className="flex-1 truncate">{tool.officialUrl}</span>
              <ExternalLinkIcon className="size-3" />
            </a>
          </Button>
        </div>
      </div>
    </aside>
  );
}

function Section({
  children,
  icon: Icon,
  label,
}: {
  children: ReactNode;
  icon: LucideIcon;
  label: string;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-2 py-3">
      <h3 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
        <Icon className="size-3.5 shrink-0" />
        {label}
      </h3>
      {children}
    </div>
  );
}
