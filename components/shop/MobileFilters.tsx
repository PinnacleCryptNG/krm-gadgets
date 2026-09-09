"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

import { FilterControls } from "@/components/shop/FilterControls";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { shopCopy } from "@/data/shop";
import type { Category, ProductCondition } from "@/data/types";
import { defaultShopQuery } from "@/lib/productFilters";
import type {
  CatalogPriceBounds,
  ShopQuery,
  StockAvailability,
} from "@/lib/productFilters";

export type MobileFiltersProps = {
  query: ShopQuery;
  onApply: (query: ShopQuery) => void;
  categories: readonly Category[];
  brands: readonly string[];
  conditions: readonly ProductCondition[];
  availability: readonly StockAvailability[];
  priceBounds: CatalogPriceBounds;
};

export function MobileFilters({
  query,
  onApply,
  categories,
  brands,
  conditions,
  availability,
  priceBounds,
}: MobileFiltersProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(query);

  const openDrawer = () => {
    setDraft(query);
    setOpen(true);
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        className="h-11 min-h-11 flex-1 lg:hidden"
        onClick={openDrawer}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <SlidersHorizontal className="size-4" aria-hidden="true" />
        {shopCopy.openFilters}
      </Button>
      <Sheet
        open={open}
        onOpenChange={(next) => {
          if (next) {
            setDraft(query);
          }
          setOpen(next);
        }}
      >
        <SheetContent
          side="bottom"
          className="max-h-[90dvh] gap-0 rounded-t-xl p-0"
        >
          <SheetHeader className="border-b border-border">
            <SheetTitle>{shopCopy.filtersHeading}</SheetTitle>
            <SheetDescription>
              Narrow the catalogue by category, brand, price, and availability.
            </SheetDescription>
          </SheetHeader>
          <div className="overflow-y-auto px-4 py-4">
            <FilterControls
              query={draft}
              onChange={(patch) => setDraft((current) => ({ ...current, ...patch }))}
              categories={categories}
              brands={brands}
              conditions={conditions}
              availability={availability}
              priceBounds={priceBounds}
              idPrefix="mobile"
            />
          </div>
          <SheetFooter className="border-t border-border bg-background sm:flex-row">
            <Button
              type="button"
              variant="outline"
              className="w-full sm:flex-1"
              onClick={() =>
                setDraft({
                  ...defaultShopQuery,
                  q: draft.q,
                  sort: draft.sort,
                })
              }
            >
              {shopCopy.clearAll}
            </Button>
            <Button
              type="button"
              className="w-full sm:flex-1"
              onClick={() => {
                onApply(draft);
                setOpen(false);
              }}
            >
              {shopCopy.applyFilters}
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
