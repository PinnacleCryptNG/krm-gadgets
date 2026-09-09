"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function CartDrawer() {
  const pathname = usePathname();
  const {
    lines,
    itemCount,
    subtotal,
    isEmpty,
    drawerOpen,
    setDrawerOpen,
    closeCart,
    setItemQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    closeCart();
  }, [pathname, closeCart]);

  return (
    <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
      <SheetContent
        side="right"
        className="h-full w-full gap-0 overflow-hidden bg-background p-0 shadow-overlay data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-[26rem]"
      >
        <SheetHeader className="border-b border-border px-5 py-4 pr-14">
          <SheetTitle className="font-heading text-lg font-bold">Your Cart</SheetTitle>
          <SheetDescription>
            {itemCount === 0
              ? "No gadgets in the bag yet."
              : itemCount === 1
                ? "1 item"
                : `${itemCount} items`}
          </SheetDescription>
        </SheetHeader>

        {isEmpty ? (
          <div className="flex flex-1 flex-col justify-between px-5 py-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Looks like you haven&apos;t added any gadgets yet.
            </p>
            <Button asChild size="lg" className="mt-8 min-h-11 w-full">
              <Link href="/shop" onClick={closeCart}>
                Continue Shopping
              </Link>
            </Button>
          </div>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col">
            <ul className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 py-5">
              {lines.map((line) => (
                <li key={line.productId} className="border-b border-border pb-5 last:border-b-0 last:pb-0">
                  <CartItem
                    line={line}
                    compact
                    onQuantityChange={(quantity) =>
                      setItemQuantity(line.productId, quantity)
                    }
                    onRemove={() => removeItem(line.productId)}
                  />
                </li>
              ))}
            </ul>
            <div className="border-t border-border bg-background px-5 py-4">
              <CartSummary
                variant="drawer"
                subtotal={subtotal}
                itemCount={itemCount}
                onNavigate={closeCart}
              />
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
