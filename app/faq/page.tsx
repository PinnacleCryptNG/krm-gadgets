import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { FaqList } from "@/components/support/FaqList";
import { SupportCTA } from "@/components/support/SupportCTA";
import { business } from "@/data/business";
import { marketingMetadata } from "@/lib/seo";

export const metadata: Metadata = marketingMetadata(
  "FAQ",
  `Answers to common questions about ${business.name}. Delivery, warranty, and payment details will be confirmed before launch.`,
);

export default function FaqPage() {
  return (
    <Container className="py-8 md:py-10 lg:py-12">
      <PageBreadcrumb items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
      <header className="mt-6 max-w-2xl">
        <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
          {business.name}
        </p>
        <h1 className="font-heading mt-2 text-heading font-bold">Frequently asked questions</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Where a policy has not been published yet, the answer says so. Nothing here invents delivery, warranty, or payment terms.
        </p>
      </header>
      <div className="mt-10 max-w-3xl">
        <FaqList />
      </div>
      <SupportCTA className="mt-12 max-w-3xl" />
    </Container>
  );
}
