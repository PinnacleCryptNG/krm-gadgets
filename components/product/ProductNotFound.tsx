import Link from "next/link";

import { Button } from "@/components/ui/button";

export function ProductNotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-start justify-center px-[var(--container-px)] py-16">
      <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
        KRM Gadgets
      </p>
      <h1 className="font-heading mt-3 text-heading font-bold">Product not found</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
        The gadget you&apos;re looking for isn&apos;t available.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/shop">Back to Shop</Link>
      </Button>
    </div>
  );
}
