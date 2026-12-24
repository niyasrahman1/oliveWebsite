import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  UtensilsCrossed,
  Snowflake,
  Car,
  HeartHandshake,
  Flame,
  Sparkles,
  Clock,
  ShieldCheck,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story of Olive Restaurant — five signature cuisines, A/C family booths, covered outdoor patio, and dedicated courtyard parking.",
};

const FOUR_PILLARS = [
  {
    icon: UtensilsCrossed,
    title: "5 Cuisines",
    desc: "Kuzhi Mandi, Alfaham & Grill, South Indian, North Indian, and Chinese crafted fresh under one roof.",
  },
  {
    icon: Snowflake,
    title: "A/C Booths",
    desc: "Private, cushioned booth seating inside a spotless, calm, air-conditioned family dining hall.",
  },
  {
    icon: Car,
    title: "Easy Parking",
    desc: "Wide frontage with dedicated courtyard parking right outside for families and travelers.",
  },
  {
    icon: HeartHandshake,
    title: "Hospitality",
    desc: "Warm reception, attentive table service, and genuine care from morning bakes to dinner.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0E0F0B] text-[#FAF8F2]">
      {/* 1. Split Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#232C15] via-[#151A0E] to-[#0E0F0B] pb-24 pt-32 sm:pb-28 sm:pt-36">
        <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-[#5D6E33]/25 blur-[130px]" />
        <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#E87121]/12 blur-[120px]" />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Copy */}
          <div className="space-y-6 lg:col-span-6">
            <h1 className="page-title">
              Crafted with care &amp; flavour
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-stone-300 sm:text-base">
              Olive Restaurant brings together the warmth of an
              artisan bakery and the richness of five signature cuisines — built
              around spotless interiors, family privacy, and effortless parking.
            </p>
            <div className="pt-2">
              <Link
                href="/menu"
                className="btn-primary"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Layered Photo Collage */}
          <div className="relative flex justify-center lg:col-span-6">
            <div className="relative aspect-[4/3] w-full max-w-lg overflow-hidden rounded-2xl border border-[#5D6E33]/50 bg-[#0B0C08] shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
              <Image
                src="/images/olive/photo_2026-12-22_16-46-43.jpg"
                alt="Olive Restaurant storefront"
                fill
                sizes="(min-width: 512px) 512px, 100vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -left-3 hidden w-44 overflow-hidden rounded-2xl border-2 border-[#0E0F0B] shadow-2xl sm:block">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/olive/photo_2026-12-22_16-45-43.jpg"
                  alt="Olive reception and brand wall"
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Floating 4-Column Pillar Strip */}
      <section className="relative z-20 mx-auto -mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="card grid gap-8 p-8 sm:grid-cols-2 lg:grid-cols-4 lg:p-10">
          {FOUR_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#F0D998]/35 bg-[#5D6E33]/25 text-[#F0D998]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-xl font-semibold text-white">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. 3×2 Rounded Bento Grid (Matching Reference Layout in Olive Palette) */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {/* Card 1: Olive Green */}
          <div className="card flex min-h-60 flex-col items-center justify-center p-8 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#F0D998]/35 bg-[#5D6E33]/25 text-[#F0D998]">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-white">Fresh Daily</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-300">
              Artisan breads, pastries, and spice blends prepared fresh every
              morning.
            </p>
          </div>

          {/* Card 2: Deep Obsidian */}
          <div className="card flex min-h-60 flex-col items-center justify-center p-8 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#F0D998]/35 bg-[#5D6E33]/25 text-[#F0D998]">
              <Flame className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-white">
              Signature Grill
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-300">
              Smoky Kuzhi Mandi and Charcoal Alfaham cooked over authentic flame
              for unforgettable aroma and tenderness.
            </p>
          </div>

          {/* Card 3: Warm Amber / Flame Brown */}
          <div className="card flex min-h-60 flex-col items-center justify-center p-8 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#F0D998]/35 bg-[#5D6E33]/25 text-[#F0D998]">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-white">Family First</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-300">
              Thoughtful booth spacing and a diverse menu so every generation at
              the table feels right at home.
            </p>
          </div>

          {/* Card 4: Real Olive Outdoor Patio Photo */}
          <div className="group relative min-h-[240px] overflow-hidden rounded-2xl border border-[#5D6E33]/40 bg-[#0B0C08] shadow-xl">
            <Image
              src="/images/olive/photo_2026-12-22_16-46-36.jpg"
              alt="Olive covered outdoor patio and parking"
              fill
              sizes="(min-width: 1152px) 400px, (min-width: 768px) 40vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C08]/80 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 font-serif text-xl font-semibold text-[#F0D998]">
              Outdoor Patio
            </p>
          </div>

          {/* Card 5: Deep Warm Charcoal */}
          <div className="card flex min-h-60 flex-col items-center justify-center p-8 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#F0D998]/35 bg-[#5D6E33]/25 text-[#F0D998]">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-white">
              Spotless Hygiene
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-300">
              Clean dining halls, sanitized tables, and well-maintained kitchens
              you can trust every time you visit.
            </p>
          </div>

          {/* Card 6: Warm Gold / Sand */}
          <div className="card flex min-h-60 flex-col items-center justify-center p-8 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#F0D998]/35 bg-[#5D6E33]/25 text-[#F0D998]">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-white">Open All Week</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-300">
              Every branch is open seven days a week.{" "}
              <Link
                href="/branches"
                className="text-[#F0D998] underline underline-offset-4"
              >
                See branch hours
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/branches"
            className="btn-secondary"
          >
            <span>Plan Your Visit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
