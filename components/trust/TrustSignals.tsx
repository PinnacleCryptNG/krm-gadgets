import { Lock, ShieldCheck, Truck, BadgeCheck } from "lucide-react";

import { business } from "@/data/business";
import { cn } from "@/lib/utils";

const icons = {
  shield: ShieldCheck,
  warranty: BadgeCheck,
  lock: Lock,
  truck: Truck,
} as const;

export type TrustSignalsProps = {
  className?: string;
};

export function TrustSignals({ className }: TrustSignalsProps) {
  return (
    <ul
      className={cn(
        "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {business.trust.map((item) => {
        const Icon = icons[item.icon];
        return (
          <li
            key={item.id}
            className="min-w-0 rounded-lg border border-border bg-card p-5"
          >
            <span className="flex size-10 items-center justify-center rounded-md bg-surface text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="font-heading mt-4 text-base font-semibold">{item.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
          </li>
        );
      })}
    </ul>
  );
}
