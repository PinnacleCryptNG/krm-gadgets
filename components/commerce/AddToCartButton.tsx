"use client";

import { useState, type MouseEvent } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCart } from "@/components/cart/CartProvider";

export type AddToCartButtonProps = {
  productId: string;
  productName: string;
  quantity?: number;
  disabled?: boolean;
  size?: "sm" | "default" | "lg";
  className?: string;
  openDrawerOnAdd?: boolean;
};

export function AddToCartButton({
  productId,
  productName,
  quantity = 1,
  disabled = false,
  size = "sm",
  className,
  openDrawerOnAdd = false,
}: AddToCartButtonProps) {
  const { addItem, openCart } = useCart();
  const [status, setStatus] = useState<"idle" | "added">("idle");
  const noteId = `cart-note-${productId}`;

  function handleAdd(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    addItem(productId, quantity);
    setStatus("added");
    if (openDrawerOnAdd) {
      openCart();
    }
  }

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <Button
        type="button"
        size={size}
        className="h-11 w-full"
        disabled={disabled}
        onClick={handleAdd}
        aria-label={
          disabled ? `${productName} is unavailable` : `Add ${productName} to cart`
        }
        aria-describedby={status === "added" ? noteId : undefined}
      >
        {disabled ? "Unavailable" : "Add to Cart"}
      </Button>
      {status === "added" ? (
        <p id={noteId} className="text-xs text-muted-foreground" role="status">
          Added to cart
        </p>
      ) : null}
    </div>
  );
}
