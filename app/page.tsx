import type { Metadata } from "next";
import { getT } from "@/lib/locale-server";
import { HomeContent, HomeHero } from "@/components/sections/home-sections";

export async function generateMetadata(): Promise<Metadata> {
  return (await getT()).meta.home;
}

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <HomeContent />
    </main>
  );
}

