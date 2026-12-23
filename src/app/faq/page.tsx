import type { Metadata } from "next";
import { FAQ_ITEMS } from "@/lib/data/seed";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Olive Bakes & Restaurant menu, custom cakes, parking, and dining.",
};

export default function FaqPage() {
  return (
    <div className="bg-[#FAF8F3] pt-28 text-[#1F1F1D]">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A2F]">
          Help &amp; Information
        </p>
        <h1 className="mt-2 font-serif text-5xl font-light text-[#1F1F1D] sm:text-6xl">
          Questions
        </h1>

        <div className="mt-12 divide-y divide-[#DDD7CB] border-y border-[#DDD7CB]">
          {FAQ_ITEMS.map((item) => (
            <div
              key={item.question}
              className="grid gap-4 py-7 sm:grid-cols-12"
            >
              <h2 className="font-serif text-2xl font-light text-[#1F1F1D] sm:col-span-5">
                {item.question}
              </h2>
              <p className="text-sm leading-relaxed text-[#5F5C54] sm:col-span-7">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
