"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { cn } from "@/lib/utils";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";
import { useLocale, useT } from "./locale-provider";

const options: { value: Locale; short: string; name: string }[] = [
  { value: "en", short: "EN", name: "English" },
  { value: "sw", short: "SW", name: "Kiswahili" },
];

/** EN | SW toggle. Saves the choice in a cookie for a year, then reloads the page text. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const t = useT();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function choose(next: Locale) {
    if (next === locale) return;
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  }

  return (
    <div
      role="group"
      aria-label={t.header.language}
      className={cn("inline-flex rounded-full bg-brand-taupe/60 p-1 text-xs font-black", pending && "opacity-70", className)}
    >
      {options.map((option) => {
        const active = option.value === locale;
        return (
          <button
            key={option.value}
            type="button"
            lang={option.value}
            title={option.name}
            aria-label={option.name}
            aria-pressed={active}
            onClick={() => choose(option.value)}
            className={cn(
              "min-h-9 min-w-11 rounded-full px-3 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary",
              active ? "bg-brand-primary text-white shadow-sm" : "text-brand-primary hover:bg-white/70",
            )}
          >
            {option.short}
          </button>
        );
      })}
    </div>
  );
}
