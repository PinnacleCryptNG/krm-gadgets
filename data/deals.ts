export const dealsCopy = {
  eyebrow: "Deals",
  title: "Smart tech. Better prices.",
  description: "Explore current offers across selected gadgets.",
  disclosure: "Demo pricing — offers will be confirmed before launch.",
  emptyTitle: "Nothing on offer right now.",
  emptyBody: "Check back soon for new KRM Gadgets deals.",
  emptyFilterTitle: "No deals in this category.",
  emptyFilterBody: "Try another category or view every current offer.",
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
