"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";

import { QuantitySelector } from "@/components/product/QuantitySelector";
import type { CartLine } from "@/lib/cart";
import {
  formatPrice,
  getProductHref,
  getProductImageAlt,
  getProductThumbnail,
} from "@/lib/commerce";
import { cn } from "@/lib/utils";

export type CartItemProps = {
  line: CartLine;
  compact?: boolean;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

export function CartItem({
  line,
  compact = false,
  onQuantityChange,
  onRemove,
}: CartItemProps) {
  const { product, quantity, lineTotal } = line;
  const src = getProductThumbnail(product);
  const href = getProductHref(product);
  const qtyId = `cart-qty-${compact ? "drawer" : "page"}-${product.id}`;

  return (
    <article
      className={cn(
        "grid min-w-0 gap-3",
        compact
          ? "grid-cols-[4.5rem_minmax(0,1fr)]"
          : "grid-cols-[5rem_minmax(0,1fr)] sm:grid-cols-[6rem_minmax(0,1fr)_auto]",
      )}
    >
      <Link
        href={href}
        className="relative block aspect-square overflow-hidden rounded-md bg-white ring-1 ring-border"
      >
        <Image
          src={src}
          alt={getProductImageAlt(product, 0)}
          fill
          sizes={compact ? "72px" : "96px"}
          className="object-contain p-1.5"
        />
      </Link>

      <div className="min-w-0">
        <p className="text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase">
          {product.brand}
        </p>
        <h3 className="font-heading mt-0.5 text-sm font-semibold text-balance sm:text-base">
          <Link href={href} className="rounded-sm hover:text-primary">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
          <p className="text-sm font-semibold tabular-nums">
            {formatPrice(product.price, product.currency)}
          </p>
          {product.compareAtPrice ? (
            <p className="text-xs tabular-nums text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice, product.currency)}
            </p>
          ) : null}
        </div>
        {!compact ? (
          <p className="mt-1 text-sm font-semibold tabular-nums sm:hidden">
            {formatPrice(lineTotal, product.currency)}
          </p>
        ) : null}

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <QuantitySelector
            id={qtyId}
            value={quantity}
            onChange={onQuantityChange}
            itemName={product.name}
            size={compact ? "sm" : "default"}
          />
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label={`Remove ${product.name} from cart`}
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Remove
          </button>
        </div>
        {compact && quantity > 1 ? (
          <p className="mt-2 text-sm font-semibold tabular-nums">
            {formatPrice(lineTotal, product.currency)}
          </p>
        ) : null}
      </div>

      {!compact ? (
        <p className="hidden text-right text-base font-semibold tabular-nums sm:block">
          {formatPrice(lineTotal, product.currency)}
        </p>
      ) : null}
    </article>
  );
}
