export const homeCopy = {
  hero: {
    eyebrow: "KRM Gadgets",
    headline: "Your Next Gadget Starts Here.",
    body: "Discover smartphones, laptops, audio, wearables and accessories built for the way you live.",
    primaryCta: { label: "Shop Gadgets", href: "/#categories" },
    secondaryCta: { label: "Explore Deals", href: "/#deals" },
    mosaic: [
      {
        src: "/products/smartphones/samsung-galaxy-s25-navy.webp",
        alt: "Samsung Galaxy S25 in Navy, rear and front official press photo.",
        className: "object-contain object-center p-2 sm:p-3",
      },
      {
        src: "/products/laptops/macbook-air-13-m3-silver-open.webp",
        alt: "13-inch MacBook Air with M3 in Silver, open.",
        className: "object-contain object-center p-2 sm:p-3",
      },
      {
        src: "/products/gaming/sony-dualsense-white.webp",
        alt: "Sony DualSense wireless controller in White.",
        className: "object-contain object-center p-3 sm:p-4",
      },
      {
        src: "/products/tablets/ipad-air-11-m2-blue.webp",
        alt: "iPad Air 11-inch with M2 in Blue.",
        className: "object-contain object-center p-2 sm:p-3",
      },
    ],
  },
  trust: [
    { icon: "shieldCheck" as const, title: "Genuine Products" },
    { icon: "tag" as const, title: "Competitive Prices" },
    { icon: "truck" as const, title: "Fast Delivery" },
    { icon: "headset" as const, title: "Customer Support" },
  ],
  categories: {
    title: "Shop by Category",
    description: "Find the tech you need, all in one place.",
  },
  featured: {
    title: "Featured Gadgets",
    description:
      "Popular picks with official product photography. Prices are demo data, not a live stock list.",
  },
  deals: {
    title: "Deals Worth Checking Out.",
    description:
      "Sample offers for layout only. Prices and availability are demo data, not a live inventory claim.",
    cta: { label: "View All Deals", href: "/deals" },
  },
  why: {
    title: "Why Shop With KRM?",
    items: [
      {
        icon: "badgeCheck" as const,
        title: "Authentic Gadgets",
        body: "Shop with confidence.",
      },
      {
        icon: "scale" as const,
        title: "Fair Pricing",
        body: "Quality technology at competitive prices.",
      },
      {
        icon: "timer" as const,
        title: "Fast Delivery",
        body: "Get your order delivered with less waiting.",
      },
      {
        icon: "messages" as const,
        title: "Real Support",
        body: "Help before and after your purchase.",
      },
    ],
  },
  testimonials: {
    title: "What Shoppers Look For",
    description:
      "Sample comments for layout only. These are demo quotes, not reviews from KRM customers.",
  },
  social: {
    title: "Stay Connected With KRM",
    description: "New arrivals, deals and everyday tech inspiration.",
    placeholderNote: "Social accounts will be linked here.",
  },
} as const;
