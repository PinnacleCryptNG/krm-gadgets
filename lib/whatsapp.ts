import type { Product } from "@/data/types";
import { formatPrice } from "@/lib/commerce";

/**
 * Future-ready product enquiry copy.
 * Do not open a live WhatsApp chat or invent a KRM number.
 */
export function buildWhatsAppMessage(product: Product): string {
  return `Hello KRM Gadgets, I'm interested in the ${product.name} listed at ${formatPrice(product.price, product.currency)}.`;
}
