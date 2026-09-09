/**
 * Central customer-facing placeholder and disclosure copy.
 *
 * Do not scatter these strings through page components.
 * Do not invent phone numbers, emails, addresses, prices, or policies here.
 */

export const demoNotices = {
  siteProvisional:
    "Some business information shown on this demo is provisional and will be updated with KRM Gadgets' final details before launch.",
  footer:
    "Business details, policies and contact information will be updated with KRM Gadgets' final information before launch.",
  pricing: "Demo pricing — final pricing will be confirmed before launch.",
  deals: "Demo pricing — offers will be confirmed before launch.",
  cart: "Demo cart — products and prices are for demonstration.",
  checkout: "Demo checkout — no payment or order will be processed.",
  form: "Demo form — messaging will be connected before launch.",
  listing: "Demo listing",
} as const;

export type DemoNoticeId = keyof typeof demoNotices;

export const placeholders = {
  detailsComingSoon: "Details coming soon",
  toBeConfirmed: "To be confirmed",
  availableBeforeLaunch: "Available before launch",
  updatedBeforeLaunch: "Information will be updated before launch",
  socialLinks: "Social links coming soon",
  contact: {
    phone: "Details coming soon",
    whatsapp: "Details coming soon",
    email: "Details coming soon",
    address: "Details coming soon",
    hours: "To be confirmed",
  },
} as const;

export const policyCopy = {
  delivery: {
    intro:
      "Delivery arrangements for KRM Gadgets will be published here before launch. The notes below are provisional until those details are confirmed.",
    areas: "Delivery areas will be confirmed with KRM Gadgets before launch.",
    fees: "Delivery fees will be configured during the live checkout setup.",
    timeline:
      "Delivery timelines will be published once KRM Gadgets confirms its delivery process.",
  },
  warranty: {
    intro:
      "Warranty terms will be confirmed for each product before launch. Coverage can vary by device, so the final wording will sit with the relevant product as well as on this page.",
    sections: [
      {
        id: "coverage",
        title: "Warranty Coverage",
        body: "Warranty coverage will be confirmed for each product before launch. Terms may differ between devices.",
      },
      {
        id: "period",
        title: "Warranty Period",
        body: "The length of cover will be confirmed by KRM Gadgets for each product. No standard period is published on this demo.",
      },
      {
        id: "claims",
        title: "Making a Claim",
        body: "Claim steps will be added once KRM Gadgets confirms its warranty process. Until then, use the contact page.",
      },
    ],
  },
  returns: {
    intro:
      "KRM Gadgets' final return and exchange policy will be added before launch. This page is ready for that wording.",
    sections: [
      {
        id: "eligibility",
        title: "Eligibility",
        body: "Return and exchange eligibility will be confirmed by KRM Gadgets before launch.",
      },
      {
        id: "process",
        title: "How Returns Will Work",
        body: "The steps for returning or exchanging a product will be published with the confirmed policy.",
      },
      {
        id: "refunds",
        title: "Refunds",
        body: "Refund handling will be confirmed by KRM Gadgets as part of the live policy.",
      },
    ],
  },
  product: {
    inTheBox: "What's in the box will be confirmed for this product before launch.",
    specifications: "Specifications will be confirmed for this product before launch.",
    warranty:
      "Warranty information will be displayed on the relevant product before launch. Final warranty terms will be confirmed by KRM Gadgets.",
    delivery:
      "Delivery details for this order will be confirmed with KRM Gadgets before launch.",
  },
} as const;
