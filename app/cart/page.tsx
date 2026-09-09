import type { Metadata } from "next";

import { CartPageView } from "@/components/cart/CartPageView";
import { noIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = noIndexMetadata(
  "Cart",
  "Review the gadgets in your KRM Gadgets cart. Products and prices are for demonstration.",
);

export default function CartPage() {
  return <CartPageView />;
}
