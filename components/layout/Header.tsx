import { Suspense } from "react";
import Link from "next/link";

import { Logo } from "@/components/branding/Logo";
import { CartButton } from "@/components/commerce/CartButton";
import { HeaderSearchBar, SearchBar } from "@/components/commerce/SearchBar";
import { Container } from "@/components/layout/Container";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { primaryNav } from "@/data/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background shadow-xs">
      <Container className="lg:hidden">
        <div className="grid h-16 grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center">
          <MobileNavigation />
          <div className="flex justify-center px-2">
            <Logo variant="mark" priority />
          </div>
          <div className="flex justify-end">
            <CartButton />
          </div>
        </div>
      </Container>

      <Container className="hidden lg:block">
        <div className="flex h-[4.25rem] items-center gap-8">
          <Logo variant="dark" priority />
          <nav aria-label="Primary" className="flex items-center gap-0.5">
            {primaryNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-3">
            <Suspense
              fallback={<SearchBar action="/shop" className="w-full max-w-sm" />}
            >
              <HeaderSearchBar className="w-full max-w-sm" />
            </Suspense>
            <CartButton />
          </div>
        </div>
      </Container>
    </header>
  );
}
