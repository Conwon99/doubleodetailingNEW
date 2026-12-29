export const FooterContact = () => {
  return (
    <div className="box-border caret-transparent basis-[100%] md:basis-[0%] md:grow md:max-w-[250px]">
      <div className="text-lg font-medium box-border caret-transparent leading-7 mb-4 md:text-xl md:mb-6">
        Our Services
      </div>
      <nav className="box-border caret-transparent gap-x-0 flex flex-col gap-y-3">
        <a
          href="/machine-polishing/"
          className="text-[15px] box-border caret-transparent leading-6 text-white/80 hover:text-white md:text-base"
        >
          Paint Correction & Gloss Enhancement
        </a>
        <a
          href="/ceramic-coatings/"
          className="text-[15px] box-border caret-transparent leading-6 text-white/80 hover:text-white md:text-base"
        >
          Ceramic Coatings
        </a>
        <a
          href="/premium-valeting/"
          className="text-[15px] box-border caret-transparent leading-6 text-white/80 hover:text-white md:text-base"
        >
          Premium Full Valeting
        </a>
        <a
          href="/maintenance/"
          className="text-[15px] box-border caret-transparent leading-6 text-white/80 hover:text-white md:text-base"
        >
          Maintenance Valeting
        </a>
      </nav>
    </div>
  );
};
