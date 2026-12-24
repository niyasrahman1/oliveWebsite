"use client";

import Link from "next/link";
import Image from "next/image";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/lib/data/seed";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = new FormData(e.currentTarget).get("website");
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setStatus("success");
      setFeedback("You're subscribed. Thank you!");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setFeedback(
        (error instanceof Error && error.message) ||
          "Something went wrong. Please try again later."
      );
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#0E0F0B] pt-10 text-[#FAF8F2]">
      {/* Dark Rounded Newsletter Banner (from ref3.mp4) */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative grid items-center gap-8 overflow-hidden rounded-2xl border border-[#5D6E33]/40 bg-[#12140D] p-6 text-white sm:p-10 md:grid-cols-12">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-xs overflow-hidden rounded-2xl border border-white/10 shadow-lg md:col-span-5">
            <Image
              src="/images/olive/photo_2026-12-22_16-46-43.jpg"
              alt="Olive Restaurant"
              fill
              sizes="320px"
              className="object-cover"
            />
          </div>
          <div className="md:col-span-7">
            <h2 className="section-title">
              Get offer updates
            </h2>
            <form
              onSubmit={onSubmit}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              {/* Honeypot for bots; hidden from people and assistive tech */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="field mt-0 rounded-full"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary shrink-0"
              >
                {status === "submitting" ? "Sending..." : "Subscribe"}
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
            <p
              role="status"
              className={`mt-3 min-h-5 text-sm ${
                status === "error" ? "text-[#FFB4A2]" : "text-[#F0D998]"
              }`}
            >
              {feedback}
            </p>
          </div>
        </div>
      </div>

      {/* Clean White Multi-Column Footer */}
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          <div className="col-span-2 space-y-4 lg:col-span-1">
            <Link
              href="/"
              aria-label="Olive Restaurant home"
              className="inline-flex items-baseline gap-1 text-[#FAF8F2]"
            >
              {/* A serif letter O with the logo emblem inside it */}
              <svg
                viewBox="0 0 94 100"
                aria-hidden="true"
                className="h-9 w-auto shrink-0 translate-y-px"
              >
                <clipPath id="footer-logo-o">
                  <ellipse cx="47" cy="50" rx="32" ry="45.5" />
                </clipPath>
                <ellipse cx="47" cy="50" rx="47" ry="50" fill="currentColor" />
                <image
                  href="/images/olive-logo.jpg"
                  x="-35"
                  y="-12.8"
                  width="178.8"
                  height="178.8"
                  clipPath="url(#footer-logo-o)"
                />
              </svg>
              <span
                aria-hidden="true"
                className="font-serif text-5xl font-bold leading-none tracking-wide"
              >
                LIVE
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-stone-300">
              Five signature cuisines, private A/C family booths, breezy patio
              seating, and dedicated courtyard parking.
            </p>
          </div>

          <div>
            <h3 className="mb-2 font-serif text-lg font-semibold text-[#F0D998]">
              Main Menu
            </h3>
            <ul className="text-sm text-stone-300">
              <li>
                <Link href="/about" className="inline-block py-2 hover:text-[#F0D998]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/menu" className="inline-block py-2 hover:text-[#F0D998]">
                  Menus
                </Link>
              </li>
              <li>
                <Link href="/branches" className="inline-block py-2 hover:text-[#F0D998]">
                  Branches
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="inline-block py-2 hover:text-[#F0D998]">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/offers" className="inline-block py-2 hover:text-[#F0D998]">
                  Offers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-2 font-serif text-lg font-semibold text-[#F0D998]">
              Information
            </h3>
            <ul className="text-sm text-stone-300">
              <li>
                <Link href="/contact" className="inline-block py-2 hover:text-[#F0D998]">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="inline-block py-2 hover:text-[#F0D998]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/careers" className="inline-block py-2 hover:text-[#F0D998]">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/franchise" className="inline-block py-2 hover:text-[#F0D998]">
                  Franchise
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h3 className="mb-2 font-serif text-lg font-semibold text-[#F0D998]">
              Opening Hours
            </h3>
            <p className="text-sm leading-relaxed text-stone-300">
              Hours vary by branch.
            </p>
            <Link
              href="/branches"
              className="inline-block py-2 text-sm text-[#F0D998] underline underline-offset-4"
            >
              See branch hours
            </Link>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="block py-2 [overflow-wrap:anywhere] text-sm text-stone-300 hover:text-[#F0D998]"
            >
              {SITE_CONFIG.email.split("@")[0]}
              <wbr />@{SITE_CONFIG.email.split("@")[1]}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-stone-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="inline-block py-2 hover:text-[#F0D998]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="inline-block py-2 hover:text-[#F0D998]">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
