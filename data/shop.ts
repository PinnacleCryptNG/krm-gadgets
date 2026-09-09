export const shopCopy = {
  breadcrumb: {
    home: "Home",
    shop: "Shop",
  },
  title: "Shop Gadgets",
  description:
    "Explore smartphones, laptops, audio, wearables and everyday tech.",
  searchPlaceholder: "Search phones, laptops, audio...",
  searchLabel: "Search the catalogue",
  filtersHeading: "Filters",
  categoryNavLabel: "Shop by category",
  resultsLabel: "Catalogue results",
  sortLabel: "Sort",
  emptyTitle: "No gadgets found",
  emptyBody: "Try changing your search or filters.",
  clearFilters: "Clear Filters",
  clearAll: "Clear all",
  applyFilters: "Apply filters",
  viewAll: "View All Gadgets",
  openFilters: "Filter",
  allCategories: "All",
} as const;

export const shopSortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest" },
  { value: "name-asc", label: "Name: A–Z" },
] as const;
