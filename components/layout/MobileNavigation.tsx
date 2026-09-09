"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { Logo } from "@/components/branding/Logo";
import { SearchBar } from "@/components/commerce/SearchBar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { primaryNav, site } from "@/data/site";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(true)}
      >
        <Menu className="size-5" aria-hidden="true" />
      </Button>
      <SheetContent
        id="mobile-navigation"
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
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <X className="size-5" aria-hidden="true" />
          </Button>
        </SheetHeader>

        <div className="border-b border-border px-4 py-4">
          <SearchBar
            id="mobile-search"
            action="/shop"
            placeholder="Search phones, laptops, audio..."
          />
        </div>

        <nav aria-label="Mobile" className="flex flex-col p-2">
          {primaryNav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex min-h-12 items-center rounded-md px-3 text-base font-medium text-foreground hover:bg-muted"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="mt-auto px-5 py-6 text-sm text-muted-foreground">
          {site.tagline}
        </p>
      </SheetContent>
    </Sheet>
  );
}
