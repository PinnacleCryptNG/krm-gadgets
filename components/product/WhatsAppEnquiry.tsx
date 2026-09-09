import Link from "next/link";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  business,
  getWhatsAppHref,
  isLiveField,
} from "@/data/business";
import type { Product } from "@/data/types";
import { buildWhatsAppMessage } from "@/lib/whatsapp";

export type WhatsAppEnquiryProps = {
  product: Product;
};

export function WhatsAppEnquiry({ product }: WhatsAppEnquiryProps) {
  const whatsapp = business.contact.whatsapp;
  const live = isLiveField(whatsapp);
  const label = `Order ${product.name} via WhatsApp`;

  if (live) {
    const href = getWhatsAppHref(whatsapp.value, buildWhatsAppMessage(product));
    return (
      <Button asChild variant="outline" size="lg" className="w-full">
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
          <MessageCircle className="size-4" aria-hidden="true" />
          Order via WhatsApp
        </a>
      </Button>
    );
  }

  return (
    <Button asChild variant="outline" size="lg" className="w-full">
      <Link href="/contact" aria-label={`${label} — open the contact page`}>
        <MessageCircle className="size-4" aria-hidden="true" />
        Order via WhatsApp
      </Link>
    </Button>
  );
}
