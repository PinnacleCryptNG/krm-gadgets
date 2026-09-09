import type { NavItem, SocialNetwork } from "@/data/types";

export const site = {
  name: "KRM Gadgets",
  tagline: "Smart Tech. Better Choices.",
  description:
    "KRM Gadgets is a Nigerian gadget retailer for phones, laptops, audio, and wearables — with clear Naira pricing and genuine devices.",
  footerBlurb:
    "Phones, laptops, audio, and accessories — chosen with clear prices.",
  url: "https://krmgadgets.ng",
  locale: "en-NG",
  announcement: "New gadgets. Great value. Shop with confidence.",
  support: {
    email: null,
    phoneDisplay: null,
    phoneHref: null,
    hours: null,
    placeholder: "Contact details will be added here.",
  },
  location: {
    placeholder: "Store address will be added here.",
    country: "Nigeria",
  },
  social: [
    { id: "instagram", label: "Instagram", href: null },
    { id: "tiktok", label: "TikTok", href: null },
    { id: "facebook", label: "Facebook", href: null },
    { id: "x", label: "X", href: null },
  ] as const satisfies readonly SocialNetwork[],
} as const;

export const primaryNav: NavItem[] = [
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/#categories" },
  { label: "Deals", href: "/#deals" },
  { label: "About", href: "/#why-krm" },
];

export const footerNav = {
  shop: [
    { label: "Smartphones", href: "/shop?category=smartphones" },
    { label: "Laptops", href: "/shop?category=laptops" },
    { label: "Audio", href: "/shop?category=audio" },
    { label: "Wearables", href: "/shop?category=wearables" },
    { label: "Accessories", href: "/shop?category=accessories" },
  ],
  help: [
    { label: "Delivery", href: "/#why-krm" },
    { label: "Returns", href: "/#why-krm" },
    { label: "Warranty", href: "/#why-krm" },
    { label: "Contact", href: "/#connect" },
  ],
  company: [
    { label: "About KRM", href: "/#why-krm" },
    { label: "Buying guide", href: "/#why-krm" },
  ],
} as const;

export const logoAssets = {
  dark: "/brand/krm-logo-dark.svg",
  light: "/brand/krm-logo-light.svg",
  markDark: "/brand/krm-mark-dark.svg",
  markLight: "/brand/krm-mark-light.svg",
  favicon: "/brand/favicon.svg",
} as const;
