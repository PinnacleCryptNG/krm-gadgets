import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type SearchBarProps = {
  id?: string;
  className?: string;
  placeholder?: string;
};

export function SearchBar({
  id = "site-search",
  className,
  placeholder = "Search phones, laptops, audio…",
}: SearchBarProps) {
  return (
    <form
      role="search"
      action="/"
      method="get"
      className={cn("relative w-full min-w-0", className)}
    >
      <label htmlFor={id} className="sr-only">
        Search products
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        id={id}
        name="q"
        type="search"
        placeholder={placeholder}
        autoComplete="off"
        className="h-11 rounded-md border-border bg-surface pr-3 pl-10 text-base md:text-sm"
      />
    </form>
  );
}
