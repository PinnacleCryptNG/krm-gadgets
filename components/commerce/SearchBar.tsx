"use client";

import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type SearchBarProps = {
  id?: string;
  className?: string;
  placeholder?: string;
  action?: string;
  name?: string;
  defaultValue?: string;
  value?: string;
  label?: string;
  onValueChange?: (value: string) => void;
};

export function SearchBar({
  id = "site-search",
  className,
  placeholder = "Search phones, laptops, audio...",
  action = "/shop",
  name = "q",
  defaultValue,
  value,
  label = "Search products",
  onValueChange,
}: SearchBarProps) {
  const controlled = value !== undefined;

  return (
    <form
      role="search"
      action={action}
      method="get"
      className={cn("relative w-full min-w-0", className)}
      onSubmit={
        controlled
          ? (event) => {
              event.preventDefault();
            }
          : undefined
      }
    >
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        id={id}
        name={name}
        type="search"
        placeholder={placeholder}
        autoComplete="off"
        defaultValue={controlled ? undefined : defaultValue}
        value={controlled ? value : undefined}
        onChange={
          onValueChange
            ? (event) => onValueChange(event.target.value)
            : undefined
        }
        className="h-11 rounded-md border-border bg-surface pr-3 pl-10 text-base md:text-sm"
      />
    </form>
  );
}

export function HeaderSearchBar({ className }: { className?: string }) {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";

  return (
    <SearchBar
      className={className}
      action="/shop"
      defaultValue={q}
      key={q}
    />
  );
}
