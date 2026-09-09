import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { Category, Product } from "@/data/types";

/**
 * Static commerce boundary for the KRM Gadgets storefront.
 *
 * Catalog currently reads local data files. Cart, checkout, payments,
 * orders, auth, email, and messaging are intentionally unimplemented so
 * those integrations can be introduced later without rebuilding the UI.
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

export function getProductBySlug(slug: string): Product | null {
  return products.find((product) => product.slug === slug) ?? null;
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
