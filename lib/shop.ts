// Online shops shown on the "Shop With Us" page (/shop).
//
// To add affiliate links later, replace each `url` below with the affiliate
// link. Nothing else needs to change.
export type ShopPlatform = {
  /** Used in the page address: /shop/<slug>. */
  slug: string;
  name: string;
  url: string;
  tagline: string;
  /** Tile background and wordmark colours. */
  bg: string;
  fg: string;
  accent: string;
};

export const shopPlatforms: ShopPlatform[] = [
  {
    slug: "amazon",
    name: "Amazon",
    url: "https://www.amazon.ae/",
    tagline: "Electronics, home, fashion and millions more items.",
    bg: "#131921",
    fg: "#FFFFFF",
    accent: "#FF9900",
  },
  {
    slug: "noon",
    name: "Noon",
    url: "https://www.noon.com/uae-en/~creator-affa08b4fa6b43d",
    tagline: "UAE favourite for phones, beauty, home and daily deals.",
    bg: "#FEEE00",
    fg: "#1D1D1B",
    accent: "#1D1D1B",
  },
  {
    slug: "shein",
    name: "SHEIN",
    url: "https://ae.shein.com/",
    tagline: "Trendy clothing, shoes and accessories at low prices.",
    bg: "#0B0B0B",
    fg: "#FFFFFF",
    accent: "#FFFFFF",
  },
  {
    slug: "temu",
    name: "Temu",
    url: "https://www.temu.com/ae",
    tagline: "Budget-friendly products for home, kids and gadgets.",
    bg: "#FB7701",
    fg: "#FFFFFF",
    accent: "#FFFFFF",
  },
  {
    slug: "zara",
    name: "ZARA",
    url: "https://www.zara.com/ae/en/",
    tagline: "Fashion for women, men and kids, new styles every week.",
    bg: "#000000",
    fg: "#FFFFFF",
    accent: "#FFFFFF",
  },
];

export function getShop(slug: string) {
  return shopPlatforms.find((shop) => shop.slug === slug);
}

// Twiga Star Cargo Dubai office: customers use it as the delivery address
// when they buy online, then we ship the parcel to Tanzania.
export const twigaDubaiAddress = {
  full: "18 Street, Avon Building 13, Mezzanine Floor, Office No. M03, Al Sabkha, Deira, Dubai, UAE (near Mount Sinai Hotel)",
  fields: [
    { label: "Full name", value: "Your full name", hint: "Write your own name so we know the parcel is yours." },
    { label: "Street / Area", value: "18 Street, Al Sabkha, Deira" },
    { label: "Building", value: "Avon Building 13" },
    { label: "Floor / Office", value: "Mezzanine Floor, Office No. M03" },
    { label: "City / Emirate", value: "Dubai, UAE" },
    { label: "Landmark", value: "Near Mount Sinai Hotel" },
    { label: "Phone", value: "+971 50 992 1034", hint: "Twiga Dubai office, so the courier can call us." },
  ],
};
