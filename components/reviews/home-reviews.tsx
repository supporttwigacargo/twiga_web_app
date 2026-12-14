"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { SectionHeader } from "@/components/sections/section-header";
import { useLocale, useT } from "@/components/layout/locale-provider";
import { fetchPublicReviews, type PublicReviews } from "@/lib/reviews";
import { ReviewCard } from "./review-card";
import { RatingSummary } from "./reviews-board";

/** Latest approved customer reviews for the home page. */
export function HomeReviews() {
  const t = useT().reviews;
  const locale = useLocale();
  const [data, setData] = useState<PublicReviews | null>(null);

  useEffect(() => {
    fetchPublicReviews(3).then(setData).catch(() => setData({ count: 0, average: null, reviews: [] }));
  }, []);

  return (
    <div>
      <SectionHeader className="mx-0 text-left" title={t.homeTitle} text={t.homeText} />
      <div className="mt-8 grid gap-5">
        {data ? <RatingSummary data={data} /> : null}
        {data?.reviews.map((review, index) => (
          <ReviewCard key={`${review.date}-${index}`} review={review} locale={locale} />
        ))}
        {data && data.reviews.length === 0 ? (
          <Card className="p-6 text-slate-600 dark:text-slate-300">{t.noReviews}</Card>
        ) : null}
        <div className="flex flex-wrap gap-3">
          <LinkButton href="/reviews#write">{t.writeReview}</LinkButton>
          {data && data.count > 0 ? (
            <LinkButton href="/reviews" variant="secondary">{t.seeAll}</LinkButton>
          ) : null}
        </div>
      </div>
    </div>
  );
}
