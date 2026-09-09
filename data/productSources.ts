import type { ProductImageSource } from "@/data/types";

/**
 * Internal documentation for demo product photography.
 * Do not render these URLs on the customer-facing storefront.
 *
 * Every customer-facing merchandised image must originate from the
 * manufacturer's official website or official media library.
 */
export const productSources: ProductImageSource[] = [
  {
    productId: "demo_galaxy_s25",
    manufacturer: "Samsung",
    sourceType: "official-manufacturer",
    sourceUrl: "https://news.samsung.com/medialibrary/global/photo/59213",
    verified: true,
    assetDescription: "Galaxy S25 Navy official press still",
    source: "Samsung Newsroom Global Media Library / Samsung UK Scene7",
    images: [
      {
        path: "/products/smartphones/samsung-galaxy-s25-navy-rear.webp",
        sourceUrl: "https://news.samsung.com/medialibrary/global/photo/59213",
        description: "Galaxy S25 Navy rear view, camera array visible",
        sourceType: "official-manufacturer",
      },
      {
        path: "/products/smartphones/samsung-galaxy-s25-navy-back.webp",
        sourceUrl: "https://news.samsung.com/medialibrary/global/photo/59213",
        description: "Galaxy S25 Navy rear and front views",
        sourceType: "official-manufacturer",
      },
      {
        path: "/products/smartphones/samsung-galaxy-s25-navy.webp",
        sourceUrl:
          "https://images.samsung.com/is/image/samsung/p6pim/uk/sm-s931bzkdeua/gallery",
        description: "Galaxy S25 (SM-S931, not S25+) Navy 3/4 rear view",
        sourceType: "official-manufacturer",
      },
      {
        path: "/products/smartphones/samsung-galaxy-s25-navy-front.webp",
        sourceUrl: "https://news.samsung.com/medialibrary/global/photo/59213",
        description: "Galaxy S25 Navy front view",
        sourceType: "official-manufacturer",
      },
    ],
    notes:
      "Verified Galaxy S25 Navy (not S25+ or Ultra). Additional crops from Samsung UK Scene7 gallery SM-S931.",
  },
  {
    productId: "demo_pixel_9",
    manufacturer: "Google",
    sourceType: "placeholder",
    sourceUrl: "https://store.google.com/product/pixel_9",
    verified: false,
    assetDescription: "Placeholder — official Pixel 9 porcelain packshot not sourced",
    source: "Placeholder",
    notes:
      "Google Store assets were not available as a clean, single-device porcelain rear packshot without watermarks. Held out of merchandising.",
  },
  {
    productId: "demo_macbook_air_13",
    manufacturer: "Apple",
    sourceType: "official-manufacturer",
    sourceUrl:
      "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/mba_13_m3_2024_hero.png",
    verified: true,
    assetDescription: "13-inch MacBook Air with M3, Silver, open front view",
    source: "Apple Support tech specifications",
    images: [
      {
        path: "/products/laptops/macbook-air-13-m3-silver-open.webp",
        sourceUrl:
          "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/mba_13_m3_2024_hero.png",
        description: "MacBook Air 13-inch M3 Silver open front view",
        sourceType: "official-manufacturer",
      },
    ],
    notes:
      "Official Apple M3 13-inch Silver tech-spec hero. Newsroom keyboard and 2-up shots were not used: keyboard was Midnight, 2-up mixed Silver and Midnight.",
  },
  {
    productId: "demo_ipad_air",
    manufacturer: "Apple",
    sourceType: "official-manufacturer",
    sourceUrl:
      "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/ipad-air-11-inch-m2.png",
    verified: true,
    assetDescription: "iPad Air 11-inch (M2) Blue official tech-spec render",
    source: "Apple Support tech specifications",
    images: [
      {
        path: "/products/tablets/ipad-air-11-m2-blue.webp",
        sourceUrl:
          "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/ipad-air-11-inch-m2.png",
        description: "iPad Air 11-inch M2 Blue front and rear view",
        sourceType: "official-manufacturer",
      },
    ],
    notes:
      "Official Apple 11-inch M2 Blue render only. Color lineup and purple camera-detail Newsroom stills were not used on the storefront because they show other colours.",
  },
  {
    productId: "demo_sony_xm5",
    manufacturer: "Sony",
    sourceType: "official-manufacturer",
    sourceUrl: "https://www.sony.jp/products/picture/WH-1000XM5.jpg",
    verified: true,
    assetDescription: "Official WH-1000XM5 Black packshot",
    source: "Sony Japan official product photography",
    images: [
      {
        path: "/products/audio/sony-wh-1000xm5-black-card.webp",
        sourceUrl: "https://www.sony.jp/products/picture/WH-1000XM5.jpg",
        description: "Sony WH-1000XM5 Black 3/4 view",
        sourceType: "official-manufacturer",
      },
      {
        path: "/products/audio/sony-wh-1000xm5-black.webp",
        sourceUrl: "https://www.sony.jp/headphone/products/WH-1000XM5/",
        description: "Sony WH-1000XM5 Black studio packshot",
        sourceType: "official-manufacturer",
      },
    ],
    notes:
      "Official Sony WH-1000XM5 Black photography. The three-colour lineup was kept off the storefront so the listing shows only Black.",
  },
  {
    productId: "demo_galaxy_watch7",
    manufacturer: "Samsung",
    sourceType: "placeholder",
    sourceUrl:
      "https://news.samsung.com/global/samsungs-expanded-wearables-portfolio-unlocks-intelligent-health-experiences-for-all",
    verified: false,
    assetDescription: "Placeholder — official Watch7 studio render not sourced",
    source: "Placeholder",
    notes:
      "Samsung Newsroom Unpacked wearables photos showed Watch Ultra / lifestyle shots, not a clean Watch7 packshot.",
  },
  {
    productId: "demo_galaxy_buds",
    manufacturer: "Samsung",
    sourceType: "placeholder",
    sourceUrl: "https://news.samsung.com/global/tag/galaxy-buds3-pro",
    verified: false,
    assetDescription: "Placeholder — official Buds3 Pro packshot not sourced",
    source: "Placeholder",
    notes: "Newsroom interview photos were lifestyle/group shots, not a clean product packshot.",
  },
  {
    productId: "demo_mx_master",
    manufacturer: "Logitech",
    sourceType: "official-manufacturer",
    sourceUrl:
      "https://resource.logitech.com/content/dam/logitech/en/products/mice/mx-master-3s/2025-update/mx-master-3s-bluetooth-edition-left-front-view-graphite-new-8.png",
    verified: true,
    assetDescription: "MX Master 3S Graphite official 3/4 studio render",
    source: "Logitech official product media",
    images: [
      {
        path: "/products/accessories/logitech-mx-master-3s-graphite.webp",
        sourceUrl:
          "https://resource.logitech.com/content/dam/logitech/en/products/mice/mx-master-3s/2025-update/mx-master-3s-bluetooth-edition-left-front-view-graphite-new-8.png",
        description: "Logitech MX Master 3S Graphite 3/4 view",
        sourceType: "official-manufacturer",
      },
      {
        path: "/products/accessories/logitech-mx-master-3s-graphite-top.webp",
        sourceUrl:
          "https://resource.logitech.com/content/dam/logitech/en/products/mice/mx-master-3s/2025-update/mx-master-3s-bluetooth-edition-top-view-graphite-new-1.png",
        description: "Logitech MX Master 3S Graphite top view",
        sourceType: "official-manufacturer",
      },
      {
        path: "/products/accessories/logitech-mx-master-3s-graphite-profile.webp",
        sourceUrl:
          "https://resource.logitech.com/content/dam/logitech/en/products/mice/mx-master-3s/2025-update/mx-master-3s-bluetooth-edition-left-profile-view-graphite-new-4.png",
        description: "Logitech MX Master 3S Graphite left profile",
        sourceType: "official-manufacturer",
      },
    ],
    notes: "Official Logitech.com DAM studio renders of MX Master 3S Graphite only.",
  },
  {
    productId: "demo_galaxy_a56",
    manufacturer: "Samsung",
    sourceType: "official-manufacturer",
    sourceUrl:
      "https://www.samsung.com/sg/smartphones/galaxy-a/galaxy-a56-5g-awesome-graphite-128gb-sm-a566bzksxsp/",
    verified: true,
    assetDescription: "Galaxy A56 5G Awesome Graphite official product packshot",
    source: "Samsung official product page",
    images: [
      {
        path: "/products/smartphones/samsung-galaxy-a56-awesome-graphite-rear.webp",
        sourceUrl:
          "https://images.samsung.com/is/image/samsung/p6pim/sg/sm-a566bzksxsp/gallery/sg-galaxy-a56-5g-sm-a566-539178-sm-a566bzksxsp-thumb-546367761",
        description: "Galaxy A56 5G Awesome Graphite rear view",
        sourceType: "official-manufacturer",
      },
      {
        path: "/products/smartphones/samsung-galaxy-a56-awesome-graphite.webp",
        sourceUrl:
          "https://images.samsung.com/is/image/samsung/p6pim/sg/sm-a566bzksxsp/gallery/sg-galaxy-a56-5g-sm-a566-539178-sm-a566bzksxsp-thumb-546367761",
        description: "Galaxy A56 5G Awesome Graphite rear and front views",
        sourceType: "official-manufacturer",
      },
    ],
    notes:
      "Official Samsung.com Awesome Graphite (SM-A566) packshot. A two-colour Newsroom still and a promotional '6x OS Upgrades' render were not used on the storefront.",
  },
  {
    productId: "demo_anker_power",
    manufacturer: "Anker",
    sourceType: "placeholder",
    sourceUrl: "https://www.anker.com/products/a1289",
    verified: false,
    assetDescription: "Placeholder — clean Anker 737 packshot not sourced",
    source: "Placeholder",
    notes:
      "Anker.com assets for A1289 included promotional text, exploded internals, and banners.",
  },
  {
    productId: "demo_dualsense",
    manufacturer: "Sony Interactive Entertainment",
    sourceType: "official-manufacturer",
    sourceUrl:
      "https://gmedia.playstation.com/is/image/SIEPDC/dualsense-controller-image-block-01-ps5-26jun20",
    verified: true,
    assetDescription: "Official DualSense White studio packshot",
    source: "PlayStation official product media",
    images: [
      {
        path: "/products/gaming/sony-dualsense-white-card.webp",
        sourceUrl:
          "https://gmedia.playstation.com/is/image/SIEPDC/dualsense-controller-product-thumbnail-01-en-14sep21",
        description: "DualSense White front view",
        sourceType: "official-manufacturer",
      },
      {
        path: "/products/gaming/sony-dualsense-white.webp",
        sourceUrl:
          "https://gmedia.playstation.com/is/image/SIEPDC/dualsense-controller-image-block-01-ps5-26jun20",
        description: "DualSense White studio packshot",
        sourceType: "official-manufacturer",
      },
    ],
    notes: "Official PlayStation media CDN packshots of the White DualSense only.",
  },
];
