import { shopCopy, shopSortOptions } from "@/data/shop";
import type { ShopSort } from "@/lib/productFilters";
import { cn } from "@/lib/utils";

type SortOption = {
  value: ShopSort;
  label: string;
};

export type ShopToolbarProps = {
  resultLabel: string;
  sort: ShopSort;
  onSortChange: (sort: ShopSort) => void;
  sortId?: string;
  options?: readonly SortOption[];
};

export function ShopToolbar({
  resultLabel,
  sort,
  onSortChange,
  sortId = "shop-sort",
  options = shopSortOptions,
}: ShopToolbarProps) {
  return (
    <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {resultLabel}
      </p>
      <div className="hidden items-center gap-2 lg:flex">
        <label htmlFor={sortId} className="text-sm text-muted-foreground">
          {shopCopy.sortLabel}:
        </label>
        <SortSelect
          id={sortId}
          value={sort}
          onChange={onSortChange}
          options={options}
        />
      </div>
    </div>
  );
}

export function MobileSortSelect({
  sort,
  onSortChange,
  sortId = "shop-sort-mobile",
  options = shopSortOptions,
}: {
  sort: ShopSort;
  onSortChange: (sort: ShopSort) => void;
  sortId?: string;
  options?: readonly SortOption[];
}) {
  return (
    <div className="min-w-0 flex-1 lg:hidden">
      <label htmlFor={sortId} className="sr-only">
        {shopCopy.sortLabel}
      </label>
      <SortSelect
        id={sortId}
        value={sort}
        onChange={onSortChange}
        options={options}
        className="w-full"
      />
    </div>
  );
}

function SortSelect({
  id,
  value,
  onChange,
  options,
  className,
}: {
  id: string;
  value: ShopSort;
  onChange: (sort: ShopSort) => void;
  options: readonly SortOption[];
  className?: string;
}) {
  return (
    <select
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value as ShopSort)}
      className={cn(
        "h-11 rounded-md border border-border bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
