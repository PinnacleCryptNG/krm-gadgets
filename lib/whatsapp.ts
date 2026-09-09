import type { Product } from "@/data/types";
import { formatPrice } from "@/lib/commerce";

/**
 * Enquiry message used when a live WhatsApp number is published
 * in `data/business.ts`. Do not invent a KRM number in the UI.
 */
export function buildWhatsAppMessage(product: Product): string {
  return `Hello KRM Gadgets, I'm interested in the ${product.name} listed at ${formatPrice(product.price, product.currency)}.`;
}
