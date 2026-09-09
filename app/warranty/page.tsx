import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { PolicySections } from "@/components/support/PolicySections";
import { SupportCTA } from "@/components/support/SupportCTA";
import { business } from "@/data/business";
import { marketingMetadata } from "@/lib/seo";

export const metadata: Metadata = marketingMetadata(
  "Warranty",
  `Warranty information for ${business.name}. Terms vary by product and will be confirmed before launch.`,
);

export default function WarrantyPage() {
  return (
    <Container className="py-8 md:py-10 lg:py-12">
      <PolicySections
        title={business.warranty.title}
        intro={business.warranty.intro}
        sections={business.warranty.sections}
      />
      <SupportCTA className="mt-12 max-w-3xl" />
    </Container>
  );
}
