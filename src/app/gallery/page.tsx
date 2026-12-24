import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { GALLERY_ITEMS } from "@/lib/data/seed";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore real spaces, outdoor patio, A/C family booths, and dining interiors at Olive Restaurant.",
};

export default function GalleryPage() {
  return (
    <PageShell
      title="Gallery"
      intro="A look inside our restaurant: family booths, the covered patio, and the reception."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_ITEMS.map((item) => (
          <figure key={item.id} className="card group overflow-hidden">
            <div className="relative aspect-[4/5]">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <figcaption className="px-5 py-4 font-serif text-lg text-white">
              {item.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </PageShell>
  );
}
