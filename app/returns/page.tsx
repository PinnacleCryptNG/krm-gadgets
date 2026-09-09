import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { PolicySections } from "@/components/support/PolicySections";
import { SupportCTA } from "@/components/support/SupportCTA";
import { business } from "@/data/business";
import { marketingMetadata } from "@/lib/seo";

export const metadata: Metadata = marketingMetadata(
  "Returns & Exchanges",
  `Returns and exchanges for ${business.name}. The live policy will be published before launch.`,
);

export default function ReturnsPage() {
  return (
    <Container className="py-8 md:py-10 lg:py-12">
      <PolicySections
        title={business.returns.title}
        intro={business.returns.intro}
        sections={business.returns.sections}
      />
      <SupportCTA className="mt-12 max-w-3xl" />
    </Container>
  );
}
