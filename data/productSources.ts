import type { ProductImageSource } from "@/data/types";

/**
 * Internal documentation for demo product photography.
 * Do not render these URLs on the customer-facing storefront.
 */
export const productSources: ProductImageSource[] = [
  {
    productId: "demo_galaxy_s25",
    source: "Samsung Newsroom Global Media Library",
    sourceUrl: "https://news.samsung.com/medialibrary/global/photo/59213",
    manufacturer: "Samsung",
    notes: "Galaxy S25 Navy official press still (front and rear). Additional crops from Samsung UK Scene7 gallery SM-S931 (S25, not S25+). Homepage cards use a rear-focused crop of the Navy press still.",
  },
  {
    productId: "demo_pixel_9",
    source: "Placeholder — official Pixel 9 porcelain packshot not sourced",
    sourceUrl: "https://store.google.com/product/pixel_9",
    manufacturer: "Google",
    notes: "Google Store and blog.google assets were not available as a clean, single-device porcelain rear packshot without watermarks. Catalogue uses a labelled placeholder.",
  },
  {
    productId: "demo_macbook_air_13",
    source: "Apple Support tech specifications",
    sourceUrl:
      "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/mba_13_m3_2024_hero.png",
    manufacturer: "Apple",
    notes: "13-inch MacBook Air with M3, Silver, open front view from Apple’s M3 tech-spec hero.",
  },
  {
    productId: "demo_ipad_air",
    source: "Apple Support tech specifications",
    sourceUrl:
      "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/ipad-air-11-inch-m2.png",
    manufacturer: "Apple",
    notes: "iPad Air 11-inch (M2) Blue official tech-spec render. Color lineup from Apple Newsroom, May 2024.",
  },
  {
    productId: "demo_sony_xm5",
    source: "Sony Japan official product photography",
    sourceUrl: "https://www.sony.jp/products/picture/WH-1000XM5.jpg",
    manufacturer: "Sony",
    notes: "Official WH-1000XM5 packshot. Black unit cropped from the three-colour studio lineup.",
  },
  {
    productId: "demo_galaxy_watch7",
    source: "Placeholder — official Watch7 studio render not sourced",
    sourceUrl: "https://news.samsung.com/global/samsungs-expanded-wearables-portfolio-unlocks-intelligent-health-experiences-for-all",
    manufacturer: "Samsung",
    notes: "Samsung Newsroom Unpacked wearables photos showed Watch Ultra / lifestyle shots, not a clean Watch7 packshot. Catalogue uses a labelled placeholder.",
  },
  {
    productId: "demo_galaxy_buds",
    source: "Placeholder — official Buds3 Pro packshot not sourced",
    sourceUrl: "https://news.samsung.com/global/tag/galaxy-buds3-pro",
    manufacturer: "Samsung",
    notes: "Newsroom interview photos were lifestyle/group shots, not a clean product packshot.",
  },
  {
    productId: "demo_mx_master",
    source: "Logitech official product media",
    sourceUrl:
      "https://resource.logitech.com/content/dam/logitech/en/products/mice/mx-master-3s/2025-update/mx-master-3s-bluetooth-edition-left-front-view-graphite-new-8.png",
    manufacturer: "Logitech",
    notes: "MX Master 3S Graphite, official 3/4 front and top studio renders.",
  },
  {
    productId: "demo_galaxy_a56",
    source: "Samsung Global Newsroom",
    sourceUrl:
      "https://news.samsung.com/global/samsung-marks-a-step-forward-with-ai-for-everyone-by-introducing-new-galaxy-a56-5g-galaxy-a36-5g-and-galaxy-a26-5g",
    manufacturer: "Samsung",
    notes: "Official Galaxy A56 5G press still from the March 2025 A-series announcement. Rear crop used on merchandised cards; promotional 'Awesome' strip at the bottom of the source frame was trimmed.",
  },
  {
    productId: "demo_anker_power",
    source: "Placeholder — clean Anker 737 packshot not sourced",
    sourceUrl: "https://www.anker.com/products/a1289",
    manufacturer: "Anker",
    notes: "Anker.com assets for A1289 included promotional text, exploded internals, and banners. Catalogue uses a labelled placeholder instead of those overlays.",
  },
  {
    productId: "demo_dualsense",
    source: "PlayStation official product media",
    sourceUrl:
      "https://gmedia.playstation.com/is/image/SIEPDC/dualsense-controller-image-block-01-ps5-26jun20",
    manufacturer: "Sony Interactive Entertainment",
    notes: "Official DualSense White studio packshot from PlayStation media CDN.",
  },
];
