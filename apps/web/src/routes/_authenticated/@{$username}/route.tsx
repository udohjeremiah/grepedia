import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import {
  BookmarkIcon,
  ListChecksIcon,
  MonitorIcon,
  ScaleIcon,
  ShieldIcon,
  UserIcon,
  WrenchIcon,
} from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { getSession } from "@/utils/get-session";

import { NavItem } from "./-components/nav-item";

const baseNavItems = [
  {
    icon: UserIcon,
    label: "Profile",
    link: "/@{$username}",
    value: "profile",
  },
  {
    icon: WrenchIcon,
    label: "Tools",
    link: "/@{$username}/tools",
    value: "tools",
  },
  {
    icon: BookmarkIcon,
    label: "Bookmarks",
    link: "/@{$username}/bookmarks",
    value: "bookmarks",
  },
  {
    icon: ListChecksIcon,
    label: "Lists",
    link: "/@{$username}/lists",
    value: "lists",
  },
  {
    icon: MonitorIcon,
    label: "Sessions",
    link: "/@{$username}/sessions",
    value: "sessions",
  },
  {
    icon: ShieldIcon,
    label: "Security",
    link: "/@{$username}/security",
    value: "security",
  },
] as const;

const moderationNavItem = {
  icon: ScaleIcon,
  label: "Moderation",
  link: "/@{$username}/moderation",
  value: "moderation",
} as const;

export type Nav = (typeof baseNavItems)[number] | typeof moderationNavItem;

const pageMeta: Record<string, { description: string; title: string }> = {
  bookmarks: {
    description: "View your bookmarked tools.",
    title: "Bookmarks",
  },
  lists: {
    description: "Manage curated lists created by you.",
    title: "Lists",
  },
  moderation: {
    description:
      "Manage role progression, moderation queue, and flagged activity on Grepedia.",
    title: "Moderation",
  },
  security: {
    description: "Manage password, email, and account security settings.",
    title: "Security",
  },
  sessions: {
    description: "Devices currently signed into your account.",
    title: "Active Sessions",
  },
  tools: {
    description: "Browse tools associated with your account.",
    title: "Tools",
  },
};

export const Route = createFileRoute("/_authenticated/@{$username}")({
  component: LayoutComponent,
  loader: async () => {
    const session = await getSession();
    const role = session?.user.role;
    const canModerate = role === "moderator";

    return { canModerate };
  },
  // eslint-disable-next-line perfectionist/sort-objects
  head: ({ params }) => ({
    meta: [
      { title: `@${params.username} • Grepedia` },
      {
        content: `View @${params.username}'s profile, tools, bookmarks, sessions, and account settings on Grepedia.`,
        name: "description",
      },
    ],
  }),
});

function LayoutComponent() {
  const { canModerate } = Route.useLoaderData();
  const pathname = useLocation({ select: (l) => l.pathname });

  const navItems = canModerate
    ? [...baseNavItems, moderationNavItem]
    : baseNavItems;

  const segments = pathname.split("/").filter(Boolean);
  const segment = segments.at(-1) ?? "";
  const meta = pageMeta[segment] ?? {
    description: "View your profile and contribution summary.",
    title: "Profile",
  };

  return (
    <div className="flex flex-1 flex-col gap-(--padding-y)">
      <PageHeader description={meta.description} title={meta.title} />
      <nav>
        <ul className="no-scrollbar flex gap-1 overflow-x-auto border-b pb-2">
          {navItems.map((item) => {
            return (
              <li key={item.value}>
                <NavItem {...item} />
              </li>
            );
          })}
        </ul>
      </nav>
      <Outlet />
    </div>
  );
}
