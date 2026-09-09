import { ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type CartButtonProps = {
  itemCount?: number;
  className?: string;
};

export function CartButton({ itemCount = 0, className }: CartButtonProps) {
  const countLabel = itemCount === 1 ? "1 item" : `${itemCount} items`;

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn("relative", className)}
      aria-label={`Shopping bag, ${countLabel}`}
    >
      <ShoppingBag className="size-5" aria-hidden="true" />
      {itemCount > 0 ? (
        <span className="absolute top-1.5 right-1.5 inline-flex min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[0.625rem] leading-4 font-semibold text-primary-foreground">
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      ) : null}
    </Button>
  );
}
