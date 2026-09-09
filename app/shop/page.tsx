import { Suspense } from "react";
import type { Metadata } from "next";

import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { ShopHeader } from "@/components/shop/ShopHeader";
import { shopCopy } from "@/data/shop";
import { site } from "@/data/site";
import { getCatalogProducts, getCategories } from "@/lib/commerce";

export const metadata: Metadata = {
  title: shopCopy.title,
  description: `${shopCopy.description} ${site.tagline}`,
};

export default function ShopPage() {
  const products = getCatalogProducts();
  const categories = getCategories();

  return (
    <>
      <ShopHeader />
      <Suspense fallback={<ShopCatalogFallback />}>
        <ShopCatalog products={products} categories={categories} />
      </Suspense>
    </>
  );
}

function ShopCatalogFallback() {
  return (
    <div className="mx-auto w-full max-w-[72rem] px-[var(--container-px)] py-10">
      <div className="h-11 rounded-md bg-surface" />
      <p className="mt-8 text-sm text-muted-foreground">Loading catalogue…</p>
    </div>
  );
}
