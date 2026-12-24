import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageShell } from "@/components/layout/PageShell";
import { SITE_CONFIG } from "@/lib/data/seed";
import { getActiveBranches } from "@/lib/services/content";
import { summariseHours } from "@/lib/utils/hours";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Olive Restaurant for general enquiries, catering, group dining, or feedback.",
};

export const revalidate = 3600;

export default async function ContactPage() {
  const branches = await getActiveBranches();
  const linkClass =
    "flex min-h-11 items-center gap-3 text-sm text-stone-200 [overflow-wrap:anywhere] hover:text-[#F0D998]";
  const iconClass = "h-4 w-4 shrink-0 text-[#8DA352]";

  return (
    <PageShell
      title="Contact Us"
      intro="Questions about our menu, catering, group dining, or custom cakes? Send us a message and our team will get back to you."
    >
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <EnquiryForm type="general" />
        </div>

        <div className="space-y-6 lg:col-span-5">
          <section className="card p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-white">
              Direct contact
            </h2>
            <div className="mt-3 text-base">
              {SITE_CONFIG.generalPhone && (
                <a
                  href={`tel:${SITE_CONFIG.generalPhone.replace(/\s+/g, "")}`}
                  className={linkClass}
                >
                  <Phone className={iconClass} aria-hidden="true" />
                  {SITE_CONFIG.generalPhone}
                </a>
              )}
              <a href={`mailto:${SITE_CONFIG.email}`} className={linkClass}>
                <Mail className={iconClass} aria-hidden="true" />
                {SITE_CONFIG.email}
              </a>
              {SITE_CONFIG.whatsappDefault && (
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappDefault}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <MessageCircle className={iconClass} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              )}
            </div>
          </section>

          <section className="card p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-white">
              Opening hours
            </h2>
            <ul className="mt-3 divide-y divide-white/10">
              {branches.map((branch) => (
                <li key={branch.slug} className="py-4 last:pb-0">
                  <Link
                    href={`/branches/${branch.slug}`}
                    className="font-semibold text-[#F0D998] underline-offset-4 hover:underline"
                  >
                    {branch.name}
                  </Link>
                  <p className="mt-1 text-sm text-stone-400">{branch.addressLine1}</p>
                  <dl className="mt-1 text-sm text-stone-300">
                    {summariseHours(branch.openingHours).map((row) => (
                      <div
                        key={row.days}
                        className="flex flex-wrap justify-between gap-x-4 py-0.5"
                      >
                        <dt>{row.days}</dt>
                        <dd>{row.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </PageShell>
  );
}
