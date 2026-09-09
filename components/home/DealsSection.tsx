import Link from "next/link";

import { ProductCard } from "@/components/commerce/ProductCard";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { homeCopy } from "@/data/home";
import type { Product } from "@/data/types";

export type DealsSectionProps = {
  products: Product[];
};

export function DealsSection({ products }: DealsSectionProps) {
  return (
    <section
      id="deals"
      aria-labelledby="deals-heading"
      className="bg-navy text-white"
    >
      <Container className="py-12 md:py-16 lg:py-20">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-xs font-medium tracking-[0.16em] text-cyan uppercase">
            Selected offers
          </p>
          <h2
            id="deals-heading"
            className="font-heading text-heading font-bold text-balance text-white"
          >
            {homeCopy.deals.title}
          </h2>
          <p className="text-sm leading-relaxed text-white/70 sm:text-base">
            {homeCopy.deals.description}
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.id} className="min-w-0">
              <ProductCard product={product} tone="dark" />
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Link href={homeCopy.deals.cta.href}>{homeCopy.deals.cta.label}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
