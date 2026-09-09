import type { ReactNode } from "react";

import { policyCopy } from "@/data/notices";
import type { Product } from "@/data/types";
import { formatSpecLabel } from "@/lib/commerce";
import { cn } from "@/lib/utils";

export type ProductDetailsProps = {
  product: Product;
};

export function ProductDetails({ product }: ProductDetailsProps) {
  const specEntries = Object.entries(product.specifications);
  const warranty = product.warranty?.trim() || policyCopy.product.warranty;

  return (
    <section aria-labelledby="product-details-heading" className="mt-12 md:mt-16">
      <h2 id="product-details-heading" className="font-heading text-subhead font-bold">
        Product details
      </h2>

      <div className="mt-6 space-y-3 md:hidden">
        <MobilePanel title="Overview" open>
          <p>{product.description}</p>
        </MobilePanel>
        <MobilePanel title="Specifications">
          <SpecList entries={specEntries} />
        </MobilePanel>
        <MobilePanel title="What's in the Box">
          <p>{policyCopy.product.inTheBox}</p>
        </MobilePanel>
        <MobilePanel title="Warranty">
          <p>{warranty}</p>
        </MobilePanel>
        <MobilePanel title="Delivery">
          <p>{policyCopy.product.delivery}</p>
        </MobilePanel>
      </div>

      <div className="mt-8 hidden space-y-10 md:block">
        <DetailBlock title="Overview">
          <p className="max-w-3xl text-sm leading-relaxed text-foreground/85 sm:text-base">
            {product.description}
          </p>
        </DetailBlock>
        <DetailBlock title="Specifications">
          <SpecList entries={specEntries} />
        </DetailBlock>
        <DetailBlock title="What's in the Box">
          <p className="text-sm text-muted-foreground">{policyCopy.product.inTheBox}</p>
        </DetailBlock>
        <DetailBlock title="Warranty">
          <p className="text-sm text-muted-foreground">{warranty}</p>
        </DetailBlock>
        <DetailBlock title="Delivery">
          <p className="text-sm text-muted-foreground">{policyCopy.product.delivery}</p>
        </DetailBlock>
      </div>
    </section>
  );
}

function DetailBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="font-heading text-base font-semibold">{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function MobilePanel({
  title,
  children,
  open = false,
}: {
  title: string;
  children: ReactNode;
  open?: boolean;
}) {
  return (
    <details
      open={open || undefined}
      className="group rounded-lg border border-border bg-card px-4 py-1"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-sm py-2 text-sm font-semibold outline-none marker:content-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
        {title}
        <span
          aria-hidden="true"
          className="text-muted-foreground transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="border-t border-border py-3 text-sm leading-relaxed text-foreground/85">
        {children}
      </div>
    </details>
  );
}

function SpecList({ entries }: { entries: [string, string][] }) {
  if (entries.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">{policyCopy.product.specifications}</p>
    );
  }

  return (
    <dl className="divide-y divide-border overflow-hidden rounded-lg border border-border">
      {entries.map(([key, value]) => (
        <div
          key={key}
          className={cn(
            "grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-baseline sm:gap-6",
          )}
        >
          <dt className="text-sm font-medium text-muted-foreground">{formatSpecLabel(key)}</dt>
          <dd className="text-sm text-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
