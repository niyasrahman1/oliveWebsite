import type { Metadata } from "next";
import { getMenuItems } from "@/lib/services/content";
import { MenuHeroShowcase } from "@/components/menu/MenuHeroShowcase";
import { MenuBrowser } from "@/components/menu/MenuBrowser";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the Olive Bakes & Restaurant interactive menu and flip through our menu book — biryanis, charcoal grills, starters, artisan pastries, and beverages.",
};

export const revalidate = 3600;

export default async function MenuPage() {
  const items = await getMenuItems();

  return (
    <div className="min-h-screen bg-[#0E0F0B] text-[#FAF8F2]">
      {/* Animated Floating Menu Hero Showcase */}
      <MenuHeroShowcase items={items} />

      {/* Physical Menu Book Section Below (seamlessly blended from #0E0F0B) */}
      <section
        id="menu-book"
        className="relative mx-auto max-w-7xl scroll-mt-24 px-4 pb-24 pt-12 sm:px-6 lg:px-8"
      >
        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-[#5D6E33]/15 blur-[120px]" />
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <p className="font-serif text-lg italic text-[#F0D998]/85">
            From our kitchen &amp; bakery
          </p>
          <h2 className="mt-1 font-serif text-4xl font-medium text-[#F0D998] sm:text-5xl">
            Our Menu Book
          </h2>
          <p className="mt-3 text-sm text-stone-300 sm:text-base">
            Turn the pages to explore our signature dishes, charcoal grills, and
            freshly baked treats.
          </p>
        </div>

        <div className="mt-10">
          <MenuBrowser items={items} />
        </div>
      </section>
    </div>
  );
}
