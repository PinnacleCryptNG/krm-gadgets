import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DemoNotice } from "@/components/ui/DemoNotice";

export function EmptyCart() {
  return (
    <div className="flex flex-col items-start">
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-surface text-primary">
        <ShoppingBag className="size-5" aria-hidden="true" />
      </span>
      <h1 className="font-heading mt-5 text-heading font-bold">Your cart is empty</h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
        Looks like you haven&apos;t added any gadgets yet.
      </p>
      <DemoNotice id="cart" variant="subtle" className="mt-3" />
      <Button asChild size="lg" className="mt-8">
        <Link href="/shop">Continue Shopping</Link>
      </Button>
    </div>
  );
}
