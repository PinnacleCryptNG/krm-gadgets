"use client";

import { useMemo } from "react";

import { SearchBar } from "@/components/commerce/SearchBar";
import { CategoryFilter } from "@/components/shop/CategoryFilter";
import { EmptyState } from "@/components/shop/EmptyState";
import { FilterSidebar } from "@/components/shop/FilterSidebar";
import { MobileFilters } from "@/components/shop/MobileFilters";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { MobileSortSelect, ShopToolbar } from "@/components/shop/ShopToolbar";
import { Container } from "@/components/layout/Container";
import { shopCopy } from "@/data/shop";
import type { Category, Product } from "@/data/types";
import { useProductFilters } from "@/hooks/useProductFilters";
import {
  catalogAvailability,
  catalogBrands,
  catalogConditions,
  catalogPriceBounds,
  defaultShopQuery,
  filterAndSortProducts,
  formatResultCount,
  getShopEmptyCopy,
} from "@/lib/productFilters";

export type ShopCatalogProps = {
  products: Product[];
  categories: Category[];
};

export function ShopCatalog({ products, categories }: ShopCatalogProps) {
  const { query, setQuery, clearQuery } = useProductFilters(categories);

  const results = useMemo(
    () => filterAndSortProducts(products, query, categories),
    [products, query, categories],
  );

  const brands = useMemo(() => catalogBrands(products), [products]);
  const conditions = useMemo(() => catalogConditions(products), [products]);
  const availability = useMemo(
    () => catalogAvailability(products),
    [products],
  );
  const priceBounds = useMemo(() => catalogPriceBounds(products), [products]);
  const resultLabel = formatResultCount(results.length);
  const empty = getShopEmptyCopy(query, categories, products);

  const commit = (patch: Partial<typeof query>) => {
    setQuery({ ...query, ...patch });
  };

  const handleEmptyPrimary = () => {
    if (empty.primary.action === "clear-search") {
      setQuery({ ...query, q: "" });
      return;
    }
    if (empty.primary.action === "clear-filters") {
      setQuery({ ...defaultShopQuery, q: query.q });
      return;
    }
    clearQuery();
  };

  const filterProps = {
    categories,
    brands,
    conditions,
    availability,
    priceBounds,
  };

  return (
    <Container className="py-6 md:py-8 lg:py-10">
      <SearchBar
        id="shop-search"
        label={shopCopy.searchLabel}
        placeholder={shopCopy.searchPlaceholder}
        value={query.q}
        onValueChange={(q) => commit({ q })}
        className="lg:hidden"
      />

      <div className="mt-5 min-w-0 md:mt-6">
        <CategoryFilter
          categories={categories}
          value={query.category}
          onChange={(category) => commit({ category })}
        />
      </div>

      <div className="mt-5 grid min-w-0 gap-8 lg:mt-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
        <FilterSidebar query={query} onChange={commit} {...filterProps} />

        <div className="min-w-0">
          <div className="mb-4 flex gap-2 lg:hidden">
            <MobileFilters
              query={query}
              onApply={setQuery}
              {...filterProps}
            />
            <MobileSortSelect
              sort={query.sort}
              onSortChange={(sort) => commit({ sort })}
            />
          </div>

          <ShopToolbar
            resultLabel={resultLabel}
            sort={query.sort}
            onSortChange={(sort) => commit({ sort })}
          />

          <section aria-label={shopCopy.resultsLabel} className="mt-4 md:mt-5">
            {results.length > 0 ? (
              <ProductGrid products={results} />
            ) : (
              <EmptyState
                title={empty.title}
                body={empty.body}
                primaryLabel={empty.primary.label}
                onPrimary={handleEmptyPrimary}
                secondaryLabel={empty.secondary?.label}
                secondaryHref={empty.secondary?.href}
              />
            )}
          </section>
        </div>
      </div>
    </Container>
  );
}
