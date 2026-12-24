import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Check,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { BranchPhoto, isOwnPhoto } from "@/components/branches/BranchPhoto";
import { getActiveBranches, getBranchBySlug } from "@/lib/services/content";

export const revalidate = 3600;

interface BranchPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const branches = await getActiveBranches();
  return branches.map(({ slug }) => ({ slug }));
}

async function findBranch(slug: string) {
  const branch = await getBranchBySlug(slug);
  return branch && branch.status !== "permanently_closed" ? branch : null;
}

export async function generateMetadata({
  params,
}: BranchPageProps): Promise<Metadata> {
  const branch = await findBranch((await params).slug);
  if (!branch) return { title: "Branch not found" };

  return {
    title: { absolute: branch.seoTitle || branch.name },
    description: branch.seoDescription || branch.shortDescription,
    alternates: { canonical: `/branches/${branch.slug}` },
  };
}

export default async function BranchPage({ params }: BranchPageProps) {
  const branch = await findBranch((await params).slug);
  if (!branch) notFound();

  const otherBranches = (await getActiveBranches()).filter(
    (other) => other.slug !== branch.slug
  );
  const gallery = branch.galleryImages.filter(
    (src) => isOwnPhoto(src) && src !== branch.coverImage
  );
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://olivebakesandrestaurant.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: branch.name,
    url: `${siteUrl}/branches/${branch.slug}`,
    ...(branch.phone && { telephone: branch.phone }),
    address: {
      "@type": "PostalAddress",
      streetAddress: [branch.addressLine1, branch.addressLine2]
        .filter(Boolean)
        .join(", "),
      addressLocality: branch.city,
      addressRegion: branch.state,
      postalCode: branch.postalCode,
      addressCountry: branch.country,
    },
  };

  return (
    <div className="bg-[#0E0F0B] pt-20 text-[#FAF8F2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <Link
          href="/branches"
          className="inline-flex items-center gap-2 py-2 text-sm text-stone-300 hover:text-[#F0D998]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All branches
        </Link>

        {branch.status === "temporarily_closed" && (
          <p className="mt-4 rounded-xl border border-[#E87121]/60 bg-[#E87121]/15 px-5 py-3 text-sm">
            This branch is temporarily closed. Please call before you visit.
          </p>
        )}

        <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="page-title">
              {branch.name}
            </h1>
            <p className="mt-5 max-w-prose text-base leading-relaxed text-stone-300">
              {branch.fullDescription}
            </p>

            <address className="mt-6 flex gap-3 text-base not-italic text-stone-200">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-[#8DA352]"
                aria-hidden="true"
              />
              <span>
                {branch.addressLine1}
                {branch.addressLine2 && (
                  <>
                    <br />
                    {branch.addressLine2}
                  </>
                )}
                <br />
                {branch.city}, {branch.district}, {branch.state} {branch.postalCode}
              </span>
            </address>

            <div className="mt-8 flex flex-wrap gap-3">
              {branch.phone && (
                <a
                  href={`tel:${branch.phone.replace(/\s+/g, "")}`}
                  className="btn-primary"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {branch.phone}
                </a>
              )}
              <a
                href={branch.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={branch.phone ? "btn-secondary" : "btn-primary"}
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get directions
              </a>
              {branch.whatsappNumber && (
                <a
                  href={`https://wa.me/${branch.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              )}
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#5D6E33]/40">
            <BranchPhoto
              src={branch.coverImage}
              alt={`${branch.name} storefront`}
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </div>
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-2">
          <section aria-labelledby="hours">
            <h2 id="hours" className="section-title">
              Opening hours
            </h2>
            <dl className="mt-5 divide-y divide-white/10 border-y border-white/10 text-sm">
              {branch.openingHours.map(({ day, hours }) => (
                <div key={day} className="flex justify-between gap-4 py-3">
                  <dt className="text-stone-300">{day}</dt>
                  <dd className="font-medium">{hours}</dd>
                </div>
              ))}
            </dl>
            {branch.holidayHours && (
              <p className="mt-3 text-sm text-stone-300">
                {branch.holidayHours}
              </p>
            )}
          </section>

          <section aria-labelledby="facilities">
            <h2
              id="facilities"
              className="section-title"
            >
              Facilities
            </h2>
            <ul className="mt-5 grid gap-3 text-sm text-stone-200 sm:grid-cols-2">
              {branch.facilities.map((facility) => (
                <li key={facility} className="flex items-center gap-3">
                  <Check
                    className="h-4 w-4 shrink-0 text-[#8DA352]"
                    aria-hidden="true"
                  />
                  {facility}
                </li>
              ))}
            </ul>
            <Link
              href="/menu"
              className="mt-8 btn-secondary"
            >
              View the menu
            </Link>
          </section>
        </div>

        {gallery.length > 0 && (
          <section aria-labelledby="photos" className="mt-20">
            <h2 id="photos" className="section-title">
              Photos
            </h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {gallery.map((src, i) => (
                <div
                  key={src}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl"
                >
                  <BranchPhoto
                    src={src}
                    alt={`${branch.name}, photo ${i + 1}`}
                    sizes="(min-width: 640px) 50vw, 100vw"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {otherBranches.length > 0 && (
          <section aria-labelledby="others" className="mt-20">
            <h2 id="others" className="section-title">
              Other branches
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {otherBranches.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/branches/${other.slug}`}
                    className="block card p-6 transition hover:border-[#F0D998]/60"
                  >
                    <span className="font-serif text-xl font-semibold text-[#F0D998]">
                      {other.name}
                    </span>
                    <span className="mt-1 block text-sm text-stone-300">
                      {other.addressLine1}, {other.city}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
