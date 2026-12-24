import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { SITE_CONFIG } from "@/lib/data/seed";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for ${SITE_CONFIG.name}.`,
};

export default function TermsPage() {
  return (
    <PageShell title="Terms of Use">
      <div className="max-w-prose space-y-5 text-base leading-relaxed text-stone-300">
        <p>
          Welcome to {SITE_CONFIG.name}. By accessing this website, you agree to
          use it for lawful informational purposes.
        </p>
        <p>
          Menu items, prices, opening hours, and promotional offers are subject
          to change without prior notice. Please contact us directly to confirm
          availability.
        </p>
      </div>
    </PageShell>
  );
}
