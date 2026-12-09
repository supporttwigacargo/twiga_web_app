import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, MapPin } from "lucide-react";
import { CopyButton } from "@/components/shop/copy-button";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { getShop, shopPlatforms, twigaDubaiAddress } from "@/lib/shop";
import { whatsappLink } from "@/lib/utils";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return shopPlatforms.map((shop) => ({ slug: shop.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const shop = getShop((await params).slug);
  if (!shop) return {};
  return {
    title: `Shop on ${shop.name}`,
    description: `Use the Twiga Star Cargo Dubai office as your ${shop.name} delivery address and we ship your order to Tanzania.`,
  };
}

export default async function ShopStepPage({ params }: { params: Params }) {
  const shop = getShop((await params).slug);
  if (!shop) notFound();

  return (
    <main className="container-px py-14 md:py-20">
      <div className="mx-auto max-w-3xl">
        <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-brand-secondary dark:text-slate-300">
          <ArrowLeft size={16} /> All stores
        </Link>

        <div className="mt-6 flex items-center gap-4">
          <span
            className="grid h-16 w-16 shrink-0 place-items-center rounded-xl px-1 text-center text-sm font-black shadow-lg"
            style={{ background: shop.bg, color: shop.fg }}
          >
            {shop.name}
          </span>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-brand-secondary">Before you shop</p>
            <h1 className="text-2xl font-black tracking-tight text-brand-accent dark:text-white md:text-4xl">
              Ship your {shop.name} order to our Dubai office
            </h1>
          </div>
        </div>
        <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
          At checkout on {shop.name}, use the Twiga Star Cargo office below as your delivery address. We receive your parcel in Dubai and ship it to you in Tanzania.
        </p>

        {/* Step 1: copy the address */}
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-secondary text-sm font-black text-white">1</span>
            <h2 className="text-lg font-black md:text-xl">Copy our Dubai address</h2>
          </div>
          <div className="mt-5 flex flex-col gap-4 rounded-xl bg-brand-taupe/40 p-4 dark:bg-slate-800 sm:flex-row sm:items-center">
            <MapPin className="hidden shrink-0 text-brand-secondary sm:block" size={28} />
            <p className="flex-1 select-all text-base font-bold leading-7 text-brand-accent dark:text-white">{twigaDubaiAddress.full}</p>
            <CopyButton text={twigaDubaiAddress.full} label="Copy address" />
          </div>
        </section>

        {/* Step 2: how to fill it in */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-secondary text-sm font-black text-white">2</span>
            <h2 className="text-lg font-black md:text-xl">Fill in the address like this</h2>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Example of the delivery address form at checkout. Tap Copy next to each line to paste it into the matching box.
          </p>

          <figure className="mt-5 overflow-hidden rounded-xl border-2 border-slate-200 shadow-[0_20px_40px_-20px_rgba(15,23,42,.45)] dark:border-slate-700">
            <div className="flex items-center gap-2 px-4 py-3" style={{ background: shop.bg, color: shop.fg }}>
              <span className="h-2.5 w-2.5 rounded-full bg-white/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/60" />
              <span className="ml-2 text-sm font-black">Checkout: Delivery address (example)</span>
            </div>
            <div className="grid gap-3 bg-slate-50 p-4 dark:bg-slate-950 sm:grid-cols-2">
              {twigaDubaiAddress.fields.map((field) => (
                <div key={field.label} className={field.label === "Floor / Office" || field.label === "Street / Area" ? "sm:col-span-2" : ""}>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{field.label}</p>
                  <div className="mt-1 flex items-center gap-2 rounded-lg border-2 border-emerald-500/70 bg-white px-3 py-2 dark:bg-slate-900">
                    <span className="flex-1 text-sm font-semibold text-slate-900 dark:text-white">{field.value}</span>
                    {field.label === "Full name" ? null : <CopyButton text={field.value} size="sm" />}
                  </div>
                  {field.hint ? <p className="mt-1 text-xs text-slate-500">{field.hint}</p> : null}
                </div>
              ))}
            </div>
          </figure>
        </section>

        {/* Step 3: continue */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-secondary text-sm font-black text-white">3</span>
            <h2 className="text-lg font-black md:text-xl">Shop and send us your order details</h2>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            After you pay, send us your order number on WhatsApp so we can match the parcel to you.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a
              href={shop.url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg px-6 text-base font-black shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2"
              style={{ background: shop.bg, color: shop.fg, boxShadow: `0 4px 0 color-mix(in srgb, ${shop.bg} 60%, black)` }}
            >
              Continue to {shop.name} <ExternalLink size={18} />
            </a>
            <a
              href={whatsappLink(`Hello Twiga Star Cargo, I am shopping on ${shop.name} and using your Dubai address.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 text-base font-black text-white shadow-[0_4px_0_#128C7E] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <WhatsAppIcon size={18} /> WhatsApp us
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
