import Link from "next/link";

import type { Category, Product } from "@/data/types";

export type ProductBreadcrumbProps = {
  product: Product;
  category: Category | null;
};

export function ProductBreadcrumb({ product, category }: ProductBreadcrumbProps) {
  const categoryHref = category?.href ?? `/shop?category=${product.category}`;
  const categoryName = category?.name ?? product.category;

  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground">
        <li>
          <Link href="/" className="rounded-sm hover:text-foreground">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href="/shop" className="rounded-sm hover:text-foreground">
            Shop
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href={categoryHref} className="rounded-sm hover:text-foreground">
            {categoryName}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li className="min-w-0 truncate font-medium text-foreground" aria-current="page">
          {product.name}
        </li>
      </ol>
    </nav>
  );
}
