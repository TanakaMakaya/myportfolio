import { marqueeItems } from "@/content";

export function Marquee() {
  const row = [...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee overflow-hidden border-y border-line bg-accent py-4 text-[#111]" aria-label="Technologies I use">
      <div className="marquee-track" aria-hidden="false">
        {row.map((item, i) => (
          <span key={i} className="display flex items-center whitespace-nowrap text-2xl md:text-3xl" aria-hidden={i >= marqueeItems.length}>
            {item}
            <span className="mx-6 inline-block h-2 w-2 rounded-full bg-[#111]" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
