"use client";

import { useId, useState, type KeyboardEvent } from "react";
import Image from "next/image";

import type { Product } from "@/data/types";
import { getProductImageAlt } from "@/lib/commerce";
import { cn } from "@/lib/utils";

const imageFit: Record<string, string> = {
  smartphones: "object-contain p-8 sm:p-10 lg:p-12",
  laptops: "object-contain object-[center_42%] p-6 sm:p-8",
  tablets: "object-contain p-8 sm:p-10",
  audio: "object-contain p-6 sm:p-8",
  accessories: "object-contain p-6 sm:p-8",
  gaming: "object-contain p-6 sm:p-8",
  wearables: "object-contain p-10 sm:p-12",
};

export type ProductGalleryProps = {
  product: Product;
};

export function ProductGallery({ product }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const labelId = useId();
  const images = product.images;
  const current = images[active] ?? images[0];
  const currentAlt = getProductImageAlt(product, active);
  const fit = imageFit[product.category] ?? imageFit.accessories;
  const hasMultiple = images.length > 1;

  function select(index: number) {
    setActive(Math.min(Math.max(index, 0), images.length - 1));
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!hasMultiple) return;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      select((active + 1) % images.length);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      select((active - 1 + images.length) % images.length);
    }
  }

  return (
    <div
      className="flex min-w-0 flex-col gap-3 lg:grid lg:grid-cols-[5.25rem_minmax(0,1fr)] lg:items-start lg:gap-4"
      onKeyDown={onKeyDown}
    >
      <div
        className="relative order-1 aspect-square w-full overflow-hidden rounded-lg bg-white ring-1 ring-border lg:order-2 lg:min-h-[32rem]"
      >
        <Image
          src={current}
          alt={currentAlt}
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 50vw"
          className={cn(fit)}
        />
      </div>

      {hasMultiple ? (
        <div className="order-2 lg:order-1">
          <p id={labelId} className="sr-only">
            Product views
          </p>
          <ul
            role="list"
            aria-labelledby={labelId}
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-x-visible lg:overflow-y-auto lg:pb-0"
          >
            {images.map((src, index) => {
              const selected = index === active;
              const alt = getProductImageAlt(product, index);
              return (
                <li key={src} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => select(index)}
                    aria-label={alt}
                    aria-current={selected ? "true" : undefined}
                    aria-pressed={selected}
                    className={cn(
                      "relative block size-16 overflow-hidden rounded-md bg-white ring-1 transition-shadow sm:size-[4.5rem] lg:size-[4.75rem]",
                      selected
                        ? "ring-2 ring-primary ring-offset-2"
                        : "ring-border hover:ring-foreground/30",
                    )}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="76px"
                      className="object-contain p-1.5"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 flex justify-center gap-2 lg:hidden" aria-hidden="true">
            {images.map((src, index) => (
              <span
                key={`${src}-dot`}
                className={cn(
                  "size-2 rounded-full",
                  index === active ? "bg-primary" : "bg-border",
                )}
              />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
