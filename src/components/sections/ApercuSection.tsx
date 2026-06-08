import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { SCREENS } from "@/data";

function ScreenContent({ icon, title }: { icon: string; title: string }) {
  if (title === "Dashboard principal") {
    return (
      <div className="absolute inset-0 p-5 pt-11 flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2 flex-shrink-0">
          {[["142", "Étudiants"], ["89%", "Réussite"], ["6", "Sessions"]].map(([v, l]) => (
            <div key={l} className="bg-white/5 border border-white/8 p-2 text-center">
              <div className="font-serif text-[1rem] font-bold text-white/80">{v}</div>
              <div className="font-sans text-[0.5rem] text-white/35">{l}</div>
            </div>
          ))}
        </div>
        <div className="flex items-end gap-1 flex-1 px-1">
          {[55, 80, 65, 90, 100, 75, 85, 60, 95, 70].map((h, i) => (
            <div key={i} className="flex-1 bg-white/15 rounded-sm" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    );
  }
  if (title === "Saisie des notes") {
    return (
      <div className="absolute inset-0 p-4 pt-12 flex flex-col gap-2">
        <div className="flex gap-2 mb-1">
          {["Matière", "Coef.", "Note /20"].map(h => (
            <div key={h} className="flex-1 font-sans text-[0.5rem] uppercase tracking-wider text-white/30">{h}</div>
          ))}
        </div>
        {[["Mathématiques", "3", "15.5"], ["Informatique", "4", "17.0"], ["Gestion", "2", "13.5"], ["Anglais", "2", "14.0"]].map(([m, c, n]) => (
          <div key={m} className="flex gap-2 bg-white/5 px-2 py-1.5 border border-white/5">
            <div className="flex-1 font-sans text-[0.58rem] text-white/55">{m}</div>
            <div className="flex-1 font-sans text-[0.58rem] text-white/40 text-center">{c}</div>
            <div className="flex-1 font-sans text-[0.7rem] font-bold text-white/70 text-center">{n}</div>
          </div>
        ))}
      </div>
    );
  }
  if (title === "Délibération") {
    return (
      <div className="absolute inset-0 p-4 pt-12 flex flex-col gap-2">
        <div className="font-sans text-[0.55rem] tracking-wider uppercase text-white/30 mb-2">Résultats de délibération</div>
        {[["Ahmed M.", "16.4", "Admis", "#059669"], ["Marie D.", "12.1", "Compensé", "#D97706"], ["Jean B.", "8.5", "Ajourné", "#EF4444"]].map(([n, avg, s, c]) => (
          <div key={n} className="flex items-center gap-2 bg-white/5 px-2 py-2 border border-white/5">
            <div className="flex-1 font-sans text-[0.6rem] text-white/60">{n}</div>
            <div className="font-mono text-[0.65rem] text-white/60 w-8 text-center">{avg}</div>
            <div className="font-sans text-[0.55rem] px-1.5 py-0.5 border" style={{ color: c as string, borderColor: `${c as string}40`, backgroundColor: `${c as string}15` }}>{s}</div>
          </div>
        ))}
        <div className="mt-auto flex gap-2">
          <div className="flex-1 h-6 bg-white/8 border border-white/8 flex items-center justify-center">
            <span className="font-sans text-[0.5rem] text-white/30">Valider</span>
          </div>
          <div className="h-6 px-3 bg-emerald-DEFAULT/30 border border-emerald-DEFAULT/30 flex items-center justify-center">
            <span className="font-sans text-[0.5rem] text-emerald-light">Publier</span>
          </div>
        </div>
      </div>
    );
  }
  if (title === "Gestion des jurys") {
    return (
      <div className="absolute inset-0 p-4 pt-12 grid grid-cols-2 gap-2 content-start">
        {[["Pr. Kounde", "Président", "#059669"], ["Dr. Mbeki", "Rapporteur", "#2A4A7F"], ["Pr. Diallo", "Membre", "#D97706"], ["Dr. Sow", "Membre", "#6B7280"]].map(([n, r, c]) => (
          <div key={n} className="bg-white/5 border border-white/8 p-2.5">
            <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center font-sans text-[0.6rem] text-white/50 mb-1.5">{(n as string)[3]}</div>
            <div className="font-sans text-[0.6rem] font-bold text-white/65">{n}</div>
            <div className="font-sans text-[0.52rem] mt-0.5" style={{ color: `${c as string}cc` }}>{r}</div>
          </div>
        ))}
      </div>
    );
  }
  if (title === "Export PDF") {
    return (
      <div className="absolute inset-0 p-4 pt-12 flex flex-col items-center justify-center gap-3">
        <div className="w-24 h-32 bg-white/8 border border-white/15 flex flex-col p-2 gap-1.5">
          <div className="h-2 bg-white/30 w-full" />
          <div className="h-1.5 bg-white/15 w-3/4" />
          <div className="h-1.5 bg-white/10 w-full" />
          <div className="h-1.5 bg-white/10 w-5/6" />
          <div className="h-px bg-white/15 w-full my-1" />
          <div className="h-1.5 bg-white/10 w-full" />
          <div className="h-1.5 bg-white/10 w-4/5" />
          <div className="h-1.5 bg-white/10 w-full" />
          <div className="h-1.5 bg-white/10 w-3/4" />
        </div>
        <div className="font-sans text-[0.6rem] text-white/35">Procès-verbal · Session 2025</div>
        <div className="font-sans text-[0.55rem] px-3 py-1 border border-white/15 bg-white/5 text-white/40">↓ Télécharger</div>
      </div>
    );
  }
  if (title === "Analytics") {
    return (
      <div className="absolute inset-0 p-4 pt-12 flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2 flex-shrink-0">
          {[["Taux réussite", "89%"], ["Moy. générale", "14.2"]].map(([l, v]) => (
            <div key={l} className="bg-white/5 border border-white/8 p-2">
              <div className="font-sans text-[0.5rem] text-white/30">{l}</div>
              <div className="font-serif text-[1.1rem] font-bold text-white/70">{v}</div>
            </div>
          ))}
        </div>
        <div className="flex-1 flex flex-col gap-1.5">
          {[["Informatique", 90], ["Gestion", 85], ["Finance", 78], ["Marketing", 82]].map(([f, p]) => (
            <div key={f} className="flex items-center gap-2">
              <div className="font-sans text-[0.52rem] text-white/40 w-20 flex-shrink-0">{f}</div>
              <div className="flex-1 h-2 bg-white/8">
                <div className="h-full bg-emerald-DEFAULT/50" style={{ width: `${p}%` }} />
              </div>
              <div className="font-sans text-[0.52rem] text-white/40 w-6 text-right">{p}%</div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="text-[2.5rem] opacity-20">{icon}</div>
    </div>
  );
}

export default function ApercuSection() {
  return (
    <section id="apercu" className="bg-ivory-2 py-28 px-6 md:px-14 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: "linear-gradient(#0F1E3C 1px,transparent 1px),linear-gradient(90deg,#0F1E3C 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto">
        <Reveal><SectionLabel>Aperçu de l&apos;interface</SectionLabel></Reveal>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <Reveal delay={0.08}>
            <h2 className="font-serif text-[clamp(2rem,5vw,3.8rem)] font-bold text-navy-DEFAULT leading-[1.05] tracking-tight">
              Conçu pour la<br />
              <span className="text-emerald-DEFAULT italic font-normal">clarté</span> et l&apos;efficacité.
            </h2>
          </Reveal>
          <Reveal delay={0.14} className="max-w-[400px]">
            <p className="font-sans text-[0.92rem] text-slate2-DEFAULT leading-relaxed">
              Une interface épurée qui met les données au premier plan. Chaque vue est optimisée pour la tâche de l&apos;utilisateur qui y accède.
            </p>
          </Reveal>
        </div>

        {/* Screen grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ gridAutoRows: "260px" }}>
          {SCREENS.map((screen, i) => (
            <Reveal key={screen.title} delay={i * 0.07} className={screen.wide ? "md:col-span-2" : ""}>
              <div className="group relative overflow-hidden border border-navy-DEFAULT/10 hover:border-emerald-DEFAULT/35 hover:shadow-xl hover:shadow-navy-DEFAULT/8 transition-all duration-400 cursor-default h-full">
                {/* Screen background */}
                <div className="absolute inset-0" style={{ background: screen.bg }} />

                {/* Browser chrome */}
                <div className="absolute top-0 left-0 right-0 h-8 bg-black/35 flex items-center px-3 gap-1.5 z-10">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/55" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/55" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400/55" />
                  <div className="mx-3 flex-1 h-4 bg-white/10 max-w-[180px]" />
                  <div className="ml-auto font-sans text-[0.5rem] text-white/20">ITIM · TDS</div>
                </div>

                {/* Realistic screen content */}
                <ScreenContent icon={screen.icon} title={screen.title} />

                {/* Gradient overlay for labels */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />

                {/* Labels */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-20">
                  <div className="font-serif text-[1.05rem] font-bold text-white mb-1">{screen.title}</div>
                  <div className="font-sans text-[0.75rem] text-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    {screen.desc}
                  </div>
                </div>

                {/* Top-left badge */}
                <div className="absolute top-10 left-3 z-20">
                  <span className="font-sans text-[0.52rem] tracking-[0.12em] uppercase bg-black/40 border border-white/10 text-white/55 px-2 py-1 backdrop-blur-sm">
                    Interface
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
