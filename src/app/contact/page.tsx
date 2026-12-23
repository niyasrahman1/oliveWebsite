import type { Metadata } from "next";
import { Mail, Phone, Clock, MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { SITE_CONFIG } from "@/lib/data/seed";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Olive Bakes & Restaurant for general enquiries, catering, group dining, or feedback.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#FAF8F3] pt-28 text-[#1F1F1D]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#1E3A2F]">
            Get in Touch
          </p>
          <h1 className="mt-2 font-serif text-5xl font-light text-[#1F1F1D] sm:text-6xl">
            Contact Us
          </h1>
          <p className="mt-4 text-sm text-[#5F5C54] sm:text-base">
            Have a question about our menu, catering, group dining, or custom
            cakes? Send us a message and our team will get back to you.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <EnquiryForm type="general" />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[#DDD7CB] bg-white p-8">
              <h2 className="font-serif text-3xl font-light text-[#1F1F1D]">
                Direct Contact
              </h2>
              <div className="mt-6 space-y-4 text-sm text-[#5F5C54]">
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#1E3A2F]" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hover:text-[#1E3A2F] hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#1E3A2F]" />
                  <a
                    href={`tel:${SITE_CONFIG.generalPhone.replace(/\s+/g, "")}`}
                    className="hover:text-[#1E3A2F] hover:underline"
                  >
                    {SITE_CONFIG.generalPhone}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 text-[#1E3A2F]" />
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappDefault}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1E3A2F] hover:underline"
                  >
                    Chat on WhatsApp
                  </a>
                </p>
              </div>
            </div>

            <div className="border border-[#DDD7CB] bg-white p-8">
              <h2 className="flex items-center gap-2 font-serif text-3xl font-light text-[#1F1F1D]">
                <Clock className="h-5 w-5 text-[#1E3A2F]" /> Dining Hours
              </h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between border-b border-[#DDD7CB] pb-2.5">
                  <dt className="text-[#5F5C54]">Monday – Thursday</dt>
                  <dd className="font-medium text-[#1F1F1D]">
                    7:30 AM – 11:00 PM
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5F5C54]">Friday – Sunday</dt>
                  <dd className="font-medium text-[#1F1F1D]">
                    7:30 AM – 11:30 PM
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
