import { Suspense } from "react";
import type { Metadata } from "next";

import { DealsCatalog } from "@/components/deals/DealsCatalog";
import { Container } from "@/components/layout/Container";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { EmptyState } from "@/components/shop/EmptyState";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { business } from "@/data/business";
import { dealsCopy } from "@/data/deals";
import { getDealCategories, getDealProducts } from "@/lib/commerce";

export const metadata: Metadata = {
  title: { absolute: `Deals | ${business.name}` },
  description:
    "Selected gadget offers at KRM Gadgets. Demo pricing — offers will be confirmed before launch.",
};

export default function DealsPage() {
  const products = getDealProducts();
  const categories = getDealCategories();

  return (
    <Container className="py-8 md:py-10 lg:py-12">
      <PageBreadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Deals" },
        ]}
      />
      <header className="mt-6 max-w-2xl">
        <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
          KRM Gadgets
        </p>
        <h1 className="font-heading mt-2 text-heading font-bold">{dealsCopy.eyebrow}</h1>
        <p className="font-heading mt-3 text-subhead font-semibold text-balance">
          {dealsCopy.title}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {dealsCopy.description}
        </p>
        <DemoNotice id="deals" variant="subtle" className="mt-2" />
      </header>

      {products.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title={dealsCopy.emptyTitle}
            body={dealsCopy.emptyBody}
            primaryLabel={dealsCopy.shopCta}
            primaryHref="/shop"
          />
        </div>
      ) : (
        <Suspense fallback={<p className="mt-10 text-sm text-muted-foreground">Loading deals…</p>}>
          <DealsCatalog products={products} categories={categories} />
        </Suspense>
      )}
    </Container>
  );
}
