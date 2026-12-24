import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { FAQ_ITEMS } from "@/lib/data/seed";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Olive Restaurant menu, custom cakes, parking, and dining.",
};

export default function FaqPage() {
  return (
    <PageShell
      title="Frequently Asked Questions"
      intro="Quick answers about our menu, custom cakes, parking, and group dining."
    >
      <div className="divide-y divide-white/10 border-y border-white/10">
        {FAQ_ITEMS.map((item) => (
          <div
            key={item.question}
            className="grid gap-3 py-7 md:grid-cols-12 md:gap-8"
          >
            <h2 className="font-serif text-xl font-medium text-white sm:text-2xl md:col-span-5">
              {item.question}
            </h2>
            <p className="text-base leading-relaxed text-stone-300 md:col-span-7">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <p className="text-base text-stone-300">Still have a question?</p>
        <Link href="/contact" className="btn-primary">
          Contact us
        </Link>
      </div>
    </PageShell>
  );
}
