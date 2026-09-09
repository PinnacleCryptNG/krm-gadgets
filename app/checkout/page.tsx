import type { Metadata } from "next";

import { CheckoutPageView } from "@/components/checkout/CheckoutPageView";

export const metadata: Metadata = {
  title: "Demo Checkout",
  description:
    "Demo checkout for KRM Gadgets. Payment integration will be connected when the store goes live.",
};

export default function CheckoutPage() {
  return <CheckoutPageView />;
}
