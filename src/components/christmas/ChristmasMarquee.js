
function MarqueeItems({ ariaHidden = false }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-6 pr-6 font-mono text-[11px] tracking-wider text-[#CBD0DA] sm:text-xs"
    >
      <span className="text-[#F59E0B]">&#10022;</span>
      <span>
        <strong className="font-semibold text-[#E07A4F]">MERRY CHRISTMAS</strong>
      </span>
      <span className="text-[#15803D]">&#127876;</span>
      <span>SEASON OF JOY</span>
      <span className="text-[#F59E0B]">&#10022;</span>
      <span>SPREADING MAGIC &amp; BUILDING POSSIBILITIES</span>
      <span className="text-[#E07A4F]">&#10052;</span>
      <span>
        CODETHADAM WISHES YOU A WONDERFUL{" "}
        <strong className="font-semibold text-[#F59E0B]">CHRISTMAS &amp; 2027</strong>
      </span>
    </div>
  );
}

export default function ChristmasMarquee() {

  return (
    <div
      role="region"
      aria-label="Christmas wishes"
      className="overflow-hidden border-b border-[#323743] bg-[#1E2128] py-2 text-white"
    >
      <div className="festive-marquee-track flex w-max items-center whitespace-nowrap">
        <MarqueeItems />
        <MarqueeItems ariaHidden />
      </div>
    </div>
  );
}
