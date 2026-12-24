import { SITE_CONFIG } from "@/lib/data/seed";
import { OliveEditorialHome } from "@/components/home/OliveEditorialHome";
import { getActiveBranches, getMenuItems } from "@/lib/services/content";
import { summariseHours } from "@/lib/utils/hours";

export const revalidate = 3600;

export default async function HomePage() {
  const branches = (await getActiveBranches()).map((branch) => ({
    slug: branch.slug,
    name: branch.name,
    address: branch.addressLine1,
    hours: summariseHours(branch.openingHours),
  }));

  const dishes = (await getMenuItems()).flatMap((item) =>
    item.isFeatured && item.image
      ? [
          {
            name: item.name,
            badge: item.dietaryTags[0],
            price: item.price,
            image: item.image,
          },
        ]
      : []
  );

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: SITE_CONFIG.name,
    url:
      process.env.NEXT_PUBLIC_SITE_URL || "https://olivebakesandrestaurant.com",
    email: SITE_CONFIG.email,
    ...(SITE_CONFIG.generalPhone && { telephone: SITE_CONFIG.generalPhone }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <OliveEditorialHome dishes={dishes} branches={branches} />
    </>
  );
}
