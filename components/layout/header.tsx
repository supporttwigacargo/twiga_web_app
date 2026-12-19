"use client";

import { navItems } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LinkButton } from "@/components/ui/button";
import { useT } from "./locale-provider";
import { LanguageSwitcher } from "./language-switcher";
import { PromoTicker } from "./promo-ticker";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = useT();
  const labels = t.header;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/90 backdrop-blur transition-shadow duration-300 dark:border-slate-800 dark:bg-slate-950/92",
        scrolled ? "border-brand-taupe shadow-[0_10px_30px_-18px_rgba(34,58,114,0.45)]" : "border-brand-taupe/60",
      )}
    >
      <div className="container-px flex h-10 items-center gap-4 bg-brand-primary text-xs font-semibold text-white">
        <PromoTicker />
        <a className="hidden shrink-0 items-center gap-2 border-l border-white/20 pl-4 transition-colors hover:text-[#FFB3B6] md:inline-flex" href="tel:+971552758844">
          <Phone size={14} /> +971 55 275 8844
        </a>
      </div>
      <div className="container-px flex h-20 items-center justify-between gap-5">
        <Link href="/" className="group flex items-center gap-3">
          <Image
            src="/twiga-star-cargo-logo-transparent.png"
            alt="Twiga Star Cargo logo"
            width={132}
            height={114}
            className="h-14 w-auto transition-transform duration-300 ease-out group-hover:scale-[1.04]"
            priority
          />
          <span className="hidden text-base font-black leading-tight text-brand-primary sm:block">
            Twiga Star
            <br />
            Cargo LLC
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative whitespace-nowrap rounded-full px-3 py-2 text-sm font-bold transition-colors duration-200",
                  active ? "text-white" : "nav-underline text-[#5A6478] hover:text-brand-primary dark:text-slate-200",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-brand-primary"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span className="relative">{labels.nav[navItems.indexOf(item)]}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <LanguageSwitcher />
          <LinkButton href="/contact">{labels.requestQuote}</LinkButton>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
        <LanguageSwitcher />
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200 xl:hidden dark:border-slate-700"
          onClick={() => setOpen(!open)}
          aria-label={open ? labels.closeMenu : labels.openMenu}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200 bg-white xl:hidden dark:border-slate-800 dark:bg-slate-950"
          >
            <nav className="container-px grid gap-1 py-4">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index, duration: 0.25 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-lg px-3 py-3 font-bold transition-colors",
                      pathname === item.href ? "bg-brand-primary text-white" : "text-brand-accent hover:bg-brand-taupe/40",
                    )}
                  >
                    {labels.nav[navItems.indexOf(item)]}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
