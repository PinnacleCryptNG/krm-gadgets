import { ProductCard } from "@/components/commerce/ProductCard";
import type { Product } from "@/data/types";

export type ProductGridProps = {
  products: Product[];
};

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <li key={product.id} className="min-w-0">
          <ProductCard product={product} href={null} />
        </li>
      ))}
    </ul>
  );
}
