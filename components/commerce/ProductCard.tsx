import Image from "next/image";
import Link from "next/link";

import { AddToCartButton } from "@/components/commerce/AddToCartButton";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/data/types";
import { formatPrice, isProductListed } from "@/lib/commerce";
import { cn } from "@/lib/utils";

const badgeVariant = {
  New: "default",
  Sale: "sale",
  Limited: "navy",
} as const;

const imageTreatment: Record<string, string> = {
  smartphones: "object-contain object-center p-5 sm:p-7",
  laptops: "object-contain object-[center_40%] p-4 sm:p-6",
  tablets: "object-contain object-center p-5 sm:p-7",
  audio: "object-contain object-center p-5 sm:p-6",
  wearables: "object-contain object-center p-6 sm:p-8",
  accessories: "object-contain object-center p-4 sm:p-6",
  gaming: "object-contain object-center p-5 sm:p-7",
};

export type ProductCardProps = {
  product: Product;
  href?: string;
  className?: string;
  tone?: "light" | "dark";
};

export function ProductCard({
  product,
  href,
  className,
  tone = "light",
}: ProductCardProps) {
  const destination = href ?? `/#featured`;
  const badge = product.badge ? badgeVariant[product.badge] : undefined;
  const dark = tone === "dark";
  const listed = isProductListed(product);
  const src = product.images[0] ?? product.thumbnail;
  const fit = imageTreatment[product.category] ?? imageTreatment.accessories;

  return (
    <article
      className={cn(
        "group flex min-w-0 flex-col overflow-hidden rounded-lg border shadow-card",
        dark
          ? "border-white/10 bg-white/[0.04]"
          : "border-border bg-card",
        className,
      )}
    >
      <Link
        href={destination}
        className={cn(
          "relative block aspect-[4/5] overflow-hidden",
          dark ? "bg-white/[0.06]" : "bg-surface",
        )}
      >
        <Image
          src={src}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
          className={cn(
            fit,
            "transition-transform duration-200 group-hover:scale-[1.02]",
          )}
        />
        {product.badge ? (
          <Badge variant={badge} className="absolute top-2 left-2 z-10 sm:top-3 sm:left-3">
            {product.badge}
          </Badge>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <p
          className={cn(
            "text-[0.65rem] font-medium tracking-wide uppercase sm:text-xs",
            dark ? "text-white/55" : "text-muted-foreground",
          )}
        >
          {product.brand}
        </p>
        <h3
          className={cn(
            "font-heading mt-0.5 text-sm font-semibold text-balance sm:text-base",
            dark && "text-white",
          )}
        >
          <Link href={destination} className="rounded-sm hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-2">
          <p
            className={cn(
              "font-heading text-base font-bold sm:text-lg",
              dark && "text-white",
            )}
          >
            {formatPrice(product.price, product.currency)}
          </p>
          {product.compareAtPrice ? (
            <p
              className={cn(
                "text-xs line-through sm:text-sm",
                dark ? "text-white/45" : "text-muted-foreground",
              )}
            >
              {formatPrice(product.compareAtPrice, product.currency)}
            </p>
          ) : null}
        </div>
        <p
          className={cn(
            "pt-1 text-xs font-medium",
            listed
              ? dark
                ? "text-cyan"
                : "text-muted-foreground"
              : dark
                ? "text-white/45"
                : "text-muted-foreground",
          )}
        >
          {listed ? "Demo listing" : "Unavailable"}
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
