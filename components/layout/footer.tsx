import { navItems } from "@/lib/data";
import { getT } from "@/lib/locale-server";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandTile, WhatsAppIcon, type Brand } from "@/components/ui/brand-icons";

const socialLinks = [
  {
    label: "WhatsApp",
    href: "https://wa.me/971568482789",
    brand: "whatsapp" as Brand,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/twigastarcargo?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    brand: "instagram" as Brand,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@twigastar_cargo?_r=1&_t=ZS-97C7xAJm9si",
    brand: "tiktok" as Brand,
  },
];

export async function Footer() {
  const t = await getT();
  return (
    <footer className="bg-brand-accent text-white">
      <div className="container-px grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <Image src="/twiga-star-cargo-logo-transparent.png" alt="Twiga Star Cargo" width={150} height={128} className="mb-5 h-20 w-auto rounded bg-white p-2" />
          <p className="max-w-md text-sm leading-7 text-slate-300">
            {t.footer.blurb}
          </p>
          <div className="mt-6 flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="group grid h-12 w-12 place-items-center rounded-xl"
              >
                <BrandTile brand={social.brand} size={44} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-black">{t.footer.navigation}</h3>
          <div className="grid gap-2">
            {navItems.map((item, index) => (
              <Link className="text-sm text-slate-300 hover:text-brand-secondary" href={item.href} key={item.href}>
                {t.header.nav[index]}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-black">{t.footer.contact}</h3>
          <div className="grid gap-3 text-sm text-slate-300">
            <span className="flex gap-2"><MapPin size={17} className="shrink-0" /> <span><strong className="text-white">Dubai:</strong> 18 Street, Avon Building 13, M Floor - Office M03, Al Sabkha, Deira, Dubai, UAE, Post Code 999041</span></span>
            <span className="flex gap-2"><MapPin size={17} className="shrink-0" /> <span><strong className="text-white">Tanzania:</strong> Mwinyijuma RD House No 15, Mwananyamala, Kinondoni, Dar es Salaam</span></span>
            <a className="flex gap-2 hover:text-brand-secondary" href="tel:+971552758844"><Phone size={17} /> Dubai: +971 55 275 8844</a>
            <a className="flex gap-2 hover:text-brand-secondary" href="tel:+255623020266"><Phone size={17} /> Tanzania: +255 623 020 266</a>
            <a className="flex gap-2 hover:text-brand-secondary" href="https://wa.me/971568482789" target="_blank" rel="noreferrer"><WhatsAppIcon size={17} className="text-[#25D366]" /> WhatsApp: +971 56 848 2789</a>
            <a className="flex gap-2 hover:text-brand-secondary" href="mailto:info@twigastarcargo.com"><Mail size={17} /> info@twigastarcargo.com</a>
          </div>
        </div>
      </div>
      <div className="container-px border-t border-white/10 py-5 text-sm text-slate-400">
        &copy; {new Date().getFullYear()} Twiga Star Cargo LLC. {t.footer.rights}
      </div>
    </footer>
  );
}
