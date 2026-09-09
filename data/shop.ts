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
  emptySearchBody: "Nothing matched that search. Try another name, brand, or category.",
  emptyFiltersBody: "Try changing your filters to see more gadgets.",
  emptyCategoryBody: "This category will be listed when KRM merchandises those gadgets.",
  clearFilters: "Clear Filters",
  clearSearch: "Clear Search",
  clearAll: "Clear all",
  applyFilters: "Apply filters",
  viewAll: "Browse All Gadgets",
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
