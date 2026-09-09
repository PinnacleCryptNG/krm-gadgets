export const dealsCopy = {
  eyebrow: "Deals",
  title: "Selected gadget offers.",
  description: "Explore selected offers across the catalogue.",
  emptyTitle: "Nothing on offer right now.",
  emptyBody: "Check the catalogue for gadgets available on this storefront.",
  emptyFilterTitle: "No deals in this category.",
  emptyFilterBody: "Try another category or view every offer.",
  shopCta: "Shop Gadgets",
  showAll: "View all deals",
  resultsLabel: "Deal results",
} as const;

export const dealsSortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A–Z" },
] as const;
