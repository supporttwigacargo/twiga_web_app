"use client";

import Link from "next/link";
import {
  Boxes,
  FileCheck2,
  Globe2,
  Plane,
  Sailboat,
  ShoppingBag,
  Truck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import { useT } from "./locale-provider";

// One icon and link per ticker message, in the same order as t.header.promos in lib/i18n.ts.
const promoTargets: { href: string; icon: LucideIcon; highlight?: boolean }[] = [
  { href: "/shop", icon: ShoppingBag, highlight: true },
  { href: "/services", icon: Plane },
  { href: "/services", icon: Sailboat },
  { href: "/services", icon: Truck },
  { href: "/services", icon: Boxes },
  { href: "/services", icon: FileCheck2 },
  { href: "/services", icon: Warehouse },
  { href: "/tracking", icon: Globe2 },
];

function PromoRow({ hidden = false }: { hidden?: boolean }) {
  const t = useT();
  const promos = t.header.promos;
  return (
    <ul className="promo-row" aria-hidden={hidden || undefined}>
      {promos.map((text, i) => {
        const target = promoTargets[i % promoTargets.length];
        const Icon = target.icon;
        return (
          <li key={i} className="flex shrink-0 items-center">
            <Link
              href={target.href}
              tabIndex={hidden ? -1 : undefined}
              className={
                target.highlight
                  ? "inline-flex items-center gap-2 rounded-full bg-brand-secondary px-3 py-1 text-white shadow-sm transition-colors hover:bg-white hover:text-brand-secondary"
                  : "inline-flex items-center gap-2 transition-colors hover:text-[#FFB3B6]"
              }
            >
              <Icon size={14} aria-hidden />
              {text}
            </Link>
            <span className="mx-5 text-[#FFB3B6]" aria-hidden>
              ★
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function PromoTicker() {
  const t = useT();
  return (
    <div className="promo-ticker min-w-0 flex-1" role="region" aria-label={t.header.promosLabel}>
      <div className="promo-track">
        <PromoRow />
        <PromoRow hidden />
      </div>
    </div>
  );
}
