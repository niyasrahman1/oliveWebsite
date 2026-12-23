import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data/seed";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#FAF8F3] pt-28 text-[#1F1F1D]">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A2F]">
          Legal
        </p>
        <h1 className="mt-2 font-serif text-5xl font-light text-[#1F1F1D]">
          Privacy Policy
        </h1>
        <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#5F5C54]">
          <p>
            {SITE_CONFIG.name} respects your privacy. When you submit an
            enquiry, career application, or franchise request through our
            website, we collect only the contact details and message you
            provide.
          </p>
          <p>
            Your information is used solely to respond to your enquiry and
            improve our customer service. We do not sell or rent your personal
            data to third parties.
          </p>
          <p>
            For any privacy-related questions, please contact us at{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-[#1E3A2F] underline"
            >
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
