import { ProductCard } from "@/components/commerce/ProductCard";
import type { Product } from "@/data/types";
import { getRelatedProducts } from "@/lib/commerce";

export type RelatedProductsProps = {
  product: Product;
};

export function RelatedProducts({ product }: RelatedProductsProps) {
  const related = getRelatedProducts(product, 4);

  if (related.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="related-heading" className="mt-14 border-t border-border pt-12 md:mt-16">
      <h2 id="related-heading" className="font-heading text-subhead font-bold">
        You May Also Like
      </h2>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {related.map((item, index) => (
          <li
            key={item.id}
            className={index >= 2 ? "hidden lg:block" : undefined}
          >
            <ProductCard product={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
