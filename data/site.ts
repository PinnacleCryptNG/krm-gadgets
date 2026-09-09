import {
  business,
  getPublishedSocials,
} from "@/data/business";
import type { NavItem, SocialNetwork } from "@/data/types";

export const site = {
  name: business.name,
  tagline: business.tagline,
  description: business.description,
  footerBlurb: business.footerBlurb,
  url: business.url,
  locale: business.locale,
  announcement: business.announcement,
  social: getPublishedSocials() as readonly SocialNetwork[],
} as const;

export const primaryNav: NavItem[] = [
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/#categories" },
  { label: "Deals", href: "/deals" },
  { label: "About", href: "/about" },
];

export const footerNav = {
  shop: [
    { label: "Shop", href: "/shop" },
    { label: "Deals", href: "/deals" },
    { label: "Smartphones", href: "/shop?category=smartphones" },
    { label: "Laptops", href: "/shop?category=laptops" },
    { label: "Audio", href: "/shop?category=audio" },
    { label: "Wearables", href: "/shop?category=wearables" },
  ],
  help: [
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Delivery", href: "/delivery" },
    { label: "Warranty", href: "/warranty" },
    { label: "Returns", href: "/returns" },
  ],
  company: [{ label: "About", href: "/about" }],
} as const;

export const logoAssets = {
  dark: "/brand/krm-logo-dark.svg",
  light: "/brand/krm-logo-light.svg",
  markDark: "/brand/krm-mark-dark.svg",
  markLight: "/brand/krm-mark-light.svg",
  favicon: "/brand/favicon.svg",
} as const;
