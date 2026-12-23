import { SITE_CONFIG } from "@/lib/data/seed";
import { OliveEditorialHome } from "@/components/home/OliveEditorialHome";

export default function HomePage() {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: SITE_CONFIG.name,
    url:
      process.env.NEXT_PUBLIC_SITE_URL || "https://olivebakesandrestaurant.com",
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.generalPhone,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <OliveEditorialHome />
    </>
  );
}
