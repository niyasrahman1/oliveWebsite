import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageShell } from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join the Olive Restaurant team. Apply for culinary, bakery, service, and management roles.",
};

export default function CareersPage() {
  return (
    <PageShell
      title="Careers at Olive"
      intro="We welcome chefs, bakers, baristas, and service staff. Tell us about your experience and the role you want, and we'll get in touch."
    >
      <div className="max-w-3xl">
        <EnquiryForm
          type="careers"
          defaultSubject="Career application"
        />
      </div>
    </PageShell>
  );
}
