import Link from "next/link";

import { supportCopy } from "@/data/business";

export function CartReassurance() {
  return (
    <section className="mt-6 border-t border-border pt-5">
      <h2 className="font-heading text-sm font-semibold">{supportCopy.cart.title}</h2>
      <ul className="mt-3 flex flex-col gap-1">
        {supportCopy.cart.links.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
