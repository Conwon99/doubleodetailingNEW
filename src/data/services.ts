/**
 * Service slug and display data for location-service pages and service grids.
 */

export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  imageUrl: string;
};

export const services: Service[] = [
  {
    slug: "machine-polishing",
    title: "Paint Correction and Gloss Enhancements",
    shortDescription:
      "Professional paint correction and gloss enhancement, with every vehicle individually assessed to find the safest level of improvement for its paintwork. Professional-grade products and proven techniques.",
    imageUrl: "/Machine polishing.webp",
  },
  {
    slug: "ceramic-coatings",
    title: "Ceramic Coatings",
    shortDescription:
      "Long-lasting ceramic coating protection for your vehicle. Provides superior protection against UV rays, chemicals, and environmental damage.",
    imageUrl: "/services/ceramic-coatings-mini.webp",
  },
  {
    slug: "deep-cleans",
    title: "Full Detail & Protection",
    shortDescription:
      "Our most comprehensive deep clean. A thorough interior and exterior detail with decontamination and long-lasting protection to restore your vehicle's appearance inside and out.",
    imageUrl: "/services/full-detail-bentley.webp",
  },
  {
    slug: "maintenance",
    title: "Maintenance",
    shortDescription:
      "Regular maintenance packages to keep your vehicle in pristine condition. Protect your investment with our ongoing care programs.",
    imageUrl: "/services/maintenance-mazda.webp",
  },
  {
    slug: "headlight-restoration",
    title: "Headlight Polishing & Protection",
    shortDescription:
      "Restore cloudy or yellowed headlights for improved visibility and a like-new appearance. Professional polishing and UV protection.",
    imageUrl: "/services/headlight-polishing-before-after-mini.webp",
  },
  {
    slug: "soft-top-restoration",
    title: "Soft Top Cleaning & Proofing",
    shortDescription:
      "Revive and protect convertible and soft tops with specialist cleaning, restoration, and durable coating for lasting finish.",
    imageUrl: "/services/soft-top-cleaning-proofing-beading.webp",
  },
  {
    slug: "interior-fabric-coating",
    title: "Interior Fabric Coating",
    shortDescription:
      "Protect upholstery, carpets, and mats with fabric coating. Repels stains and moisture while keeping interiors looking fresh.",
    imageUrl: "/Interior fabric coating.webp",
  },
  {
    slug: "engine-bay-detailing",
    title: "Engine Bay Detailing",
    shortDescription:
      "Thorough cleaning and dressing of the engine bay. Safe, professional treatment to showcase and protect under-bonnet areas.",
    imageUrl: "/services/engine-bay-detailing-bmw-m4.webp",
  },
];

export const serviceSlugs = services.map((s) => s.slug);

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
