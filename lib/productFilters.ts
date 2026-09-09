import type { Category, Product, ProductCondition } from "@/data/types";
import { shopCopy } from "@/data/shop";
import { isProductListed } from "@/lib/commerce";

export const shopSortValues = [
  "featured",
  "price-asc",
  "price-desc",
  "newest",
  "name-asc",
] as const;

export type ShopSort = (typeof shopSortValues)[number];

export type StockAvailability = "in-stock" | "out-of-stock";

export type ShopQuery = {
  q: string;
  category: string | null;
  brands: string[];
  minPrice: number | null;
  maxPrice: number | null;
  availability: StockAvailability[];
  conditions: ProductCondition[];
  sort: ShopSort;
};

export const defaultShopQuery: ShopQuery = {
  q: "",
  category: null,
  brands: [],
  minPrice: null,
  maxPrice: null,
  availability: [],
  conditions: [],
  sort: "featured",
};

export type CatalogPriceBounds = {
  min: number;
  max: number;
};

const availabilityValues: StockAvailability[] = ["in-stock", "out-of-stock"];

function readParam(
  params: Pick<URLSearchParams, "get" | "getAll">,
  key: string,
): string | null {
  const value = params.get(key);
  if (!value) {
    return null;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function unique(values: string[]): string[] {
  return [...new Set(values.filter(Boolean))];
}

function parseInteger(value: string | null): number | null {
  if (!value) {
    return null;
  }
  const parsed = Number.parseInt(value.replace(/,/g, ""), 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function isShopSort(value: string | null): value is ShopSort {
  return shopSortValues.includes(value as ShopSort);
}

function isAvailability(value: string): value is StockAvailability {
  return availabilityValues.includes(value as StockAvailability);
}

export function parseShopQuery(
  params: Pick<URLSearchParams, "get" | "getAll">,
  allowedCategories: readonly string[],
): ShopQuery {
  const category = readParam(params, "category");
  const sort = readParam(params, "sort");
  const brands = unique(
    params.getAll("brand").flatMap((value) => value.split(",")),
  ).map((brand) => brand.trim().toLowerCase());
  const availability = unique(
    params.getAll("availability").flatMap((value) => value.split(",")),
  ).filter(isAvailability);
  const conditions = unique(
    params.getAll("condition").flatMap((value) => value.split(",")),
  ).filter((value): value is ProductCondition => value === "new");

  return {
    q: readParam(params, "q") ?? "",
    category:
      category && allowedCategories.includes(category) ? category : null,
    brands,
    minPrice: parseInteger(readParam(params, "min")),
    maxPrice: parseInteger(readParam(params, "max")),
    availability,
    conditions,
    sort: isShopSort(sort) ? sort : "featured",
  };
}

export function serializeShopQuery(query: ShopQuery): string {
  const params = new URLSearchParams();
  const q = query.q.trim();

  if (q) {
    params.set("q", q);
  }
  if (query.category) {
    params.set("category", query.category);
  }
  for (const brand of query.brands) {
    params.append("brand", brand);
  }
  if (query.minPrice != null) {
    params.set("min", String(query.minPrice));
  }
  if (query.maxPrice != null) {
    params.set("max", String(query.maxPrice));
  }
  for (const item of query.availability) {
    params.append("availability", item);
  }
  for (const item of query.conditions) {
    params.append("condition", item);
  }
  if (query.sort !== "featured") {
    params.set("sort", query.sort);
  }

  return params.toString();
}

export function catalogBrands(products: Product[]): string[] {
  return [...new Set(products.map((product) => product.brand))].sort((a, b) =>
    a.localeCompare(b),
  );
}

export function catalogConditions(products: Product[]): ProductCondition[] {
  return [...new Set(products.map((product) => product.condition))];
}

export function catalogAvailability(products: Product[]): StockAvailability[] {
  const options: StockAvailability[] = [];
  if (products.some(isProductListed)) {
    options.push("in-stock");
  }
  if (products.some((product) => !isProductListed(product))) {
    options.push("out-of-stock");
  }
  return options;
}

export function catalogPriceBounds(products: Product[]): CatalogPriceBounds {
  if (products.length === 0) {
    return { min: 0, max: 0 };
  }

  const prices = products.map((product) => product.price);
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}

export function matchesSearch(
  product: Product,
  query: string,
  categories: readonly Category[],
): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return true;
  }

  const categoryName =
    categories.find((category) => category.slug === product.category)?.name ??
    product.category;

  const haystack = [
    product.name,
    product.brand,
    product.category,
    categoryName,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(needle);
}

export function filterProducts(
  products: Product[],
  query: ShopQuery,
  categories: readonly Category[],
): Product[] {
  const minPrice = query.minPrice;
  const maxPrice = query.maxPrice;

  return products.filter((product) => {
    if (query.category && product.category !== query.category) {
      return false;
    }

    if (
      query.brands.length > 0 &&
      !query.brands.includes(product.brand.toLowerCase())
    ) {
      return false;
    }

    if (minPrice != null && product.price < minPrice) {
      return false;
    }

    if (maxPrice != null && product.price > maxPrice) {
      return false;
    }

    if (query.availability.length > 0) {
      const listed = isProductListed(product);
      const matchesAvailability =
        (query.availability.includes("in-stock") && listed) ||
        (query.availability.includes("out-of-stock") && !listed);
      if (!matchesAvailability) {
        return false;
      }
    }

    if (
      query.conditions.length > 0 &&
      !query.conditions.includes(product.condition)
    ) {
      return false;
    }

    return matchesSearch(product, query.q, categories);
  });
}

export function sortProducts(
  products: Product[],
  sort: ShopSort,
  catalogOrder: readonly Product[],
): Product[] {
  const order = new Map(
    catalogOrder.map((product, index) => [product.id, index]),
  );
  const byCatalog = (a: Product, b: Product) =>
    (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0);

  const copy = [...products];

  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price || byCatalog(a, b));
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price || byCatalog(a, b));
    case "name-asc":
      return copy.sort(
        (a, b) => a.name.localeCompare(b.name) || byCatalog(a, b),
      );
    case "newest":
      return copy.sort((a, b) => {
        const aNew = a.badge === "New" ? 0 : 1;
        const bNew = b.badge === "New" ? 0 : 1;
        return aNew - bNew || byCatalog(a, b);
      });
    case "featured":
    default:
      return copy.sort(byCatalog);
  }
}

export function filterAndSortProducts(
  products: Product[],
  query: ShopQuery,
  categories: readonly Category[],
): Product[] {
  return sortProducts(filterProducts(products, query, categories), query.sort, products);
}

export function hasActiveFilters(query: ShopQuery): boolean {
  return (
    query.q.trim().length > 0 ||
    query.category != null ||
    query.brands.length > 0 ||
    query.minPrice != null ||
    query.maxPrice != null ||
    query.availability.length > 0 ||
    query.conditions.length > 0
  );
}

export type CatalogueEmptyAction = "clear-search" | "clear-filters" | "clear-all";

export type CatalogueEmptyCopy = {
  title: string;
  body: string;
  primary: { label: string; action: CatalogueEmptyAction };
  secondary?: { label: string; href: string };
};

function comingSoonTitle(name: string): string {
  if (name.toLowerCase() === "audio") {
    return "Audio gadgets are coming soon.";
  }
  return `${name} are coming soon.`;
}

export function getShopEmptyCopy(
  query: ShopQuery,
  categories: readonly Category[],
  catalog: readonly Product[],
): CatalogueEmptyCopy {
  const otherFilters =
    query.brands.length > 0 ||
    query.minPrice != null ||
    query.maxPrice != null ||
    query.availability.length > 0 ||
    query.conditions.length > 0;

  if (query.q.trim()) {
    return {
      title: shopCopy.emptyTitle,
      body: shopCopy.emptySearchBody,
      primary: { label: shopCopy.clearSearch, action: "clear-search" },
      secondary: { label: shopCopy.viewAll, href: "/shop" },
    };
  }

  if (query.category && !otherFilters) {
    const inCategory = catalog.filter(
      (product) => product.category === query.category,
    );
    const category = categories.find((item) => item.slug === query.category);
    if (inCategory.length === 0 && category) {
      return {
        title: comingSoonTitle(category.name),
        body: shopCopy.emptyCategoryBody,
        primary: { label: shopCopy.viewAll, action: "clear-all" },
      };
    }
  }

  return {
    title: shopCopy.emptyTitle,
    body: shopCopy.emptyFiltersBody,
    primary: { label: shopCopy.clearFilters, action: "clear-filters" },
    secondary: { label: shopCopy.viewAll, href: "/shop" },
  };
}

export function formatResultCount(count: number): string {
  if (count === 0) {
    return "No products found";
  }
  if (count === 1) {
    return "1 product";
  }
  return `${count} products`;
}

export function conditionLabel(condition: ProductCondition): string {
  if (condition === "new") {
    return "New";
  }
  return condition;
}

export function availabilityLabel(value: StockAvailability): string {
  return value === "in-stock" ? "In stock" : "Out of stock";
}
