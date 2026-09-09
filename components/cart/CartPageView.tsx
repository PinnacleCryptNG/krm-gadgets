"use client";

import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { CartReassurance } from "@/components/cart/CartReassurance";
import { EmptyCart } from "@/components/cart/EmptyCart";
import { useCart } from "@/components/cart/CartProvider";
import { Container } from "@/components/layout/Container";

export function CartPageView() {
  const { lines, itemCount, subtotal, isEmpty, setItemQuantity, removeItem } =
    useCart();
  const itemLabel = itemCount === 1 ? "1 item" : `${itemCount} items`;

  if (isEmpty) {
    return (
      <Container className="flex min-h-[60vh] items-center py-16">
        <EmptyCart />
      </Container>
    );
  }

  return (
    <Container className="py-8 md:py-10 lg:py-12">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
          KRM Gadgets
        </p>
        <h1 className="font-heading mt-2 text-heading font-bold">Your Cart</h1>
        <p className="mt-1 text-sm text-muted-foreground">{itemLabel}</p>
      </header>

      <div className="mt-8 grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start xl:grid-cols-[minmax(0,1fr)_22rem] xl:gap-14">
        <section aria-label="Cart items">
          <div className="mb-4 hidden grid-cols-[minmax(0,1fr)_7rem] border-b border-border pb-3 text-xs font-medium tracking-[0.08em] text-muted-foreground uppercase sm:grid">
            <p>Product</p>
            <p className="text-right">Total</p>
          </div>
          <ul className="flex flex-col gap-5">
            {lines.map((line) => (
              <li
                key={line.productId}
                className="rounded-lg border border-border p-4 sm:rounded-none sm:border-x-0 sm:border-t-0 sm:border-b sm:px-0 sm:pt-0 sm:pb-5 sm:last:border-b-0"
              >
                <CartItem
                  line={line}
                  onQuantityChange={(quantity) =>
                    setItemQuantity(line.productId, quantity)
                  }
                  onRemove={() => removeItem(line.productId)}
                />
              </li>
            ))}
          </ul>
        </section>

        <aside className="rounded-lg border border-border bg-surface/60 p-5 lg:sticky lg:top-24">
          <CartSummary
            variant="page"
            subtotal={subtotal}
            itemCount={itemCount}
          />
          <CartReassurance />
        </aside>
      </div>
    </Container>
  );
}
