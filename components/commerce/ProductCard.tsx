import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { Product } from "@/data/types";
import { formatPrice } from "@/lib/commerce";
import { cn } from "@/lib/utils";

const badgeVariant = {
  New: "default",
  Sale: "sale",
  Limited: "navy",
} as const;

export type ProductCardProps = {
  product: Product;
  href?: string;
  className?: string;
};

export function ProductCard({ product, href, className }: ProductCardProps) {
  const destination = href ?? `/#${product.slug}`;
  const badge = product.badge
    ? badgeVariant[product.badge]
    : undefined;

  return (
    <article
      className={cn(
        "group flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card",
        className,
      )}
    >
      <Link
        href={destination}
        className="relative block aspect-square overflow-hidden bg-surface"
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
          className="object-cover"
          unoptimized={product.image.endsWith(".svg")}
        />
        {product.badge ? (
          <Badge
            variant={badge}
            className="absolute top-3 left-3"
          >
            {product.badge}
          </Badge>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {product.brand}
        </p>
        <h3 className="font-heading text-base font-semibold text-balance">
          <Link href={destination} className="rounded-sm hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <p className="text-sm text-muted-foreground">{product.shortDescription}</p>
        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-3">
          <p className="font-heading text-lg font-bold">
            {formatPrice(product.price, product.currency)}
          </p>
          {product.compareAtPrice ? (
            <p className="text-sm text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice, product.currency)}
            </p>
          ) : null}
        </div>
        <p
          className={cn(
            "pt-1 text-xs font-medium",
            product.inStock ? "text-success" : "text-muted-foreground",
          )}
        >
          {product.inStock ? "In stock" : "Currently unavailable"}
        </p>
      </div>
    </article>
  );
}
