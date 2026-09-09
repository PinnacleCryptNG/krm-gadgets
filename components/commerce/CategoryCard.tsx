import Link from "next/link";
import { ChevronRight, Headphones, Laptop, Smartphone, Watch } from "lucide-react";

import type { Category } from "@/data/types";
import { cn } from "@/lib/utils";

const icons = {
  smartphone: Smartphone,
  laptop: Laptop,
  headphones: Headphones,
  watch: Watch,
} as const;

export type CategoryCardProps = {
  category: Category;
  className?: string;
};

export function CategoryCard({ category, className }: CategoryCardProps) {
  const Icon = icons[category.icon];

  return (
    <Link
      href={category.href}
      className={cn(
        "group flex min-h-24 min-w-0 items-center gap-4 rounded-lg border border-border bg-card p-4 shadow-card transition-colors hover:border-primary/30 hover:bg-accent",
        className,
      )}
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-md bg-surface text-primary">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="font-heading block font-semibold">{category.name}</span>
        <span className="mt-0.5 block truncate text-sm text-muted-foreground">
          {category.description}
        </span>
        <span className="mt-1 block text-xs font-medium text-muted-foreground">
          {category.productCount} products
        </span>
      </span>
      <ChevronRight
        className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}
