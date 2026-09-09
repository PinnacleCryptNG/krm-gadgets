import { shopCopy, shopSortOptions } from "@/data/shop";
import type { ShopSort } from "@/lib/productFilters";
import { cn } from "@/lib/utils";

export type ShopToolbarProps = {
  resultLabel: string;
  sort: ShopSort;
  onSortChange: (sort: ShopSort) => void;
};

export function ShopToolbar({
  resultLabel,
  sort,
  onSortChange,
}: ShopToolbarProps) {
  return (
    <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {resultLabel}
      </p>
      <div className="hidden items-center gap-2 lg:flex">
        <label htmlFor="shop-sort" className="text-sm text-muted-foreground">
          {shopCopy.sortLabel}:
        </label>
        <SortSelect id="shop-sort" value={sort} onChange={onSortChange} />
      </div>
    </div>
  );
}

export function MobileSortSelect({
  sort,
  onSortChange,
}: {
  sort: ShopSort;
  onSortChange: (sort: ShopSort) => void;
}) {
  return (
    <div className="min-w-0 flex-1 lg:hidden">
      <label htmlFor="shop-sort-mobile" className="sr-only">
        {shopCopy.sortLabel}
      </label>
      <SortSelect
        id="shop-sort-mobile"
        value={sort}
        onChange={onSortChange}
        className="w-full"
      />
    </div>
  );
}

function SortSelect({
  id,
  value,
  onChange,
  className,
}: {
  id: string;
  value: ShopSort;
  onChange: (sort: ShopSort) => void;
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
      {shopSortOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
