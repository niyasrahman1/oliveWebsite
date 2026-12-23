import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join the Olive Bakes & Restaurant team. Apply for culinary, bakery, service, and management roles.",
};

export default function CareersPage() {
  return (
    <div className="bg-[#FAF8F3] pt-28 text-[#1F1F1D]">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A2F]">
            Join Our Team
          </p>
          <h1 className="mt-2 font-serif text-5xl font-light text-[#1F1F1D] sm:text-6xl">
            Careers at Olive
          </h1>
          <p className="mt-4 text-sm text-[#5F5C54] sm:text-base">
            We are always looking for passionate chefs, bakers, baristas, and
            hospitality professionals to join our growing family.
          </p>
        </div>

        <div className="mt-10">
          <EnquiryForm
            type="careers"
            defaultSubject="Career Application — Olive Bakes & Restaurant"
          />
        </div>
      </div>
    </div>
  );
}
