import { placeholders, policyCopy } from "@/data/notices";
import type {
  ConfigurableField,
  ContactFieldId,
  ContactFieldView,
  ContentStatus,
  FaqItem,
  PolicySection,
  SocialNetwork,
  SocialNetworkId,
  TrustSignal,
} from "@/data/types";

/**
 * Single source of truth for KRM Gadgets business details.
 *
 * How to go live with a field:
 * 1. Set `value` to the real information.
 * 2. Set `status` to `"live"`.
 *
 * Components read this file. Do not hardcode phone numbers, emails,
 * addresses, social URLs, delivery fees, or policy terms in the UI.
 *
 * Socials take a full URL (or `null`). Contact links are built automatically:
 * phone → tel:, WhatsApp → wa.me, email → mailto:.
 */
function field(value: string | null = null, status: ContentStatus = "placeholder"): ConfigurableField {
  return { value, status };
}

export const business = {
  name: "KRM Gadgets",
  tagline: "Smart Tech. Better Choices.",
  description:
    "KRM Gadgets makes modern technology easier to discover, compare and buy — from smartphones and computers to audio, gaming and everyday accessories.",
  footerBlurb:
    "Phones, laptops, audio, and accessories — presented with clear Naira prices.",
  url: "https://krmgadgets.ng",
  locale: "en-NG",
  announcement: "Smart Tech. Better Choices.",
  positioning:
    "KRM Gadgets is built around making modern technology easier to discover, compare and buy.",
  positioningDetail:
    "From smartphones and computers to audio, gaming and everyday accessories, the storefront is designed to make finding the right technology simple.",

  contact: {
    phone: field(),
    whatsapp: field(),
    email: field(),
    address: field(),
    hours: field(),
  },

  socials: {
    instagram: null,
    facebook: null,
    tiktok: null,
    x: null,
  } as Record<SocialNetworkId, string | null>,

  delivery: {
    areas: field(),
    fees: field(),
    timeline: field(),
  },

  warranty: {
    information: field(),
  },

  returns: {
    information: field(),
  },

  trust: [
    {
      id: "catalogue",
      icon: "shield",
      title: "Thoughtful Catalogue",
      body: "Browse phones, computers, audio, gaming and accessories with clear product pages.",
      status: "placeholder",
    },
    {
      id: "warranty",
      icon: "warranty",
      title: "Warranty",
      body: "Warranty terms will be confirmed for each product before launch.",
      status: "placeholder",
    },
    {
      id: "checkout",
      icon: "lock",
      title: "Checkout",
      body: "Payment will be connected before launch. This preview does not process orders.",
      status: "placeholder",
    },
    {
      id: "delivery",
      icon: "truck",
      title: "Delivery",
      body: "Delivery areas will be confirmed with KRM Gadgets before launch.",
      status: "placeholder",
    },
  ] satisfies TrustSignal[],
};

const CONTACT_LABELS: Record<ContactFieldId, string> = {
  phone: "Phone",
  whatsapp: "WhatsApp",
  email: "Email",
  address: "Location",
  hours: "Opening Hours",
};

const SOCIAL_LABELS: Record<SocialNetworkId, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  x: "X",
};

export function isLiveField(field: ConfigurableField): field is ConfigurableField & { value: string } {
  return field.status === "live" && Boolean(field.value);
}

export function resolveField(field: ConfigurableField, fallback: string): string {
  if (isLiveField(field)) {
    return field.value;
  }
  return fallback;
}

export function getPhoneHref(value: string): string {
  return `tel:${value.replace(/[^\d+]/g, "")}`;
}

export function getEmailHref(value: string): string {
  return `mailto:${value.trim()}`;
}

export function getWhatsAppHref(value: string, text?: string): string {
  const digits = value.replace(/\D/g, "");
  const url = new URL(`https://wa.me/${digits}`);
  if (text) {
    url.searchParams.set("text", text);
  }
  return url.toString();
}

export function getContactHref(id: ContactFieldId, value: string, text?: string): string | null {
  switch (id) {
    case "phone":
      return getPhoneHref(value);
    case "whatsapp":
      return getWhatsAppHref(value, text);
    case "email":
      return getEmailHref(value);
    default:
      return null;
  }
}

export function getContactFields(): ContactFieldView[] {
  return (Object.keys(CONTACT_LABELS) as ContactFieldId[]).map((id) => {
    const item = business.contact[id];
    const live = isLiveField(item);
    return {
      id,
      label: CONTACT_LABELS[id],
      display: live ? item.value : placeholders.contact[id],
      href: live ? getContactHref(id, item.value) : null,
    };
  });
}

export function getPublishedSocials(): SocialNetwork[] {
  return (Object.keys(SOCIAL_LABELS) as SocialNetworkId[]).flatMap((id) => {
    const href = business.socials[id];
    if (!href) {
      return [];
    }
    return [{ id, label: SOCIAL_LABELS[id], href }];
  });
}

export function getDeliveryContent(): { title: string; intro: string; sections: PolicySection[] } {
  return {
    title: "Delivery",
    intro: policyCopy.delivery.intro,
    sections: [
      {
        id: "areas",
        title: "Delivery Areas",
        body: resolveField(business.delivery.areas, policyCopy.delivery.areas),
      },
      {
        id: "fees",
        title: "Delivery Fees",
        body: resolveField(business.delivery.fees, policyCopy.delivery.fees),
      },
      {
        id: "timeline",
        title: "Delivery Timelines",
        body: resolveField(business.delivery.timeline, policyCopy.delivery.timeline),
      },
    ],
  };
}

export function getWarrantyContent(): { title: string; intro: string; sections: PolicySection[] } {
  const information = business.warranty.information;
  if (isLiveField(information)) {
    return {
      title: "Warranty",
      intro: information.value,
      sections: [],
    };
  }
  return {
    title: "Warranty",
    intro: policyCopy.warranty.intro,
    sections: [...policyCopy.warranty.sections],
  };
}

export function getReturnsContent(): { title: string; intro: string; sections: PolicySection[] } {
  const information = business.returns.information;
  if (isLiveField(information)) {
    return {
      title: "Returns & Exchanges",
      intro: information.value,
      sections: [],
    };
  }
  return {
    title: "Returns & Exchanges",
    intro: policyCopy.returns.intro,
    sections: [...policyCopy.returns.sections],
  };
}

export const aboutCopy = {
  hero: {
    eyebrow: "About KRM Gadgets",
    title: business.tagline,
    body: business.positioning,
    detail: business.positioningDetail,
  },
  standsFor: {
    title: "What KRM Gadgets stands for",
    body: "Clear product information, straightforward Naira pricing, and a storefront that is easy to browse — on a phone or a desktop.",
    points: [
      {
        title: "Easy to compare",
        body: "Devices are grouped by category so you can move from phones to laptops to audio without hunting.",
      },
      {
        title: "Clear prices",
        body: "Catalogue prices are shown in Nigerian Naira. Live checkout totals will be confirmed when payment is connected.",
      },
      {
        title: "A place to ask",
        body: "Questions can go through the contact page. Phone, WhatsApp, and email details will be added before launch.",
      },
    ],
  },
  why: {
    title: "Why shop with KRM",
    items: [
      {
        title: "A focused gadget shop",
        body: "KRM Gadgets is built for people choosing phones, computers, audio, and everyday tech accessories.",
      },
      {
        title: "Information first",
        body: "Each listing is there to help you understand the device before you add it to a cart.",
      },
      {
        title: "Policies in one place",
        body: "Delivery, warranty, and returns pages are ready for KRM Gadgets' confirmed terms.",
      },
    ],
  },
  experience: {
    title: "Customer experience",
    body: "Browse the catalogue, open a product page, and add items to a cart. Payment, live inventory, and order tracking will be connected before launch.",
  },
  cta: {
    title: "Ready to look around?",
    body: "Start with the catalogue, or leave a note on the contact page.",
    primary: { label: "Shop Gadgets", href: "/shop" },
    secondary: { label: "Contact KRM", href: "/contact" },
  },
} as const;

export const contactCopy = {
  title: "Contact KRM Gadgets",
  intro:
    "Use this page to get in touch with KRM Gadgets. Phone, WhatsApp, email, and location details will appear here as soon as they are confirmed.",
  formIntro: "Send a message",
} as const;

export const supportCopy = {
  title: "Need help choosing a gadget?",
  body: "Talk to KRM Gadgets about the right device for you.",
  cta: { label: "Contact KRM", href: "/contact" },
  product: {
    title: "Need help with this gadget?",
    body: "Contact KRM Gadgets before ordering.",
  },
  cart: {
    title: "Shopping with KRM Gadgets",
    links: [
      { label: "About KRM Gadgets", href: "/about" },
      { label: "Warranty information", href: "/warranty" },
      { label: "Delivery information", href: "/delivery" },
    ],
  },
  checkout: {
    links: [
      { label: "Delivery information", href: "/delivery" },
      { label: "Warranty", href: "/warranty" },
      { label: "Returns", href: "/returns" },
    ],
  },
} as const;

export const faqItems: FaqItem[] = [
  {
    id: "genuine",
    question: "Are KRM Gadgets products genuine?",
    answer:
      "Product authenticity details will be confirmed by KRM Gadgets before launch and shown with the relevant listing.",
    status: "placeholder",
  },
  {
    id: "delivery",
    question: "Do you offer delivery?",
    answer:
      "Delivery areas will be confirmed with KRM Gadgets before launch. This page will be updated as soon as coverage is set.",
    status: "placeholder",
  },
  {
    id: "areas",
    question: "Where does KRM Gadgets deliver?",
    answer: "Delivery areas will be confirmed with KRM Gadgets before launch.",
    status: "placeholder",
  },
  {
    id: "warranty",
    question: "Do KRM Gadgets products come with warranty?",
    answer:
      "Warranty information will be displayed on the relevant product before launch. Final warranty terms will be confirmed by KRM Gadgets.",
    status: "placeholder",
  },
  {
    id: "payment",
    question: "What payment methods do you accept?",
    answer:
      "Payment methods will be published when checkout is connected. This preview does not process payment.",
    status: "placeholder",
  },
  {
    id: "whatsapp",
    question: "Can I order through WhatsApp?",
    answer:
      "WhatsApp ordering will be available once KRM Gadgets publishes a number. Until then, use the contact page.",
    status: "placeholder",
  },
  {
    id: "inspect",
    question: "Can I inspect my gadget before payment?",
    answer:
      "Inspection options will be confirmed with KRM Gadgets before launch.",
    status: "placeholder",
  },
  {
    id: "timeline",
    question: "How long does delivery take?",
    answer:
      "Delivery timelines will be published once KRM Gadgets confirms its delivery process.",
    status: "placeholder",
  },
  {
    id: "returns",
    question: "Can I return or exchange a product?",
    answer:
      "KRM Gadgets' final return and exchange policy will be added before launch.",
    status: "placeholder",
  },
  {
    id: "contact",
    question: "How can I contact KRM Gadgets?",
    answer:
      "Use the contact page. Phone, WhatsApp, email, and social links will appear there as soon as they are confirmed.",
    status: "placeholder",
  },
];
