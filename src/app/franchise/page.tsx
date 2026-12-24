import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "Franchise Enquiry",
  description:
    "Partner with Olive Restaurant. Submit a franchise enquiry to learn about our hospitality model.",
};

export default function FranchisePage() {
  return (
    <PageShell
      title="Franchise Enquiry"
      intro="Interested in bringing Olive Restaurant to your city? Share your location and background, and our team will contact you."
    >
      <div className="max-w-3xl">
        <EnquiryForm
          type="franchise"
          defaultSubject="Franchise enquiry"
        />
      </div>
    </PageShell>
  );
}
