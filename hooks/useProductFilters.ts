"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type { Category } from "@/data/types";
import {
  defaultShopQuery,
  parseShopQuery,
  serializeShopQuery,
  type ShopQuery,
} from "@/lib/productFilters";

export function useProductFilters(categories: readonly Category[]) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const allowedCategories = useMemo(
    () => categories.map((category) => category.slug),
    [categories],
  );

  const query = useMemo(
    () => parseShopQuery(searchParams, allowedCategories),
    [searchParams, allowedCategories],
  );

  const setQuery = useCallback(
    (next: ShopQuery) => {
      const serialized = serializeShopQuery(next);
      const href = serialized ? `${pathname}?${serialized}` : pathname;
      router.replace(href, { scroll: false });
    },
    [pathname, router],
  );

  const updateQuery = useCallback(
    (patch: Partial<ShopQuery>) => {
      setQuery({ ...query, ...patch });
    },
    [query, setQuery],
  );

  const clearQuery = useCallback(() => {
    setQuery(defaultShopQuery);
  }, [setQuery]);

  return { query, setQuery, updateQuery, clearQuery };
}
