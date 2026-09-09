"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type AddToCartButtonProps = {
  productId: string;
  productName: string;
  quantity?: number;
  disabled?: boolean;
  size?: "sm" | "default" | "lg";
  className?: string;
};

export function AddToCartButton({
  productId,
  productName,
  quantity = 1,
  disabled = false,
  size = "sm",
  className,
}: AddToCartButtonProps) {
  const [status, setStatus] = useState<"idle" | "demo">("idle");
  const noteId = `demo-cart-note-${productId}`;

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <Button
        type="button"
        size={size}
        className="h-11 w-full"
        disabled={disabled}
        onClick={() => setStatus("demo")}
        aria-label={
          disabled ? `${productName} is unavailable` : `Add ${productName} to cart`
        }
        aria-describedby={status === "demo" ? noteId : undefined}
      >
        {disabled ? "Unavailable" : "Add to Cart"}
      </Button>
      {status === "demo" ? (
        <p id={noteId} className="text-xs text-muted-foreground" role="status">
          Demo only — not a live cart
          {quantity > 1 ? ` (${quantity} × ${productName}).` : "."}
        </p>
      ) : null}
    </div>
  );
}
