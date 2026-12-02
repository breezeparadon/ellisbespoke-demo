import { site } from "@/content/home";

/** LocalBusiness structured data for the Sukhumvit store (lead-owned). */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    image: `${site.url}/image/home-page/banner1.webp`,
    telephone: "+66876944999",
    description: site.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.district,
      addressRegion: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
