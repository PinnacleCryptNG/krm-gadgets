"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";

import { Logo } from "@/components/branding/Logo";
import { SearchBar } from "@/components/commerce/SearchBar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { primaryNav, site } from "@/data/site";

export function MobileNavigation() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Open menu"
        >
          <Menu className="size-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        showCloseButton={false}
        className="w-full max-w-[min(100%,22.5rem)] gap-0 bg-background p-0 shadow-overlay"
      >
        <SheetHeader className="flex-row items-center justify-between gap-3 border-b border-border p-3">
          <SheetTitle className="sr-only">{site.name} menu</SheetTitle>
          <SheetDescription className="sr-only">
            Search the catalog and move through the main sections of KRM
            Gadgets.
          </SheetDescription>
          <Logo variant="mark" href={null} />
          <SheetClose asChild>
            <Button type="button" variant="ghost" size="icon" aria-label="Close menu">
              <X className="size-5" aria-hidden="true" />
            </Button>
          </SheetClose>
        </SheetHeader>

        <div className="border-b border-border px-4 py-4">
          <SearchBar id="mobile-search" />
        </div>

        <nav aria-label="Mobile" className="flex flex-col p-2">
          {primaryNav.map((item) => (
            <SheetClose asChild key={item.label}>
              <Link
                href={item.href}
                className="flex min-h-12 items-center rounded-md px-3 text-base font-medium text-foreground hover:bg-muted"
              >
                {item.label}
              </Link>
            </SheetClose>
          ))}
        </nav>

        <p className="mt-auto px-5 py-6 text-sm text-muted-foreground">
          {site.tagline}
        </p>
      </SheetContent>
    </Sheet>
  );
}
