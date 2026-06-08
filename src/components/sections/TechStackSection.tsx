import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { TECH_STACK } from "@/data";

const CATEGORIES = ["Frontend", "Backend", "Outils"];

const CAT_META: Record<string, { color: string; desc: string }> = {
  Frontend:  { color: "#2A4A7F", desc: "Rendu, UI & expérience utilisateur" },
  Backend:   { color: "#059669", desc: "Données, authentification & API" },
  Outils:    { color: "#D97706", desc: "Génération, validation & performance" },
};

export default function TechStackSection() {
  return (
    <section id="technique" className="bg-ivory-DEFAULT py-28 px-6 md:px-14 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.022]"
        style={{
          backgroundImage: "linear-gradient(#0F1E3C 1px,transparent 1px),linear-gradient(90deg,#0F1E3C 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute left-0 top-0 bottom-0 w-px bg-emerald-DEFAULT/20" />

      <div className="max-w-7xl mx-auto">
        <Reveal><SectionLabel>Stack technique</SectionLabel></Reveal>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <Reveal delay={0.08}>
            <h2 className="font-serif text-[clamp(2rem,5vw,3.8rem)] font-bold text-navy-DEFAULT leading-[1.05] tracking-tight">
              Construit sur des<br />
              <span className="text-emerald-DEFAULT italic font-normal">fondations solides</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="max-w-[420px]">
            <p className="font-sans text-[0.92rem] text-slate2-DEFAULT leading-relaxed">
              Un choix technologique délibéré : chaque outil sélectionné pour sa robustesse, sa maintenabilité et sa pertinence dans un contexte académique.
            </p>
          </Reveal>
        </div>

        {/* Category blocks */}
        <div className="space-y-12">
          {CATEGORIES.map((cat, ci) => {
            const items = TECH_STACK.filter(t => t.category === cat);
            const meta  = CAT_META[cat];
            return (
              <Reveal key={cat} delay={ci * 0.1}>
                <div>
                  {/* Category header */}
                  <div className="flex items-center gap-4 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2" style={{ backgroundColor: meta.color }} />
                      <span className="font-serif text-[1rem] font-bold text-navy-DEFAULT">{cat}</span>
                    </div>
                    <div className="h-px flex-1 bg-navy-DEFAULT/8" />
                    <span className="font-sans text-[0.68rem] text-slate2-light hidden sm:block">{meta.desc}</span>
                  </div>

                  {/* Tech chips */}
                  <div className="flex flex-wrap gap-3">
                    {items.map((tech, ti) => (
                      <Reveal key={tech.name} delay={ci * 0.1 + ti * 0.04}>
                        <div className="group flex items-center gap-3 border border-navy-DEFAULT/10 hover:border-navy-DEFAULT/22 bg-ivory-DEFAULT hover:bg-ivory-2 px-4 py-3 transition-all duration-300 cursor-default">
                          {/* Icon box */}
                          <div className="w-8 h-8 flex items-center justify-center font-mono text-[0.72rem] font-bold flex-shrink-0 transition-colors duration-300 bg-navy-DEFAULT/5 group-hover:bg-emerald-DEFAULT/10 text-navy-DEFAULT group-hover:text-emerald-DEFAULT">
                            {tech.icon}
                          </div>
                          {/* Name + role */}
                          <div>
                            <div className="font-sans text-[0.82rem] font-semibold text-navy-DEFAULT group-hover:text-emerald-DEFAULT transition-colors duration-300 leading-none mb-0.5">
                              {tech.name}
                            </div>
                            <div className="font-sans text-[0.68rem] text-slate2-light leading-none">{tech.role}</div>
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Architecture note */}
        <Reveal delay={0.35}>
          <div className="mt-14 border border-emerald-DEFAULT/20 bg-emerald-subtle p-7 flex gap-5 items-start">
            <div className="text-[1.4rem] flex-shrink-0 mt-0.5">🏗️</div>
            <div>
              <div className="font-serif text-[1rem] font-bold text-navy-DEFAULT mb-2">Architecture monorepo fullstack</div>
              <p className="font-sans text-[0.83rem] text-slate2-DEFAULT leading-relaxed">
                L&apos;application adopte une architecture Next.js fullstack avec l&apos;App Router. Le backend (API Routes + tRPC) et le frontend coexistent dans le même dépôt, facilitant le développement et le déploiement. La base de données PostgreSQL est gérée par Prisma ORM avec des migrations versionnées.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
