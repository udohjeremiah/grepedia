import { XIcon } from "lucide-react";

interface OverviewSearchProps {
  onChange: (value: string) => void;
  value: string;
}

export function Search({ onChange, value }: OverviewSearchProps) {
  return (
    <search className="sticky top-0 z-10 block w-full bg-background py-2">
      <input
        aria-label="Search tools"
        autoComplete="off"
        className="w-full rounded-md border bg-background py-2 pr-8 pl-9 text-sm placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:outline-none"
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ask anything, find anything..."
        value={value}
      />
      <button
        aria-label="Clear search"
        className="absolute top-1/2 right-2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
        onClick={() => onChange("")}
      >
        <XIcon className="size-4" />
      </button>
    </search>
  );
}
