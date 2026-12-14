"use client";

import { CheckCircle2, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/form";
import { useLocale, useT } from "@/components/layout/locale-provider";
import { submitReview } from "@/lib/reviews";
import { cn } from "@/lib/utils";

export function ReviewForm({ source, onSubmitted }: { source: "web" | "qr"; onSubmitted?: () => void }) {
  const t = useT().reviews;
  const locale = useLocale();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState(""); // honeypot: people never see or fill it
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const openedAt = useRef(Date.now());
  const thanksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent") thanksRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [status]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (!rating) {
      setError(t.chooseRating);
      return;
    }
    // Bots fill hidden fields or submit instantly: pretend success, send nothing.
    if (website || Date.now() - openedAt.current < 3000) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      await submitReview({ name: name.trim(), rating, comment: comment.trim(), location: location.trim(), language: locale, source });
      setStatus("sent");
      onSubmitted?.();
    } catch (e) {
      setStatus("idle");
      const message = e instanceof Error ? e.message : "";
      setError(message && !/fetch|network|configured/i.test(message) ? message : t.error);
    }
  }

  function reset() {
    setRating(0);
    setName("");
    setLocation("");
    setComment("");
    setStatus("idle");
    openedAt.current = Date.now();
  }

  if (status === "sent") {
    return (
      <Card ref={thanksRef} className="grid place-items-center gap-4 p-8 text-center" role="status">
        <CheckCircle2 size={56} className="text-green-600" aria-hidden />
        <h3 className="text-2xl font-black text-brand-accent dark:text-white">{t.thanksTitle}</h3>
        <p className="max-w-sm leading-7 text-slate-600 dark:text-slate-300">{t.thanksText}</p>
        <Button variant="secondary" onClick={reset}>{t.another}</Button>
      </Card>
    );
  }

  const shown = hover || rating;
  return (
    <Card className="p-6 md:p-8">
      <h3 className="text-2xl font-black text-brand-accent dark:text-white">{t.formTitle}</h3>
      <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{source === "qr" ? t.qrWelcome : t.formText}</p>
      <form className="mt-6 grid gap-5" onSubmit={onSubmit} noValidate={false}>
        <fieldset>
          <legend className="mb-2 text-sm font-bold text-slate-700 dark:text-slate-200">{t.ratingLabel}</legend>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex gap-1" role="radiogroup" aria-label={t.ratingLabel} onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={rating === n}
                  aria-label={`${n} – ${t.ratingNames[n - 1]}`}
                  onClick={() => setRating(n)}
                  onMouseEnter={() => setHover(n)}
                  className="rounded-md p-1 transition-transform duration-150 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary"
                >
                  <Star
                    size={36}
                    aria-hidden
                    className={cn("transition-colors", n <= shown ? "fill-amber-400 text-amber-400" : "fill-transparent text-slate-300")}
                  />
                </button>
              ))}
            </div>
            <span className="min-h-6 text-sm font-bold text-brand-primary dark:text-white">{shown ? t.ratingNames[shown - 1] : ""}</span>
          </div>
        </fieldset>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
            {t.name}
            <Input required minLength={2} maxLength={60} autoComplete="name" placeholder={t.namePlaceholder} value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
            {t.location}
            <Input maxLength={60} autoComplete="address-level2" placeholder={t.locationPlaceholder} value={location} onChange={(e) => setLocation(e.target.value)} />
          </label>
        </div>
        <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
          {t.comment}
          <Textarea required minLength={5} maxLength={1000} rows={5} placeholder={t.commentPlaceholder} value={comment} onChange={(e) => setComment(e.target.value)} />
          <span className="text-right text-xs font-normal text-slate-400">{comment.length}/1000</span>
        </label>
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </label>
        </div>
        <p className="text-xs leading-5 text-slate-500">{t.publicNote}</p>
        {error ? <p role="alert" className="text-sm font-bold text-brand-secondary">{error}</p> : null}
        <Button type="submit" disabled={status === "sending"} className="w-full md:w-auto">
          {status === "sending" ? t.sending : t.submit}
        </Button>
      </form>
    </Card>
  );
}
