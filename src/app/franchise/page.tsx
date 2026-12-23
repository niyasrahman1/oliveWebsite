import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Franchise Enquiry",
  description:
    "Partner with Olive Bakes & Restaurant. Submit a franchise enquiry to learn about our hospitality model.",
};

export default function FranchisePage() {
  return (
    <div className="bg-[#FAF8F3] pt-28 text-[#1F1F1D]">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A2F]">
            Partner With Us
          </p>
          <h1 className="mt-2 font-serif text-5xl font-light text-[#1F1F1D] sm:text-6xl">
            Franchise Enquiry
          </h1>
          <p className="mt-4 text-sm text-[#5F5C54] sm:text-base">
            Interested in bringing Olive Bakes &amp; Restaurant to your city?
            Share your location and background below, and our team will connect
            with you.
          </p>
        </div>

        <div className="mt-10">
          <EnquiryForm
            type="franchise"
            defaultSubject="Franchise Enquiry — Olive Bakes & Restaurant"
          />
        </div>
      </div>
    </div>
  );
}
