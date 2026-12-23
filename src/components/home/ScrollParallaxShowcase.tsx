"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const PARALLAX_CARDS = [
  {
    src: "/images/olive/photo_2026-12-22_16-46-43.jpg",
    title: "Welcoming Storefront",
    subtitle: "Easy highway access & dedicated parking",
  },
  {
    src: "/images/olive/photo_2026-12-22_16-45-52.jpg",
    title: "A/C Family Booths",
    subtitle: "Spacious, private cushioned seating",
  },
  {
    src: "/images/olive/photo_2026-12-22_16-45-03.jpg",
    title: "Covered Outdoor Patio",
    subtitle: "Breezy open-air dining tables",
  },
  {
    src: "/images/olive/photo_2026-12-22_16-46-30.jpg",
    title: "5 Signature Cuisines",
    subtitle: "Kuzhi Mandi • Alfaham • South & North Indian • Chinese",
  },
  {
    src: "/images/olive/photo_2026-12-22_16-45-43.jpg",
    title: "Warm Reception",
    subtitle: "Attentive hospitality from the moment you arrive",
  },
];

export function ScrollParallaxShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        // 0 when section enters bottom, 1 when it leaves top
        const raw =
          (windowHeight - rect.top) / (windowHeight + rect.height);
        setProgress(Math.max(0, Math.min(1, raw)));
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const horizontalShift = (progress - 0.5) * -220;

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#11130E] py-16 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#9CAF50]">
          Scroll to Explore
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
          Step Inside Olive Restaurant
        </h2>
        <p className="mt-2 max-w-xl text-sm text-stone-400">
          Every corner is designed for comfort — from our outdoor patio to our
          air-conditioned family dining hall.
        </p>
      </div>

      <div
        className="mt-10 flex gap-6 px-4 will-change-transform sm:px-8"
        style={{
          transform: `translate3d(${horizontalShift}px, 0, 0)`,
          transition: "transform 60ms linear",
        }}
      >
        {PARALLAX_CARDS.map((card, idx) => {
          const verticalOffset =
            idx % 2 === 0 ? (progress - 0.5) * -24 : (progress - 0.5) * 24;
          return (
            <div
              key={card.title}
              className="w-72 shrink-0 overflow-hidden rounded-2xl border border-stone-800 bg-stone-900 shadow-xl sm:w-80"
              style={{
                transform: `translate3d(0, ${verticalOffset}px, 0)`,
                transition: "transform 80ms linear",
              }}
            >
              <div className="relative h-56 w-full">
                <Image
                  src={card.src}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg font-bold text-white">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs text-stone-400">{card.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
