import type {
  BusinessField,
  ContentStatus,
  FaqItem,
  PolicySection,
  SocialNetwork,
  SocialNetworkId,
  TrustSignal,
} from "@/data/types";

/**
 * Central KRM Gadgets business configuration.
 *
 * Insert verified client details here. Components read this file and should
 * not hardcode phone numbers, addresses, policies, or social URLs.
 */
export const business = {
  name: "KRM Gadgets",
  tagline: "Smart Tech. Better Choices.",
  description:
    "KRM Gadgets is a Nigerian gadget retailer for phones, laptops, audio, and wearables, with clear Naira pricing.",
  footerBlurb:
    "Phones, laptops, audio, and accessories — chosen with clear prices.",
  url: "https://krmgadgets.ng",
  locale: "en-NG",
  announcement: "New gadgets. Great value. Shop with confidence.",
  positioning:
    "KRM Gadgets is built around making modern technology easier to discover, compare and buy.",
  phone: {
    label: "Phone",
    value: null,
    href: null,
    status: "placeholder",
    placeholder: "Contact details will be added before launch.",
  } satisfies BusinessField,
  whatsapp: {
    label: "WhatsApp",
    value: null,
    href: null,
    status: "placeholder",
    placeholder: "A WhatsApp number will be published before launch.",
  } satisfies BusinessField,
  email: {
    label: "Email",
    value: null,
    href: null,
    status: "placeholder",
    placeholder: "Contact details will be added before launch.",
  } satisfies BusinessField,
  address: {
    label: "Location",
    value: null,
    href: null,
    status: "placeholder",
    placeholder: "Store address will be added before launch.",
  } satisfies BusinessField,
  openingHours: {
    label: "Opening Hours",
    value: null,
    href: null,
    status: "placeholder",
    placeholder: "Opening hours will be published before launch.",
  } satisfies BusinessField,
  socials: {
    instagram: {
      id: "instagram",
      label: "Instagram",
      href: null,
      status: "placeholder",
    },
    facebook: {
      id: "facebook",
      label: "Facebook",
      href: null,
      status: "placeholder",
    },
    tiktok: {
      id: "tiktok",
      label: "TikTok",
      href: null,
      status: "placeholder",
    },
    x: {
      id: "x",
      label: "X",
      href: null,
      status: "placeholder",
    },
  } satisfies Record<SocialNetworkId, SocialNetwork>,
  trust: [
    {
      id: "genuine",
      icon: "shield",
      title: "Genuine Products",
      body: "Product authenticity information will be confirmed by KRM.",
      status: "placeholder",
    },
    {
      id: "warranty",
      icon: "warranty",
      title: "Warranty",
      body: "Warranty information will be published before launch.",
      status: "placeholder",
    },
    {
      id: "checkout",
      icon: "lock",
      title: "Secure Checkout",
      body: "Secure payment integration will be connected before launch.",
      status: "placeholder",
    },
    {
      id: "delivery",
      icon: "truck",
      title: "Delivery",
      body: "Delivery coverage and timelines will be confirmed by KRM.",
      status: "placeholder",
    },
  ] satisfies TrustSignal[],
  delivery: {
    title: "Delivery Information",
    intro:
      "This page will hold KRM Gadgets delivery coverage, timelines, and fees once those details are confirmed.",
    sections: [
      {
        id: "areas",
        title: "Delivery Areas",
        body: "Delivery areas will be confirmed by KRM Gadgets.",
        status: "placeholder",
      },
      {
        id: "times",
        title: "Delivery Times",
        body: "Delivery timelines will be published before launch.",
        status: "placeholder",
      },
      {
        id: "fees",
        title: "Delivery Fees",
        body: "Delivery fees will be calculated during the live checkout implementation.",
        status: "placeholder",
      },
      {
        id: "processing",
        title: "Order Processing",
        body: "Order processing steps will be published before launch.",
        status: "placeholder",
      },
      {
        id: "pickup",
        title: "Pickup",
        body: "Pickup options will be confirmed by KRM Gadgets.",
        status: "placeholder",
      },
    ] satisfies PolicySection[],
  },
  warranty: {
    title: "Warranty",
    intro:
      "Warranty terms vary by product and will be confirmed by KRM Gadgets. This page is ready for the live policy.",
    sections: [
      {
        id: "coverage",
        title: "Warranty Coverage",
        body: "Warranty coverage will be confirmed by KRM Gadgets before launch.",
        status: "placeholder",
      },
      {
        id: "period",
        title: "Warranty Period",
        body: "Warranty terms vary by product and will be confirmed by KRM Gadgets.",
        status: "placeholder",
      },
      {
        id: "covered",
        title: "What Is Covered",
        body: "Covered issues will be listed here once KRM publishes the warranty policy.",
        status: "placeholder",
      },
      {
        id: "not-covered",
        title: "What Is Not Covered",
        body: "Exclusions will be listed here once KRM publishes the warranty policy.",
        status: "placeholder",
      },
      {
        id: "claim",
        title: "How To Make A Claim",
        body: "Claim steps will be published before launch. Until then, use the contact page to reach KRM Gadgets.",
        status: "placeholder",
      },
    ] satisfies PolicySection[],
  },
  returns: {
    title: "Returns & Exchanges",
    intro:
      "KRM Gadgets' return and exchange policy will be published before launch. Nothing on this page is a live commercial term.",
    sections: [
      {
        id: "eligibility",
        title: "Eligibility",
        body: "Return eligibility will be confirmed by KRM Gadgets.",
        status: "placeholder",
      },
      {
        id: "window",
        title: "Return Window",
        body: "The return window will be published before launch.",
        status: "placeholder",
      },
      {
        id: "condition",
        title: "Condition Requirements",
        body: "Condition requirements for returns and exchanges will be confirmed by KRM Gadgets.",
        status: "placeholder",
      },
      {
        id: "exchange",
        title: "Exchange Process",
        body: "The exchange process will be published before launch.",
        status: "placeholder",
      },
      {
        id: "refunds",
        title: "Refunds",
        body: "Refund rules will be confirmed by KRM Gadgets before launch.",
        status: "placeholder",
      },
    ] satisfies PolicySection[],
  },
} as const;

export const aboutCopy = {
  hero: {
    eyebrow: "About KRM Gadgets",
    title: business.tagline,
    body: business.positioning,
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
        title: "Support before you buy",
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
        body: "Delivery, warranty, and returns pages are ready for KRM to publish confirmed terms.",
      },
    ],
  },
  experience: {
    title: "Customer experience",
    body: "Browse the catalogue, open a product page, and add items to a demo cart. Payment, live inventory, and order tracking are not connected yet.",
  },
  cta: {
    title: "Ready to look around?",
    body: "Start with the catalogue, or leave a message on the contact page.",
    primary: { label: "Shop Gadgets", href: "/shop" },
    secondary: { label: "Contact KRM", href: "/contact" },
  },
} as const;

export const contactCopy = {
  title: "Contact KRM Gadgets",
  intro:
    "Use this page to reach KRM Gadgets once live contact details are published. Direct phone, WhatsApp, and email are not listed yet.",
  formIntro: "Send a message",
  formNote: "Demo form — messages will be connected when KRM Gadgets goes live.",
  socialPlaceholder: "Social accounts will be linked here.",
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
      { label: "Product information", href: "/about" },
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
      "Product authenticity information will be confirmed by KRM Gadgets before launch.",
    status: "placeholder",
  },
  {
    id: "delivery",
    question: "Do you offer delivery?",
    answer:
      "Delivery options will be confirmed by KRM Gadgets before launch.",
    status: "placeholder",
  },
  {
    id: "areas",
    question: "Where does KRM Gadgets deliver?",
    answer: "Delivery areas will be confirmed by KRM Gadgets.",
    status: "placeholder",
  },
  {
    id: "warranty",
    question: "Do products come with warranty?",
    answer:
      "Warranty terms vary by product and will be confirmed by KRM Gadgets.",
    status: "placeholder",
  },
  {
    id: "payment",
    question: "What payment methods do you accept?",
    answer:
      "Payment methods will be published when checkout is connected. This demo does not process payment.",
    status: "placeholder",
  },
  {
    id: "whatsapp",
    question: "Can I order through WhatsApp?",
    answer:
      "A WhatsApp number has not been published. WhatsApp ordering details will be added before launch.",
    status: "placeholder",
  },
  {
    id: "inspect",
    question: "Can I inspect my gadget before payment?",
    answer: "Inspection options will be confirmed by KRM Gadgets before launch.",
    status: "placeholder",
  },
  {
    id: "timeline",
    question: "How long does delivery take?",
    answer: "Delivery timelines will be published before launch.",
    status: "placeholder",
  },
  {
    id: "returns",
    question: "Can I return or exchange a product?",
    answer:
      "Return and exchange terms will be confirmed by KRM Gadgets before launch.",
    status: "placeholder",
  },
  {
    id: "contact",
    question: "How can I contact KRM Gadgets?",
    answer:
      "Use the contact page. Phone, WhatsApp, email, and social accounts will be added before launch.",
    status: "placeholder",
  },
];

export const comingSoonLabel = "Coming soon";
export const detailsToBeAdded = "Details to be added";

export function isLiveStatus(status: ContentStatus): boolean {
  return status === "live";
}

export function getSocialNetworks(): SocialNetwork[] {
  return Object.values(business.socials);
}

export function getPublishedSocials(): SocialNetwork[] {
  return getSocialNetworks().filter((network) => Boolean(network.href));
}

export function getContactFields(): BusinessField[] {
  return [
    business.phone,
    business.whatsapp,
    business.email,
    business.address,
    business.openingHours,
  ];
}

export function displayBusinessValue(field: BusinessField): string {
  if (field.value && field.status === "live") {
    return field.value;
  }
  return field.placeholder;
}
