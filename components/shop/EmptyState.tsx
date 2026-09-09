import Link from "next/link";

import { Button } from "@/components/ui/button";

export type EmptyStateProps = {
  title: string;
  body: string;
  primaryLabel: string;
  onPrimary?: () => void;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function EmptyState({
  title,
  body,
  primaryLabel,
  onPrimary,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-border bg-card px-5 py-12 text-center sm:px-8 sm:py-16">
      <h2 className="font-heading text-xl font-semibold text-balance">{title}</h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
        {body}
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 min-[400px]:flex-row">
        {primaryHref ? (
          <Button asChild>
            <Link href={primaryHref}>{primaryLabel}</Link>
          </Button>
        ) : (
          <Button type="button" onClick={onPrimary}>
            {primaryLabel}
          </Button>
        )}
        {secondaryLabel && secondaryHref ? (
          <Button asChild variant="outline">
            <Link href={secondaryHref}>{secondaryLabel}</Link>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
