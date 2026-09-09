import { Suspense } from "react";
import type { Metadata } from "next";

import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { ShopHeader } from "@/components/shop/ShopHeader";
import { shopCopy } from "@/data/shop";
import { site } from "@/data/site";
import { getCatalogProducts, getCategories } from "@/lib/commerce";

type ShopPageProps = {
  searchParams: Promise<{ q?: string | string[] }>;
};

export async function generateMetadata({
  searchParams,
}: ShopPageProps): Promise<Metadata> {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const metadata: Metadata = {
    title: shopCopy.title,
    description: `${shopCopy.description} ${site.tagline}`,
  };

  if (q) {
    metadata.robots = { index: false, follow: false };
  }

  return metadata;
}

export default function ShopPage() {
  const products = getCatalogProducts();
  const categories = getCategories();

  return (
    <>
      <ShopHeader categories={categories} />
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
