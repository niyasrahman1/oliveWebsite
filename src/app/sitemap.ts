import type { MetadataRoute } from "next";
import { getActiveBranches } from "@/lib/services/content";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://olivebakesandrestaurant.com";

  const branches = await getActiveBranches();

  return [
    "",
    "/about",
    "/menu",
    "/branches",
    ...branches.map((branch) => `/branches/${branch.slug}`),
    "/gallery",
    "/offers",
    "/contact",
    "/faq",
    "/careers",
    "/franchise",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
