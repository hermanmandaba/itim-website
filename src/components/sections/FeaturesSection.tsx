import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import Badge from "@/components/ui/Badge";
import { FEATURES } from "@/data";

export default function FeaturesSection() {
  return (
    <section id="fonctionnalites" className="bg-ivory-DEFAULT py-28 px-6 md:px-14 relative overflow-hidden">
      {/* Blueprint grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.022]"
        style={{
          backgroundImage: "linear-gradient(#0F1E3C 1px,transparent 1px),linear-gradient(90deg,#0F1E3C 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute right-0 top-0 bottom-0 w-px bg-emerald-DEFAULT/20" />

      <div className="max-w-7xl mx-auto">
        <Reveal>
          <SectionLabel>Fonctionnalités</SectionLabel>
        </Reveal>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <Reveal delay={0.08}>
            <h2 className="font-serif text-[clamp(2rem,5vw,3.8rem)] font-bold text-navy-DEFAULT leading-[1.05] tracking-tight">
              Tout ce dont l&apos;ITIM a<br />
              <span className="text-emerald-DEFAULT italic font-normal">besoin</span>, au même endroit.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="max-w-[380px]">
            <p className="font-sans text-[0.92rem] text-slate2-DEFAULT leading-relaxed">
              De la saisie des notes à la publication des résultats, chaque étape du processus de soutenance est couverte et automatisée.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.07}>
              <div className="group bg-ivory-DEFAULT border border-navy-DEFAULT/8 hover:border-navy-DEFAULT/18 hover:shadow-lg hover:shadow-navy-DEFAULT/5 transition-all duration-400 relative overflow-hidden h-full flex flex-col"
                style={{ borderLeftWidth: "3px", borderLeftColor: f.color }}
              >
                {/* Top hover line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                  style={{ backgroundColor: f.color }}
                />

                <div className="p-7 flex flex-col flex-1">
                  {/* Icon + number row */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-11 h-11 flex items-center justify-center text-[1.5rem] border transition-all duration-300"
                      style={{ borderColor: `${f.color}30`, backgroundColor: `${f.color}0d` }}
                    >
                      {f.icon}
                    </div>
                    <span className="font-serif text-[2.8rem] font-bold leading-none select-none transition-colors duration-300"
                      style={{ color: `${f.color}0f` }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Badge */}
                  {f.badge && (
                    <div className="mb-3">
                      <Badge variant={f.badge === "IA" ? "amber" : f.badge === "Core" ? "navy" : "emerald"}>{f.badge}</Badge>
                    </div>
                  )}

                  {/* Title */}
                  <h3 className="font-serif text-[1.12rem] font-bold text-navy-DEFAULT mb-3 group-hover:text-navy-soft transition-colors duration-300">
                    {f.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-[0.83rem] text-slate2-DEFAULT leading-relaxed mb-5">
                    {f.description}
                  </p>

                  {/* Detail list */}
                  <ul className="space-y-2 mt-auto">
                    {f.details.map(d => (
                      <li key={d} className="flex items-start gap-2.5 font-sans text-[0.77rem] text-slate2-light">
                        <span className="mt-0.5 flex-shrink-0 text-[0.65rem] font-bold transition-colors duration-300"
                          style={{ color: f.color }}>✓</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
