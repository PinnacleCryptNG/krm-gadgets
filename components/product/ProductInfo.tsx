"use client";

import { useId, useState } from "react";

import { AddToCartButton } from "@/components/commerce/AddToCartButton";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { WhatsAppEnquiry } from "@/components/product/WhatsAppEnquiry";
import { SupportCTA } from "@/components/support/SupportCTA";
import { Badge } from "@/components/ui/badge";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { supportCopy } from "@/data/business";
import { demoNotices } from "@/data/notices";
import type { Product } from "@/data/types";
import {
  formatPrice,
  getProductSavings,
  isProductListed,
} from "@/lib/commerce";

const badgeVariant = {
  New: "default",
  Sale: "sale",
  Limited: "navy",
} as const;

export type ProductInfoProps = {
  product: Product;
};

export function ProductInfo({ product }: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1);
  const quantityId = useId();
  const listed = isProductListed(product);
  const savings = getProductSavings(product);
  const badge = product.badge ? badgeVariant[product.badge] : undefined;

  return (
    <div className="min-w-0">
      <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
        {product.brand}
      </p>
      <div className="mt-2 flex flex-wrap items-start gap-2">
        <h1 className="font-heading text-heading font-bold text-balance">
          {product.name}
        </h1>
        {product.badge ? (
          <Badge variant={badge} className="mt-1">
            {product.badge}
          </Badge>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p className="font-heading text-2xl font-bold tabular-nums sm:text-[1.75rem]">
          {formatPrice(product.price, product.currency)}
        </p>
        {product.compareAtPrice ? (
          <p className="text-base tabular-nums text-muted-foreground line-through">
            {formatPrice(product.compareAtPrice, product.currency)}
          </p>
        ) : null}
        {savings ? (
          <p className="text-sm font-medium text-success">
            Save {formatPrice(savings, product.currency)}
          </p>
        ) : null}
      </div>

      <p className="mt-3 text-sm">
        <span className={listed ? "font-medium text-success" : "font-medium text-danger"}>
          {listed ? "In stock" : "Out of stock"}
        </span>
        <span className="text-muted-foreground"> · {demoNotices.listing}</span>
      </p>
      <DemoNotice id="pricing" variant="subtle" className="mt-1" />

      <p className="mt-5 text-sm leading-relaxed text-foreground/85 sm:text-base">
        {product.description}
      </p>

      <div className="mt-6">
        <label htmlFor={quantityId} className="mb-2 block text-sm font-medium">
          Quantity
        </label>
        <QuantitySelector
          id={quantityId}
          value={quantity}
          onChange={setQuantity}
          itemName={product.name}
        />
      </div>

      <div className="mt-5 flex flex-col gap-3">
        <AddToCartButton
          productId={product.id}
          productName={product.name}
          quantity={quantity}
          disabled={!listed}
          size="lg"
          openDrawerOnAdd
        />
        <WhatsAppEnquiry product={product} />
        <SupportCTA
          title={supportCopy.product.title}
          body={supportCopy.product.body}
        />
      </div>
    </div>
  );
}
