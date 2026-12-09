"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { useT } from "@/components/layout/locale-provider";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers / non-HTTPS: fall back to a hidden textarea.
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  }
}

export function CopyButton({ text, label, className, size = "md" }: { text: string; label?: string; className?: string; size?: "sm" | "md" }) {
  const [copied, setCopied] = useState(false);
  const t = useT().copy;

  return (
    <button
      type="button"
      onClick={async () => {
        if (await copyText(text)) {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        }
      }}
      aria-live="polite"
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg font-bold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary",
        size === "md" ? "min-h-11 px-5 text-sm" : "min-h-8 px-2.5 text-xs",
        copied ? "bg-emerald-600 text-white" : "bg-brand-primary text-white hover:bg-brand-primary/90",
        className,
      )}
    >
      {copied ? <Check size={size === "md" ? 18 : 14} /> : <Copy size={size === "md" ? 18 : 14} />}
      {copied ? t.copied : (label ?? t.copy)}
    </button>
  );
}
