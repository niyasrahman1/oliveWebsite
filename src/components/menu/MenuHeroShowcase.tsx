"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { ArrowDown, ChevronLeft, ChevronRight, Flame } from "lucide-react";
import type { IMenuItem } from "@/models/MenuItem";

interface MenuHeroShowcaseProps {
  items: IMenuItem[];
}

const PORTIONS = [
  { label: "Reg", multiplier: 1 },
  { label: "Med", multiplier: 1.35 },
  { label: "Fam", multiplier: 1.85 },
];

export function MenuHeroShowcase({ items }: MenuHeroShowcaseProps) {
  const showcaseItems = useMemo(() => {
    const withImages = items.filter((i) => Boolean(i.image));
    return withImages.length > 0 ? withImages : items;
  }, [items]);

  const [index, setIndex] = useState(0);
  const [portionIdx, setPortionIdx] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [animKey, setAnimKey] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 600));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const contentOpacity = Math.max(0.2, 1 - scrollY / 580);

  const activeItem = showcaseItems[index] ?? showcaseItems[0];
  const nextItem =
    showcaseItems[(index + 1) % showcaseItems.length] ?? showcaseItems[0];

  const handlePrev = () => {
    setDirection("prev");
    setIndex((i) => (i === 0 ? showcaseItems.length - 1 : i - 1));
    setPortionIdx(0);
    setAnimKey((k) => k + 1);
  };

  const handleNext = () => {
    setDirection("next");
    setIndex((i) => (i + 1) % showcaseItems.length);
    setPortionIdx(0);
    setAnimKey((k) => k + 1);
  };

  const scrollToBook = () => {
    const el = document.getElementById("menu-book");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  if (!activeItem) return null;

  const basePrice = activeItem.price ?? 0;
  const computedPrice = Math.round(basePrice * PORTIONS[portionIdx].multiplier);
  const mrpPrice = Math.round(computedPrice * 1.15);

  const slideAnim =
    direction === "next" ? "animate-page-next" : "animate-page-prev";

  return (
    <section
      aria-label="Featured menu item showcase"
      className="relative overflow-hidden bg-gradient-to-br from-[#1C2312] via-[#14180E] to-[#0E0F0B] pb-20 pt-32 text-[#FAF8F2] sm:pb-24 sm:pt-36"
    >
      {/* Smooth bottom fade into the Menu Book section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#0E0F0B]" />
      {/* Atmospheric lighting */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F0D998]/10 blur-[130px] will-change-transform"
        style={{
          transform: `translate3d(-50%, calc(-50% + ${scrollY * 0.18}px), 0)`,
        }}
      />
      <div
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#5D6E33]/25 blur-[120px] will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.12}px, 0)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* LEFT: Arrow Controls, Headline, Description, Pill CTA */}
          <div
            className="space-y-5 will-change-transform lg:col-span-4"
            style={{
              transform: `translate3d(0, ${-scrollY * 0.14}px, 0)`,
              opacity: contentOpacity,
            }}
          >
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous dish"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:border-[#F0D998] hover:bg-[#F0D998] hover:text-[#0E1610]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next dish"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:border-[#F0D998] hover:bg-[#F0D998] hover:text-[#0E1610]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="ml-2 text-xs font-medium tracking-widest text-stone-400">
                0{index + 1} / 0{showcaseItems.length}
              </span>
            </div>

            <div key={`text-${animKey}`} className={slideAnim}>
              <p className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F0D998]">
                <Flame className="h-3.5 w-3.5 text-[#E87121]" aria-hidden="true" />
                {activeItem.category}
              </p>
              <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
                {activeItem.name}
              </h1>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-300">
                {activeItem.description}
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToBook}
                className="inline-flex items-center gap-2 rounded-full bg-[#F8F7F2] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#12140D] shadow-lg transition hover:bg-[#F0D998]"
              >
                <span>Open Menu Book</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* CENTER: Floating Spotlight Dish with Ground Shadow */}
          <div
            className="relative flex flex-col items-center justify-center will-change-transform lg:col-span-5"
            style={{
              transform: `translate3d(0, ${-scrollY * 0.22}px, 0) scale(${
                1 + scrollY * 0.00025
              })`,
            }}
          >
            <div
              key={`img-${animKey}`}
              className={`relative flex flex-col items-center ${slideAnim}`}
            >
              <div
                className="animate-slow-drift relative h-64 w-64 overflow-hidden rounded-full border-[6px] border-[#0E1610] bg-[#0B110D] shadow-[0_30px_70px_rgba(0,0,0,0.65)] will-change-transform sm:h-80 sm:w-80"
                style={{
                  transform: `rotate(${scrollY * 0.03}deg)`,
                }}
              >
                {activeItem.image && (
                  <Image
                    src={activeItem.image}
                    alt={activeItem.name}
                    fill
                    className="object-cover"
                    priority
                  />
                )}
              </div>
              {/* Soft floating ground shadow */}
              <div
                className="mt-5 h-4 w-48 rounded-full bg-black/50 blur-lg transition-opacity sm:w-60"
                style={{
                  opacity: Math.max(0.15, 0.7 - scrollY / 500),
                  transform: `scaleX(${1 + scrollY * 0.0008})`,
                }}
              />
            </div>

            <p className="mt-4 text-center font-serif text-sm italic tracking-wide text-[#F0D998]/85">
              Crafted fresh, served with warmth
            </p>
          </div>

          {/* RIGHT: Bold Price, Portion Pills & Floating Next Preview */}
          <div
            className="flex flex-col items-start space-y-6 will-change-transform lg:col-span-3 lg:items-end lg:text-right"
            style={{
              transform: `translate3d(0, ${-scrollY * 0.09}px, 0)`,
              opacity: contentOpacity,
            }}
          >
            {basePrice > 0 && (
              <div>
                <p className="font-serif text-4xl font-bold text-white sm:text-5xl">
                  ₹{computedPrice}
                </p>
                <p className="mt-0.5 text-lg font-medium text-stone-400 line-through">
                  ₹{mrpPrice}
                </p>
              </div>
            )}

            <div className="space-y-2.5">
              <p className="text-xs font-medium text-stone-300">
                Choose your portion:
              </p>
              <div className="flex items-center gap-2.5 lg:justify-end">
                {PORTIONS.map((portion, i) => {
                  const isActive = i === portionIdx;
                  return (
                    <button
                      key={portion.label}
                      type="button"
                      onClick={() => setPortionIdx(i)}
                      className={`flex h-11 w-11 items-center justify-center rounded-full border text-xs font-semibold transition ${
                        isActive
                          ? "border-[#F8F7F2] bg-[#F8F7F2] text-[#12140D] shadow-md"
                          : "border-white/25 bg-white/10 text-white hover:border-[#F0D998]"
                      }`}
                    >
                      {portion.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom-right floating next dish preview thumbnail */}
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next dish: ${nextItem.name}`}
              className="group mt-4 flex items-center gap-3 rounded-full border border-white/15 bg-[#0E1610]/70 p-1.5 pr-4 backdrop-blur-md transition hover:border-[#F0D998]/60"
            >
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[#F0D998]/40">
                {nextItem.image && (
                  <Image
                    src={nextItem.image}
                    alt={nextItem.name}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-110"
                  />
                )}
              </div>
              <span className="text-left text-[11px] leading-tight">
                <span className="block text-stone-400">Next dish</span>
                <span className="font-semibold text-[#F0D998] group-hover:text-white">
                  {nextItem.name.split(" ").slice(0, 2).join(" ")} →
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
