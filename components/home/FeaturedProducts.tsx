import Link from "next/link";

import { ProductCard } from "@/components/commerce/ProductCard";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Button } from "@/components/ui/button";
import { homeCopy } from "@/data/home";
import type { Product } from "@/data/types";

export type FeaturedProductsProps = {
  products: Product[];
};

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="bg-surface"
    >
      <Container className="py-12 md:py-16 lg:py-20">
        <SectionHeading
          id="featured-heading"
          title={homeCopy.featured.title}
          description={homeCopy.featured.description}
        />
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <li key={product.id} className="min-w-0">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button asChild size="lg" variant="outline">
            <Link href={homeCopy.featured.cta.href}>{homeCopy.featured.cta.label}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
