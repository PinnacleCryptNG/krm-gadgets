export const homeCopy = {
  hero: {
    eyebrow: "KRM Gadgets",
    headline: "Your Next Gadget Starts Here.",
    body: "Discover smartphones, laptops, audio, wearables and accessories built for the way you live.",
    primaryCta: { label: "Shop Gadgets", href: "/shop" },
    secondaryCta: { label: "Explore Deals", href: "/deals" },
    mosaic: [
      {
        src: "/products/smartphones/samsung-galaxy-s25-navy-back.webp",
        alt: "Samsung Galaxy S25 in Navy, rear view with the triple camera array visible.",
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
  categories: {
    title: "Shop by Category",
    description: "Find the tech you need, all in one place.",
  },
  featured: {
    title: "Featured Gadgets",
    description: "Popular picks worth taking a closer look at.",
    cta: { label: "View All Gadgets", href: "/shop" },
  },
  deals: {
    title: "Deals Worth Checking Out.",
    description: "Get more from your next upgrade with selected offers.",
    cta: { label: "View All Deals", href: "/deals" },
  },
  why: {
    title: "Why Shop With KRM?",
    items: [
      {
        icon: "badgeCheck" as const,
        title: "Clear product pages",
        body: "See the device, the price in Naira, and the details before you add it to a cart.",
      },
      {
        icon: "scale" as const,
        title: "Straightforward pricing",
        body: "Catalogue prices are shown up front. Live checkout totals will be confirmed when payment is connected.",
      },
      {
        icon: "timer" as const,
        title: "Delivery, when published",
        body: "Delivery coverage and timelines will be confirmed by KRM Gadgets.",
      },
      {
        icon: "messages" as const,
        title: "A way to get in touch",
        body: "Use the contact page. Phone, WhatsApp, and email details will be added before launch.",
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
