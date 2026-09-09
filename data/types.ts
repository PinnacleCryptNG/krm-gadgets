export type CurrencyCode = "NGN";

export type ProductBadge = "New" | "Sale" | "Limited";

export type CategoryIcon =
  | "smartphone"
  | "laptop"
  | "tablet"
  | "headphones"
  | "watch"
  | "cable"
  | "gamepad";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  currency: CurrencyCode;
  image: string;
  imageAlt: string;
  inStock: boolean;
  featured?: boolean;
  deal?: boolean;
  badge?: ProductBadge;
  shortDescription: string;
  /** Demo catalog only — not a live stock claim. */
  demo: true;
};

export type Category = {
  slug: string;
  name: string;
  label: string;
  description: string;
  productCount: number;
  href: string;
  icon: CategoryIcon;
};

export type NavItem = {
  label: string;
  href: string;
};

export type SocialNetwork = {
  id: "instagram" | "tiktok" | "facebook" | "x";
  label: string;
  /** Null until a real account is supplied. */
  href: string | null;
};

export type DemoTestimonial = {
  id: string;
  rating: number;
  quote: string;
  name: string;
  location?: string;
  /** Placeholder copy — not a real customer review. */
  isDemo: true;
};
