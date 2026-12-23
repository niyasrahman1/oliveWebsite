import type { Metadata } from "next";
import Image from "next/image";
import { getPublishedOffers } from "@/lib/services/content";

export const metadata: Metadata = {
  title: "Offers & Events",
  description:
    "Discover current dining offers, bakery happy hours, and seasonal specials at Olive Bakes & Restaurant.",
};

export const revalidate = 3600;

export default async function OffersPage() {
  const offers = await getPublishedOffers();

  return (
    <div className="bg-[#FAF8F3] pt-28 text-[#1F1F1D]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A2F]">
            Specials
          </p>
          <h1 className="mt-2 font-serif text-5xl font-light text-[#1F1F1D] sm:text-6xl">
            Offers &amp; Events
          </h1>
          <p className="mt-4 text-sm text-[#5F5C54] sm:text-base">
            Seasonal specials, weekday combos, and dining offers at Olive Bakes
            &amp; Restaurant.
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {offers.map((offer) => (
            <article key={offer.slug} className="group border-b border-[#DDD7CB] pb-6">
              {offer.image && (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFECE4]">
                  <Image
                    src={offer.image}
                    alt={offer.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="pt-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#1E3A2F]">
                  {offer.startDate} — {offer.endDate}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-light text-[#1F1F1D]">
                  {offer.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5F5C54]">
                  {offer.description}
                </p>
                {offer.terms && (
                  <p className="mt-4 text-xs text-[#8A8579]">
                    Terms: {offer.terms}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
