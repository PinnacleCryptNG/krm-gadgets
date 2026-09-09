"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/commerce";
import { cn } from "@/lib/utils";

export type CartSummaryProps = {
  subtotal: number;
  itemCount: number;
  onNavigate?: () => void;
  variant?: "drawer" | "page";
  className?: string;
};

export function CartSummary({
  subtotal,
  itemCount,
  onNavigate,
  variant = "page",
  className,
}: CartSummaryProps) {
  const itemLabel = itemCount === 1 ? "1 item" : `${itemCount} items`;
  const drawer = variant === "drawer";

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{itemLabel}</p>
          <p className="font-heading text-lg font-semibold">Subtotal</p>
        </div>
        <p className="font-heading text-xl font-bold tabular-nums">
          {formatPrice(subtotal)}
        </p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Demo checkout — no payment or order will be processed.
      </p>
      <div className={cn("flex flex-col gap-2", !drawer && "sm:flex-row-reverse")}>
        <Button asChild size="lg" className="w-full">
          <Link href="/checkout" onClick={onNavigate}>
            {drawer ? "Checkout" : "Proceed to Checkout"}
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="w-full">
          <Link href={drawer ? "/cart" : "/shop"} onClick={onNavigate}>
            {drawer ? "View Cart" : "Continue Shopping"}
          </Link>
        </Button>
      </div>
    </div>
  );
}
