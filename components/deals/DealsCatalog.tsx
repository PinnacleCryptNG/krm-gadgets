"use client";

import { useMemo } from "react";

import { ProductCard } from "@/components/commerce/ProductCard";
import { CategoryFilter } from "@/components/shop/CategoryFilter";
import { EmptyState } from "@/components/shop/EmptyState";
import { MobileSortSelect, ShopToolbar } from "@/components/shop/ShopToolbar";
import { dealsCopy, dealsSortOptions } from "@/data/deals";
import type { Category, Product } from "@/data/types";
import { useProductFilters } from "@/hooks/useProductFilters";
import {
  filterAndSortProducts,
  formatResultCount,
} from "@/lib/productFilters";

export function DealsCatalog({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const { query, setQuery, clearQuery } = useProductFilters(categories);

  const results = useMemo(
    () => filterAndSortProducts(products, query, categories),
    [products, query, categories],
  );

  const commit = (patch: Partial<typeof query>) => {
    setQuery({ ...query, ...patch });
  };

  return (
    <div className="mt-8 md:mt-10">
      {categories.length > 0 ? (
        <CategoryFilter
          categories={categories}
          value={query.category}
          onChange={(category) => commit({ category })}
        />
      ) : null}

      <div className="mt-4 flex gap-2 lg:hidden">
        <MobileSortSelect
          sort={query.sort}
          onSortChange={(sort) => commit({ sort })}
          sortId="deals-sort-mobile"
          options={dealsSortOptions}
        />
      </div>

      <div className="mt-4">
        <ShopToolbar
          resultLabel={formatResultCount(results.length)}
          sort={query.sort}
          onSortChange={(sort) => commit({ sort })}
          sortId="deals-sort"
          options={dealsSortOptions}
        />
      </div>

      <section aria-label={dealsCopy.resultsLabel} className="mt-5">
        {results.length > 0 ? (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((product) => (
              <li key={product.id} className="min-w-0">
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            title={dealsCopy.emptyFilterTitle}
            body={dealsCopy.emptyFilterBody}
            primaryLabel={dealsCopy.showAll}
            onPrimary={clearQuery}
          />
        )}
      </section>
    </div>
  );
}
