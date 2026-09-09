import Link from "next/link";

import { supportCopy } from "@/data/business";

export function CheckoutPolicyLinks() {
  return (
    <nav aria-label="Store policies" className="mt-4">
      <ul className="flex flex-col gap-1">
        {supportCopy.checkout.links.map((item) => (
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
    </nav>
  );
}
