import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Navigation, Phone } from "lucide-react";
import { BranchPhoto } from "@/components/branches/BranchPhoto";
import { getActiveBranches } from "@/lib/services/content";

export const metadata: Metadata = {
  title: "Our Branches",
  description:
    "Find your nearest Olive Restaurant branch. View addresses, opening hours, phone numbers, and directions.",
  alternates: { canonical: "/branches" },
};

export const revalidate = 3600;

export default async function BranchesPage() {
  const branches = await getActiveBranches();

  return (
    <div className="min-h-screen bg-[#0E0F0B] pt-20 text-[#FAF8F2]">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="page-title">
            Our Branches
          </h1>
          <p className="mt-4 text-base text-stone-300">
            Find your nearest Olive, check its hours, and get directions.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {branches.map((branch) => (
            <li
              key={branch.slug}
              className="flex flex-col overflow-hidden card"
            >
              <div className="relative aspect-[4/3]">
                <BranchPhoto
                  src={branch.coverImage}
                  alt={`${branch.name} storefront`}
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-serif text-2xl font-semibold text-white">
                  {branch.name}
                </h2>

                <div className="mt-5 flex-1 space-y-3 text-sm text-stone-300">
                  <p className="flex gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#8DA352]"
                      aria-hidden="true"
                    />
                    <span>
                      {branch.addressLine1}, {branch.city}, {branch.district}{" "}
                      {branch.postalCode}
                    </span>
                  </p>
                  {branch.phone && (
                    <p className="flex gap-3">
                      <Phone
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8DA352]"
                        aria-hidden="true"
                      />
                      <a
                        href={`tel:${branch.phone.replace(/\s+/g, "")}`}
                        className="hover:text-[#F0D998]"
                      >
                        {branch.phone}
                      </a>
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/branches/${branch.slug}`}
                    aria-label={`View ${branch.name} branch details`}
                    className="btn-primary"
                  >
                    View branch
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get directions to ${branch.name}`}
                    className="btn-secondary"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Directions
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
