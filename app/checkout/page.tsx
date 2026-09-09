import type { Metadata } from "next";

import { CheckoutPageView } from "@/components/checkout/CheckoutPageView";
import { noIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = noIndexMetadata(
  "Demo Checkout",
  "Demo checkout for KRM Gadgets. Payment integration will be connected when the store goes live.",
);

export default function CheckoutPage() {
  return <CheckoutPageView />;
}
