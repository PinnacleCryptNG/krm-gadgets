import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { PolicySections } from "@/components/support/PolicySections";
import { SupportCTA } from "@/components/support/SupportCTA";
import { business, getDeliveryContent } from "@/data/business";
import { marketingMetadata } from "@/lib/seo";

export const metadata: Metadata = marketingMetadata(
  "Delivery Information",
  `Delivery information for ${business.name}. Coverage, timelines, and fees will be confirmed before launch.`,
);

export default function DeliveryPage() {
  const content = getDeliveryContent();

  return (
    <Container className="py-8 md:py-10 lg:py-12">
      <PolicySections
        title={content.title}
        intro={content.intro}
        sections={content.sections}
      />
      <SupportCTA className="mt-12 max-w-3xl" />
    </Container>
  );
}
