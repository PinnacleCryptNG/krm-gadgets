import { BadgeCheck, MessageSquare, Scale, Timer } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { homeCopy } from "@/data/home";

const icons = {
  badgeCheck: BadgeCheck,
  scale: Scale,
  timer: Timer,
  messages: MessageSquare,
} as const;

export function WhyKRM() {
  return (
    <section
      id="why-krm"
      aria-labelledby="why-heading"
      className="bg-background"
    >
      <Container className="py-12 md:py-16 lg:py-20">
        <SectionHeading id="why-heading" title={homeCopy.why.title} />
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeCopy.why.items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li
                key={item.title}
                className="min-w-0 rounded-lg border border-border bg-card p-5"
              >
                <span className="flex size-10 items-center justify-center rounded-md bg-surface text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading mt-4 text-base font-semibold">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
