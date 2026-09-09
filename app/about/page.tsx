import type { Metadata } from "next";

import { AboutPageView } from "@/components/about/AboutPageView";
import { business } from "@/data/business";
import { getCategories } from "@/lib/commerce";
import { marketingMetadata } from "@/lib/seo";

export const metadata: Metadata = marketingMetadata(
  `About ${business.name}`,
  `${business.name} is a Nigerian gadget retailer built around making modern technology easier to discover, compare and buy.`,
);

export default function AboutPage() {
  return <AboutPageView categories={getCategories()} />;
}
