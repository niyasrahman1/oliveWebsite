import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { SITE_CONFIG } from "@/lib/data/seed";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell title="Privacy Policy">
      <div className="max-w-prose space-y-5 text-base leading-relaxed text-stone-300">
        <p>
          {SITE_CONFIG.name} respects your privacy. When you submit an enquiry,
          career application, or franchise request through our website, we
          collect only the contact details and message you provide. If you
          subscribe to offer updates, we store your email address to send you
          those updates.
        </p>
        <p>
          Your information is used solely to respond to your enquiry and improve
          our customer service. We do not sell or rent your personal data to
          third parties.
        </p>
        <p>
          For any privacy-related questions, please contact us at{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="break-words text-[#F0D998] underline underline-offset-4"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </div>
    </PageShell>
  );
}
