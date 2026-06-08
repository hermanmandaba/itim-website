import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { WORKFLOW_STEPS, WorkflowStep } from "@/data";

const ACTOR_COLORS: Record<string, string> = {
  Administrateur: "#059669",
  Enseignant:     "#D97706",
  Jury:           "#2A4A7F",
  Système:        "#6B7280",
};

function StepCard({ step, delay }: { step: WorkflowStep; delay: number }) {
  const color = ACTOR_COLORS[step.actor] ?? "#6B7280";
  return (
    <Reveal delay={delay} className="h-full">
      <div className="group border border-ivory-DEFAULT/8 hover:border-emerald-DEFAULT/25 bg-navy-light/40 hover:bg-navy-light/70 p-6 transition-all duration-300 relative overflow-hidden h-full flex flex-col">
        {/* Hover bottom line */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left bg-emerald-DEFAULT" />

        {/* Number + icon */}
        <div className="flex items-baseline gap-3 mb-4">
          <span className="font-serif text-[3rem] font-bold text-ivory-DEFAULT/8 leading-none group-hover:text-ivory-DEFAULT/15 transition-colors duration-300 select-none">
            {step.num}
          </span>
          <span className="text-[1.3rem]">{step.icon}</span>
        </div>

        {/* Actor badge */}
        <div className="mb-4">
          <span className="font-sans text-[0.56rem] tracking-[0.16em] uppercase px-2.5 py-1 border"
            style={{ color, borderColor: `${color}40`, backgroundColor: `${color}12` }}>
            {step.actor}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-[1.05rem] font-bold text-ivory-DEFAULT mb-2.5 group-hover:text-emerald-light transition-colors duration-300">
          {step.title}
        </h3>

        {/* Desc */}
        <p className="font-sans text-[0.82rem] text-ivory-DEFAULT/45 leading-relaxed flex-1">
          {step.desc}
        </p>
      </div>
    </Reveal>
  );
}

export default function WorkflowSection() {
  const row1 = WORKFLOW_STEPS.slice(0, 3);
  const row2 = WORKFLOW_STEPS.slice(3, 6);

  return (
    <section id="workflow" className="bg-navy-DEFAULT py-28 px-6 md:px-14 relative overflow-hidden">
      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{ backgroundImage: "radial-gradient(circle, #F7F4EE 1px, transparent 1px)", backgroundSize: "30px 30px" }}
      />
      <div className="absolute left-14 top-0 bottom-0 w-px bg-emerald-DEFAULT/10 hidden md:block" />

      <div className="max-w-7xl mx-auto">
        <Reveal><SectionLabel light>Workflow</SectionLabel></Reveal>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <Reveal delay={0.08}>
            <h2 className="font-serif text-[clamp(2rem,5vw,3.8rem)] font-bold text-ivory-DEFAULT leading-[1.05] tracking-tight">
              Du dossier à la<br />
              <span className="text-emerald-light italic font-normal">publication</span> en 6 étapes.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="max-w-[360px]">
            <p className="font-sans text-[0.9rem] text-ivory-DEFAULT/50 leading-relaxed">
              Un processus bout en bout conçu pour éliminer les erreurs et réduire la charge administrative de l&apos;équipe pédagogique.
            </p>
          </Reveal>
        </div>

        {/* Row 1: Steps 01–03 */}
        <div className="relative">
          {/* Connecting top line (desktop) */}
          <div className="hidden md:block absolute top-[2.75rem] left-[calc(16.666%+0.5rem)] right-[calc(16.666%+0.5rem)] h-px bg-ivory-DEFAULT/8 z-0" />

          <div className="grid md:grid-cols-3 gap-4 relative z-10">
            {row1.map((step, i) => (
              <StepCard key={step.num} step={step} delay={i * 0.09} />
            ))}
          </div>
        </div>

        {/* Row connector */}
        <Reveal delay={0.3}>
          <div className="flex items-center gap-3 my-5 px-1">
            <div className="flex-1 h-px bg-ivory-DEFAULT/8" />
            <div className="flex items-center gap-2 border border-ivory-DEFAULT/10 bg-navy-light/30 px-4 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-DEFAULT animate-pulse2" />
              <span className="font-sans text-[0.58rem] tracking-[0.15em] uppercase text-ivory-DEFAULT/35">Continuation du processus</span>
            </div>
            <div className="flex-1 h-px bg-ivory-DEFAULT/8" />
          </div>
        </Reveal>

        {/* Row 2: Steps 04–06 */}
        <div className="relative">
          <div className="hidden md:block absolute top-[2.75rem] left-[calc(16.666%+0.5rem)] right-[calc(16.666%+0.5rem)] h-px bg-ivory-DEFAULT/8 z-0" />

          <div className="grid md:grid-cols-3 gap-4 relative z-10">
            {row2.map((step, i) => (
              <StepCard key={step.num} step={step} delay={0.35 + i * 0.09} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
