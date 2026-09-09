import type { Metadata } from "next";

import { CartPageView } from "@/components/cart/CartPageView";
import { noIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = noIndexMetadata(
  "Cart",
  "Review the gadgets in your KRM Gadgets cart. Demo checkout — no payment or order will be processed.",
);

export default function CartPage() {
  return <CartPageView />;
}
