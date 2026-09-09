import Link from "next/link";
import {
  Gamepad2,
  Headphones,
  Laptop,
  Smartphone,
  Tablet,
  Usb,
  Watch,
} from "lucide-react";

import type { Category, CategoryIcon } from "@/data/types";
import { cn } from "@/lib/utils";

const icons: Record<CategoryIcon, typeof Smartphone> = {
  smartphone: Smartphone,
  laptop: Laptop,
  tablet: Tablet,
  headphones: Headphones,
  watch: Watch,
  cable: Usb,
  gamepad: Gamepad2,
};

export type CategoryCardProps = {
  category: Category;
  className?: string;
  layout?: "row" | "tile";
};

export function CategoryCard({
  category,
  className,
  layout = "tile",
}: CategoryCardProps) {
  const Icon = icons[category.icon];

  if (layout === "tile") {
    return (
      <Link
        href={category.href}
        className={cn(
          "group flex min-h-[6.5rem] min-w-0 flex-col gap-3 rounded-lg border border-border bg-card p-3 shadow-card transition-colors hover:border-primary/35 hover:bg-accent sm:min-h-[7.25rem] sm:p-4",
          className,
        )}
      >
        <span className="flex size-10 items-center justify-center rounded-md bg-surface text-primary sm:size-11">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="font-heading block text-sm font-semibold sm:text-base">
            {category.name}
          </span>
          <span className="mt-0.5 block truncate text-xs text-muted-foreground sm:text-sm">
            {category.label}
          </span>
        </span>
      </Link>
    );
  }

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
          {category.label}
        </span>
      </span>
    </Link>
  );
}
