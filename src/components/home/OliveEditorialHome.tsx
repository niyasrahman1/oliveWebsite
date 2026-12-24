"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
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
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG } from "@/lib/data/seed";

interface OliveEditorialHomeProps {
  dishes: { name: string; badge?: string; price?: number; image: string }[];
  branches: {
    slug: string;
    name: string;
    address: string;
    hours: { days: string; hours: string }[];
  }[];
}

export function OliveEditorialHome({ dishes, branches }: OliveEditorialHomeProps) {
  const [activeDish, setActiveDish] = useState(0);
  const currentDish = dishes[activeDish];
  const nextDish = dishes[(activeDish + 1) % dishes.length];
  const prevDish = () =>
    setActiveDish((i) => (i === 0 ? dishes.length - 1 : i - 1));
  const handleNextDish = () =>
    setActiveDish((i) => (i + 1) % dishes.length);

  return (
    <div className="bg-[#0E0F0B] text-[#FAF8F2]">
      {/* 1. Full-Bleed Dark Fine-Dining Hero (Matching F&B Reference + Olive Logo Colors) */}
      <section className="relative flex min-h-svh flex-col justify-between overflow-hidden px-4 pb-14 pt-32 sm:px-6 lg:px-8">
        {/* Background Atmospheric Photo */}
        <Image
          src="/images/olive/photo_2026-12-22_16-46-11.jpg"
          alt="Olive Restaurant interior dining hall"
          fill
          sizes="100vw"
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
              className="btn-primary"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              View Menu
            </Link>
            <Link
              href="/branches"
              className="btn-secondary bg-[#0B0C08]/50"
            >
              Find a branch
            </Link>
          </div>
        </div>

        {/* Working Hours Strip */}
        <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
          <ul className="grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-2">
            {branches.map((branch) => (
              <li key={branch.slug}>
                <Link
                  href={`/branches/${branch.slug}`}
                  className="inline-flex min-h-11 items-center font-serif text-lg text-[#F0D998] underline-offset-4 hover:underline"
                >
                  {branch.name}
                </Link>
                <p className="mb-1 text-sm text-stone-300">{branch.address}</p>
                {branch.hours.map((row) => (
                  <p key={row.days} className="text-sm text-stone-200">
                    {row.days}: {row.hours}
                  </p>
                ))}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-stone-300">
            Spacious <span className="italic text-[#F0D998]">A/C family booths</span>{" "}
            &nbsp;•&nbsp; Covered outdoor patio &nbsp;•&nbsp;{" "}
            <span className="italic text-[#F0D998]">Dedicated parking</span>
          </p>
        </div>
      </section>

      {/* 2. "Our Menu" Interactive Showcase (QuickBite-inspired layout in Olive Logo Colors) */}
      <section className="relative overflow-hidden bg-[#0A0B08] py-24 sm:py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F2A529]/10 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Giant Centered Headline */}
          <Reveal direction="up">
            <h2 className="section-title text-center">
              Explore our favourite dishes
            </h2>
          </Reveal>

          {/* 3-Column Interactive Showcase */}
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            {/* Left Column: Intro, CTAs */}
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
                    className="btn-primary"
                  >
                    View Menu
                  </Link>
                  <Link
                    href="/contact"
                    className="btn-secondary"
                  >
                    Contact us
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
                  className="z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#12140D]/80 text-white transition hover:border-[#F2A529] hover:text-[#F2A529]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="relative mx-3 flex flex-col items-center sm:mx-4">
                  {/* Floating badge */}
                  <div className="absolute -right-2 -top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#F2A529]/50 bg-[#1C2310]/90 px-3.5 py-1.5 text-xs font-semibold text-[#F0D998] shadow-lg backdrop-blur-md">
                    <Flame className="h-3.5 w-3.5 text-[#E87121]" aria-hidden="true" />
                    <span>{currentDish.badge ?? "Featured"}</span>
                  </div>

                  {/* Main dish photo */}
                  <div className="relative aspect-square w-[min(16rem,calc(100vw-10rem))] overflow-hidden rounded-full border-4 border-[#5D6E33]/50 bg-[#151711] shadow-[0_25px_70px_rgba(0,0,0,0.7)] sm:h-72 sm:w-72">
                    <Image
                      key={currentDish.name}
                      src={currentDish.image}
                      alt={currentDish.name}
                      fill
                      sizes="(min-width: 640px) 432px, 384px"
                      className="object-cover transition duration-500"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNextDish}
                  aria-label="Next dish"
                  className="z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#12140D]/80 text-white transition hover:border-[#F2A529] hover:text-[#F2A529]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm font-medium text-stone-300">
                  {currentDish.name}
                </p>
                <p className="mt-1 text-xl font-bold tabular-nums text-white">
                  {currentDish.price !== undefined && `₹${currentDish.price}`}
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
                    sizes="144px"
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
                  See the full menu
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
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#5D6E33]/40 bg-[#151711] shadow-[0_25px_70px_rgba(0,0,0,0.6)]">
              <Image
                src="/images/olive/photo_2026-12-22_16-45-43.jpg"
                alt="Olive Restaurant reception and brand wall"
                fill
                sizes="(min-width: 1152px) 540px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            {/* Small floating secondary photo */}
            <div className="absolute -bottom-6 -right-3 hidden w-40 overflow-hidden rounded-2xl border-2 border-[#0E0F0B] shadow-2xl sm:block md:w-48">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/olive/photo_2026-12-22_16-46-36.jpg"
                  alt="Olive covered outdoor patio"
                  fill
                  sizes="224px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Subtle stat badge */}
            <div className="absolute -left-3 -top-4 rounded-2xl border border-[#F0D998]/35 bg-[#12140D]/90 px-4 py-3 text-center shadow-xl backdrop-blur-md">
              <p className="font-serif text-2xl font-bold text-[#F0D998]">5</p>
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-300">
                Cuisines
              </p>
            </div>
          </Reveal>

          {/* Right: Story Copy */}
          <Reveal direction="left" className="space-y-6 lg:col-span-6">
            <p className="font-serif text-xl italic text-[#FAF8F2]/90">
              Our story
            </p>
            <h2 className="section-title">
              Crafted Around Family &amp; Flavor
            </h2>
            <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
              Olive Restaurant was created with one simple promise:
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
                <p className="text-xs text-stone-400">Daily ingredients</p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-white">
                  A/C Hall
                </p>
                <p className="text-xs text-stone-400">Family booths</p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-white">
                  Easy
                </p>
                <p className="text-xs text-stone-400">Courtyard parking</p>
              </div>
            </div>

            <div className="pt-1">
              <Link
                href="/about"
                className="btn-secondary group"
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
                <h2 className="mt-1 section-title">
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
              <div className="group relative flex min-h-[290px] flex-col justify-end overflow-hidden rounded-2xl border border-[#5D6E33]/40 bg-[#0B0C08] p-7 shadow-2xl transition duration-500 hover:border-[#F0D998]/60">
                <Image
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80"
                  alt="Assorted charcoal-grilled meats and vegetables"
                  fill
                  sizes="(min-width: 1152px) 720px, (min-width: 768px) 66vw, 100vw"
                  className="object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C08] via-[#0B0C08]/55 to-transparent" />
                <div className="relative z-10 flex items-end justify-between gap-4">
                  <div className="max-w-md space-y-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D998]/35 bg-[#0B0C08]/70 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#F0D998] backdrop-blur">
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
              <div className="group relative flex h-full min-h-[290px] flex-col justify-end overflow-hidden rounded-2xl border border-[#5D6E33]/40 bg-[#0B0C08] p-7 shadow-2xl transition duration-500 hover:border-[#F0D998]/60">
                <Image
                  src="/images/olive/photo_2026-12-22_16-46-11.jpg"
                  alt="A/C family booths at Olive Restaurant"
                  fill
                  sizes="(min-width: 1152px) 400px, (min-width: 768px) 40vw, 100vw"
                  className="object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C08] via-[#0B0C08]/55 to-transparent" />
                <div className="relative z-10 space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D998]/35 bg-[#0B0C08]/70 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#F0D998] backdrop-blur">
                    <Snowflake className="h-3.5 w-3.5 text-[#E87121]" aria-hidden="true" />
                    02 · Comfort
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-white">
                    A/C Family Booths
                  </h3>
                  <p className="text-sm leading-relaxed text-stone-200">
                    Private, cushioned booth seating inside a spotless, calm
                    dining hall.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* 03 — Standard Card */}
            <Reveal direction="up" delay={140}>
              <div className="group relative flex h-full min-h-[270px] flex-col justify-end overflow-hidden rounded-2xl border border-[#5D6E33]/40 bg-[#0B0C08] p-7 shadow-2xl transition duration-500 hover:border-[#F0D998]/60">
                <Image
                  src="/images/olive/photo_2026-12-22_16-46-36.jpg"
                  alt="Covered outdoor patio and dedicated parking"
                  fill
                  sizes="(min-width: 1152px) 400px, (min-width: 768px) 40vw, 100vw"
                  className="object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C08] via-[#0B0C08]/55 to-transparent" />
                <div className="relative z-10 space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D998]/35 bg-[#0B0C08]/70 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#F0D998] backdrop-blur">
                    <Car className="h-3.5 w-3.5 text-[#E87121]" aria-hidden="true" />
                    03 · Convenience
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-white">
                    Patio &amp; Parking
                  </h3>
                  <p className="text-sm leading-relaxed text-stone-200">
                    Breezy covered veranda tables with dedicated courtyard
                    parking outside.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* 04 — Wide Feature Card */}
            <Reveal direction="up" delay={180} className="md:col-span-2">
              <div className="group relative flex h-full min-h-[270px] flex-col justify-end overflow-hidden rounded-2xl border border-[#5D6E33]/40 bg-[#0B0C08] p-7 shadow-2xl transition duration-500 hover:border-[#F0D998]/60">
                <Image
                  src="/images/olive/photo_2026-12-22_16-45-43.jpg"
                  alt="Olive Restaurant reception and warm hospitality"
                  fill
                  sizes="(min-width: 1152px) 720px, (min-width: 768px) 66vw, 100vw"
                  className="object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C08] via-[#0B0C08]/55 to-transparent" />
                <div className="relative z-10 max-w-md space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F0D998]/35 bg-[#0B0C08]/70 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#F0D998] backdrop-blur">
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

      {/* 5. Closing Atmospheric Invitation Section */}
      <section className="relative overflow-hidden py-28 sm:py-36">
        <Image
          src="/images/olive/photo_2026-12-22_16-45-43.jpg"
          alt="Olive Restaurant reception wall"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0F0B] via-[#0E0F0B]/70 to-[#0E0F0B]" />

        <Reveal direction="up" className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <h2 className="section-title">
            We look forward to welcoming you
          </h2>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-8 text-sm text-stone-200">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0D998]/40 text-[#F0D998]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-left">
                Two branches in
                <br />
                Ambalavayal, Wayanad
              </span>
            </div>
            {SITE_CONFIG.generalPhone && (
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0D998]/40 text-[#F0D998]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <a
                  href={`tel:${SITE_CONFIG.generalPhone.replace(/\s+/g, "")}`}
                  className="text-left hover:text-[#F0D998]"
                >
                  <span className="block text-xs text-stone-400">
                    Call us at:
                  </span>
                  <span>{SITE_CONFIG.generalPhone}</span>
                </a>
              </div>
            )}
          </div>

          <div className="mt-10">
            <Link
              href="/contact"
              className="btn-primary"
            >
              Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
