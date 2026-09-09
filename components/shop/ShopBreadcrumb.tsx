"use client";

import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { shopCopy } from "@/data/shop";
import type { Category } from "@/data/types";
import { useProductFilters } from "@/hooks/useProductFilters";

export function ShopBreadcrumb({ categories }: { categories: readonly Category[] }) {
  const { query } = useProductFilters(categories);
  const selected = categories.find((item) => item.slug === query.category);

  return (
    <PageBreadcrumb
      items={[
        { label: shopCopy.breadcrumb.home, href: "/" },
        {
          label: shopCopy.breadcrumb.shop,
          href: selected ? "/shop" : undefined,
        },
        ...(selected ? [{ label: selected.name }] : []),
      ]}
    />
  );
}
