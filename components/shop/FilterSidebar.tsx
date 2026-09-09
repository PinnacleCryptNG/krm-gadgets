import { shopCopy } from "@/data/shop";
import type { Category, ProductCondition } from "@/data/types";
import type {
  CatalogPriceBounds,
  ShopQuery,
  StockAvailability,
} from "@/lib/productFilters";

import { FilterControls } from "@/components/shop/FilterControls";

export type FilterSidebarProps = {
  query: ShopQuery;
  onChange: (patch: Partial<ShopQuery>) => void;
  categories: readonly Category[];
  brands: readonly string[];
  conditions: readonly ProductCondition[];
  availability: readonly StockAvailability[];
  priceBounds: CatalogPriceBounds;
};

export function FilterSidebar({
  query,
  onChange,
  categories,
  brands,
  conditions,
  availability,
  priceBounds,
}: FilterSidebarProps) {
  return (
    <aside className="hidden min-w-0 lg:block">
      <div className="lg:sticky lg:top-24">
        <h2 className="font-heading text-sm font-semibold tracking-wide uppercase">
          {shopCopy.filtersHeading}
        </h2>
        <div className="mt-5">
          <FilterControls
            query={query}
            onChange={onChange}
            categories={categories}
            brands={brands}
            conditions={conditions}
            availability={availability}
            priceBounds={priceBounds}
            idPrefix="desktop"
          />
        </div>
      </div>
    </aside>
  );
}
