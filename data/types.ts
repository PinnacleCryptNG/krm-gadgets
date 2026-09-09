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

export type ProductCondition = "new";

export type ProductVariant = {
  id: string;
  label: string;
  value: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  currency: CurrencyCode;
  /** Preferred catalogue image first. Additional views follow. */
  images: string[];
  thumbnail: string;
  /** Alt text for the primary / card image. */
  imageAlt: string;
  /** Per-view alt text aligned with `images`. */
  imageAlts: string[];
  description: string;
  specifications: Record<string, string>;
  variants: ProductVariant[];
  /** Demo quantity only — not a live warehouse figure. */
  stock: number;
  condition: ProductCondition;
  warranty: string;
  featured?: boolean;
  deal?: boolean;
  badge?: ProductBadge;
  /**
   * When false, the product is held out of homepage merchandising
   * until authentic product photography is available.
   */
  merchandise: boolean;
  /** Demo catalogue SKU — not live inventory. */
  isDemo: true;
};

export type ProductImageSourceType = "official-manufacturer" | "placeholder";

export type ProductImageSourceAsset = {
  path: string;
  sourceUrl: string;
  description: string;
  sourceType: ProductImageSourceType;
};

export type ProductImageSource = {
  productId: string;
  manufacturer: string;
  sourceType: ProductImageSourceType;
  sourceUrl: string;
  /** Internal provenance flag — never shown on the storefront. */
  verified: boolean;
  assetDescription?: string;
  source?: string;
  images?: ProductImageSourceAsset[];
  notes?: string;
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
  id: SocialNetworkId;
  label: string;
  href: string;
};

export type ContentStatus = "live" | "placeholder";

export type SocialNetworkId = "instagram" | "facebook" | "tiktok" | "x";

export type ConfigurableField = {
  value: string | null;
  status: ContentStatus;
};

export type ContactFieldId = "phone" | "whatsapp" | "email" | "address" | "hours";

export type ContactFieldView = {
  id: ContactFieldId;
  label: string;
  display: string;
  href: string | null;
};

export type PolicySection = {
  id: string;
  title: string;
  body: string;
};

export type TrustSignal = {
  id: string;
  title: string;
  body: string;
  icon: "shield" | "warranty" | "lock" | "truck";
  status: ContentStatus;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  status: ContentStatus;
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
