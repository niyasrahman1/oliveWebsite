"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import type { IMenuItem } from "@/models/MenuItem";

interface MenuBrowserProps {
  items: IMenuItem[];
}

const ITEMS_PER_PAGE = 3;

export function MenuBrowser({ items }: MenuBrowserProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ["All", ...unique];
  }, [items]);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [pageIndex, setPageIndex] = useState(0);
  const [flipDir, setFlipDir] = useState<"next" | "prev" | null>(null);
  const [animKey, setAnimKey] = useState(0);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  // Split items into pages of 2-3 items
  const pages = useMemo(() => {
    const chunks: IMenuItem[][] = [];
    for (let i = 0; i < filtered.length; i += ITEMS_PER_PAGE) {
      chunks.push(filtered.slice(i, i + ITEMS_PER_PAGE));
    }
    return chunks.length > 0 ? chunks : [[]];
  }, [filtered]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setPageIndex(0);
    setFlipDir("next");
    setAnimKey((k) => k + 1);
  };

  const handlePrev = () => {
    if (pageIndex <= 0) return;
    setFlipDir("prev");
    setPageIndex((p) => Math.max(0, p - 1));
    setAnimKey((k) => k + 1);
  };

  const handleNext = () => {
    if (pageIndex >= pages.length - 1) return;
    setFlipDir("next");
    setPageIndex((p) => Math.min(pages.length - 1, p + 1));
    setAnimKey((k) => k + 1);
  };

  const pageAnimClass =
    flipDir === "next"
      ? "animate-page-next"
      : flipDir === "prev"
      ? "animate-page-prev"
      : "";

  const currentPageItems = pages[pageIndex] ?? [];
  const nextPageItems = pages[pageIndex + 1] ?? [];
  const totalPages = pages.length;

  const canPrev = pageIndex > 0;
  const canNext = pageIndex < totalPages - 1;

  const renderMenuItem = (item: IMenuItem, idx: number) => (
    <div
      key={item.name}
      className={`flex flex-col gap-4 py-5 sm:flex-row sm:items-center ${
        idx % 2 === 1 ? "sm:flex-row-reverse" : ""
      }`}
    >
      {item.image && (
        <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl border border-[#5D6E33]/40 bg-[#0B0C08] shadow-md sm:h-28 sm:w-36">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition duration-500 hover:scale-105"
          />
        </div>
      )}
      <div className="flex-1 space-y-1">
        <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-1">
          <h3 className="font-serif text-lg font-medium text-[#F0D998] sm:text-xl">
            {item.name}
          </h3>
          {item.price !== undefined && (
            <span className="shrink-0 font-serif text-base font-bold text-[#F2A529]">
              ₹{item.price}
            </span>
          )}
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#8DA352]">
          {item.category}
        </p>
        <p className="text-xs leading-relaxed text-stone-300">
          {item.description}
        </p>
      </div>
    </div>
  );

  return (
    <div>
      {/* Category Filter Tabs */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryChange(cat)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
              selectedCategory === cat
                ? "border-[#F0D998] bg-[#5D6E33] text-white shadow-md"
                : "border-white/15 bg-[#12140D] text-stone-300 hover:border-[#F0D998]/50 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Physical Menu Book Container */}
      <div className="relative mx-auto max-w-6xl rounded-[1.5rem] border-[6px] border-[#2E3619] bg-[#1D2211] p-2 shadow-[0_35px_90px_rgba(0,0,0,0.75)] sm:p-4">
        {/* Leather Spine Center Line on Desktop */}
        <div className="pointer-events-none absolute bottom-4 left-1/2 top-4 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-black/70 to-transparent lg:block" />

        <div
          key={`${selectedCategory}-${pageIndex}-${animKey}`}
          className={`grid gap-4 lg:grid-cols-2 lg:gap-0 ${pageAnimClass}`}
        >
          {/* LEFT PAGE */}
          <div className="relative flex min-h-[500px] flex-col justify-between overflow-hidden rounded-xl border border-[#5D6E33]/40 bg-[#141610] p-6 shadow-inner sm:p-8 lg:rounded-r-none">
            {/* Corner leather pocket accents */}
            <div className="pointer-events-none absolute left-0 top-0 h-8 w-8 border-b border-r border-[#5D6E33]/50 bg-[#2E3619]/40" />
            <div className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 border-r border-t border-[#5D6E33]/50 bg-[#2E3619]/40" />

            <div>
              <div className="mb-4 flex items-center justify-between border-b border-[#F0D998]/20 pb-3">
                <span className="font-serif text-lg italic text-[#F0D998]">
                  Olive Collection
                </span>
                <span className="text-[11px] uppercase tracking-widest text-stone-400">
                  Page {pageIndex + 1}
                </span>
              </div>

              <div className="divide-y divide-white/5">
                {currentPageItems.map((item, idx) => renderMenuItem(item, idx))}
              </div>
            </div>

            <p className="mt-4 pt-3 text-[10px] uppercase tracking-widest text-stone-500">
              All prices are inclusive of care &amp; freshly prepared to order.
            </p>
          </div>

          {/* RIGHT PAGE (Next page preview / Cover when on last page) */}
          <div className="relative hidden min-h-[500px] flex-col justify-between overflow-hidden rounded-r-xl border border-[#5D6E33]/40 border-l-0 bg-[#10120D] p-8 shadow-inner lg:flex">
            {/* Corner leather pocket accents */}
            <div className="pointer-events-none absolute right-0 top-0 h-8 w-8 border-b border-l border-[#5D6E33]/50 bg-[#2E3619]/40" />
            <div className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 border-l border-t border-[#5D6E33]/50 bg-[#2E3619]/40" />

            {nextPageItems.length > 0 ? (
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-[#F0D998]/20 pb-3">
                  <span className="font-serif text-lg italic text-[#F0D998]">
                    Chef&apos;s Selection
                  </span>
                  <span className="text-[11px] uppercase tracking-widest text-stone-400">
                    Page {pageIndex + 2}
                  </span>
                </div>

                <div className="divide-y divide-white/5">
                  {nextPageItems.map((item, idx) => renderMenuItem(item, idx))}
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="relative mb-6 h-24 w-24 overflow-hidden rounded-full border-2 border-[#5D6E33] shadow-lg">
                  <Image
                    src="/images/olive-logo.jpg"
                    alt="Olive Bakes & Restaurant Logo"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="font-serif text-2xl italic text-[#F0D998]">
                  Thank you for browsing
                </p>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-stone-400">
                  Every dish is crafted fresh daily across our five signature
                  cuisines. Ask our team about today&apos;s specials.
                </p>
              </div>
            )}

            <p className="mt-4 pt-3 text-right text-[10px] uppercase tracking-widest text-stone-500">
              Olive Bakes &amp; Restaurant
            </p>
          </div>
        </div>
      </div>

      {/* Book Page Turn Controls */}
      <div className="mt-8 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={handlePrev}
          disabled={!canPrev}
          className="inline-flex items-center gap-2 rounded-full border border-[#F0D998]/40 bg-[#12140D] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F0D998] transition hover:bg-[#5D6E33] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Prev Page
        </button>

        <div className="inline-flex items-center gap-2 text-xs font-medium text-stone-300">
          <BookOpen className="h-4 w-4 text-[#F2A529]" aria-hidden="true" />
          <span>
            Page {pageIndex + 1} of {totalPages}
          </span>
        </div>

        <button
          type="button"
          onClick={handleNext}
          disabled={!canNext}
          className="inline-flex items-center gap-2 rounded-full border border-[#F0D998]/40 bg-[#12140D] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F0D998] transition hover:bg-[#5D6E33] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
        >
          Next Page
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
