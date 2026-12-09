import type { Metadata } from "next";
import { getT } from "@/lib/locale-server";
import { SectionHeader } from "@/components/sections/section-header";
import { Card } from "@/components/ui/card";
import { services } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  return (await getT()).meta.services;
}

export default async function ServicesPage() {
  const all = await getT();
  const t = all.servicesPage;
  return (
    <main className="container-px py-20">
      <SectionHeader
        title={t.title}
        text={t.text}
      />
      <div className="mt-14 grid gap-12">
        {services.map((group, g) => (
          <section key={group.group}>
            <h2 className="mb-5 text-2xl font-black text-brand-primary">{all.services[g].group}</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {group.items.map((item, i) => {
                const Icon = item.icon;
                const service = all.services[g].items[i];
                return (
                  <Card className="h-full p-6 transition hover:-translate-y-1 hover:shadow-premium" key={item.title}>
                    <Icon className="mb-5 text-brand-secondary" size={34} />
                    <h3 className="text-xl font-black">{service.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{service.text}</p>
                  </Card>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

