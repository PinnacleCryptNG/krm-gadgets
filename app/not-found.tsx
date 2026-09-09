import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col items-start justify-center px-[var(--container-px)] py-16">
      <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
        {business.name}
      </p>
      <h1 className="font-heading mt-3 text-heading font-bold">Page not found</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
        That page isn&apos;t part of the KRM Gadgets storefront. Head home or browse the
        catalogue.
      </p>
      <div className="mt-8 flex w-full max-w-md flex-col gap-3 min-[400px]:flex-row">
        <Button asChild size="lg">
          <Link href="/">Back Home</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/shop">Shop Gadgets</Link>
        </Button>
      </div>
    </div>
  );
}
