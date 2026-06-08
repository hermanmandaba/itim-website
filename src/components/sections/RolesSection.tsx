import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { ROLES } from "@/data";

export default function RolesSection() {
  return (
    <section id="roles" className="bg-navy-DEFAULT py-28 px-6 md:px-14 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: "radial-gradient(circle, #F7F4EE 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />
      {/* Emerald glow right */}
      <div className="absolute right-0 top-0 bottom-0 w-[350px] pointer-events-none"
        style={{ background: "radial-gradient(circle at 100% 50%, rgba(5,150,105,0.08) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto">
        <Reveal><SectionLabel light>Contrôle des accès</SectionLabel></Reveal>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <Reveal delay={0.08}>
            <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-ivory-DEFAULT leading-[1.05] tracking-tight">
              3 rôles, 3 niveaux<br />
              <span className="text-emerald-light italic font-normal">d&apos;accès</span> distincts.
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="max-w-[400px]">
            <p className="font-sans text-[0.9rem] text-ivory-DEFAULT/45 leading-relaxed">
              Chaque utilisateur accède uniquement aux fonctionnalités qui lui sont destinées. Sécurité et confidentialité garanties par authentification JWT.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {ROLES.map((role, i) => (
            <Reveal key={role.title} delay={i * 0.1}>
              <div className="group relative border border-ivory-DEFAULT/8 hover:border-opacity-25 bg-navy-light/35 hover:bg-navy-light/60 p-8 transition-all duration-300 h-full overflow-hidden flex flex-col"
                style={{ "--hover-border": role.accent } as React.CSSProperties}
              >
                {/* Top colored accent */}
                <div className="absolute top-0 left-0 right-0 h-[3px] transition-transform duration-500 scale-x-0 group-hover:scale-x-100 origin-left"
                  style={{ backgroundColor: role.accent }}
                />
                {/* Left border accent (always visible) */}
                <div className="absolute left-0 top-0 bottom-0 w-[3px] opacity-30 group-hover:opacity-60 transition-opacity duration-300"
                  style={{ backgroundColor: role.accent }}
                />

                {/* Icon */}
                <div className="w-14 h-14 flex items-center justify-center text-[1.6rem] mb-6 border transition-all duration-300"
                  style={{ backgroundColor: `${role.accent}18`, borderColor: `${role.accent}35` }}
                >
                  {role.icon}
                </div>

                {/* Title */}
                <h3 className="font-serif text-[1.35rem] font-bold text-ivory-DEFAULT mb-1">{role.title}</h3>
                <div className="w-8 h-0.5 mb-6 transition-all duration-300 group-hover:w-16"
                  style={{ backgroundColor: role.accent }}
                />

                {/* Permissions */}
                <ul className="space-y-3 flex-1">
                  {role.permissions.map(p => (
                    <li key={p} className="flex items-start gap-3 font-sans text-[0.8rem] text-ivory-DEFAULT/50 leading-snug group-hover:text-ivory-DEFAULT/60 transition-colors duration-300">
                      <span className="flex-shrink-0 mt-0.5 text-[0.62rem] font-bold" style={{ color: role.accent }}>✓</span>
                      {p}
                    </li>
                  ))}
                </ul>

                {/* Count badge */}
                <div className="mt-6 pt-5 border-t border-ivory-DEFAULT/8">
                  <span className="font-sans text-[0.6rem] tracking-[0.15em] uppercase text-ivory-DEFAULT/25">
                    {role.permissions.length} permissions
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
