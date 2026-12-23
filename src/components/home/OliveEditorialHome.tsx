"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  MapPin,
  UtensilsCrossed,
  Snowflake,
  Car,
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
  Flame,
  Plus,
  Star,
  Quote,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/data/seed";

const MENU_SHOWCASE = [
  {
    name: "Olive Signature Dum Biryani",
    badge: "Chef's Special",
    price: "₹260",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Charcoal Al Faham Chicken",
    badge: "Most Popular",
    price: "₹340",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Butter Garlic Prawns",
    badge: "Coastal Favorite",
    price: "₹390",
    image:
      "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Artisan Butter Croissant",
    badge: "Freshly Baked",
    price: "₹110",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
  },
];

const CUSTOMER_REVIEWS = [
  {
    name: "Arjun Krishnan",
    role: "Family Diner",
    initials: "AK",
    rating: 5,
    quote:
      "The A/C family booths are spotless and very comfortable. We ordered Kuzhi Mandi and Charcoal Alfaham — both were fresh, smoky, and served promptly.",
  },
  {
    name: "Fathima N.",
    role: "Regular Guest",
    initials: "FN",
    rating: 5,
    quote:
      "Easy dedicated parking right outside and a breezy covered patio for evening coffee and bakes. Easily our favorite stop whenever we drive past.",
  },
  {
    name: "Mohammed Rashid",
    role: "Weekend Visitor",
    initials: "MR",
    rating: 5,
    quote:
      "Five cuisines under one roof means everyone in the family gets what they crave. Warm reception, clean interiors, and genuinely great hospitality.",
  },
];

const WORKING_HOURS = [
  { day: "Sunday", time: "7:30 AM – 11:30 PM" },
  { day: "Monday", time: "7:30 AM – 11:00 PM" },
  { day: "Tuesday", time: "7:30 AM – 11:00 PM" },
  { day: "Wednesday", time: "7:30 AM – 11:00 PM" },
  { day: "Thursday", time: "7:30 AM – 11:00 PM" },
  { day: "Friday", time: "7:30 AM – 11:30 PM" },
  { day: "Saturday", time: "7:30 AM – 11:30 PM" },
];

const WHY_PILLARS = [
  {
    icon: UtensilsCrossed,
    title: "5 Signature Cuisines",
    desc: "Kuzhi Mandi, Charcoal Alfaham & Grill, South Indian, North Indian, and Chinese prepared fresh under one roof.",
  },
  {
    icon: Snowflake,
    title: "A/C Family Booths",
    desc: "Private, cushioned booth seating inside a spotless, calm, air-conditioned dining hall.",
  },
  {
    icon: Car,
    title: "Patio & Parking",
    desc: "Breezy covered outdoor patio tables with dedicated courtyard parking right outside.",
  },
  {
    icon: HeartHandshake,
    title: "Warm Hospitality",
    desc: "Welcoming reception, hygienic kitchen standards, and attentive service for every family.",
  },
];

export function OliveEditorialHome() {
  const [activeDish, setActiveDish] = useState(0);
  const currentDish = MENU_SHOWCASE[activeDish];
  const nextDish = MENU_SHOWCASE[(activeDish + 1) % MENU_SHOWCASE.length];
  const prevDish = () =>
    setActiveDish((i) => (i === 0 ? MENU_SHOWCASE.length - 1 : i - 1));
  const handleNextDish = () =>
    setActiveDish((i) => (i + 1) % MENU_SHOWCASE.length);

  return (
    <div className="bg-[#0E0F0B] text-[#FAF8F2]">
      {/* 1. Full-Bleed Dark Fine-Dining Hero (Matching F&B Reference + Olive Logo Colors) */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-14 pt-32 sm:px-6 lg:px-8">
        {/* Background Atmospheric Photo */}
        <Image
          src="/images/olive/photo_2026-12-22_16-46-11.jpg"
          alt="Olive Bakes & Restaurant interior dining hall"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0C08]/80 via-[#0E0F0B]/55 to-[#0E0F0B]" />
        {/* Warm subtle chandelier-like glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[#F2A529]/12 blur-[140px]" />

        {/* Centered Title Block */}
        <div className="relative z-10 mx-auto my-auto flex max-w-4xl flex-col items-center py-16 text-center">
          <p className="font-serif text-xl italic tracking-wide text-[#FAF8F2]/90 sm:text-2xl">
            Family dining &amp; artisan bakes
          </p>
          <h1 className="mt-3 font-serif text-5xl font-medium tracking-tight text-[#F0D998] sm:text-7xl lg:text-[5.5rem]">
            Olive Restaurant
          </h1>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-[#F0D998]/50 bg-[#0B0C08]/50 px-6 py-2.5 text-sm font-medium text-[#FAF8F2] backdrop-blur-sm transition hover:border-[#E87121] hover:bg-[#E87121] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              View Menu
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[#F0D998]/50 bg-[#0B0C08]/50 px-6 py-2.5 text-sm font-medium text-[#FAF8F2] backdrop-blur-sm transition hover:bg-[#F0D998] hover:text-[#0B0C08]"
            >
              Contact us
            </Link>
          </div>
        </div>

        {/* Working Hours Strip */}
        <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
          <p className="font-serif text-xl italic text-[#FAF8F2] sm:text-2xl">
            Working hours
          </p>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-4 lg:grid-cols-7">
            {WORKING_HOURS.map((item) => (
              <div key={item.day} className="space-y-1">
                <p className="font-serif text-sm text-[#F0D998]/85">
                  {item.day}
                </p>
                <p className="text-[11px] font-medium tracking-wide text-stone-200">
                  {item.time}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-stone-400">
            Spacious <span className="italic text-[#F0D998]">A/C family booths</span>{" "}
            &nbsp;•&nbsp; Covered outdoor patio &nbsp;•&nbsp;{" "}
            <span className="italic text-[#F0D998]">Dedicated parking</span>
          </p>
        </div>
      </section>

      {/* 2. "Our Menu" Interactive Showcase (QuickBite-inspired layout in Olive Logo Colors) */}
      <section className="relative overflow-hidden bg-[#0A0B08] py-24 sm:py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F2A529]/10 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Giant Centered Headline */}
          <Reveal direction="up">
            <h2 className="text-center font-serif text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Explore Our{" "}
              <span className="text-[#F2A529]">Favorite</span> Foods
            </h2>
          </Reveal>

          {/* 3-Column Interactive Showcase */}
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            {/* Left Column: Intro, CTAs, Reviews Stat */}
            <Reveal
              direction="right"
              className="flex flex-col justify-between space-y-8 lg:col-span-4"
            >
              <div className="space-y-5">
                <p className="max-w-xs text-sm leading-relaxed text-stone-300">
                  Enjoy fresh, delicious dishes from our five signature cuisines
                  — crafted daily for families and food lovers.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/menu"
                    className="inline-flex items-center justify-center rounded-full bg-[#F2A529] px-6 py-2.5 text-sm font-semibold text-[#0B0C08] shadow-[0_8px_24px_rgba(242,165,41,0.3)] transition hover:bg-[#E87121] hover:text-white"
                  >
                    View Menu
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-2.5 text-sm font-medium text-white transition hover:border-[#F2A529] hover:text-[#F2A529]"
                  >
                    Book Table
                  </Link>
                </div>
              </div>

              <div className="pt-4">
                <p className="text-xs font-semibold text-[#F2A529]">
                  4.9 / 5
                </p>
                <p className="mt-1 font-serif text-3xl font-bold text-white">
                  1000+
                </p>
                <p className="text-xs text-stone-400">Happy Guests</p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0A0B08] bg-[#5D6E33] text-[10px] font-bold text-white">
                      AK
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0A0B08] bg-[#E87121] text-[10px] font-bold text-white">
                      FN
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0A0B08] bg-[#F2A529] text-[10px] font-bold text-[#0B0C08]">
                      MR
                    </span>
                  </div>
                  <Link
                    href="/gallery"
                    aria-label="Explore gallery"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-[#F2A529] hover:text-[#F2A529]"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Center Column: Dish Carousel */}
            <div className="relative flex flex-col items-center lg:col-span-5">
              <div className="relative flex w-full items-center justify-center">
                <button
                  type="button"
                  onClick={prevDish}
                  aria-label="Previous dish"
                  className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#12140D]/80 text-white transition hover:border-[#F2A529] hover:text-[#F2A529]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="relative mx-4 flex flex-col items-center">
                  {/* Floating badge */}
                  <div className="absolute -right-2 -top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#F2A529]/50 bg-[#1C2310]/90 px-3.5 py-1.5 text-[11px] font-semibold text-[#F0D998] shadow-lg backdrop-blur-md">
                    <Flame className="h-3.5 w-3.5 text-[#E87121]" aria-hidden="true" />
                    <span>{currentDish.badge}</span>
                  </div>

                  {/* Main dish photo */}
                  <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-[#5D6E33]/50 bg-[#151711] shadow-[0_25px_70px_rgba(0,0,0,0.7)] sm:h-72 sm:w-72">
                    <Image
                      key={currentDish.name}
                      src={currentDish.image}
                      alt={currentDish.name}
                      fill
                      className="object-cover transition duration-500"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNextDish}
                  aria-label="Next dish"
                  className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#12140D]/80 text-white transition hover:border-[#F2A529] hover:text-[#F2A529]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm font-medium text-stone-300">
                  {currentDish.name}
                </p>
                <p className="mt-1 font-serif text-2xl font-bold text-white">
                  {currentDish.price}
                </p>
                <Link
                  href="/menu"
                  aria-label="View full menu"
                  className="mx-auto mt-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#F2A529]/50 bg-[#F2A529]/15 text-[#F2A529] transition hover:bg-[#F2A529] hover:text-[#0B0C08]"
                >
                  <Plus className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Column: Preview Thumbnails + Copy */}
            <Reveal
              direction="left"
              className="flex flex-col items-center space-y-6 text-center lg:col-span-3 lg:items-start lg:text-left"
            >
              <button
                type="button"
                onClick={handleNextDish}
                aria-label={`Preview ${nextDish.name}`}
                className="group flex items-center gap-3"
              >
                <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-[#5D6E33]/50 transition group-hover:scale-105 group-hover:border-[#F2A529]">
                  <Image
                    src={nextDish.image}
                    alt={nextDish.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="text-xs font-medium text-stone-400 transition group-hover:text-[#F2A529]">
                  Next →
                </span>
              </button>

              <div className="space-y-2">
                <p className="font-serif text-xl font-semibold text-white">
                  Five signature cuisines crafted fresh for your table.
                </p>
                <Link
                  href="/menu"
                  className="inline-block border-b border-[#F2A529]/60 pb-0.5 text-xs font-semibold uppercase tracking-wider text-[#F2A529] transition hover:text-white"
                >
                  Learn More
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. About Section Glimpse */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#0E0F0B] py-24 sm:py-28">
        <div className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#5D6E33]/20 blur-[130px]" />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Layered Real Olive Photos */}
          <Reveal direction="right" className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#5D6E33]/40 bg-[#151711] shadow-[0_25px_70px_rgba(0,0,0,0.6)]">
              <Image
                src="/images/olive/photo_2026-12-22_16-45-43.jpg"
                alt="Olive Bakes & Restaurant reception and brand wall"
                fill
                className="object-cover"
              />
            </div>

            {/* Small floating secondary photo */}
            <div className="absolute -bottom-6 -right-3 hidden w-40 overflow-hidden rounded-2xl border-2 border-[#0E0F0B] shadow-2xl sm:block md:w-48">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/olive/photo_2026-12-22_16-45-03.jpg"
                  alt="Olive covered outdoor patio"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Subtle stat badge */}
            <div className="absolute -left-3 -top-4 rounded-2xl border border-[#F0D998]/35 bg-[#12140D]/90 px-4 py-3 text-center shadow-xl backdrop-blur-md">
              <p className="font-serif text-2xl font-bold text-[#F0D998]">5+</p>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-stone-300">
                Cuisines
              </p>
            </div>
          </Reveal>

          {/* Right: Story Copy */}
          <Reveal direction="left" className="space-y-6 lg:col-span-6">
            <p className="font-serif text-xl italic text-[#FAF8F2]/90">
              Our story
            </p>
            <h2 className="font-serif text-4xl font-medium leading-tight text-[#F0D998] sm:text-5xl">
              Crafted Around Family &amp; Flavor
            </h2>
            <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
              Olive Bakes &amp; Restaurant was created with one simple promise:
              bring together the warmth of an artisan bakery and the richness of
              five signature cuisines in a spotless, welcoming space.
            </p>
            <p className="text-sm leading-relaxed text-stone-400">
              From cushioned A/C family booths indoors to a breezy covered patio
              and dedicated courtyard parking outside, every detail is designed
              so your family can slow down and enjoy great food together.
            </p>

            <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-5 text-center sm:text-left">
              <div>
                <p className="font-serif text-xl font-semibold text-white">
                  Fresh
                </p>
                <p className="text-[11px] text-stone-400">Daily ingredients</p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-white">
                  A/C Hall
                </p>
                <p className="text-[11px] text-stone-400">Family booths</p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-white">
                  Easy
                </p>
                <p className="text-[11px] text-stone-400">Courtyard parking</p>
              </div>
            </div>

            <div className="pt-1">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full border border-[#F0D998]/50 px-6 py-2.5 text-sm font-medium text-[#FAF8F2] transition hover:border-[#E87121] hover:bg-[#E87121] hover:text-white"
              >
                Read Our Story
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Why Choose Olive — Editorial Bento Photo Grid */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#12140D] py-24">
        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#5D6E33]/20 blur-[130px]" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-serif text-lg italic text-[#F0D998]/85">
                  Why guests choose us
                </p>
                <h2 className="mt-1 font-serif text-4xl font-medium text-[#F0D998] sm:text-5xl">
                  The Olive Experience
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-stone-400">
                Four pillars that turn every visit — whether a family dinner or
                a quick highway stop — into a memorable experience.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {/* 01 — Wide Feature Card */}
            <Reveal direction="up" delay={40} className="md:col-span-2">
              <div className="group relative flex min-h-[290px] flex-col justify-end overflow-hidden rounded-3xl border border-[#5D6E33]/40 bg-[#0B0C08] p-7 shadow-2xl transition duration-500 hover:border-[#F0D998]/60">
                <Image
                  src="/images/olive/photo_2026-12-22_16-46-30.jpg"
                  alt="Five signature cuisines at Olive Restaurant"
                  fill
                  className="object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C08] via-[#0B0C08]/55 to-transparent" />
                <div className="relative z-10 flex items-end justify-between gap-4">
                  <div className="max-w-md space-y-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D998]/35 bg-[#0B0C08]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#F0D998] backdrop-blur">
                      <UtensilsCrossed className="h-3.5 w-3.5 text-[#E87121]" aria-hidden="true" />
                      01 · Culinary Variety
                    </span>
                    <h3 className="font-serif text-3xl font-medium text-white">
                      5 Signature Cuisines
                    </h3>
                    <p className="text-sm leading-relaxed text-stone-200">
                      Kuzhi Mandi, Charcoal Alfaham &amp; Grill, South Indian,
                      North Indian, and Chinese prepared fresh under one roof.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* 02 — Vertical Feature Card */}
            <Reveal direction="up" delay={100}>
              <div className="group relative flex h-full min-h-[290px] flex-col justify-end overflow-hidden rounded-3xl border border-[#5D6E33]/40 bg-[#0B0C08] p-7 shadow-2xl transition duration-500 hover:border-[#F0D998]/60">
                <Image
                  src="/images/olive/photo_2026-12-22_16-46-11.jpg"
                  alt="A/C family booths at Olive Restaurant"
                  fill
                  className="object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C08] via-[#0B0C08]/55 to-transparent" />
                <div className="relative z-10 space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D998]/35 bg-[#0B0C08]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#F0D998] backdrop-blur">
                    <Snowflake className="h-3.5 w-3.5 text-[#E87121]" aria-hidden="true" />
                    02 · Comfort
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-white">
                    A/C Family Booths
                  </h3>
                  <p className="text-xs leading-relaxed text-stone-200 sm:text-sm">
                    Private, cushioned booth seating inside a spotless, calm
                    dining hall.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* 03 — Standard Card */}
            <Reveal direction="up" delay={140}>
              <div className="group relative flex h-full min-h-[270px] flex-col justify-end overflow-hidden rounded-3xl border border-[#5D6E33]/40 bg-[#0B0C08] p-7 shadow-2xl transition duration-500 hover:border-[#F0D998]/60">
                <Image
                  src="/images/olive/photo_2026-12-22_16-45-03.jpg"
                  alt="Covered outdoor patio and dedicated parking"
                  fill
                  className="object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C08] via-[#0B0C08]/55 to-transparent" />
                <div className="relative z-10 space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D998]/35 bg-[#0B0C08]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#F0D998] backdrop-blur">
                    <Car className="h-3.5 w-3.5 text-[#E87121]" aria-hidden="true" />
                    03 · Convenience
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-white">
                    Patio &amp; Parking
                  </h3>
                  <p className="text-xs leading-relaxed text-stone-200 sm:text-sm">
                    Breezy covered veranda tables with dedicated courtyard
                    parking outside.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* 04 — Wide Feature Card */}
            <Reveal direction="up" delay={180} className="md:col-span-2">
              <div className="group relative flex h-full min-h-[270px] flex-col justify-end overflow-hidden rounded-3xl border border-[#5D6E33]/40 bg-[#0B0C08] p-7 shadow-2xl transition duration-500 hover:border-[#F0D998]/60">
                <Image
                  src="/images/olive/photo_2026-12-22_16-45-43.jpg"
                  alt="Olive Restaurant reception and warm hospitality"
                  fill
                  className="object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C08] via-[#0B0C08]/55 to-transparent" />
                <div className="relative z-10 max-w-md space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D998]/35 bg-[#0B0C08]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#F0D998] backdrop-blur">
                    <HeartHandshake className="h-3.5 w-3.5 text-[#E87121]" aria-hidden="true" />
                    04 · Service
                  </span>
                  <h3 className="font-serif text-3xl font-medium text-white">
                    Warm Hospitality
                  </h3>
                  <p className="text-sm leading-relaxed text-stone-200">
                    Welcoming reception, hygienic kitchen standards, and
                    attentive service crafted for families and travelers.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Customer Reviews Section */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#0A0B08] py-24">
        <div className="pointer-events-none absolute right-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#F2A529]/10 blur-[130px]" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" className="mb-14 text-center">
            <p className="font-serif text-lg italic text-[#F0D998]/85">
              Guest stories
            </p>
            <h2 className="mt-1 font-serif text-4xl font-medium text-[#F0D998] sm:text-5xl">
              What Our Guests Say
            </h2>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#5D6E33]/50 bg-[#12140D] px-4 py-1.5 text-xs text-stone-200">
              <div className="flex items-center gap-0.5 text-[#F2A529]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="font-semibold text-white">4.9 / 5</span>
              <span className="text-stone-400">from 1000+ happy diners</span>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {CUSTOMER_REVIEWS.map((review, idx) => (
              <Reveal key={review.name} delay={idx * 90} direction="up">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#5D6E33]/35 bg-[#12140D]/85 p-7 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-[#F0D998]/60">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[#F2A529]">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <Quote
                        className="h-6 w-6 text-[#5D6E33]/70"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-sm leading-relaxed text-stone-200">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F0D998]/40 bg-[#5D6E33]/30 text-xs font-bold text-[#F0D998]">
                      {review.initials}
                    </span>
                    <div>
                      <p className="font-serif text-base font-semibold text-white">
                        {review.name}
                      </p>
                      <p className="text-xs text-stone-400">{review.role}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Closing Atmospheric Invitation Section */}
      <section className="relative overflow-hidden py-28 sm:py-36">
        <Image
          src="/images/olive/photo_2026-12-22_16-45-43.jpg"
          alt="Olive Bakes & Restaurant reception wall"
          fill
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0F0B] via-[#0E0F0B]/70 to-[#0E0F0B]" />

        <Reveal direction="up" className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-serif text-4xl font-medium leading-tight text-[#F0D998] sm:text-5xl lg:text-6xl">
            We look forward to have you dine with us
          </h2>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-8 text-sm text-stone-200">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0D998]/40 text-[#F0D998]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-left">
                Dedicated Parking &amp;
                <br />
                A/C Family Dining Hall
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0D998]/40 text-[#F0D998]">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <a
                href={`tel:${SITE_CONFIG.generalPhone.replace(/\s+/g, "")}`}
                className="text-left hover:text-[#F0D998]"
              >
                <span className="block text-xs text-stone-400">Call us at:</span>
                <span>{SITE_CONFIG.generalPhone}</span>
              </a>
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#F0D998] px-9 py-3.5 text-sm font-semibold text-[#0B0C08] shadow-[0_12px_30px_rgba(240,217,152,0.2)] transition hover:bg-[#E87121] hover:text-white"
            >
              Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
