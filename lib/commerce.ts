import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { Category, Product } from "@/data/types";

/**
 * Static commerce boundary for the KRM Gadgets storefront.
 *
 * Catalog currently reads local data files. Cart state is client-side and
 * demo-only. Payments, orders, auth, email, and live messaging are
 * intentionally unimplemented so those integrations can be introduced later
 * without rebuilding the UI.
 */
export const commerceConfig = {
  currency: "NGN",
  locale: "en-NG",
  catalogSource: "static",
  paymentsProvider: null,
  authProvider: null,
  orderProvider: null,
  messagingProvider: null,
} as const;

export function getProducts(): Product[] {
  return products;
}

export function hasAuthenticImagery(product: Product): boolean {
  if (!product.merchandise) {
    return false;
  }

  return product.images.every((src) => !src.includes("placeholder"));
}

export function getCatalogProducts(): Product[] {
  return products.filter((product) => hasAuthenticImagery(product));
}

export function getFeaturedProducts(): Product[] {
  return products.filter(
    (product) => product.featured && hasAuthenticImagery(product),
  );
}

export function getDealProducts(): Product[] {
  return products.filter(
    (product) => product.deal && hasAuthenticImagery(product),
  );
}

export function getDealCategories(): Category[] {
  const slugs = new Set(getDealProducts().map((product) => product.category));
  return getCategories().filter((category) => slugs.has(category.slug));
}

export function getProductBySlug(slug: string): Product | null {
  return products.find((product) => product.slug === slug) ?? null;
}

export function getProductById(id: string): Product | null {
  return products.find((product) => product.id === id) ?? null;
}

export function getCatalogProductById(id: string): Product | null {
  const product = getProductById(id);
  if (!product || !hasAuthenticImagery(product)) {
    return null;
  }
  return product;
}

export function getCatalogProductBySlug(slug: string): Product | null {
  const product = getProductBySlug(slug);
  if (!product || !hasAuthenticImagery(product)) {
    return null;
  }
  return product;
}

export function getProductHref(product: Pick<Product, "slug">): string {
  return `/product/${product.slug}`;
}

export function getProductImageAlt(product: Product, index = 0): string {
  return product.imageAlts[index] ?? product.imageAlt;
}

export function getProductSavings(product: Product): number | null {
  if (
    typeof product.compareAtPrice === "number" &&
    product.compareAtPrice > product.price
  ) {
    return product.compareAtPrice - product.price;
  }
  return null;
}

const relatedCategories: Record<string, string[]> = {
  smartphones: ["tablets", "wearables", "audio"],
  laptops: ["tablets", "accessories"],
  tablets: ["laptops", "smartphones"],
  audio: ["accessories", "smartphones"],
  accessories: ["laptops", "audio", "gaming"],
  gaming: ["audio", "accessories"],
  wearables: ["smartphones", "audio"],
};

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const catalog = getCatalogProducts().filter((item) => item.id !== product.id);
  const sameCategory = catalog.filter((item) => item.category === product.category);
  const nearby = relatedCategories[product.category] ?? [];
  const relatedCategory = catalog.filter(
    (item) => nearby.includes(item.category) && item.category !== product.category,
  );
  const remaining = catalog.filter(
    (item) => item.category !== product.category && !nearby.includes(item.category),
  );

  return [...sameCategory, ...relatedCategory, ...remaining].slice(0, limit);
}

export function formatSpecLabel(key: string): string {
  return key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
}

export function getCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(slug: string): Category | null {
  return categories.find((category) => category.slug === slug) ?? null;
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((product) => product.category === slug);
}

export function getProductThumbnail(product: Product): string {
  return product.thumbnail || product.images[0];
}

export function isProductListed(product: Product): boolean {
  return product.stock > 0;
}

export function formatPrice(
  amount: number,
  currency: Product["currency"] = commerceConfig.currency,
): string {
  return new Intl.NumberFormat(commerceConfig.locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
