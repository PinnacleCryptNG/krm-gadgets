import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { PolicySections } from "@/components/support/PolicySections";
import { SupportCTA } from "@/components/support/SupportCTA";
import { business, getReturnsContent } from "@/data/business";
import { marketingMetadata } from "@/lib/seo";

export const metadata: Metadata = marketingMetadata(
  "Returns & Exchanges",
  `Returns and exchanges for ${business.name}. The confirmed policy will be added before launch.`,
);

export default function ReturnsPage() {
  const content = getReturnsContent();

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
