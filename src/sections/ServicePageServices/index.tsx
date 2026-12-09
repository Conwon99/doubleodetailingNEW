import { ServiceCard } from "./components/ServiceCard";

type ServicePageServicesProps = { heading?: string };

export const ServicePageServices = ({ heading = "Browse our services." }: ServicePageServicesProps) => {
  return (
    <section className="bg-white box-border caret-transparent pb-[60px] md:pb-[100px]">
      <div className="box-border caret-transparent max-w-[1204px] mx-auto px-5 md:px-8">
        <div className="box-border caret-transparent">
          <div className="items-start box-border caret-transparent gap-x-7 flex flex-col justify-between gap-y-7 md:items-end md:gap-x-10 md:flex-row md:gap-y-10">
            <div className="items-start box-border caret-transparent gap-x-4 flex blur-0 flex-col max-w-[740px] gap-y-4">
              <h2 className="text-3xl font-bold box-border caret-transparent tracking-[-0.52px] leading-[35px] md:text-[52px] md:leading-[62px] font-refrigerator uppercase">
                {heading}
              </h2>
            </div>
          </div>
          <div className="box-border caret-transparent">
            <div
              role="list"
              className="box-border caret-transparent gap-x-4 grid auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] gap-y-7 mt-10 md:grid-cols-[1fr_1fr_1fr] md:gap-y-4 md:mt-14"
            >
              <ServiceCard
                href="/machine-polishing/"
                imageUrl="/Machine polishing.webp"
                imageSizes="(max-width: 767px) 100vw, 740px"
                title="Paint Correction and Gloss Enhancements"
                description="Professional paint correction and gloss enhancement, with every vehicle individually assessed to find the safest level of improvement for its paintwork. Professional-grade products and proven techniques."
                iconUrl="https://c.animaapp.com/mkllold3CHU3xz/assets/icon-5.svg"
                iconAlt="Icon"
              />
              <ServiceCard
                href="/ceramic-coatings/"
                imageUrl="/services/ceramic-coatings-mini.webp"
                imageSizes="(max-width: 767px) 100vw, 740px"
                title="Ceramic Coatings"
                description="Long-lasting ceramic coating protection for your vehicle. Provides superior protection against UV rays, chemicals, and environmental damage."
                iconUrl="https://c.animaapp.com/mkllold3CHU3xz/assets/icon-5.svg"
                iconAlt="Icon"
              />
              <ServiceCard
                href="/deep-cleans/"
                imageUrl="/services/full-detail-bentley.webp"
                imageSizes="(max-width: 767px) 100vw, 740px"
                title="Full Detail & Protection"
                description="Our most comprehensive deep clean. A thorough interior and exterior detail with decontamination and long-lasting protection to restore your vehicle's appearance inside and out."
                iconUrl="https://c.animaapp.com/mkllold3CHU3xz/assets/icon-5.svg"
                iconAlt="Icon"
              />
              <ServiceCard
                href="/car-valeting/"
                imageUrl="/services/car-valeting-im6-interior.webp"
                imageSizes="(max-width: 767px) 100vw, 740px"
                title="Car Valeting"
                description="Exterior maintenance washes from £50 and full interior and exterior valets from £180, using safe hand-wash methods with paint protection on every valet."
                iconUrl="https://c.animaapp.com/mkllold3CHU3xz/assets/icon-5.svg"
                iconAlt="Icon"
              />
              <ServiceCard
                href="/maintenance/"
                imageUrl="/services/maintenance-mazda.webp"
                imageSizes="(max-width: 767px) 100vw, 740px"
                title="Maintenance"
                description="Regular maintenance packages to keep your vehicle in pristine condition. Protect your investment with our ongoing care programs."
                iconUrl="https://c.animaapp.com/mkllold3CHU3xz/assets/icon-5.svg"
                iconAlt="Icon"
              />
            </div>
            <div className="mt-10 md:mt-14 border-t border-neutral-200 pt-8 md:pt-10">
              <h3 className="font-refrigerator uppercase text-lg md:text-xl font-bold text-black mb-4">
                Additional services
              </h3>
              <ul className="space-y-3 list-none pl-0">
                <li>
                  <span className="font-refrigerator uppercase text-base md:text-lg font-bold text-black">
                    <a href="/headlight-restoration/" className="underline decoration-1 underline-offset-4 hover:no-underline">Headlight Polishing & Protection</a> <span className="font-normal normal-case text-[13px] md:text-sm text-gray-600">(£90–£250, depending on condition)</span>
                  </span>
                  <span className="font-figtree text-[15px] text-gray-700 leading-6">
                    {" "}
                    — Restore cloudy or yellowed headlights for improved visibility and a like-new appearance. Professional polishing and UV protection.
                  </span>
                </li>
                <li>
                  <span className="font-refrigerator uppercase text-base md:text-lg font-bold text-black">
                    <a href="/soft-top-restoration/" className="underline decoration-1 underline-offset-4 hover:no-underline">Soft Top Cleaning & Proofing</a> <span className="font-normal normal-case text-[13px] md:text-sm text-gray-600">(Starts from £140)</span>
                  </span>
                  <span className="font-figtree text-[15px] text-gray-700 leading-6">
                    {" "}
                    — Specialist cleaning and protective treatment for convertible fabric roofs, helping remove built-up dirt, refresh the appearance and improve water repellency. Recolouring is not included.
                  </span>
                </li>
                <li>
                  <span className="font-refrigerator uppercase text-base md:text-lg font-bold text-black">
                    <a href="/interior-fabric-coating/" className="underline decoration-1 underline-offset-4 hover:no-underline">Fabric Coating (Interior)</a> <span className="font-normal normal-case text-[13px] md:text-sm text-gray-600">(Starts from £75)</span>
                  </span>
                  <span className="font-figtree text-[15px] text-gray-700 leading-6">
                    {" "}
                    — Protect upholstery, carpets, and mats with fabric coating. Repels stains and moisture while keeping interiors looking fresh.
                  </span>
                </li>
                <li>
                  <span className="font-refrigerator uppercase text-base md:text-lg font-bold text-black">
                    <a href="/engine-bay-detailing/" className="underline decoration-1 underline-offset-4 hover:no-underline">Engine Bay Detailing</a> <span className="font-normal normal-case text-[13px] md:text-sm text-gray-600">(Starts from £75)</span>
                  </span>
                  <span className="font-figtree text-[15px] text-gray-700 leading-6">
                    {" "}
                    — Thorough cleaning and dressing of the engine bay. Safe, professional treatment to showcase and protect under-bonnet areas.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
