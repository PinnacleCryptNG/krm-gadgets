import { PageBreadcrumb } from "@/components/layout/PageBreadcrumb";
import type { PolicySection } from "@/data/types";

export function PolicySections({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: readonly PolicySection[];
}) {
  return (
    <div className="max-w-3xl">
      <PageBreadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: title },
        ]}
      />
      <header className="mt-6">
        <p className="text-xs font-medium tracking-[0.16em] text-primary uppercase">
          KRM Gadgets
        </p>
        <h1 className="font-heading mt-2 text-heading font-bold">{title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {intro}
        </p>
      </header>
      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section key={section.id} aria-labelledby={`${section.id}-heading`}>
            <h2 id={`${section.id}-heading`} className="font-heading text-base font-semibold sm:text-lg">
              {section.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {section.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
