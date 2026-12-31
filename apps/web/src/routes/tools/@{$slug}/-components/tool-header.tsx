import { Link, useParams } from "@tanstack/react-router";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Separator } from "@workspace/ui/components/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@workspace/ui/components/tooltip";
import { cn } from "@workspace/ui/lib/cn";
import {
  BookmarkIcon,
  CheckIcon,
  FlagIcon,
  Share2Icon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from "lucide-react";

import { BadgeIcon } from "@/components/badge-icon";
import { GitHubLink } from "@/components/github-link";
import { UserProfile } from "@/components/user-profile";
import { categoryVariants } from "@/constants/category";
import { auth } from "@/hooks/auth";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { getInitials } from "@/utils/get-initials";

import { useTool } from "../-queries/tool";
import { useToolSetReaction } from "../-queries/tool-set-reaction";
import { useToolToggleBookmark } from "../-queries/tool-toggle-bookmark";

type Tool = ReturnType<typeof useTool>["data"];

const statusConfig: Record<
  Tool["status"],
  {
    label: "Archived" | "Flagged" | "Pending" | "Published";
    variant: "default" | "destructive" | "warning";
  }
> = {
  archived: {
    label: "Archived",
    variant: "warning",
  },
  flagged: {
    label: "Flagged",
    variant: "destructive",
  },
  pending: {
    label: "Pending",
    variant: "warning",
  },
  published: {
    label: "Published",
    variant: "default",
  },
};

const tiers: { color: string; label: string; minScore: number }[] = [
  {
    color: "text-violet-500",
    label: "Elite · 250+ score",
    minScore: 250,
  },
  {
    color: "text-indigo-500",
    label: "Established · 100-249 score",
    minScore: 100,
  },
  {
    color: "text-blue-500",
    label: "Trending · 50-99 score",
    minScore: 50,
  },
  {
    color: "text-green-500",
    label: "Notable · 10-49 score",
    minScore: 10,
  },
  {
    color: "text-yellow-500",
    label: "Rising · 1-9 score",
    minScore: 1,
  },
  {
    color: "text-muted-foreground",
    label: "Live · Just getting started",
    minScore: 0,
  },
  {
    color: "text-red-500",
    label: "Controversial · Negative score",
    minScore: -Infinity,
  },
];

export function ToolHeader() {
  const { slug } = useParams({ from: "/tools/@{$slug}" });

  const { user } = auth.useSession();

  const { data: tool } = useTool({ slug });
  const { isPending: isSettingToolReaction, mutate: setToolReaction } =
    useToolSetReaction(slug, user?.id);
  const { isPending: isTogglingBookmark, mutate: toggleToolBookmark } =
    useToolToggleBookmark(slug, user?.id);

  const { copied, copyToClipboard } = useCopyToClipboard();

  const handleToggleBookmark = () => {
    if (!user) return globalThis.location.assign("/signin");
    toggleToolBookmark();
  };

  const handleSetToolReaction = (value: -1 | 1) => {
    if (!user) return globalThis.location.assign("/signin");
    setToolReaction({ value });
  };

  const status = statusConfig[tool.status];
  const score = tool.stats.upvotes - tool.stats.downvotes;
  const tier = tiers.find(({ minScore }) => score >= minScore)!;

  const hasBookmarked = tool.relations.bookmarked;
  const hasDownvoted = tool.relations.downvoted;
  const hasUpvoted = tool.relations.upvoted;

  return (
    <header className="flex flex-col gap-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
        <div className="flex min-w-0 flex-1 items-start gap-4">
          <Link params={{ slug }} to="/tools/@{$slug}">
            <Avatar className="size-20 shrink-0 rounded-[22%] after:border-none sm:size-24">
              <AvatarImage
                alt={tool.name}
                className="rounded-[22%]"
                src={`https://www.google.com/s2/favicons?domain=${tool.officialUrl}&sz=128`}
              />
              <AvatarFallback className="rounded-[22%] text-2xl">
                {getInitials(tool.name)}
              </AvatarFallback>
            </Avatar>
          </Link>
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">
                {tool.name}
              </h1>
              {tool.status === "published" ? (
                <Tooltip>
                  <TooltipTrigger>
                    <BadgeIcon
                      aria-label="Tier"
                      className={cn("size-6", tier.color)}
                    />
                  </TooltipTrigger>
                  <TooltipContent>{tier.label}</TooltipContent>
                </Tooltip>
              ) : (
                <Badge variant={status.variant}>{status.label}</Badge>
              )}
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {tool.shortDescription}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {tool.categories.map((category, index) => (
                <Badge key={category} variant={categoryVariants[index]}>
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <UserProfile />
          <GitHubLink />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4 border px-4 py-3">
        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                disabled={isTogglingBookmark}
                onClick={handleToggleBookmark}
                size="icon-sm"
                variant="outline"
              >
                <BookmarkIcon className={cn(hasBookmarked && "fill-primary")} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {hasBookmarked ? "Bookmarked" : "Bookmark"}
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={async () =>
                  await copyToClipboard(globalThis.location.href)
                }
                size="icon-sm"
                variant="outline"
              >
                {copied ? (
                  <CheckIcon className="text-primary" />
                ) : (
                  <Share2Icon />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {copied ? "Link copied!" : "Copy link"}
            </TooltipContent>
          </Tooltip>
        </div>
        <Separator orientation="vertical" />
        <div className="flex items-center gap-1">
          <Button
            className={cn(
              "gap-1.5 px-2 text-muted-foreground",
              hasUpvoted && "text-info",
            )}
            disabled={isSettingToolReaction}
            onClick={() => handleSetToolReaction(1)}
            size="sm"
            variant="ghost"
          >
            <ThumbsUpIcon
              className={cn("size-3.5", hasUpvoted && "fill-current")}
            />
            <span className="text-xs font-semibold">{tool.stats.upvotes}</span>
          </Button>
          <Button
            className={cn(
              "gap-1.5 px-2 text-muted-foreground",
              hasDownvoted && "text-destructive",
            )}
            disabled={isSettingToolReaction}
            onClick={() => handleSetToolReaction(-1)}
            size="sm"
            variant="ghost"
          >
            <ThumbsDownIcon
              className={cn("size-3.5", hasDownvoted && "fill-current")}
            />
            <span className="text-xs font-semibold">
              {tool.stats.downvotes}
            </span>
          </Button>
        </div>
        <Separator orientation="vertical" />
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-muted-foreground">Score</span>
          <span
            className={cn(
              "text-sm font-semibold text-muted-foreground",
              score > 0 && "text-primary",
              score < 0 && "text-destructive",
            )}
          >
            {score}
          </span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button
            asChild
            className="gap-1.5 px-2"
            size="sm"
            variant="destructive"
          >
            <a
              href="https://github.com/udohjeremiah/grepedia/issues/new/choose"
              rel="noreferrer"
              target="_blank"
            >
              <FlagIcon className="size-3.5" />
              <span className="text-xs">Report</span>
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
