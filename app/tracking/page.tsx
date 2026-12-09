import type { Metadata } from "next";
import { getT } from "@/lib/locale-server";
import { TrackingLookup } from "@/components/sections/tracking-lookup";
import { SectionHeader } from "@/components/sections/section-header";

export async function generateMetadata(): Promise<Metadata> {
  return (await getT()).meta.tracking;
}

export default async function TrackingPage() {
  const t = (await getT()).tracking;
  return (
    <main className="container-px py-20">
      <SectionHeader title={t.pageTitle} text={t.pageText} />
      <div className="mx-auto mt-10 max-w-5xl">
        <TrackingLookup />
      </div>
    </main>
  );
}
