import type { Metadata } from "next";
import { getT } from "@/lib/locale-server";
import { QuoteForm } from "@/components/sections/quote-form";
import { SectionHeader } from "@/components/sections/section-header";
import { VolumeCalculator } from "@/components/sections/volume-calculator";
import { Card } from "@/components/ui/card";

export async function generateMetadata(): Promise<Metadata> {
  return (await getT()).meta.pricing;
}

export default async function PricingPage() {
  const t = (await getT()).pricing;
  return (
    <main className="container-px py-20">
      <SectionHeader title={t.title} text={t.text} />
      <Card className="mx-auto mt-12 max-w-4xl p-8 text-center">
        <h2 className="text-3xl font-black text-brand-primary">{t.soonTitle}</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#5A6478]">
          {t.soonText}
        </p>
      </Card>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <VolumeCalculator />
        <QuoteForm />
      </div>
    </main>
  );
}
