import { Button } from "@/components/ui/button";
import { shopCopy } from "@/data/shop";

export type EmptyStateProps = {
  onClear: () => void;
};

export function EmptyState({ onClear }: EmptyStateProps) {
  return (
    <div className="rounded-lg border border-border bg-card px-5 py-12 text-center sm:px-8 sm:py-16">
      <h2 className="font-heading text-xl font-semibold text-balance">
        {shopCopy.emptyTitle}
      </h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
        {shopCopy.emptyBody}
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 min-[400px]:flex-row">
        <Button type="button" onClick={onClear}>
          {shopCopy.clearFilters}
        </Button>
        <Button type="button" variant="outline" onClick={onClear}>
          {shopCopy.viewAll}
        </Button>
      </div>
    </div>
  );
}
