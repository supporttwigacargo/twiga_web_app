// Online shops shown on the "Shop With Us" page (/shop).
//
// To add affiliate links later, replace each `url` below with the affiliate
// link. Nothing else needs to change.
export type ShopPlatform = {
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
    name: "Amazon",
    url: "https://www.amazon.ae/",
    tagline: "Electronics, home, fashion and millions more items.",
    bg: "#131921",
    fg: "#FFFFFF",
    accent: "#FF9900",
  },
  {
    name: "Noon",
    url: "https://www.noon.com/uae-en/~creator-affa08b4fa6b43d",
    tagline: "UAE favourite for phones, beauty, home and daily deals.",
    bg: "#FEEE00",
    fg: "#1D1D1B",
    accent: "#1D1D1B",
  },
  {
    name: "SHEIN",
    url: "https://ae.shein.com/",
    tagline: "Trendy clothing, shoes and accessories at low prices.",
    bg: "#0B0B0B",
    fg: "#FFFFFF",
    accent: "#FFFFFF",
  },
  {
    name: "Temu",
    url: "https://www.temu.com/ae",
    tagline: "Budget-friendly products for home, kids and gadgets.",
    bg: "#FB7701",
    fg: "#FFFFFF",
    accent: "#FFFFFF",
  },
];
