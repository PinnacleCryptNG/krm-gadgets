"use client";

import Image from "next/image";

import { DemoCheckoutNotice } from "@/components/checkout/DemoCheckoutNotice";
import { useCart } from "@/components/cart/CartProvider";
import {
  formatPrice,
  getProductImageAlt,
  getProductThumbnail,
} from "@/lib/commerce";

export function CheckoutSummary() {
  const { lines, itemCount, subtotal, isEmpty } = useCart();
  const itemLabel = itemCount === 1 ? "1 item" : `${itemCount} items`;

  return (
    <aside className="rounded-lg border border-border bg-surface/60 p-5">
      <h2 className="font-heading text-base font-semibold">Order Summary</h2>
      <p className="mt-1 text-sm text-muted-foreground">{itemLabel}</p>

      {isEmpty ? (
        <p className="mt-4 text-sm text-muted-foreground">
          Your cart is empty. Add a gadget before checking out.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-border">
          {lines.map((line) => (
            <li key={line.productId} className="flex gap-3 py-3 first:pt-0 last:pb-0">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-white ring-1 ring-border">
                <Image
                  src={getProductThumbnail(line.product)}
                  alt={getProductImageAlt(line.product, 0)}
                  fill
                  sizes="56px"
                  className="object-contain p-1"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-balance">{line.product.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Qty {line.quantity}
                </p>
              </div>
              <p className="text-sm font-semibold tabular-nums">
                {formatPrice(line.lineTotal, line.product.currency)}
              </p>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
        <p className="font-heading font-semibold">Subtotal</p>
        <p className="font-heading text-lg font-bold tabular-nums">
          {formatPrice(subtotal)}
        </p>
      </div>
      <div className="mt-3">
        <DemoCheckoutNotice message="Demo checkout — no payment or order will be processed." />
      </div>
    </aside>
  );
}
