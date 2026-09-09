import { shopCopy } from "@/data/shop";
import type { Category } from "@/data/types";
import { cn } from "@/lib/utils";

export type CategoryFilterProps = {
  categories: readonly Category[];
  value: string | null;
  onChange: (category: string | null) => void;
};

export function CategoryFilter({
  categories,
  value,
  onChange,
}: CategoryFilterProps) {
  return (
    <div
      role="radiogroup"
      aria-label={shopCopy.categoryNavLabel}
      className="flex gap-2 overflow-x-auto overscroll-x-contain pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <CategoryChip
        selected={value == null}
        onSelect={() => onChange(null)}
      >
        {shopCopy.allCategories}
      </CategoryChip>
      {categories.map((category) => (
        <CategoryChip
          key={category.slug}
          selected={value === category.slug}
          onSelect={() => onChange(category.slug)}
        >
          {category.name}
        </CategoryChip>
      ))}
    </div>
  );
}

function CategoryChip({
  selected,
  onSelect,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "inline-flex h-11 shrink-0 items-center rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors",
        "focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
        selected
          ? "border-navy bg-navy text-white"
          : "border-border bg-background text-foreground hover:bg-muted",
      )}
    >
      {children}
    </button>
  );
}
