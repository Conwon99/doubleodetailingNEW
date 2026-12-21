import type { PackageData } from "../../../data/packages";
import { PRICE_DISCLAIMER_TEXT, getPricingRows } from "../../../data/packages";
import { PriceSizeTable } from "./PriceSizeTable";

type PackageCardProps = { package: PackageData };

export const PackageCard = ({ package: pkg }: PackageCardProps) => {
  const pricingRows = getPricingRows(pkg);

  return (
    <article className="rounded-xl overflow-hidden bg-black text-white border border-neutral-800 shadow-lg">
      {pkg.imageUrl && (
        <div className="relative w-full aspect-[4/3] bg-neutral-900 overflow-hidden">
          <img
            src={pkg.imageUrl}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="relative p-6 md:p-8">
        {/* Title & tagline */}
        <div>
          <h3 className="font-refrigerator uppercase text-xl md:text-2xl font-bold leading-tight">
            {pkg.title}
          </h3>
          {pkg.tagline && (
            <p className="font-refrigerator uppercase text-base md:text-lg text-neutral-300 mt-1">
              &ldquo;{pkg.tagline}&rdquo;
            </p>
          )}
          {pkg.subtitle && (
            <p className="font-figtree text-sm text-neutral-400 mt-1">{pkg.subtitle}</p>
          )}
        </div>

        {/* Sections */}
        <div className="mt-6 space-y-5">
          {pkg.sections.map((section) => (
            <div key={section.heading}>
              <h4 className="font-figtree font-bold text-sm uppercase tracking-wide text-white border-b border-neutral-600 pb-1 mb-2">
                {section.heading}
              </h4>
              <ul className="space-y-1.5">
                {section.items.map((item, i) => (
                  <li key={i} className="font-figtree text-sm text-neutral-200 flex gap-2">
                    <span className="text-neutral-500 shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {pkg.idealFor && pkg.idealFor.length > 0 && (
            <div>
              <h4 className="font-figtree font-bold text-sm uppercase tracking-wide text-white border-b border-neutral-600 pb-1 mb-2">
                Ideal For
              </h4>
              <ul className="space-y-1.5">
                {pkg.idealFor.map((item, i) => (
                  <li key={i} className="font-figtree text-sm text-neutral-200 flex gap-2">
                    <span className="text-neutral-500 shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {pkg.extras && (
            <div>
              <h4 className="font-figtree font-bold text-sm uppercase tracking-wide text-white border-b border-neutral-600 pb-1 mb-2">
                {pkg.extras.heading}
              </h4>
              <ul className="space-y-1.5">
                {pkg.extras.items.map((item, i) => (
                  <li key={i} className="font-figtree text-sm text-neutral-200 flex gap-2">
                    <span className="text-neutral-500 shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Paid upgrade (e.g. Shaken, Not Stirred Plus) */}
        {pkg.upgrade && (
          <div className="mt-6 p-4 md:p-5 rounded-lg border-2 border-white bg-white/10">
            <p className="font-refrigerator uppercase text-xs tracking-wide text-neutral-300">
              Upgrade to &ldquo;{pkg.tagline ?? pkg.title} Plus&rdquo;
            </p>
            <h4 className="mt-1 font-refrigerator uppercase text-lg md:text-xl font-bold text-white leading-tight">
              {pkg.upgrade.heading}
            </h4>
            <p className="mt-2 font-figtree text-sm text-neutral-200">{pkg.upgrade.description}</p>
            <ul className="mt-3 space-y-1.5">
              {pkg.upgrade.benefits.map((item, i) => (
                <li key={i} className="font-figtree text-sm font-semibold text-white flex gap-2">
                  <span className="text-white shrink-0">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Note (maintenance prerequisite) */}
        {pkg.note && (
          <div className="mt-5 p-3 bg-neutral-800/60 rounded-lg border border-neutral-700">
            <p className="font-figtree text-xs md:text-sm text-neutral-300">
              <span className="font-semibold text-white">Note: </span>
              {pkg.note}
            </p>
          </div>
        )}

        {/* Time & disclaimer */}
        <div className="mt-6 pt-5 border-t border-neutral-700 flex flex-wrap items-baseline justify-between gap-3">
          {pkg.durationDisplay && (
            <span className="font-figtree text-xs md:text-sm text-neutral-300">
              {pkg.durationDisplay}
            </span>
          )}
          <p className="font-figtree text-xs text-neutral-500 italic text-right max-w-[280px]">
            {PRICE_DISCLAIMER_TEXT}
          </p>
        </div>

        {/* Pricing by vehicle size */}
        {pricingRows.length > 0 && (
          <div className="mt-5">
            <PriceSizeTable rows={pricingRows} dark />
            <a
              href="/packages/#size-guide"
              className="mt-2 inline-block font-figtree text-xs text-neutral-400 hover:text-white underline"
            >
              Not sure which size your vehicle is? See our vehicle size guide.
            </a>
          </div>
        )}

        {/* Book Now - link to external Jobber booking request form */}
        <div className="mt-5">
          <a
            href="https://clienthub.getjobber.com/hubs/a44bef51-533c-4e99-b56c-1a3b824ae502/public/requests/5099095/new"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center text-white font-figtree text-sm font-medium py-3 px-4 rounded-lg bg-cta hover:bg-cta-dark border border-transparent transition"
          >
            {pkg.category === "machine-polishing" ? "Enquire About Your Vehicle" : "Book Now"}
          </a>
        </div>
      </div>
    </article>
  );
};
