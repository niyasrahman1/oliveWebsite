"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  UtensilsCrossed,
  Car,
  Snowflake,
  HeartHandshake,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { IMenuItem } from "@/models/MenuItem";

interface NocturnePortfolioProps {
  featuredMenu: IMenuItem[];
}

const MARQUEE_ITEMS = [
  "Kuzhi Mandi",
  "Alfaham & Grill",
  "South Indian",
  "North Indian",
  "Chinese",
  "Artisan Bakes",
  "A/C Family Booths",
  "Dedicated Parking",
];

const STATS = [
  { value: "5+", label: "Signature Cuisines", icon: UtensilsCrossed },
  { value: "100%", label: "A/C Family Comfort", icon: Snowflake },
  { value: "Easy", label: "Dedicated Parking", icon: Car },
  { value: "Daily", label: "Warm Hospitality", icon: HeartHandshake },
];

const PILLARS = [
  {
    num: "1",
    title: "5 Signature Cuisines",
    desc: "Kuzhi Mandi, Charcoal Alfaham & Grill, South Indian, North Indian, and Chinese — crafted fresh under one roof.",
    image: "/images/olive/photo_2026-12-22_16-46-30.jpg",
  },
  {
    num: "2",
    title: "A/C Family Booths",
    desc: "Spacious, private cushioned booth seating in a spotless, air-conditioned dining hall built for family comfort.",
    image: "/images/olive/photo_2026-12-22_16-46-11.jpg",
  },
  {
    num: "3",
    title: "Patio & Parking",
    desc: "Breezy covered outdoor patio tables paired with dedicated, hassle-free customer parking right outside.",
    image: "/images/olive/photo_2026-12-22_16-45-03.jpg",
  },
  {
    num: "4",
    title: "Warm Hospitality",
    desc: "Welcoming reception, hygienic kitchen standards, and attentive service from morning bakes to late dinner.",
    image: "/images/olive/photo_2026-12-22_16-45-43.jpg",
  },
];

const SPACES = [
  {
    label: "A/C Family Dining Hall",
    title: "Spacious Booths",
    tag: "Indoor Comfort",
    desc: "Designed for families and groups, our air-conditioned hall features comfortable leatherette booths, warm lighting, and calm acoustics.",
    image: "/images/olive/photo_2026-12-22_16-46-11.jpg",
  },
  {
    label: "Covered Outdoor Patio",
    title: "Open-Air Seating",
    tag: "Evening Breeze",
    desc: "Enjoy evening tea, grilled platters, or a relaxed dinner on our covered outdoor veranda overlooking the parking courtyard.",
    image: "/images/olive/photo_2026-12-22_16-45-03.jpg",
  },
  {
    label: "Reception & Brand Wall",
    title: "Warm Welcome",
    tag: "First Impression",
    desc: "Step through our glass entrance to a modern reception desk and attentive staff ready to seat your family.",
    image: "/images/olive/photo_2026-12-22_16-45-43.jpg",
  },
  {
    label: "5 Signature Cuisines",
    title: "Diverse Kitchen",
    tag: "Culinary Craft",
    desc: "Whether you crave smoky Kuzhi Mandi, Alfaham, traditional South Indian, rich North Indian, or Chinese, everyone finds a favorite.",
    image: "/images/olive/photo_2026-12-22_16-46-30.jpg",
  },
  {
    label: "Storefront & Parking",
    title: "Easy Access",
    tag: "Convenient Arrival",
    desc: "Conveniently located with wide frontage and dedicated parking for cars and two-wheelers.",
    image: "/images/olive/photo_2026-12-22_16-46-43.jpg",
  },
];

const GALLERY_ROW_2 = [
  {
    title: "Cushioned Booths",
    image: "/images/olive/photo_2026-12-22_16-46-23.jpg",
  },
  {
    title: "Outdoor Veranda",
    image: "/images/olive/photo_2026-12-22_16-46-36.jpg",
  },
  {
    title: "Dining Perspective",
    image: "/images/olive/photo_2026-12-22_16-45-52.jpg",
  },
  {
    title: "Glass Entrance",
    image: "/images/olive/photo_2026-12-22_16-45-49.jpg",
  },
  {
    title: "Evening Hospitality",
    image: "/images/olive/photo_2026-12-22_16-46-43.jpg",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "The A/C family booths are super comfortable and clean. We tried the Kuzhi Mandi and Charcoal Alfaham — both were fresh and flavorful.",
    author: "Arjun K.",
    role: "Family Diner",
    image: "/images/olive/photo_2026-12-22_16-46-23.jpg",
  },
  {
    quote:
      "Easy parking right in front and great outdoor patio seating for evening coffee and snacks. Definitely our go-to spot on the highway.",
    author: "Fathima N.",
    role: "Regular Guest",
    image: "/images/olive/photo_2026-12-22_16-46-36.jpg",
  },
];

export function NocturnePortfolio({ featuredMenu }: NocturnePortfolioProps) {
  const [activeSpace, setActiveSpace] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [heroScroll, setHeroScroll] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const parallaxRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setHeroScroll(window.scrollY);
        const el = parallaxRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const raw = (vh - rect.top) / (vh + rect.height);
        setScrollProgress(Math.max(0, Math.min(1, raw)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const currentSpace = SPACES[activeSpace];
  const currentTestimonial = TESTIMONIALS[activeTestimonial];
  const row1Shift = (scrollProgress - 0.5) * -220;
  const row2Shift = (scrollProgress - 0.5) * 220;
  const heroTextY = Math.min(heroScroll * 0.25, 110);
  const heroOpacity = Math.max(0, 1 - heroScroll / 620);

  return (
    <div className="bg-[#0B0B09] text-[#FAF9F5]">
      {/* 1. Full-Screen Cinematic Hero */}
      <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 will-change-transform"
          style={{ transform: `translate3d(0, ${heroScroll * 0.35}px, 0)` }}
        >
          <Image
            src="/images/olive/photo_2026-12-22_16-46-43.jpg"
            alt="Olive Restaurant storefront"
            fill
            className="animate-ken-burns object-cover opacity-40"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B09]/75 via-[#0B0B09]/45 to-[#0B0B09]" />

        {/* Ambient floating glow orbs */}
        <div className="animate-pulse-glow pointer-events-none absolute -top-24 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#E07A22]/25 blur-[130px]" />
        <div className="animate-pulse-glow pointer-events-none absolute bottom-10 right-1/4 h-[22rem] w-[22rem] rounded-full bg-[#5E6E2E]/25 blur-[130px]" />

        {/* Subtle rotating crest ring */}
        <div className="animate-spin-slow pointer-events-none absolute hidden h-[520px] w-[520px] rounded-full border border-white/[0.06] md:block" />

        <div
          className="relative z-10 mx-auto max-w-5xl px-4 text-center will-change-transform"
          style={{
            transform: `translate3d(0, ${heroTextY}px, 0)`,
            opacity: heroOpacity,
          }}
        >
          <div className="mx-auto mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#E07A22]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-stone-200">
              Olive Bakes &amp; Restaurant
            </span>
          </div>

          <h1 className="font-serif text-5xl font-bold leading-[1.04] tracking-tight sm:text-7xl lg:text-8xl">
            Where Flavors
            <br />
            <span className="animate-shimmer-text">Meet Family.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-stone-300 sm:text-lg">
            Kuzhi Mandi, Charcoal Alfaham, South &amp; North Indian, Chinese,
            and Artisan Bakes — served in spacious A/C family booths with
            covered patio seating and dedicated parking.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/menu"
              className="group inline-flex items-center gap-3 rounded-full bg-[#E07A22] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white shadow-[0_0_30px_rgba(224,122,34,0.4)] transition hover:scale-105 hover:bg-[#c96a18]"
            >
              Explore Menu
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0B0B09] transition group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
            <Link
              href="/gallery"
              className="rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur transition hover:scale-105 hover:border-[#E07A22] hover:bg-white/10"
            >
              Tour Our Space
            </Link>
          </div>
        </div>

        {/* Scroll down indicator */}
        <div className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-400">
          <span>Scroll</span>
          <div className="flex h-8 w-5 justify-center rounded-full border border-white/25 p-1">
            <span className="animate-scroll-dot h-1.5 w-1.5 rounded-full bg-[#E07A22]" />
          </div>
        </div>
      </section>

      {/* 2. Infinite Scrolling Editorial Marquee */}
      <div className="overflow-hidden border-y border-white/10 bg-[#11110D] py-4">
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <div key={`${item}-${i}`} className="flex shrink-0 items-center gap-10">
              <span className="font-serif text-lg font-semibold uppercase tracking-[0.2em] text-stone-200 sm:text-xl">
                {item}
              </span>
              <Sparkles className="h-4 w-4 text-[#E07A22]" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Trust / Highlights Bar */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.label} delay={idx * 90} direction="up">
                <div className="group flex flex-col items-center rounded-2xl border border-white/10 bg-gradient-to-b from-[#171712] to-[#10100D] p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-[#E07A22]/50">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#E07A22]/15 text-[#E07A22] transition group-hover:scale-110 group-hover:bg-[#E07A22] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="font-serif text-3xl font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-stone-400">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 4. Why Customers Choose Olive — 4-Pillar Editorial Grid */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E07A22]">
                Why Choose Olive
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-5xl">
                Crafted for Comfort &amp; Taste
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-stone-400">
              Every detail — from our 5-cuisine kitchen to our cushioned family
              booths and easy parking — is built around your dining experience.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 110} direction="up">
              <div className="group relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#141411] p-7 transition duration-500 hover:-translate-y-2 hover:border-[#E07A22]/60 hover:shadow-[0_20px_50px_rgba(224,122,34,0.12)]">
                {/* Hover peek real photo */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover opacity-0 transition duration-700 group-hover:scale-110 group-hover:opacity-20"
                />
                <span className="pointer-events-none absolute -right-2 -top-6 select-none font-serif text-[145px] font-bold leading-none text-white/[0.04] transition duration-500 group-hover:text-[#E07A22]/15">
                  {item.num}
                </span>
                <div className="relative z-10">
                  <span className="mb-4 block h-1 w-10 rounded-full bg-[#E07A22] transition-all duration-300 group-hover:w-16" />
                  <h3 className="font-serif text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="relative z-10 mt-6 text-sm leading-relaxed text-stone-400 transition group-hover:text-stone-200">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. Interactive Split Showcase ("Inside Olive") */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#0F0F0C] py-24">
        <div className="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#E07A22]/10 blur-[120px]" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal direction="right" className="space-y-3 lg:col-span-4">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#E07A22]">
              Inside Olive
            </p>
            {SPACES.map((space, idx) => (
              <button
                key={space.label}
                type="button"
                onClick={() => setActiveSpace(idx)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm transition duration-300 ${
                  activeSpace === idx
                    ? "border-[#E07A22]/60 bg-gradient-to-r from-[#E07A22]/20 to-transparent font-semibold text-white shadow-lg"
                    : "border-transparent text-stone-400 hover:border-white/10 hover:bg-white/5 hover:text-stone-200"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`h-2 w-2 rounded-full transition ${
                      activeSpace === idx
                        ? "scale-125 bg-[#E07A22] shadow-[0_0_8px_#E07A22]"
                        : "bg-stone-600"
                    }`}
                  />
                  {space.label}
                </span>
                <ArrowRight
                  className={`h-3.5 w-3.5 transition ${
                    activeSpace === idx
                      ? "translate-x-0 text-[#E07A22] opacity-100"
                      : "-translate-x-2 opacity-0"
                  }`}
                />
              </button>
            ))}
          </Reveal>

          <Reveal direction="left" className="lg:col-span-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 bg-[#141411] shadow-2xl lg:col-span-7">
                <Image
                  key={currentSpace.image}
                  src={currentSpace.image}
                  alt={currentSpace.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#E07A22] backdrop-blur-md">
                  {currentSpace.tag}
                </span>
              </div>
              <div className="space-y-4 lg:col-span-5">
                <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
                  {currentSpace.title}
                </h2>
                <p className="text-sm leading-relaxed text-stone-300">
                  {currentSpace.desc}
                </p>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E07A22]/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#E07A22] transition hover:bg-[#E07A22] hover:text-white"
                >
                  View Full Gallery <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Dual-Row Opposite-Direction Scroll Parallax Gallery */}
      <section ref={parallaxRef} className="overflow-hidden py-20">
        <Reveal direction="up" className="mx-auto mb-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E07A22]">
                Scroll Experience
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-white sm:text-4xl">
                Moments &amp; Spaces
              </h2>
            </div>
            <p className="text-xs uppercase tracking-widest text-stone-500">
              Scroll down to glide through Olive →
            </p>
          </div>
        </Reveal>

        {/* Row 1 — Moves LEFT on scroll */}
        <div
          className="flex gap-5 px-4 will-change-transform"
          style={{
            transform: `translate3d(${row1Shift}px, 0, 0)`,
            transition: "transform 70ms linear",
          }}
        >
          {[...SPACES, ...SPACES.slice(0, 2)].map((space, idx) => (
            <div
              key={`r1-${space.label}-${idx}`}
              className="group relative h-60 w-72 shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-xl sm:h-64 sm:w-80"
            >
              <Image
                src={space.image}
                alt={space.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#E07A22]">
                  {space.tag}
                </p>
                <p className="font-serif text-lg font-bold text-white">
                  {space.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 — Moves RIGHT on scroll */}
        <div
          className="mt-5 flex gap-5 px-4 will-change-transform"
          style={{
            transform: `translate3d(${row2Shift - 140}px, 0, 0)`,
            transition: "transform 70ms linear",
          }}
        >
          {[...GALLERY_ROW_2, ...GALLERY_ROW_2.slice(0, 2)].map((item, idx) => (
            <div
              key={`r2-${item.title}-${idx}`}
              className="group relative h-52 w-64 shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-xl sm:h-56 sm:w-72"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 font-serif text-base font-bold text-white">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Signature Specials (4-Card Dramatic Hover Reveal) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E07A22]">
                From Our Kitchen
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-5xl">
                Signature Specials
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-stone-300 transition hover:text-[#E07A22]"
            >
              Full Menu <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredMenu.map((item, idx) => (
            <Reveal key={item.name} delay={idx * 100} direction="up">
              <Link
                href="/menu"
                className="group relative flex h-96 flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#141411] p-6 transition duration-500 hover:-translate-y-2 hover:border-[#E07A22]/70 hover:shadow-[0_20px_50px_rgba(224,122,34,0.18)]"
              >
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover opacity-50 transition duration-700 group-hover:scale-110 group-hover:opacity-80"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                <div className="relative z-10 transition duration-500 group-hover:-translate-y-1">
                  <span className="inline-block rounded-full border border-[#E07A22]/40 bg-black/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#E07A22] backdrop-blur">
                    {item.category}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-bold leading-snug text-white">
                    {item.name}
                  </h3>
                  {item.price !== undefined && (
                    <p className="mt-2 text-base font-bold text-[#F5B971]">
                      ₹{item.price}
                    </p>
                  )}
                  <span className="mt-3 block h-[2px] w-0 bg-[#E07A22] transition-all duration-500 group-hover:w-full" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 8. Real Experience Testimonial Split */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#0F0F0C] py-24">
        <div className="animate-pulse-glow pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#E07A22]/15 blur-[110px]" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal direction="right" className="space-y-6 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E07A22]">
              Real Experience
            </p>
            <div className="flex items-center gap-1.5 text-[#E07A22]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote
              key={currentTestimonial.author}
              className="font-serif text-2xl leading-relaxed text-white sm:text-3xl"
            >
              &ldquo;{currentTestimonial.quote}&rdquo;
            </blockquote>
            <div>
              <p className="text-base font-semibold text-white">
                {currentTestimonial.author}
              </p>
              <p className="text-xs uppercase tracking-widest text-stone-400">
                {currentTestimonial.role}
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setActiveTestimonial((prev) =>
                    prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
                  )
                }
                className="rounded-full border border-white/20 p-3 text-white transition hover:scale-105 hover:border-[#E07A22] hover:bg-[#E07A22]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() =>
                  setActiveTestimonial((prev) =>
                    prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
                  )
                }
                className="rounded-full border border-white/20 p-3 text-white transition hover:scale-105 hover:border-[#E07A22] hover:bg-[#E07A22]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>

          <Reveal direction="left" className="lg:col-span-6">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <Image
                key={currentTestimonial.image}
                src={currentTestimonial.image}
                alt="Olive Restaurant Guest Experience"
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Dramatic Contact CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal direction="scale">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#141411] p-10 sm:p-14">
            <Image
              src="/images/olive/photo_2026-12-22_16-46-43.jpg"
              alt="Olive Restaurant"
              fill
              className="object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B09]/95 via-[#0B0B09]/80 to-transparent" />
            <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E07A22]">
                  Dine With Us
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
                  Planning a Family Dinner or Celebration?
                </h2>
                <p className="mt-2 max-w-xl text-sm text-stone-300">
                  Reach out for group dining, custom celebration cakes, or
                  general enquiries.
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#E07A22] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white shadow-[0_0_25px_rgba(224,122,34,0.4)] transition hover:scale-105 hover:bg-[#c96a18]"
              >
                Contact Us
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
