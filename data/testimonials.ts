import type { DemoTestimonial } from "@/data/types";

/**
 * Unused homepage layout quotes. Not rendered on the storefront.
 * These are not reviews from KRM Gadgets customers and must not be
 * presented as social proof.
 */
export const testimonials: DemoTestimonial[] = [
  {
    id: "demo_quote_1",
    rating: 5,
    quote:
      "I wanted a store that lists devices clearly and prices I can compare. This is the kind of layout I look for.",
    name: "Ada O.",
    location: "Lagos",
    isDemo: true,
  },
  {
    id: "demo_quote_2",
    rating: 5,
    quote:
      "The categories made it easy to jump from phones to audio without hunting around the page.",
    name: "Chinedu M.",
    location: "Abuja",
    isDemo: true,
  },
  {
    id: "demo_quote_3",
    rating: 4,
    quote:
      "I care about support after the sale. Seeing that called out up front is what I expect from a serious retailer.",
    name: "Fatima S.",
    location: "Port Harcourt",
    isDemo: true,
  },
];
