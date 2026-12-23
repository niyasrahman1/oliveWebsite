import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data/seed";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for ${SITE_CONFIG.name}.`,
};

export default function TermsPage() {
  return (
    <div className="bg-[#FAF8F3] pt-28 text-[#1F1F1D]">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A2F]">
          Legal
        </p>
        <h1 className="mt-2 font-serif text-5xl font-light text-[#1F1F1D]">
          Terms of Use
        </h1>
        <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#5F5C54]">
          <p>
            Welcome to {SITE_CONFIG.name}. By accessing this website, you agree
            to use it for lawful informational purposes.
          </p>
          <p>
            Menu items, prices, opening hours, and promotional offers are
            subject to change without prior notice. Please contact us directly
            to confirm availability.
          </p>
        </div>
      </div>
    </div>
  );
}
