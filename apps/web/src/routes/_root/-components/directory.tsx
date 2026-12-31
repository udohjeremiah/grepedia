import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { getToolsDirectoryOverview } from "@/services/tools/get-tools-directory-overview";

import { Search } from "./search";

export function Directory() {
  const { data } = useSuspenseQuery({
    queryFn: getToolsDirectoryOverview,
    queryKey: ["tools", "directory", "overview"],
    select: (data) => data.data,
  });

  const [search, setSearch] = useState("");

  const { categories, toolsByCategory } = useMemo(() => {
    const query = search.toLowerCase().trim();

    const filtered = query
      ? data.tools.filter(
          (t) =>
            t.name.toLowerCase().includes(query) ||
            t.shortDescription.toLowerCase().includes(query),
        )
      : data.tools;

    const catMap = new Map<string, Array<(typeof filtered)[number]>>();
    for (const tool of filtered) {
      for (const cat of tool.categories) {
        const existing = catMap.get(cat);
        if (existing) {
          existing.push(tool);
        } else {
          catMap.set(cat, [tool]);
        }
      }
    }

    const categories = [...catMap.keys()].toSorted();

    return { categories, toolsByCategory: catMap };
  }, [data, search]);

  return (
    <main className="flex flex-1 flex-col gap-(--padding-y)">
      <Search onChange={setSearch} value={search} />
      {categories.length === 0 ? (
        <p className="border py-16 text-center text-sm text-muted-foreground">
          No tools match your search.
        </p>
      ) : (
        <div
          className="grid w-full grid-cols-[repeat(auto-fit,minmax(11.5rem,1fr))]"
          style={{
            gap: "calc(var(--padding-y) * 2) calc(var(--padding-x) * 2)",
          }}
        >
          {categories.map((category) => {
            const tools = toolsByCategory.get(category)!;

            return (
              <div className="relative flex flex-col" key={category}>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -z-1 bg-background outline"
                  style={{
                    inset:
                      "calc(-1 * var(--padding-y) + 1px) calc(-1 * var(--padding-x)) calc(-1 * var(--padding-y))",
                    outline:
                      "1px solid color-mix(in srgb, var(--foreground) 8%, var(--background))",
                  }}
                />
                <h2 className="mb-4 flex items-baseline justify-between gap-4 font-medium">
                  <span className="truncate" title={category}>
                    {category}
                  </span>
                  <span className="shrink-0 font-mono font-normal text-muted-foreground/40">
                    [{tools.length}]
                  </span>
                </h2>
                {tools.map((tool) => (
                  <Link
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground hover:underline"
                    key={tool._id}
                    params={{ slug: tool.slug }}
                    to="/tools/@{$slug}"
                  >
                    <img
                      alt={tool.name}
                      className="size-4 shrink-0 rounded-sm"
                      src={`https://www.google.com/s2/favicons?domain=${tool.officialUrl}&sz=16`}
                    />
                    {tool.name}
                  </Link>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
