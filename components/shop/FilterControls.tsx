import type { Category, ProductCondition } from "@/data/types";
import { formatPrice } from "@/lib/commerce";
import {
  availabilityLabel,
  conditionLabel,
  type CatalogPriceBounds,
  type ShopQuery,
  type StockAvailability,
} from "@/lib/productFilters";
import { cn } from "@/lib/utils";

export type FilterControlsProps = {
  query: ShopQuery;
  onChange: (patch: Partial<ShopQuery>) => void;
  categories: readonly Category[];
  brands: readonly string[];
  conditions: readonly ProductCondition[];
  availability: readonly StockAvailability[];
  priceBounds: CatalogPriceBounds;
  idPrefix?: string;
};

export function FilterControls({
  query,
  onChange,
  categories,
  brands,
  conditions,
  availability,
  priceBounds,
  idPrefix = "shop",
}: FilterControlsProps) {
  const minId = `${idPrefix}-price-min`;
  const maxId = `${idPrefix}-price-max`;

  return (
    <div className="flex flex-col gap-7">
      <fieldset className="min-w-0">
        <legend className="font-heading text-sm font-semibold">Category</legend>
        <div className="mt-3 flex flex-col gap-1">
          <RadioRow
            name={`${idPrefix}-category`}
            checked={query.category == null}
            onChange={() => onChange({ category: null })}
            label="All"
          />
          {categories.map((category) => (
            <RadioRow
              key={category.slug}
              name={`${idPrefix}-category`}
              checked={query.category === category.slug}
              onChange={() => onChange({ category: category.slug })}
              label={category.name}
            />
          ))}
        </div>
      </fieldset>

      {brands.length > 0 ? (
        <fieldset className="min-w-0">
          <legend className="font-heading text-sm font-semibold">Brand</legend>
          <div className="mt-3 flex flex-col gap-1">
            {brands.map((brand) => {
              const slug = brand.toLowerCase();
              return (
                <CheckRow
                  key={brand}
                  id={`${idPrefix}-brand-${slug}`}
                  checked={query.brands.includes(slug)}
                  onChange={(checked) =>
                    onChange({
                      brands: checked
                        ? [...query.brands, slug]
                        : query.brands.filter((item) => item !== slug),
                    })
                  }
                  label={brand}
                />
              );
            })}
          </div>
        </fieldset>
      ) : null}

      <fieldset className="min-w-0">
        <legend className="font-heading text-sm font-semibold">Price</legend>
        <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-end gap-2">
          <div className="min-w-0">
            <label htmlFor={minId} className="text-xs text-muted-foreground">
              Min
            </label>
            <input
              id={minId}
              type="number"
              inputMode="numeric"
              min={priceBounds.min}
              max={priceBounds.max}
              step={1000}
              placeholder={String(priceBounds.min)}
              value={query.minPrice ?? ""}
              onChange={(event) =>
                onChange({
                  minPrice: parseOptionalAmount(event.target.value),
                })
              }
              className={priceInputClass}
            />
          </div>
          <span className="pb-2.5 text-muted-foreground" aria-hidden="true">
            —
          </span>
          <div className="min-w-0">
            <label htmlFor={maxId} className="text-xs text-muted-foreground">
              Max
            </label>
            <input
              id={maxId}
              type="number"
              inputMode="numeric"
              min={priceBounds.min}
              max={priceBounds.max}
              step={1000}
              placeholder={String(priceBounds.max)}
              value={query.maxPrice ?? ""}
              onChange={(event) =>
                onChange({
                  maxPrice: parseOptionalAmount(event.target.value),
                })
              }
              className={priceInputClass}
            />
          </div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {formatPrice(priceBounds.min)} – {formatPrice(priceBounds.max)}
        </p>
      </fieldset>

      {availability.length > 0 ? (
        <fieldset className="min-w-0">
          <legend className="font-heading text-sm font-semibold">
            Availability
          </legend>
          <div className="mt-3 flex flex-col gap-1">
            {availability.map((item) => (
              <CheckRow
                key={item}
                id={`${idPrefix}-availability-${item}`}
                checked={query.availability.includes(item)}
                onChange={(checked) =>
                  onChange({
                    availability: checked
                      ? [...query.availability, item]
                      : query.availability.filter((value) => value !== item),
                  })
                }
                label={availabilityLabel(item)}
              />
            ))}
          </div>
        </fieldset>
      ) : null}

      {conditions.length > 0 ? (
        <fieldset className="min-w-0">
          <legend className="font-heading text-sm font-semibold">Condition</legend>
          <div className="mt-3 flex flex-col gap-1">
            {conditions.map((item) => (
              <CheckRow
                key={item}
                id={`${idPrefix}-condition-${item}`}
                checked={query.conditions.includes(item)}
                onChange={(checked) =>
                  onChange({
                    conditions: checked
                      ? [...query.conditions, item]
                      : query.conditions.filter((value) => value !== item),
                  })
                }
                label={conditionLabel(item)}
              />
            ))}
          </div>
        </fieldset>
      ) : null}
    </div>
  );
}

function parseOptionalAmount(value: string): number | null {
  if (value.trim() === "") {
    return null;
  }
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : null;
}

const priceInputClass =
  "mt-1 h-11 w-full min-w-0 rounded-md border border-input bg-background px-2.5 text-sm tabular-nums outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

function RadioRow({
  name,
  checked,
  onChange,
  label,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-md px-1 text-sm">
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className={cn(
          "size-4 shrink-0 accent-primary",
          "focus-visible:ring-3 focus-visible:ring-ring/50",
        )}
      />
      <span>{label}</span>
    </label>
  );
}

function CheckRow({
  checked,
  onChange,
  label,
  id,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  id: string;
}) {
  return (
    <div className="flex min-h-11 items-center gap-2.5 px-1">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="size-4 shrink-0 accent-primary focus-visible:ring-3 focus-visible:ring-ring/50"
      />
      <label htmlFor={id} className="cursor-pointer text-sm">
        {label}
      </label>
    </div>
  );
}
