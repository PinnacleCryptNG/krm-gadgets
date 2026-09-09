import Image from "next/image";
import Link from "next/link";

import { AddToCartButton } from "@/components/commerce/AddToCartButton";
import { Badge } from "@/components/ui/badge";
import { demoNotices } from "@/data/notices";
import type { Product } from "@/data/types";
import {
  formatPrice,
  getProductHref,
  getProductImageAlt,
  getProductSavings,
  isProductListed,
} from "@/lib/commerce";
import { cn } from "@/lib/utils";

const badgeVariant = {
  New: "default",
  Sale: "sale",
  Limited: "navy",
} as const;

const imageTreatment: Record<string, string> = {
  smartphones: "object-contain object-center p-5 sm:p-6",
  laptops: "object-contain object-[center_42%] p-4 sm:p-5",
  tablets: "object-contain object-center p-5 sm:p-6",
  audio: "object-contain object-center p-3 sm:p-4",
  wearables: "object-contain object-center p-6 sm:p-8",
  accessories: "object-cover object-center",
  gaming: "object-contain object-center p-4 sm:p-5",
};

export type ProductCardProps = {
  product: Product;
  href?: string | null;
  className?: string;
  tone?: "light" | "dark";
};

export function ProductCard({
  product,
  href,
  className,
  tone = "light",
}: ProductCardProps) {
  const destination = href === null ? null : (href ?? getProductHref(product));
  const badge = product.badge ? badgeVariant[product.badge] : undefined;
  const dark = tone === "dark";
  const listed = isProductListed(product);
  const src = product.images[0] ?? product.thumbnail;
  const fit = imageTreatment[product.category] ?? imageTreatment.accessories;
  const savings = getProductSavings(product);

  const image = (
    <div className="relative block aspect-square overflow-hidden bg-white">
      <Image
        src={src}
        alt={getProductImageAlt(product, 0)}
        fill
        sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
        className={cn(fit, "transition-transform duration-200 group-hover:scale-[1.02]")}
      />
      {product.badge ? (
        <Badge variant={badge} className="absolute top-2 left-2 z-10 sm:top-3 sm:left-3">
          {product.badge}
        </Badge>
      ) : null}
    </div>
  );

  return (
    <article
      className={cn(
        "group flex h-full min-w-0 flex-col overflow-hidden rounded-lg border shadow-card transition-shadow duration-200 hover:shadow-md",
        dark ? "border-white/10 bg-white/[0.04]" : "border-border bg-card",
        className,
      )}
    >
      {destination ? (
        <Link href={destination} className="relative block">
          {image}
        </Link>
      ) : (
        image
      )}

      <div className="flex flex-1 flex-col px-3 pt-3 pb-3 sm:px-4 sm:pt-4 sm:pb-4">
        <p
          className={cn(
            "text-xs font-medium tracking-[0.08em] uppercase",
            dark ? "text-white/60" : "text-muted-foreground",
          )}
        >
          {product.brand}
        </p>
        <h3
          className={cn(
            "font-heading mt-1 text-sm leading-snug font-semibold text-balance sm:text-base",
            dark && "text-white",
          )}
        >
          {destination ? (
            <Link href={destination} className="rounded-sm hover:text-primary">
              {product.name}
            </Link>
          ) : (
            product.name
          )}
        </h3>
        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 gap-y-1 pt-3">
          <p
            className={cn(
              "font-heading text-base font-bold tabular-nums sm:text-lg",
              dark && "text-white",
            )}
          >
            {formatPrice(product.price, product.currency)}
          </p>
          {product.compareAtPrice && product.compareAtPrice > product.price ? (
            <p
              className={cn(
                "text-xs tabular-nums line-through sm:text-sm",
                dark ? "text-white/45" : "text-muted-foreground",
              )}
            >
              {formatPrice(product.compareAtPrice, product.currency)}
            </p>
          ) : null}
          {savings ? (
            <p
              className={cn(
                "text-xs font-medium sm:text-sm",
                dark ? "text-cyan" : "text-success",
              )}
            >
              Save {formatPrice(savings, product.currency)}
            </p>
          ) : null}
        </div>
        <p
          className={cn(
            "pt-1 text-[11px] leading-snug",
            dark ? "text-white/40" : "text-muted-foreground/80",
          )}
        >
          <span>{listed ? "In stock" : "Out of stock"}</span>
          <span aria-hidden="true"> · </span>
          <span>{demoNotices.listing}</span>
        </p>
        <AddToCartButton
          productId={product.id}
          productName={product.name}
          disabled={!listed}
          className="mt-3"
        />
      </div>
    </article>
  );
}
