"use client";

import { features, services, stats, testimonials } from "@/lib/data";
import { ArrowRight, CheckCircle2, PackageCheck, Pause, Plane, Play, Route, Ship, TimerReset, Warehouse } from "lucide-react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Tilt3D } from "@/components/ui/tilt-3d";
import Image from "next/image";
import { LinkButton } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "./section-header";
import { QuoteForm } from "./quote-form";
import { Reveal } from "./reveal";
import { TrackingLookup } from "./tracking-lookup";
import { useT } from "@/components/layout/locale-provider";

const ease = [0.22, 1, 0.36, 1] as const;

const heroGroup = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export function HomeHero() {
  const t = useT();
  const labels = t.hero;

  return (
    <section className="container-px relative overflow-hidden bg-brand-background py-10 md:py-14">
      {/* Soft navy and red glows taken from the logo colours */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-brand-primary/[0.07] blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand-secondary/[0.06] blur-3xl" />

      <div className="relative grid min-h-[calc(100vh-11rem)] items-center gap-10 lg:grid-cols-[0.94fr_1.06fr]">
        <motion.div className="max-w-3xl" variants={heroGroup} initial="hidden" animate="show">
          <motion.p
            variants={heroItem}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-taupe bg-white px-4 py-2 text-sm font-black text-brand-primary shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-secondary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-secondary" />
            </span>
            {labels.badge}
          </motion.p>
          <h1 className="text-[3.25rem] font-black leading-[0.98] tracking-tight text-brand-accent md:text-7xl">
            {labels.headlineWords.map((word, index) => (
              <span className="inline-block overflow-hidden pb-1 align-bottom" key={`${index}-${word}`}>
                <motion.span className="inline-block" variants={{ hidden: { y: "105%" }, show: { y: 0, transition: { duration: 0.75, ease } } }}>
                  {word}&nbsp;
                </motion.span>
              </span>
            ))}
            <span className="relative inline-block overflow-hidden pb-3 align-bottom">
              <motion.span className="inline-block text-brand-primary" variants={{ hidden: { y: "105%" }, show: { y: 0, transition: { duration: 0.75, ease } } }}>
                {labels.headlineLast}
              </motion.span>
              <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-3 w-[92%]">
                <motion.path
                  d="M4 14 C 80 2, 200 2, 296 10"
                  fill="none"
                  stroke="#E81C24"
                  strokeWidth="6"
                  strokeLinecap="round"
                  variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.9, delay: 0.55, ease } } }}
                />
              </svg>
            </span>
          </h1>
          <motion.p variants={heroItem} className="mt-6 max-w-2xl text-lg leading-8 text-brand-muted">
            {labels.text}
          </motion.p>
          <motion.div variants={heroItem} className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/pricing" className="group gap-2">
              {labels.rates}
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </LinkButton>
            <LinkButton href="/tracking" variant="secondary">{labels.trackShipment}</LinkButton>
          </motion.div>
          <motion.div variants={heroItem} className="mt-9 grid max-w-2xl gap-3 sm:grid-cols-3">
            {labels.chips.map(([value, label]) => (
              <div
                className="depth-3d rounded-2xl border border-brand-taupe/80 bg-white p-4 transition duration-300 hover:-translate-y-1"
                key={value}
              >
                <p className="text-xl font-black text-brand-primary">{value}</p>
                <p className="mt-1 text-sm font-semibold text-brand-muted">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="relative">
          <motion.div
            aria-hidden
            className="absolute -right-8 -top-8 hidden h-44 w-44 rounded-full bg-brand-taupe lg:block"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.8 }}
            transition={{ duration: 1, delay: 0.3, ease }}
          />
          <Tilt3D>
          <motion.div
            className="zoom-frame relative overflow-hidden rounded-[34px] bg-brand-primary shadow-premium"
            initial={{ clipPath: "inset(12% 12% 12% 12% round 34px)", opacity: 0 }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 34px)", opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.15, ease }}
          >
            <motion.div initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.6, delay: 0.15, ease }}>
              <Image
                src="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1300&q=85"
                alt={labels.imageAlt}
                width={1040}
                height={860}
                priority
                className="aspect-[1.05/1] w-full object-cover opacity-95"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-brand-accent/85 via-brand-primary/15 to-transparent" />
            <motion.div
              className="absolute bottom-5 left-5 right-5 grid gap-3 rounded-2xl bg-white/95 p-4 shadow-2xl backdrop-blur md:grid-cols-3"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75, ease }}
            >
              {[
                { icon: Route, label: labels.route, value: labels.routeValue },
                { icon: TimerReset, label: labels.eta, value: labels.etaValue },
                { icon: PackageCheck, label: labels.status, value: labels.statusValue },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div className="flex items-center gap-3" key={item.label}>
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-taupe text-brand-primary">
                      <Icon size={19} />
                    </span>
                    <span>
                      <span className="block text-xs font-black uppercase tracking-wider text-[#8A93A6]">{item.label}</span>
                      <span className="block font-black text-brand-accent">{item.value}</span>
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
          </Tilt3D>
          <motion.div
            className="absolute -left-4 top-8 hidden w-[min(520px,70%)] lg:block"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease }}
          >
            <TrackingLookup compact />
          </motion.div>
          <motion.div
            className="absolute -right-3 top-24 hidden lg:block"
            initial={{ opacity: 0, y: -16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9, ease }}
          >
            <div className="animate-[float_5s_ease-in-out_infinite] rounded-2xl bg-white p-5 shadow-premium">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-secondary text-white">
                  <Plane size={22} />
                </span>
                <div>
                  <p className="text-sm font-bold text-brand-muted">{labels.nextDispatch}</p>
                  <p className="text-xl font-black text-brand-accent">{labels.airCargo}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <motion.div
        className="relative mt-8 grid gap-4 rounded-[28px] border border-brand-taupe/70 bg-brand-background p-4 pb-6 shadow-sm md:grid-cols-3"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease }}
      >
        {stats.map((stat, index) => (
          <div className="depth-3d rounded-2xl bg-white p-5 text-center" key={stat.label}>
            <p className="text-3xl font-black text-brand-primary">
              <CountUp value={stat.value} />
            </p>
            <p className="mt-1 text-xs font-black uppercase tracking-wider text-brand-muted">{t.stats[index]}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

/** Counts "2.4K" or "95%" up from zero once it is on screen. A year such as "2023" stays as it is. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const match = value.match(/^(\d+(?:\.\d+)?)(\D*)$/);
  const isYear = /^(19|20)\d{2}$/.test(value);
  const target = match ? parseFloat(match[1]) : 0;
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const [shown, setShown] = useState(isYear || !match ? value : `${(0).toFixed(decimals)}${match[2]}`);

  useEffect(() => {
    if (!inView || isYear || !match) return;
    if (reduce) {
      setShown(value);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(`${v.toFixed(decimals)}${match[2]}`),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}

/** Navy band: an arc from Dubai to Dar es Salaam with a plane flying along it. */
function RouteMap() {
  const t = useT().home;
  const [paused, setPaused] = useState(false);
  return (
    <div className={cn("relative rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]", paused && "route-paused")}>
      <svg viewBox="0 0 740 230" className="h-auto w-full" role="img" aria-label={t.routeAria}>
        <path d="M 60 190 C 220 20, 520 20, 680 170" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="10" strokeLinecap="round" />
        <path className="route-dash" d="M 60 190 C 220 20, 520 20, 680 170" fill="none" stroke="#E81C24" strokeWidth="3" strokeLinecap="round" />
        {[
          { x: 60, y: 190, label: "Dubai", sub: "UAE", anchor: "start" as const },
          { x: 680, y: 170, label: "Dar es Salaam", sub: "Tanzania", anchor: "end" as const },
        ].map((pin) => (
          <g key={pin.label}>
            <circle className="route-pulse" cx={pin.x} cy={pin.y} r="9" fill="#E81C24" />
            <circle cx={pin.x} cy={pin.y} r="9" fill="#ffffff" stroke="#E81C24" strokeWidth="4" />
            <text x={pin.x + (pin.anchor === "start" ? -10 : 10)} y={pin.y + 34} textAnchor={pin.anchor} fill="#ffffff" fontWeight="900" fontSize="20">
              {pin.label}
            </text>
          </g>
        ))}
        <g className="route-plane">
          <circle r="20" fill="#ffffff" />
          <path d="M-9 -1 L9 -1 L13 0 L9 1 L-9 1 Z M-2 -1 L-7 -10 L-3 -10 L4 -1 Z M-2 1 L-7 10 L-3 10 L4 1 Z M-9 -1 L-12 -5 L-10 -5 L-6 -1 Z M-9 1 L-12 5 L-10 5 L-6 1 Z" fill="#223A72" />
        </g>
      </svg>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 active:scale-95"
        aria-label={paused ? t.playRoute : t.pauseRoute}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}

export function HomeContent() {
  const all = useT();
  const t = all.home;
  const preview = services
    .flatMap((group, g) => group.items.map((item, i) => ({ ...item, ...all.services[g].items[i] })))
    .slice(0, 6);

  return (
    <>
      <section className="container-px bg-white py-20">
        <Reveal>
          <SectionHeader
            title={t.introTitle}
            text={t.introText}
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon;
            const feature = all.features[index];
            return (
              <Reveal delay={index * 0.05} key={index}>
                <Card className="group h-full border-brand-taupe/70 p-6 transition duration-300 ease-out hover:-translate-y-0.5 hover:border-brand-primary/30 hover:shadow-lift">
                  <span className="flip-3d mb-5 inline-block">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-taupe/70 text-brand-primary transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-white">
                      <Icon size={28} />
                    </span>
                  </span>
                  <h3 className="text-xl font-black text-brand-accent dark:text-white">{feature.title}</h3>
                  <p className="mt-3 leading-7 text-[#5A6478] dark:text-slate-300">{feature.text}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-[#EEF2F9] py-20 dark:bg-slate-950">
        <div className="container-px grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="zoom-frame rounded-[30px] shadow-premium">
              <Image
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1100&q=85"
                alt={t.warehouseAlt}
                width={900}
                height={640}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-brand-secondary">{t.whyEyebrow}</p>
              <h2 className="text-4xl font-black tracking-tight text-brand-accent dark:text-white md:text-5xl">
                {t.whyTitle}
              </h2>
              <div className="mt-6 grid gap-4">
                {t.whyList.map((item) => (
                  <p className="flex gap-3 text-lg font-bold text-brand-primary dark:text-slate-200" key={item}>
                    <CheckCircle2 className="mt-1 shrink-0 text-brand-secondary" /> {item}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-px bg-white py-20">
        <Reveal>
          <SectionHeader title={t.previewTitle} text={t.previewText} />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {preview.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal delay={index * 0.04} key={index}>
                <Card className="group h-full overflow-hidden border-brand-taupe/70 p-6 transition duration-300 ease-out hover:-translate-y-0.5 hover:border-brand-primary/30 hover:shadow-lift">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flip-3d inline-block">
                      <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-primary text-white shadow-[0_4px_0_#152750] transition-colors duration-300 group-hover:bg-brand-secondary group-hover:shadow-[0_4px_0_#9E1117]">
                        <Icon size={26} />
                      </span>
                    </span>
                    <ArrowRight className="text-brand-secondary transition group-hover:translate-x-1" />
                  </div>
                  <h3 className="text-xl font-black text-brand-accent">{service.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{service.text}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="container-px relative overflow-hidden bg-brand-primary py-16 text-white md:py-20">
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-secondary/20 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-4xl font-black md:text-5xl">{t.bandTitle}</h2>
            <p className="mt-4 max-w-xl text-white/75">{t.bandText}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { icon: Plane, label: t.bandItems[0] },
              { icon: Ship, label: t.bandItems[1] },
              { icon: Warehouse, label: t.bandItems[2] },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div className="group rounded-2xl bg-white/10 p-5 shadow-[0_5px_0_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-white/15 hover:shadow-[0_8px_0_rgba(0,0,0,0.25)]" key={item.label}>
                  <Icon className="text-[#FF5A60] transition-transform duration-300 group-hover:scale-110" />
                  <p className="mt-4 font-black">{item.label}</p>
                </div>
              );
            })}
            </div>
          </div>
          <Tilt3D max={8}>
            <RouteMap />
          </Tilt3D>
        </div>
      </section>

      <section className="container-px py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <SectionHeader className="mx-0 text-left" title={t.testimonialsTitle} text={t.testimonialsText} />
            <div className="mt-8 grid gap-5">
              {testimonials.map((person, index) => ({ ...person, ...all.testimonials[index] })).map((item) => (
                <Card className="border-l-4 border-l-brand-secondary p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-lift" key={item.name}>
                  <p className="text-lg leading-8 text-slate-700 dark:text-slate-200">"{item.quote}"</p>
                  <p className="mt-4 font-black text-brand-primary dark:text-white">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <SectionHeader className="mx-0 text-left" title={t.newsTitle} text={t.newsText} />
            <div className="mt-8 grid gap-5">
              {all.news.map((item) => (
                <Card className="p-6 transition duration-300 hover:-translate-y-0.5 hover:border-brand-primary/30 hover:shadow-lift" key={item.title}>
                  <p className="text-sm font-black uppercase tracking-wider text-brand-secondary">{item.date}</p>
                  <h3 className="mt-2 text-xl font-black text-brand-accent">{item.title}</h3>
                  <p className="mt-3 text-slate-600 dark:text-slate-300">{item.text}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-px pb-20">
        <div className="relative grid gap-10 overflow-hidden rounded-[28px] bg-brand-accent p-8 text-white md:p-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-secondary/25 blur-3xl" />
          <div>
            <h2 className="text-4xl font-black">{t.quoteTitle}</h2>
            <p className="mt-4 leading-8 text-slate-300">{t.quoteText}</p>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
