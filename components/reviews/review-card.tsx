import { Card } from "@/components/ui/card";
import type { PublicReview } from "@/lib/reviews";
import { Stars } from "./stars";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function ReviewCard({ review, locale }: { review: PublicReview; locale: string }) {
  const date = new Date(review.date);
  return (
    <Card className="flex h-full flex-col gap-4 border-l-4 border-l-brand-secondary p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-lift">
      <Stars value={review.rating} />
      <p className="flex-1 whitespace-pre-line leading-7 text-slate-700 dark:text-slate-200">&ldquo;{review.comment}&rdquo;</p>
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-primary text-sm font-black text-white">
          {initials(review.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate font-black text-brand-primary dark:text-white">{review.name}</p>
          <p className="text-sm text-slate-500">
            {review.location ? `${review.location} · ` : ""}
            {Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString(locale === "sw" ? "sw-TZ" : "en-GB", { month: "short", year: "numeric" })}
          </p>
        </div>
      </div>
    </Card>
  );
}
