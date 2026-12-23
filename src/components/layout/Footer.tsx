"use client";

import Link from "next/link";
import Image from "next/image";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/lib/data/seed";

export function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-white/10 bg-[#0E0F0B] pt-10 text-[#FAF8F2]">
      {/* Dark Rounded Newsletter Banner (from ref3.mp4) */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative grid items-center gap-8 overflow-hidden rounded-[2rem] bg-[#12140D] px-8 py-12 text-white shadow-2xl md:grid-cols-12 md:px-12">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-xs overflow-hidden rounded-2xl border border-white/10 shadow-lg md:col-span-5">
            <Image
              src="/images/olive/photo_2026-12-22_16-46-43.jpg"
              alt="Olive Restaurant"
              fill
              className="object-cover"
            />
          </div>
          <div className="md:col-span-7">
            <p className="font-serif text-lg italic text-[#E87121]">
              Newsletter
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              Subscribe for
              <br />
              Offer Updates
            </h2>
            <form
              onSubmit={onSubmit}
              className="mt-6 flex flex-col gap-2 rounded-full bg-white p-1.5 sm:flex-row sm:items-center"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={sent ? "Subscribed! Thank you." : "Enter Mail Address"}
                aria-label="Email address"
                className="w-full rounded-full bg-transparent px-4 py-2 text-xs text-[#12140D] placeholder:text-stone-400 focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#E87121] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#d1631a]"
              >
                Subscribe
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Clean White Multi-Column Footer */}
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-serif text-2xl font-bold tracking-wider">
                OL
              </span>
              <div className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-[#E87121]">
                <Image
                  src="/images/olive-logo.jpg"
                  alt="Olive Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-serif text-2xl font-bold tracking-wider">
                VE
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-[#7A7276]">
              Five signature cuisines, private A/C family booths, breezy patio
              seating, and dedicated courtyard parking.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#12140D]">
              Main Menu
            </h3>
            <ul className="space-y-2.5 text-xs text-[#7A7276]">
              <li>
                <Link href="/about" className="hover:text-[#E87121]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-[#E87121]">
                  Menus
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#E87121]">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/offers" className="hover:text-[#E87121]">
                  Offers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#12140D]">
              Information
            </h3>
            <ul className="space-y-2.5 text-xs text-[#7A7276]">
              <li>
                <Link href="/contact" className="hover:text-[#E87121]">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#E87121]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-[#E87121]">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/franchise" className="hover:text-[#E87121]">
                  Franchise
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#12140D]">
              Opening Hours
            </h3>
            <p className="text-xs leading-relaxed text-[#7A7276]">
              Mon – Thu: 7:30 AM – 11:00 PM
              <br />
              Fri – Sun: 7:30 AM – 11:30 PM
            </p>
            <p className="mt-3 text-xs text-[#7A7276]">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="hover:text-[#E87121]"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-stone-200 pt-6 text-[11px] text-[#8E868A] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-[#E87121]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#E87121]">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
