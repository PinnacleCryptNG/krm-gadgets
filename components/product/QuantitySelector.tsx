"use client";

import { Minus, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

export type QuantitySelectorProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  id?: string;
  className?: string;
};

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  id = "quantity",
  className,
}: QuantitySelectorProps) {
  const decrease = () => onChange(Math.max(min, value - 1));
  const increase = () => onChange(Math.min(max, value + 1));

  return (
    <div className={cn("inline-flex items-center", className)}>
      <div className="inline-flex overflow-hidden rounded-md border border-border">
        <button
          type="button"
          onClick={decrease}
          disabled={value <= min}
          aria-label="Decrease quantity"
          className="inline-flex size-11 items-center justify-center text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <p
          id={id}
          aria-live="polite"
          className="flex min-w-11 items-center justify-center border-x border-border text-sm font-semibold tabular-nums"
        >
          {value}
        </p>
        <button
          type="button"
          onClick={increase}
          disabled={value >= max}
          aria-label="Increase quantity"
          className="inline-flex size-11 items-center justify-center text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
