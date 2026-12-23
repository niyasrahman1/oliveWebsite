"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Menu,
  X,
  Home,
  UtensilsCrossed,
  Info,
  Images,
  Sparkles,
  HelpCircle,
} from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/menu", label: "Menu", icon: UtensilsCrossed },
  { href: "/about", label: "About", icon: Info },
  { href: "/gallery", label: "Gallery", icon: Images },
  { href: "/offers", label: "Offers", icon: Sparkles },
  { href: "/faq", label: "FAQ", icon: HelpCircle },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-5 z-50 flex flex-col items-center px-3">
      <div className="pointer-events-auto flex w-[92%] max-w-6xl items-center justify-between gap-3 rounded-full border border-white/15 bg-[#0E0F0B]/55 px-3 py-2 text-white shadow-[0_16px_48px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:px-4 md:w-[78%]">
        {/* Left: Circular Logo Badge + Brand */}
        <Link
          href="/"
          aria-label="Olive Bakes & Restaurant Home"
          className="flex shrink-0 items-center gap-2.5 pr-2 focus:outline-none"
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#5D6E33] bg-black shadow-sm transition hover:border-[#F2A529]">
            <Image
              src="/images/olive-logo.jpg"
              alt="Olive Bakes & Restaurant Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <span className="font-serif text-lg font-semibold tracking-wide text-[#F0D998]">
            Olive
          </span>
        </Link>

        {/* Center: Desktop Nav with Active Tab Icon */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition duration-200 ${
                  isActive
                    ? "border border-[#F2A529]/40 bg-[#5D6E33]/35 text-[#F2A529] shadow-[0_0_20px_rgba(242,165,41,0.18)]"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {isActive && (
                  <Icon className="h-3.5 w-3.5 text-[#F2A529]" aria-hidden="true" />
                )}
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Contact Pill CTA */}
        <div className="hidden shrink-0 items-center lg:flex">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#F0D998] px-5 py-2 text-xs font-semibold text-[#0B0C08] shadow-sm transition duration-200 hover:bg-[#E87121] hover:text-white"
          >
            Contact us
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition hover:bg-[#F2A529] hover:text-[#0B0C08] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Glass Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto mt-3 w-[92%] max-w-sm overflow-hidden rounded-3xl border border-white/15 bg-[#0E0F0B]/85 p-3 text-white shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "border border-[#F2A529]/35 bg-[#5D6E33]/35 text-[#F2A529]"
                      : "text-white/85 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-[#F0D998] px-4 py-2.5 text-center text-sm font-semibold text-[#0B0C08] transition hover:bg-[#E87121] hover:text-white"
            >
              Contact us
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
