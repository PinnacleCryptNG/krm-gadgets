import { Suspense } from "react";

import { Container } from "@/components/layout/Container";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { ShopBreadcrumb } from "@/components/shop/ShopBreadcrumb";
import { shopCopy } from "@/data/shop";
import type { Category } from "@/data/types";

export function ShopHeader({ categories }: { categories: Category[] }) {
  return (
    <header className="border-b border-border bg-background">
      <Container className="py-6 md:py-8 lg:py-10">
        <Suspense
          fallback={
            <PageBreadcrumb
              items={[
                { label: shopCopy.breadcrumb.home, href: "/" },
                { label: shopCopy.breadcrumb.shop },
              ]}
            />
          }
        >
          <ShopBreadcrumb categories={categories} />
        </Suspense>
        <h1
          id="shop-heading"
          className="font-heading mt-3 text-[clamp(1.5rem,1.25rem+1.2vw,2.25rem)] leading-tight font-bold text-balance md:mt-4"
        >
          {shopCopy.title}
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {shopCopy.description}
        </p>
      </Container>
    </header>
  );
}
