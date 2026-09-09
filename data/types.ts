export type CurrencyCode = "NGN";

export type ProductBadge = "New" | "Sale" | "Limited";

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
  badge?: ProductBadge;
  shortDescription: string;
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  productCount: number;
  href: string;
  icon: "smartphone" | "laptop" | "headphones" | "watch";
};

export type NavItem = {
  label: string;
  href: string;
};
