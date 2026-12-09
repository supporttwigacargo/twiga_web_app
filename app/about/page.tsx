import type { Metadata } from "next";
import { getT } from "@/lib/locale-server";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/sections/section-header";
import { Reveal } from "@/components/sections/reveal";
import { Eye, Gem, Handshake, Target } from "lucide-react";

export async function generateMetadata(): Promise<Metadata> {
  return (await getT()).meta.about;
}

const valueIcons = [Handshake, Eye, Gem, Target];

export default async function AboutPage() {
  const t = (await getT()).about;
  return (
    <main>
      <section className="container-px bg-white py-20 dark:bg-slate-950">
        <Reveal>
          <SectionHeader
            title={t.title}
            text={t.text}
          />
        </Reveal>
      </section>

      <section className="container-px grid gap-5 py-16 md:grid-cols-2">
        <Card className="p-8">
          <h2 className="text-3xl font-black text-brand-primary">{t.mission}</h2>
          <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
            {t.missionText}
          </p>
        </Card>
        <Card className="p-8">
          <h2 className="text-3xl font-black text-brand-primary">{t.vision}</h2>
          <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
            {t.visionText}
          </p>
        </Card>
      </section>

      <section className="container-px py-16">
        <SectionHeader title={t.valuesTitle} />
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {t.values.map((value, index) => {
            const Icon = valueIcons[index];
            return (
              <Card className="p-6" key={value.title}>
                <Icon className="mb-4 text-brand-secondary" size={32} />
                <h3 className="text-xl font-black">{value.title}</h3>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{value.text}</p>
              </Card>
            );
          })}
        </div>
      </section>    

      <section className="container-px grid gap-10 bg-brand-primary py-20 text-white lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-4xl font-black">{t.timelineTitle}</h2>
          <p className="mt-4 leading-8 text-white/75">{t.timelineText}</p>
        </div>
        <div className="grid gap-4">
          {t.timeline.map((item, index) => (
            <div className="flex gap-4" key={item}>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-secondary font-black text-brand-accent">{index + 1}</span>
              <p className="pt-2 text-lg font-bold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-px py-20">
        <SectionHeader title={t.trustTitle} text={t.trustText} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.trustItems.map((item) => (
            <Card className="p-8 text-center" key={item}>
              <h3 className="text-2xl font-black text-brand-primary">{item}</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300">{t.trustItemText}</p>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}

