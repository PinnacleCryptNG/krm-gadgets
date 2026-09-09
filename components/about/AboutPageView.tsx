import Link from "next/link";

import { CategoryCard } from "@/components/commerce/CategoryCard";
import { Container } from "@/components/layout/Container";
import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import { SupportCTA } from "@/components/support/SupportCTA";
import { TrustSignals } from "@/components/trust/TrustSignals";
import { Button } from "@/components/ui/button";
import { aboutCopy } from "@/data/business";
import type { Category } from "@/data/types";

export function AboutPageView({ categories }: { categories: Category[] }) {
  return (
    <Container className="py-8 md:py-10 lg:py-12">
      <PageBreadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <header className="mt-6 max-w-2xl">
        <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
          {aboutCopy.hero.eyebrow}
        </p>
        <h1 className="font-heading mt-2 text-display font-bold text-balance">
          {aboutCopy.hero.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {aboutCopy.hero.body}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {aboutCopy.hero.detail}
        </p>
      </header>

      <section className="mt-12 md:mt-16" aria-labelledby="stands-for-heading">
        <h2 id="stands-for-heading" className="font-heading text-heading font-bold">
          {aboutCopy.standsFor.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {aboutCopy.standsFor.body}
        </p>
        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {aboutCopy.standsFor.points.map((point) => (
            <li key={point.title} className="rounded-lg border border-border bg-card p-5">
              <h3 className="font-heading text-base font-semibold">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 md:mt-16" aria-labelledby="why-about-heading">
        <h2 id="why-about-heading" className="font-heading text-heading font-bold">
          {aboutCopy.why.title}
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {aboutCopy.why.items.map((item) => (
            <li key={item.title} className="rounded-lg border border-border bg-card p-5">
              <h3 className="font-heading text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 md:mt-16" aria-labelledby="about-trust-heading">
        <h2 id="about-trust-heading" className="font-heading text-heading font-bold">
          Shopping with KRM
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          A straightforward storefront for comparing gadgets, with delivery, warranty, and checkout details confirmed before launch.
        </p>
        <TrustSignals className="mt-8" />
      </section>

      <section className="mt-12 md:mt-16" aria-labelledby="about-categories-heading">
        <h2 id="about-categories-heading" className="font-heading text-heading font-bold">
          Product categories
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Browse the catalogue by category. Listings use official manufacturer photography where it has been sourced.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <li key={category.slug} className="min-w-0">
              <CategoryCard category={category} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 md:mt-16" aria-labelledby="experience-heading">
        <h2 id="experience-heading" className="font-heading text-heading font-bold">
          {aboutCopy.experience.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {aboutCopy.experience.body}
        </p>
      </section>

      <section
        className="mt-12 rounded-lg border border-border bg-surface/60 p-6 md:mt-16 sm:p-8"
        aria-labelledby="about-cta-heading"
      >
        <h2 id="about-cta-heading" className="font-heading text-heading font-bold">
          {aboutCopy.cta.title}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {aboutCopy.cta.body}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href={aboutCopy.cta.primary.href}>{aboutCopy.cta.primary.label}</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href={aboutCopy.cta.secondary.href}>{aboutCopy.cta.secondary.label}</Link>
          </Button>
        </div>
      </section>

      <SupportCTA className="mt-12 md:mt-16" />
    </Container>
  );
}
