import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { shopCopy } from "@/data/shop";

export function ShopHeader() {
  return (
    <header className="border-b border-border bg-background">
      <Container className="py-6 md:py-8 lg:py-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="rounded-sm hover:text-foreground">
                {shopCopy.breadcrumb.home}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground">{shopCopy.breadcrumb.shop}</li>
          </ol>
        </nav>
        <h1
          id="shop-heading"
          className="font-heading mt-3 text-[clamp(1.5rem,1.25rem+1.2vw,2.25rem)] leading-tight font-bold text-balance md:mt-4"
        >
          {shopCopy.title}
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {shopCopy.description}
        </p>
      </Container>
    </header>
  );
}
