import type { NavItem } from "@/data/types";

export const site = {
  name: "KRM Gadgets",
  tagline: "Smart Tech. Better Choices.",
  description:
    "KRM Gadgets is a Nigerian gadget retailer for phones, laptops, audio, and wearables — with clear Naira pricing and genuine devices.",
  url: "https://krmgadgets.ng",
  locale: "en-NG",
  support: {
    email: "hello@krmgadgets.ng",
    phoneDisplay: "+234 (0) 201 885 4400",
    phoneHref: "tel:+2342018854400",
    hours: "Mon–Sat, 9:00–18:00 WAT",
  },
  location: {
    line1: "14 Adeola Odeku Street",
    line2: "Victoria Island, Lagos",
    country: "Nigeria",
  },
} as const;

export const primaryNav: NavItem[] = [
  { label: "Shop", href: "/#shop" },
  { label: "Categories", href: "/#categories" },
  { label: "Deals", href: "/#deals" },
  { label: "About", href: "/#about" },
];

export const footerNav = {
  shop: [
    { label: "Phones", href: "/#shop" },
    { label: "Laptops", href: "/#shop" },
    { label: "Audio", href: "/#shop" },
    { label: "Wearables", href: "/#shop" },
  ],
  help: [
    { label: "Delivery", href: "/#about" },
    { label: "Returns", href: "/#about" },
    { label: "Warranty", href: "/#about" },
    { label: "Contact", href: "/#about" },
  ],
  company: [
    { label: "About KRM", href: "/#about" },
    { label: "Store in Lagos", href: "/#about" },
    { label: "Buying guide", href: "/#about" },
  ],
} as const;

export const logoAssets = {
  dark: "/brand/krm-logo-dark.svg",
  light: "/brand/krm-logo-light.svg",
  markDark: "/brand/krm-mark-dark.svg",
  markLight: "/brand/krm-mark-light.svg",
  favicon: "/brand/favicon.svg",
} as const;
