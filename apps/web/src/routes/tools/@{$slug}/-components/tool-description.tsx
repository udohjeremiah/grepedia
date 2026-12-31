import { useParams } from "@tanstack/react-router";
import { cn } from "@workspace/ui/lib/cn";
import { ChevronDownIcon, FileTextIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { MarkdownPreview } from "@/components/markdown";

import { useTool } from "../-queries/tool";

export function ToolDescription() {
  const { slug } = useParams({ from: "/tools/@{$slug}" });

  const { data: tool } = useTool({ slug });

  const [expanded, setExpanded] = useState(false);
  const isLong = useMemo(() => tool.longDescription.length > 400, [tool]);

  return (
    <section className="flex flex-col border">
      <div className="flex items-center gap-2 border-b px-6 py-4">
        <FileTextIcon className="size-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold tracking-wide uppercase">
          Description
        </h2>
      </div>
      <div className="flex flex-col gap-4 p-6">
        <MarkdownPreview
          className={cn(
            "text-sm leading-relaxed prose-p:my-3",
            isLong && !expanded && "line-clamp-[8]",
          )}
          value={tool.longDescription}
        />
        {isLong && (
          <button
            className="flex items-center gap-1 self-start text-sm font-medium text-primary transition-colors hover:underline"
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? "Show less" : "Show more"}
            <ChevronDownIcon
              className={cn(
                "size-3.5 transition-transform",
                expanded && "rotate-180",
              )}
            />
          </button>
        )}
      </div>
    </section>
  );
}
