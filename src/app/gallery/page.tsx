import type { Metadata } from "next";
import Image from "next/image";
import { GALLERY_ITEMS } from "@/lib/data/seed";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore real spaces, outdoor patio, A/C family booths, and dining interiors at Olive Bakes & Restaurant.",
};

export default function GalleryPage() {
  return (
    <div className="bg-[#FAF8F3] pt-28 text-[#1F1F1D]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A2F]">
            Visual Showcase
          </p>
          <h1 className="mt-2 font-serif text-5xl font-light text-[#1F1F1D] sm:text-6xl">
            Gallery
          </h1>
          <p className="mt-4 text-sm text-[#5F5C54] sm:text-base">
            A glimpse into our restaurant, covered outdoor patio, A/C family
            dining booths, and welcoming hospitality.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <figure key={item.id} className="group">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFECE4]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between border-b border-[#DDD7CB] pb-2.5 text-xs">
                <span className="font-serif text-lg font-light text-[#1F1F1D]">
                  {item.title}
                </span>
                <span className="text-[#5F5C54]">{item.category}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
