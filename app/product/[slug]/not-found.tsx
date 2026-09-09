import type { Metadata } from "next";

import { ProductNotFound } from "@/components/product/ProductNotFound";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute: `Product not found | ${site.name}`,
  },
  description: "The gadget you're looking for isn't available.",
};

export default function ProductSegmentNotFound() {
  return <ProductNotFound />;
}
