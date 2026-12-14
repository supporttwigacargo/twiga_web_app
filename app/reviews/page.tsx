import type { Metadata } from "next";
import { getT } from "@/lib/locale-server";
import { SectionHeader } from "@/components/sections/section-header";
import { ReviewsBoard } from "@/components/reviews/reviews-board";

export async function generateMetadata(): Promise<Metadata> {
  return (await getT()).meta.reviews;
}

// /reviews?src=qr is the address printed on the office QR code poster.
export default async function ReviewsPage({ searchParams }: { searchParams: Promise<{ src?: string }> }) {
  const t = (await getT()).reviews;
  const source = (await searchParams).src === "qr" ? "qr" : "web";
  return (
    <main className="container-px py-16 md:py-20">
      <SectionHeader eyebrow={t.eyebrow} title={t.pageTitle} text={t.pageText} />
      <div className="mx-auto mt-12 max-w-7xl">
        <ReviewsBoard source={source} />
      </div>
    </main>
  );
}
