export type ProductCategory =
  | "cinematic"
  | "hybrid"
  | "travel"
  | "camcorder"
  | "vlogging"
  | "pocket";

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  cinematic: "Cinematic",
  hybrid: "Hybrid",
  travel: "Travel",
  camcorder: "Camcorder",
  vlogging: "Vlogging",
  pocket: "Pocket",
};

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  price?: number;
  mrp?: number;
  asin?: string;
  newAsin?: string;
  amazonUrl?: string;
  videoRes: string;
  photoRes: string;
  zoom: string;
  keyFeatures: string[];
  specs: ProductSpec[];
  images: string[];
  badge?: string;
  inStock: boolean;
  comingSoon?: boolean;
  bestsellerRank?: number;
}

function amazonLink(asin?: string): string | undefined {
  return asin ? `https://www.amazon.in/dp/${asin}` : undefined;
}

function productImages(slug: string, count: number): string[] {
  return Array.from({ length: count }, (_, i) =>
    i === 0 ? `/products/${slug}/hero.webp` : `/products/${slug}/${i + 1}.webp`
  );
}

export const products: Product[] = [
  {
    slug: "noir",
    name: "Noir",
    tagline: "10X optical zoom. 4K cinematic. Built to be obsessed over.",
    description:
      "Noir is the flagship — a 4K, 75MP camera built for creators who refuse to crop their way to a close-up. True 10X optical glass, a full touchscreen, WiFi export straight to your phone, and enough battery to outlast the shoot.",
    category: "cinematic",
    asin: "B0DT74K936",
    videoRes: "4K",
    photoRes: "75MP",
    zoom: "10X Optical",
    keyFeatures: [
      "10X true optical zoom",
      "4K video, 75MP stills",
      "Photography and vlogging modes",
      "Full touchscreen control",
      "WiFi + companion app export",
      "USB-C fast charging",
      "Lens cover included",
      "32GB SD card included",
      "1500mAh battery",
      "Standard / High / Ultra-High image quality modes",
    ],
    specs: [
      { label: "Video resolution", value: "4K" },
      { label: "Photo resolution", value: "75MP" },
      { label: "Zoom", value: "10X optical" },
      { label: "Display", value: "Touchscreen" },
      { label: "Connectivity", value: "WiFi, USB-C" },
      { label: "Battery", value: "1500mAh" },
      { label: "Storage included", value: "32GB SD card" },
      { label: "In the box", value: "Camera, lens cover, SD card, USB-C cable" },
    ],
    images: productImages("noir", 4),
    badge: "Flagship",
    inStock: true,
    bestsellerRank: 1,
  },
  {
    slug: "reflex",
    name: "Reflex",
    tagline: "Front and rear cameras. One touchscreen. Zero compromises.",
    description:
      "Reflex is the dual-lens hybrid built for creators who switch between shooting and vlogging mid-take. Front and rear 4K sensors, a 4-inch ultra-HD touchscreen, HDMI out, and a webcam mode that turns it into a streaming rig in seconds.",
    category: "hybrid",
    asin: "B0D9HJ34SW",
    newAsin: "B0H7JMHTJG",
    videoRes: "4K @ 30fps",
    photoRes: "64MP",
    zoom: "16X Digital",
    keyFeatures: [
      "Dual lens — front and rear camera",
      "4K 30fps video, 64MP stills",
      "16X digital zoom",
      "4.0\" ultra-HD IPS touchscreen",
      "HDMI output",
      "Built-in flash",
      "Webcam mode",
      "Records while charging",
      "Selfie timer",
      "Supports SD cards up to 256GB",
      "3000mAh battery",
      "Camera bag included",
    ],
    specs: [
      { label: "Video resolution", value: "4K @ 30fps" },
      { label: "Photo resolution", value: "64MP" },
      { label: "Zoom", value: "16X digital" },
      { label: "Display", value: "4.0\" ultra-HD IPS touchscreen" },
      { label: "Connectivity", value: "WiFi, HDMI, USB-C" },
      { label: "Battery", value: "3000mAh" },
      { label: "Storage support", value: "SD card up to 256GB" },
      { label: "In the box", value: "Camera, camera bag, SD card, USB-C cable" },
    ],
    images: productImages("reflex", 4),
    badge: "Creator Favourite",
    inStock: true,
    bestsellerRank: 2,
  },
  {
    slug: "atlas",
    name: "Atlas",
    tagline: "5X true optical zoom in a camera built for the road.",
    description:
      "Atlas is the travel companion — compact enough for a jacket pocket, sharp enough for Ladakh at golden hour. Real optical glass (not a digital crop), autofocus that keeps up with you, and two batteries so the trip never has to pause.",
    category: "travel",
    price: 7494,
    asin: "B0DHW2MR8N",
    newAsin: "B0H7JMGPZ6",
    videoRes: "4K @ 30fps",
    photoRes: "64MP",
    zoom: "5X Optical",
    keyFeatures: [
      "5X true optical zoom (5–15mm, F3.3–5.8)",
      "4K video, 64MP stills",
      "Autofocus",
      "WiFi export",
      "2.8\" LCD display",
      "30fps recording",
      "32GB card included",
      "2 batteries included",
    ],
    specs: [
      { label: "Video resolution", value: "4K @ 30fps" },
      { label: "Photo resolution", value: "64MP" },
      { label: "Zoom", value: "5X optical, 5–15mm, F3.3–5.8" },
      { label: "Display", value: "2.8\" LCD" },
      { label: "Connectivity", value: "WiFi, USB-C" },
      { label: "Battery", value: "2 batteries included" },
      { label: "Storage included", value: "32GB SD card" },
      { label: "In the box", value: "Camera, 2 batteries, 32GB SD card, USB-C cable" },
    ],
    images: productImages("atlas", 4),
    badge: "Travel",
    inStock: true,
    bestsellerRank: 3,
  },
  {
    slug: "luna",
    name: "Luna",
    tagline: "8K by day. Infrared by night. Nothing goes unseen.",
    description:
      "Luna is the camcorder for the hours other cameras give up on. 8K capture, 48MP stills, and infrared night vision that keeps shooting long after the light is gone — with a fill light and 18X digital zoom for whatever the frame needs.",
    category: "camcorder",
    asin: "B0FND5F7SV",
    videoRes: "8K @ 15fps",
    photoRes: "48MP",
    zoom: "18X Digital",
    keyFeatures: [
      "8K video (15fps), 48MP stills",
      "Infrared night vision",
      "WiFi export",
      "3\" touchscreen",
      "18X digital zoom",
      "Built-in fill light",
      "Webcam mode",
      "2 batteries included",
      "Full accessories kit",
    ],
    specs: [
      { label: "Video resolution", value: "8K @ 15fps" },
      { label: "Photo resolution", value: "48MP" },
      { label: "Zoom", value: "18X digital" },
      { label: "Display", value: "3\" touchscreen" },
      { label: "Night vision", value: "Infrared" },
      { label: "Connectivity", value: "WiFi, USB-C" },
      { label: "Battery", value: "2 batteries included" },
      { label: "In the box", value: "Camera, 2 batteries, fill light, accessories kit" },
    ],
    images: productImages("luna", 4),
    badge: "8K Night Vision",
    inStock: true,
    bestsellerRank: 4,
  },
  {
    slug: "muse",
    name: "Muse",
    tagline: "The flip screen made for talking to camera.",
    description:
      "Muse is built around one habit: framing yourself. A 180-degree flip screen, autofocus that locks onto your face, and a fill light for the rooms with bad lighting — all in a 4K body light enough to hold through an entire take.",
    category: "vlogging",
    price: 8078,
    asin: "B0D1VGDYVZ",
    videoRes: "4K UHD",
    photoRes: "64MP",
    zoom: "18X Digital",
    keyFeatures: [
      "4K UHD video, 64MP stills",
      "3\" 180° flip screen",
      "18X digital zoom",
      "Autofocus",
      "Self timer",
      "Built-in fill light",
      "Webcam mode",
    ],
    specs: [
      { label: "Video resolution", value: "4K UHD" },
      { label: "Photo resolution", value: "64MP" },
      { label: "Zoom", value: "18X digital" },
      { label: "Display", value: "3\" 180° flip screen" },
      { label: "Connectivity", value: "WiFi, USB-C" },
      { label: "In the box", value: "Camera, USB-C cable, strap" },
    ],
    images: productImages("muse", 4),
    badge: "Vlogger's Pick",
    inStock: true,
  },
  {
    slug: "charm",
    name: "Charm",
    tagline: "The camera small enough to hang off your keys.",
    description:
      "Charm is a thumb-sized camera built for the moments too small for a full rig — clipped to a bag, hung off a keychain, always within reach. Pocket-line engineering, digicam soul.",
    category: "pocket",
    videoRes: "1080p",
    photoRes: "16MP",
    zoom: "Fixed",
    keyFeatures: [
      "Keychain-sized body",
      "Instant one-button capture",
      "Built-in clip and ring",
      "Rechargeable battery",
    ],
    specs: [
      { label: "Video resolution", value: "1080p" },
      { label: "Photo resolution", value: "16MP" },
      { label: "Form factor", value: "Keychain" },
    ],
    images: productImages("charm", 2),
    inStock: false,
    comingSoon: true,
  },
  {
    slug: "blush",
    name: "Blush",
    tagline: "Slide open. Shoot. Slide shut.",
    description:
      "Blush brings back the slide-open compact — now in 4K, now in pink. A tactile, mechanical ritual for a camera built to be seen as much as it sees.",
    category: "pocket",
    videoRes: "4K",
    photoRes: "48MP",
    zoom: "4X Digital",
    keyFeatures: [
      "Slide-open mechanical design",
      "4K video capture",
      "Compact pink body",
      "Built-in flash",
    ],
    specs: [
      { label: "Video resolution", value: "4K" },
      { label: "Photo resolution", value: "48MP" },
      { label: "Zoom", value: "4X digital" },
      { label: "Colourway", value: "Pink" },
    ],
    images: productImages("blush", 2),
    inStock: false,
    comingSoon: true,
  },
  {
    slug: "playz",
    name: "Playz",
    tagline: "Retro body. Flip-up screen. Comes with the extras.",
    description:
      "Playz is the playful one — a retro compact with a flip-up screen, shipped with a keychain, a lanyard-style bracelet and a sheet of rhinestone stickers. Decorate it, wear it, shoot with it.",
    category: "pocket",
    videoRes: "1080p",
    photoRes: "24MP",
    zoom: "4X Digital",
    keyFeatures: [
      "Flip-up screen",
      "Retro compact design",
      "Keychain included",
      "Lanyard-style bracelet included",
      "Rhinestone sticker sheet included",
    ],
    specs: [
      { label: "Video resolution", value: "1080p" },
      { label: "Photo resolution", value: "24MP" },
      { label: "Zoom", value: "4X digital" },
      { label: "In the box", value: "Camera, keychain, bracelet, sticker sheet" },
    ],
    images: productImages("playz", 2),
    inStock: false,
    comingSoon: true,
  },
];

for (const product of products) {
  if (!product.comingSoon) {
    product.amazonUrl = amazonLink(product.newAsin ?? product.asin);
  }
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getBestsellers(): Product[] {
  return products
    .filter((product) => !product.comingSoon && product.bestsellerRank != null)
    .sort((a, b) => (a.bestsellerRank ?? 0) - (b.bestsellerRank ?? 0));
}

export function getLineupProducts(): Product[] {
  const slugs = ["noir", "reflex", "atlas", "luna"];
  return slugs
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is Product => Boolean(product));
}

export function getPocketProducts(): Product[] {
  return products.filter((product) => product.category === "pocket");
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
