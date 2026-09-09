"use client";

import Link from "next/link";

import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";
import { CheckoutPolicyLinks } from "@/components/checkout/CheckoutPolicyLinks";
import { useCart } from "@/components/cart/CartProvider";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { DemoNotice } from "@/components/ui/DemoNotice";

export function CheckoutPageView() {
  const { isEmpty } = useCart();

  return (
    <Container className="py-8 md:py-10 lg:py-12">
      <header className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
          Demo Checkout
        </p>
        <h1 className="font-heading mt-2 text-heading font-bold">Checkout</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Review your bag and enter presentation-only details. Nothing is sent
          or charged.
        </p>
      </header>

      {isEmpty ? (
        <div className="mt-10 max-w-lg">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Your cart is empty, so there is nothing to check out yet.
          </p>
          <DemoNotice id="checkout" variant="inline" className="mt-4" />
          <Button asChild size="lg" className="mt-6">
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start xl:gap-14">
          <div className="min-w-0">
            <CheckoutForm />
            <CheckoutPolicyLinks />
          </div>
          <CheckoutSummary />
        </div>
      )}
    </Container>
  );
}
