import { Headset, ShieldCheck, Tag, Truck } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { homeCopy } from "@/data/home";

const icons = {
  shieldCheck: ShieldCheck,
  tag: Tag,
  truck: Truck,
  headset: Headset,
} as const;

export function TrustStrip() {
  return (
    <section aria-label="Store promises" className="border-b border-border bg-surface">
      <Container className="py-5 sm:py-6">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-4 md:grid-cols-4 md:gap-6">
          {homeCopy.trust.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.title} className="flex min-w-0 items-center gap-2.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-background text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <p className="font-heading text-sm font-semibold text-pretty">
                  {item.title}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
