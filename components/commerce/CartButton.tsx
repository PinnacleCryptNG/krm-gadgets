"use client";

import { ShoppingBag } from "lucide-react";

import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type CartButtonProps = {
  className?: string;
};

export function CartButton({ className }: CartButtonProps) {
  const { itemCount, openCart } = useCart();
  const countLabel = itemCount === 1 ? "1 item" : `${itemCount} items`;

  return (
    <Button
      type="button"
      variant="ghost"
      className={cn(
        "relative size-11 lg:h-11 lg:w-auto lg:gap-2 lg:px-3",
        className,
      )}
      aria-label={`Open cart, ${countLabel}`}
      onClick={openCart}
    >
      <ShoppingBag className="size-5" aria-hidden="true" />
      <span className="hidden text-sm font-medium lg:inline">Cart</span>
      {itemCount > 0 ? (
        <span
          className="absolute top-1.5 right-1.5 inline-flex min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[0.625rem] leading-4 font-semibold text-primary-foreground lg:static lg:min-w-5 lg:px-1.5 lg:text-xs"
          aria-hidden="true"
        >
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      ) : null}
    </Button>
  );
}
