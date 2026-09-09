import type { Metadata } from "next";

import { CartPageView } from "@/components/cart/CartPageView";

export const metadata: Metadata = {
  title: "Cart",
  description:
    "Review the gadgets in your KRM Gadgets cart. Demo checkout — no payment or order will be processed.",
};

export default function CartPage() {
  return <CartPageView />;
}
