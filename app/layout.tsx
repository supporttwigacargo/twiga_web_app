import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { MotionProvider } from "@/components/layout/motion-provider";
import { LocaleProvider } from "@/components/layout/locale-provider";
import { getLocale } from "@/lib/locale-server";
import { getDictionary } from "@/lib/i18n";

const inter = Inter({ subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getDictionary(locale);
  return {
    metadataBase: new URL("https://twigastarcargo.com"),
    title: {
      default: t.meta.siteTitle,
      template: "%s | Twiga Star Cargo LLC",
    },
    description: t.meta.siteDescription,
    keywords: [
      "Twiga Star Cargo",
      "Dubai cargo",
      "Tanzania cargo",
      "freight forwarding",
      "air freight",
      "sea freight",
      "procurement",
    ],
    openGraph: {
      title: "Twiga Star Cargo LLC",
      description: "Cargo, freight forwarding, shipping, procurement, and delivery services.",
      url: "https://twigastarcargo.com",
      siteName: "Twiga Star Cargo LLC",
      images: ["/twiga-star-cargo-logo-clean.png"],
      locale: locale === "sw" ? "sw_TZ" : "en_AE",
      type: "website",
    },
  };
}

export const viewport = { themeColor: "#223A72" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  return (
    <html lang={locale}>
      <body className={inter.className}>
        <LocaleProvider locale={locale}>
        <MotionProvider>
          <Header />
          {children}
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
