import type { Product } from "@/data/types";
import { getCatalogProductById } from "@/lib/commerce";

export const CART_STORAGE_KEY = "krm-gadgets-cart-v1";
export const CART_MAX_QUANTITY = 99;

export type CartItem = {
  productId: string;
  quantity: number;
};

export type CartLine = {
  productId: string;
  quantity: number;
  product: Product;
  lineTotal: number;
};

export function clampQuantity(value: number): number {
  if (!Number.isFinite(value)) {
    return 1;
  }
  return Math.min(CART_MAX_QUANTITY, Math.max(1, Math.floor(value)));
}

export function normalizeCartItem(value: unknown): CartItem | null {
  if (typeof value !== "object" || value === null) {
    return null;
  }

  const record = value as { productId?: unknown; quantity?: unknown };
  if (typeof record.productId !== "string" || record.productId.length === 0) {
    return null;
  }

  const quantity =
    typeof record.quantity === "number"
      ? record.quantity
      : typeof record.quantity === "string"
        ? Number(record.quantity)
        : Number.NaN;

  if (!Number.isFinite(quantity)) {
    return null;
  }

  if (!getCatalogProductById(record.productId)) {
    return null;
  }

  return {
    productId: record.productId,
    quantity: clampQuantity(quantity),
  };
}

export function sanitizeCartItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const next: CartItem[] = [];
  for (const entry of value) {
    const item = normalizeCartItem(entry);
    if (!item) continue;
    const existing = next.find((row) => row.productId === item.productId);
    if (existing) {
      existing.quantity = clampQuantity(existing.quantity + item.quantity);
    } else {
      next.push(item);
    }
  }
  return next;
}

export function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) {
    return [];
  }

  try {
    return sanitizeCartItems(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function readStoredCart(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    return parseStoredCart(window.localStorage.getItem(CART_STORAGE_KEY));
  } catch {
    return [];
  }
}

export function writeStoredCart(items: CartItem[]): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Quota or private-mode failures should not break the demo.
  }
}

const EMPTY_CART: CartItem[] = [];
let cartSnapshot: CartItem[] = EMPTY_CART;
let cartHydrated = false;
const cartListeners = new Set<() => void>();

function emitCart() {
  cartListeners.forEach((listener) => listener());
}

function hydrateCartSnapshot() {
  if (cartHydrated || typeof window === "undefined") {
    return;
  }

  const stored = readStoredCart();
  cartSnapshot = stored.length === 0 ? EMPTY_CART : stored;
  cartHydrated = true;
}

function handleCartStorage(event: StorageEvent) {
  if (event.key !== CART_STORAGE_KEY) {
    return;
  }

  const next = parseStoredCart(event.newValue);
  cartSnapshot = next.length === 0 ? EMPTY_CART : next;
  emitCart();
}

export function subscribeToCart(listener: () => void) {
  hydrateCartSnapshot();
  if (typeof window !== "undefined" && cartListeners.size === 0) {
    window.addEventListener("storage", handleCartStorage);
  }
  cartListeners.add(listener);
  return () => {
    cartListeners.delete(listener);
    if (typeof window !== "undefined" && cartListeners.size === 0) {
      window.removeEventListener("storage", handleCartStorage);
    }
  };
}

export function getCartSnapshot(): CartItem[] {
  hydrateCartSnapshot();
  return cartSnapshot;
}

export function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

export function setCartSnapshot(next: CartItem[]) {
  cartSnapshot = next.length === 0 ? EMPTY_CART : next;
  cartHydrated = true;
  writeStoredCart(cartSnapshot);
  emitCart();
}

export function addToCart(
  items: CartItem[],
  productId: string,
  quantity = 1,
): CartItem[] {
  if (!getCatalogProductById(productId)) {
    return items;
  }

  const amount = clampQuantity(quantity);
  const existing = items.find((item) => item.productId === productId);
  if (!existing) {
    return [...items, { productId, quantity: amount }];
  }

  return items.map((item) =>
    item.productId === productId
      ? { ...item, quantity: clampQuantity(item.quantity + amount) }
      : item,
  );
}

export function removeFromCart(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.productId !== productId);
}

export function updateQuantity(
  items: CartItem[],
  productId: string,
  quantity: number,
): CartItem[] {
  if (!items.some((item) => item.productId === productId)) {
    return items;
  }

  if (!Number.isFinite(quantity) || quantity < 1) {
    return items;
  }

  return items.map((item) =>
    item.productId === productId
      ? { ...item, quantity: clampQuantity(quantity) }
      : item,
  );
}

export function clearCart(): CartItem[] {
  return [];
}

export function getCartItemCount(items: CartItem[]): number {
  return getCartLines(items).reduce((sum, line) => sum + line.quantity, 0);
}

export function getCartLines(items: CartItem[]): CartLine[] {
  const lines: CartLine[] = [];
  for (const item of items) {
    const product = getCatalogProductById(item.productId);
    if (!product) continue;
    lines.push({
      productId: item.productId,
      quantity: item.quantity,
      product,
      lineTotal: product.price * item.quantity,
    });
  }
  return lines;
}

export function getCartSubtotal(items: CartItem[]): number {
  return getCartLines(items).reduce((sum, line) => sum + line.lineTotal, 0);
}

export function isCartEmpty(items: CartItem[]): boolean {
  return getCartLines(items).length === 0;
}
