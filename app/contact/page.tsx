import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { ContactDetails } from "@/components/support/ContactDetails";
import { ContactForm } from "@/components/support/ContactForm";
import { business, contactCopy } from "@/data/business";
import { marketingMetadata } from "@/lib/seo";

export const metadata: Metadata = marketingMetadata(
  `Contact ${business.name}`,
  `Contact ${business.name}. Phone, WhatsApp, email, and social links will be published before launch.`,
);

export default function ContactPage() {
  return (
    <Container className="py-8 md:py-10 lg:py-12">
      <PageBreadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <header className="mt-6 max-w-2xl">
        <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
          {business.name}
        </p>
        <h1 className="font-heading mt-2 text-heading font-bold">{contactCopy.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {contactCopy.intro}
        </p>
      </header>
      <div className="mt-10 grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-start">
        <ContactDetails />
        <ContactForm />
      </div>
    </Container>
  );
}
