import { MARQUEE_TECH } from "@/data";

export default function TechStrip() {
  const items = [...MARQUEE_TECH, ...MARQUEE_TECH];
  return (
    <div className="bg-navy-DEFAULT border-y border-navy-soft/20 py-3.5 overflow-hidden">
      <div className="inline-flex animate-marquee whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-4 font-sans text-[0.62rem] tracking-[0.18em] uppercase text-ivory-DEFAULT/40 px-6">
            {item}
            <span className="text-emerald-DEFAULT text-[0.45rem]">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
