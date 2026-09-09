"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/data/types";
import { buildWhatsAppMessage } from "@/lib/whatsapp";

export type WhatsAppEnquiryProps = {
  product: Product;
};

export function WhatsAppEnquiry({ product }: WhatsAppEnquiryProps) {
  const [open, setOpen] = useState(false);
  const message = buildWhatsAppMessage(product);
  const noteId = `whatsapp-demo-${product.id}`;

  return (
    <div className="flex flex-col gap-1">
      <Button
        type="button"
        variant="outline"
        size="lg"
        className="w-full"
        onClick={() => setOpen(true)}
        aria-label={`Order ${product.name} via WhatsApp (demo)`}
        aria-describedby={open ? noteId : undefined}
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        Order via WhatsApp
      </Button>
      {open ? (
        <p id={noteId} className="text-xs leading-relaxed text-muted-foreground" role="status">
          Demo preview — a WhatsApp number has not been published. Enquiry copy: “{message}”
        </p>
      ) : null}
    </div>
  );
}
