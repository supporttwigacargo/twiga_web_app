"use client";

import { useCallback, useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { useLocale, useT } from "@/components/layout/locale-provider";
import { fetchPublicReviews, type PublicReviews } from "@/lib/reviews";
import { ReviewCard } from "./review-card";
import { ReviewForm } from "./review-form";
import { Stars } from "./stars";

export function RatingSummary({ data }: { data: PublicReviews }) {
  const t = useT().reviews;
  if (!data.count || data.average == null) return null;
  return (
    <div className="flex items-center gap-4">
      <span className="text-5xl font-black text-brand-accent dark:text-white">{data.average.toFixed(1)}</span>
      <div>
        <Stars value={data.average} size={22} />
        <p className="mt-1 text-sm text-slate-500">{t.basedOn(data.count)}</p>
      </div>
    </div>
  );
}

export function ReviewsBoard({ source }: { source: "web" | "qr" }) {
  const t = useT().reviews;
  const locale = useLocale();
  const [data, setData] = useState<PublicReviews | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    fetchPublicReviews(60)
      .then((value) => {
        setData(value);
        setFailed(false);
      })
      .catch(() => setFailed(true));
  }, []);
  useEffect(load, [load]);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div id="write" className="scroll-mt-28 lg:sticky lg:top-28">
        <ReviewForm source={source} />
      </div>
      <div className="grid gap-6">
        {data ? <RatingSummary data={data} /> : null}
        {!data && !failed ? <p className="text-slate-500">{t.loading}</p> : null}
        {failed ? <Card className="p-6 text-slate-600">{t.loadError}</Card> : null}
        {data && data.reviews.length === 0 ? <Card className="p-6 text-slate-600 dark:text-slate-300">{t.noReviews}</Card> : null}
        {data && data.reviews.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {data.reviews.map((review, index) => (
              <ReviewCard key={`${review.date}-${index}`} review={review} locale={locale} />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
