import { cn } from "@/lib/utils";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: "primary" | "secondary" | "ghost";
};

const styles = {
  primary: "bg-brand-secondary text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_0_#A3121A,0_14px_22px_-10px_rgba(232,28,36,0.6)] hover:bg-[#F0262E] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_1px_0_#A3121A]",
  secondary: "bg-white text-brand-primary ring-1 ring-brand-taupe shadow-[0_4px_0_#DCE4F3] hover:ring-brand-primary/40 hover:bg-brand-taupe/30 active:shadow-[0_1px_0_#DCE4F3] dark:bg-slate-900 dark:ring-slate-700",
  ghost: "text-brand-primary hover:bg-brand-primary/10 dark:text-white",
};

const base =
  "inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-sm font-bold transition-[transform,background-color,box-shadow,color] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-[3px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2 disabled:pointer-events-none";

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return <button className={cn(base, styles[variant], className)} {...props} />;
}

export function LinkButton({ className, variant = "primary", href, ...props }: LinkButtonProps) {
  return <Link href={href} className={cn(base, styles[variant], className)} {...props} />;
}
