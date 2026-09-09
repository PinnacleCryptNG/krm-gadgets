import type { Category } from "@/data/types";

export const categories: Category[] = [
  {
    slug: "phones",
    name: "Phones",
    description: "Flagship and everyday Android and iOS devices.",
    productCount: 24,
    href: "#phones",
    icon: "smartphone",
  },
  {
    slug: "laptops",
    name: "Laptops",
    description: "Work, school, and creative machines.",
    productCount: 16,
    href: "#laptops",
    icon: "laptop",
  },
  {
    slug: "audio",
    name: "Audio",
    description: "Headphones, earbuds, and speakers.",
    productCount: 19,
    href: "#audio",
    icon: "headphones",
  },
  {
    slug: "wearables",
    name: "Wearables",
    description: "Watches and trackers that stay out of the way.",
    productCount: 11,
    href: "#wearables",
    icon: "watch",
  },
];
