import Link from "next/link";

import { Button } from "@/components/ui/button";
import { supportCopy } from "@/data/business";
import { cn } from "@/lib/utils";

export type SupportCTAProps = {
  title?: string;
  body?: string;
  className?: string;
};

export function SupportCTA({
  title = supportCopy.title,
  body = supportCopy.body,
  className,
}: SupportCTAProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-surface/60 p-5 sm:p-6",
        className,
      )}
    >
      <h2 className="font-heading text-base font-semibold sm:text-lg">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
      <Button asChild size="lg" className="mt-5">
        <Link href={supportCopy.cta.href}>{supportCopy.cta.label}</Link>
      </Button>
    </div>
  );
}
