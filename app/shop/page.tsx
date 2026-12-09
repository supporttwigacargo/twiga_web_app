import type { Metadata } from "next";
import { SectionHeader } from "@/components/sections/section-header";
import { LinkButton } from "@/components/ui/button";
import { shopPlatforms } from "@/lib/shop";
import { whatsappLink } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight, PackageCheck, ShoppingCart, Truck } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/brand-icons";

export const metadata: Metadata = {
  title: "Shop With Us",
  description: "Shop online on Amazon, Noon, SHEIN, Temu and ZARA and let Twiga Star Cargo ship your orders from Dubai to Tanzania.",
};

const steps = [
  { icon: ShoppingCart, title: "Shop online", text: "Choose a store above, copy our Dubai office address and use it at checkout." },
  { icon: PackageCheck, title: "We receive and pack", text: "Talk to us on WhatsApp for delivery details. We collect and consolidate your orders in Dubai." },
  { icon: Truck, title: "We ship to you", text: "Your goods travel to Tanzania by air or sea and you track them online." },
];

export default function ShopPage() {
  return (
    <main className="container-px py-20">
      <SectionHeader
        eyebrow="Shop With Us"
        title="Buy Online. We Ship It Home."
        text="Shop from the biggest online stores in the UAE and let Twiga Star Cargo bring your orders to Tanzania."
      />

      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
        {shopPlatforms.map((shop) => (
          <Link
            key={shop.slug}
            href={`/shop/${shop.slug}`}
            aria-label={`Shop on ${shop.name}`}
            className="group block [perspective:900px] focus:outline-none"
          >
            <div className="rounded-2xl transition-transform duration-500 ease-out [transform-style:preserve-3d] [transform:rotateX(10deg)_rotateY(-12deg)] group-hover:[transform:rotateX(0deg)_rotateY(0deg)_translateY(-6px)] group-focus-visible:ring-4 group-focus-visible:ring-brand-secondary">
              <div
                className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl"
                style={{
                  background: `linear-gradient(145deg, ${shop.bg} 0%, ${shop.bg} 55%, color-mix(in srgb, ${shop.bg} 70%, black) 100%)`,
                  boxShadow: `0 1px 0 rgba(255,255,255,.35) inset, 0 -10px 24px rgba(0,0,0,.25) inset, 0 6px 0 color-mix(in srgb, ${shop.bg} 60%, black), 0 28px 40px -12px rgba(15,23,42,.55)`,
                }}
              >
                <span aria-hidden className="pointer-events-none absolute -left-1/4 -top-1/2 h-full w-[150%] rotate-12 bg-gradient-to-b from-white/30 to-transparent" />
                <span
                  className="relative px-3 text-center text-2xl font-black sm:text-3xl tracking-tight [transform:translateZ(40px)] lg:text-[2.2rem]"
                  style={{ color: shop.fg, textShadow: `0 2px 0 color-mix(in srgb, ${shop.bg} 55%, black), 0 4px 0 color-mix(in srgb, ${shop.bg} 45%, black), 0 10px 18px rgba(0,0,0,.45)` }}
                >
                  {shop.name}
                  {shop.name === "Amazon" ? (
                    <svg aria-hidden viewBox="0 0 120 24" className="mx-auto -mt-1 block w-[80%]" fill="none">
                      <path d="M6 6c30 16 78 16 104 2" stroke={shop.accent} strokeWidth="6" strokeLinecap="round" />
                      <path d="M98 2l14 5-8 12" stroke={shop.accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : null}
                </span>
              </div>
            </div>
            <div className="mt-5 text-center">
              <p className="inline-flex items-center gap-2 text-base font-black sm:text-lg text-brand-accent group-hover:text-brand-secondary dark:text-white">
                Shop on {shop.name} <ArrowRight size={16} />
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{shop.tagline}</p>
            </div>
          </Link>
        ))}
      </div>

      <section className="mx-auto mt-20 max-w-5xl">
        <h2 className="text-center text-2xl font-black text-brand-primary md:text-3xl">How it works</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-secondary text-sm font-black text-white">{index + 1}</span>
                  <Icon className="text-brand-secondary" size={26} />
                </div>
                <h3 className="mt-4 text-lg font-black">{step.title}</h3>
                <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{step.text}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <LinkButton href={whatsappLink("Hello Twiga Star Cargo, I want to shop online and ship to Tanzania.")} target="_blank" rel="noreferrer" className="gap-2">
            <WhatsAppIcon size={18} /> Ask us on WhatsApp
          </LinkButton>
        </div>
      </section>
    </main>
  );
}
