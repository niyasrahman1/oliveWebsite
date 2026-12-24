import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { getPublishedOffers } from "@/lib/services/content";

export const metadata: Metadata = {
  title: "Offers & Events",
  description:
    "Discover current dining offers, bakery happy hours, and seasonal specials at Olive Restaurant.",
};

export const revalidate = 3600;

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export default async function OffersPage() {
  // Dates are ISO strings, so today's date in India compares as text.
  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Kolkata",
  });
  const offers = (await getPublishedOffers()).filter(
    (offer) => offer.endDate >= today
  );

  return (
    <PageShell
      title="Offers & Events"
      intro="Current dining offers and bakery specials at Olive."
    >
      {offers.length === 0 ? (
        <div className="card p-8">
          <p className="text-base text-stone-300">
            There are no offers running right now. Our full menu is always
            available.
          </p>
          <Link href="/menu" className="btn-primary mt-6">
            View menu
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {offers.map((offer) => (
            <article key={offer.slug} className="card group overflow-hidden">
              {offer.image && (
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={offer.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-6">
                <h2 className="font-serif text-2xl font-semibold text-white">
                  {offer.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-stone-300">
                  {offer.description}
                </p>
                <dl className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm">
                  <div className="flex gap-3">
                    <dt className="w-16 shrink-0 text-stone-400">Dates</dt>
                    <dd>
                      {formatDate(offer.startDate)} – {formatDate(offer.endDate)}
                    </dd>
                  </div>
                  <div className="flex gap-3">
                    <dt className="w-16 shrink-0 text-stone-400">Where</dt>
                    <dd>{offer.applicableBranches.join(", ")}</dd>
                  </div>
                  {offer.terms && (
                    <div className="flex gap-3">
                      <dt className="w-16 shrink-0 text-stone-400">Terms</dt>
                      <dd>{offer.terms}</dd>
                    </div>
                  )}
                </dl>
              </div>
            </article>
          ))}
        </div>
      )}
    </PageShell>
  );
}
