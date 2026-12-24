"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import type { IMenuItem } from "@/models/MenuItem";

interface MenuBrowserProps {
  items: IMenuItem[];
}

type Pages = IMenuItem[][];
type Side = "left" | "right";

/** A page turn in progress: the pages being left behind, and which way. */
interface Turn {
  id: number;
  direction: 1 | -1;
  fromPages: Pages;
  fromIndex: number;
}

const ITEMS_PER_PAGE = 3;

// Two facing pages from Tailwind's `lg` breakpoint up, one page below it.
const WIDE_QUERY = "(min-width: 64rem)";
const subscribeWide = (onChange: () => void) => {
  const query = window.matchMedia(WIDE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

function toPages(items: IMenuItem[]): Pages {
  const pages: Pages = [];
  for (let i = 0; i < items.length; i += ITEMS_PER_PAGE) {
    pages.push(items.slice(i, i + ITEMS_PER_PAGE));
  }
  return pages.length > 0 ? pages : [[]];
}

function MenuEntry({ item, reversed }: { item: IMenuItem; reversed: boolean }) {
  return (
    <div
      className={`flex flex-col gap-4 py-5 sm:flex-row sm:items-center ${
        reversed ? "sm:flex-row-reverse" : ""
      }`}
    >
      {item.image && (
        <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl border border-[#5D6E33]/40 bg-[#0B0C08] shadow-md sm:h-28 sm:w-36">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(min-width: 640px) 144px, 100vw"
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
            <span className="shrink-0 text-base font-bold tabular-nums text-[#F2A529]">
              ₹{item.price}
            </span>
          )}
        </div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#8DA352]">
          {item.category}
        </p>
        <p className="text-sm leading-relaxed text-stone-300">
          {item.description}
        </p>
      </div>
    </div>
  );
}

/** One sheet side of the book. Without items it is the closing page. */
function BookPage({
  items,
  index,
  side,
}: {
  items?: IMenuItem[];
  index: number;
  side: Side;
}) {
  const isLeft = side === "left";
  const pocket =
    "pointer-events-none absolute h-8 w-8 border-[#5D6E33]/50 bg-[#2E3619]/40";

  return (
    <div
      className={`relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#5D6E33]/40 p-6 shadow-inner sm:p-8 lg:min-h-[500px] ${
        isLeft ? "bg-[#141610] lg:rounded-r-none" : "bg-[#10120D] lg:rounded-l-none"
      }`}
    >
      {/* Corner leather pocket accents */}
      <div
        className={`${pocket} top-0 border-b ${isLeft ? "left-0 border-r" : "right-0 border-l"}`}
      />
      <div
        className={`${pocket} bottom-0 border-t ${isLeft ? "left-0 border-r" : "right-0 border-l"}`}
      />

      {items ? (
        <div>
          <div className="mb-4 flex items-center justify-between border-b border-[#F0D998]/20 pb-3">
            <span className="font-serif text-lg italic text-[#F0D998]">
              {isLeft ? "Olive Collection" : "Chef’s Selection"}
            </span>
            <span className="text-xs uppercase tracking-widest text-stone-400">
              Page {index + 1}
            </span>
          </div>
          <div className="divide-y divide-white/5">
            {items.map((item, i) => (
              <MenuEntry key={item.name} item={item} reversed={i % 2 === 1} />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col items-center justify-center text-center">
          <div className="relative mb-6 h-24 w-24 overflow-hidden rounded-full border-2 border-[#5D6E33] shadow-lg">
            <Image
              src="/images/olive-logo.jpg"
              alt="Olive Restaurant Logo"
              fill
              sizes="96px"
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

      <p
        className={`mt-4 pt-3 text-xs uppercase tracking-widest text-stone-400 ${isLeft ? "" : "text-right"}`}
      >
        {isLeft ? "Freshly prepared to order." : "Olive Restaurant"}
      </p>
    </div>
  );
}

export function MenuBrowser({ items }: MenuBrowserProps) {
  const categories = useMemo(
    () => ["All", ...new Set(items.map((item) => item.category))],
    [items]
  );

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [pageIndex, setPageIndex] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const isWide = useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE_QUERY).matches,
    () => false
  );

  const pages = useMemo(
    () =>
      toPages(
        selectedCategory === "All"
          ? items
          : items.filter((item) => item.category === selectedCategory)
      ),
    [items, selectedCategory]
  );

  const totalPages = pages.length;
  const step = isWide ? 2 : 1;
  const snap = (index: number) => index - (index % step);
  const left = snap(pageIndex);
  const right = left + 1;

  const canPrev = left > 0;
  const canNext = left + step < totalPages;

  const startTurn = (direction: 1 | -1) =>
    setTurn((current) => ({
      id: (current?.id ?? 0) + 1,
      direction,
      fromPages: pages,
      fromIndex: left,
    }));

  const turnPage = (direction: 1 | -1) => {
    if (direction === 1 ? !canNext : !canPrev) return;
    startTurn(direction);
    setPageIndex(left + direction * step);

    // On phones the buttons sit below a tall page, so bring its top into view.
    const book = bookRef.current;
    if (!isWide && book && book.getBoundingClientRect().top < 0) {
      book.scrollIntoView({ block: "start" });
    }
  };

  const handleCategoryChange = (cat: string) => {
    if (cat === selectedCategory && left === 0) return;
    startTurn(1);
    setSelectedCategory(cat);
    setPageIndex(0);
  };

  const handleTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      turnPage(dx < 0 ? 1 : -1);
    }
  };

  const page = (source: Pages, index: number, side: Side) => (
    <BookPage items={source[index]} index={index} side={side} />
  );

  // While a sheet turns, the page it has not covered yet still shows the old side.
  const forward = turn?.direction === 1;
  const oldPage = (side: Side) =>
    turn &&
    page(turn.fromPages, turn.fromIndex + (side === "right" ? 1 : 0), side);

  const restingLeft =
    turn && (isWide ? forward : !forward) ? oldPage("left") : page(pages, left, "left");
  const restingRight =
    turn && !forward ? oldPage("right") : page(pages, right, "right");

  // Wide: the sheet carries the old page on its front and the new one on its back.
  // Narrow: a single page turns away over the left edge, or turns back in from it.
  let front = null;
  let back = null;
  let leafClass = "";
  if (turn && isWide) {
    front = oldPage(forward ? "right" : "left");
    back = forward ? page(pages, left, "left") : page(pages, right, "right");
    leafClass = forward ? "book-leaf-next left-1/2 w-1/2" : "book-leaf-prev left-0 w-1/2";
  } else if (turn) {
    front = forward ? oldPage("left") : page(pages, left, "left");
    back = (
      <div className="h-full rounded-xl border border-[#5D6E33]/40 bg-[#10120D]" />
    );
    leafClass = forward ? "book-leaf-next inset-x-0" : "book-leaf-return inset-x-0";
  }

  const sizers = turn && turn.fromPages !== pages ? [...turn.fromPages, ...pages] : pages;

  return (
    <div>
      {/* Category Filter Tabs */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryChange(cat)}
            className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition ${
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
      <div className="-mx-4 overflow-x-clip px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:overflow-x-visible lg:px-0">
        <div
          ref={bookRef}
          onTouchStart={(e) => {
            touchStart.current = {
              x: e.touches[0].clientX,
              y: e.touches[0].clientY,
            };
          }}
          onTouchEnd={handleTouchEnd}
          className="relative mx-auto max-w-6xl scroll-mt-28 rounded-[1.5rem] border-[6px] border-[#2E3619] bg-[#1D2211] p-2 shadow-[0_35px_90px_rgba(0,0,0,0.75)] sm:p-4"
        >
          <div className="book-stage relative grid lg:grid-cols-2">
            {/* Invisible copies keep the book one height and preload its photos */}
            {sizers.map((_, i) => (
              <div
                key={i}
                aria-hidden="true"
                className="invisible col-start-1 row-start-1"
              >
                {page(sizers, i, "left")}
              </div>
            ))}

            <div className="relative col-start-1 row-start-1">
              {restingLeft}
              {turn && !(isWide && forward) && (
                <div key={turn.id} className="book-reveal rounded-xl" />
              )}
            </div>
            <div className="relative hidden lg:col-start-2 lg:row-start-1 lg:block">
              {restingRight}
              {turn && forward && (
                <div key={turn.id} className="book-reveal rounded-xl" />
              )}
            </div>

            {/* Spine shadow between the facing pages */}
            <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-16 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/50 to-transparent lg:block" />

            {/* The sheet being turned */}
            {turn && (
              <div
                key={turn.id}
                aria-hidden="true"
                className={`book-leaf ${leafClass}`}
                onAnimationEnd={(e) => {
                  if (e.target === e.currentTarget) setTurn(null);
                }}
              >
                <div className="book-face">
                  {front}
                  <div className="book-shade" />
                </div>
                <div className="book-face book-face-back">
                  {back}
                  <div className="book-shade" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Book Page Turn Controls */}
      <div className="mt-8 flex items-center justify-center gap-3 sm:gap-5">
        <button
          type="button"
          onClick={() => turnPage(-1)}
          disabled={!canPrev}
          className="btn-secondary px-4 disabled:cursor-not-allowed disabled:opacity-35 sm:px-6"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Previous
        </button>

        <div className="inline-flex items-center gap-2 text-sm font-medium text-stone-300">
          <BookOpen className="h-4 w-4 text-[#F2A529]" aria-hidden="true" />
          <span aria-live="polite">
            {isWide && right < totalPages
              ? `Pages ${left + 1}–${right + 1} of ${totalPages}`
              : `Page ${left + 1} of ${totalPages}`}
          </span>
        </div>

        <button
          type="button"
          onClick={() => turnPage(1)}
          disabled={!canNext}
          className="btn-secondary px-4 disabled:cursor-not-allowed disabled:opacity-35 sm:px-6"
        >
          Next
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
