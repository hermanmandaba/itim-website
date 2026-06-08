"use client";
import { useEffect, useState } from "react";
import { STATS } from "@/data";

const PREVIEW_ROWS = [
  { name: "Ahmed M.",  note: "16.4", status: "Admis",     color: "#059669" },
  { name: "Marie D.",  note: "13.2", status: "En attente", color: "#D97706" },
  { name: "Jean B.",   note: "17.8", status: "Admis",     color: "#059669" },
  { name: "Sofia K.",  note: "9.5",  status: "Ajourné",   color: "#EF4444" },
];

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 100); return () => clearTimeout(t); }, []);

  const anim = (delay: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "none" : "translateY(28px)",
    transition: `all 0.85s ${delay}s cubic-bezier(0.16,1,0.3,1)`,
  });

  return (
    <section id="hero" className="relative min-h-screen bg-navy-DEFAULT overflow-hidden flex flex-col justify-center px-6 md:px-14 pt-24 pb-16">

      {/* Blueprint grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(rgba(247,244,238,0.4) 1px,transparent 1px), linear-gradient(90deg,rgba(247,244,238,0.4) 1px,transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* Emerald radial glow */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] pointer-events-none"
        style={{ background: "radial-gradient(circle at 70% 20%, rgba(5,150,105,0.13) 0%, transparent 65%)" }}
      />
      {/* Navy deep glow bottom-left */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(circle at 20% 90%, rgba(42,74,127,0.25) 0%, transparent 65%)" }}
      />
      {/* Left accent strip */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-DEFAULT opacity-70" />

      <div className="relative z-10 grid lg:grid-cols-[55%_45%] gap-12 xl:gap-20 items-center max-w-7xl w-full mx-auto">

        {/* ── Left: text ── */}
        <div>
          {/* Eyebrow */}
          <div style={anim(0.1)} className="inline-flex items-center gap-2.5 border border-emerald-DEFAULT/30 bg-emerald-DEFAULT/8 px-4 py-2 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-DEFAULT animate-pulse2 flex-shrink-0" />
            <span className="font-sans text-[0.58rem] tracking-[0.18em] uppercase text-emerald-light leading-none">
              ITIM · Institut des Technologies de l&apos;Information et de Management
            </span>
          </div>

          {/* Title */}
          <h1 style={anim(0.2)}
            className="font-serif text-[clamp(2.8rem,6vw,5.6rem)] font-bold text-ivory-DEFAULT leading-[1.0] tracking-tight mb-7"
          >
            Thesis Defense<br />
            <span className="text-emerald-DEFAULT italic font-normal">Management</span><br />
            System
          </h1>

          {/* Subtitle */}
          <p style={anim(0.35)}
            className="font-sans text-[1rem] text-ivory-DEFAULT/50 leading-[1.85] max-w-[500px] mb-10"
          >
            Application web complète pour la gestion des notes, la composition des jurys et l&apos;automatisation des délibérations de soutenances de thèses à l&apos;ITIM.
          </p>

          {/* CTAs */}
          <div style={anim(0.45)} className="flex flex-wrap gap-4 mb-16">
            <a href="#fonctionnalites"
              onClick={e => { e.preventDefault(); document.querySelector("#fonctionnalites")?.scrollIntoView({ behavior: "smooth" }); }}
              className="flex items-center gap-2 bg-emerald-DEFAULT hover:bg-emerald-light text-ivory-DEFAULT font-sans text-[0.72rem] tracking-[0.12em] uppercase px-7 py-4 no-underline transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-DEFAULT/20"
            >
              Découvrir les fonctionnalités <span>→</span>
            </a>
            <a href="#contact"
              onClick={e => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="flex items-center gap-2 border border-ivory-DEFAULT/20 hover:border-emerald-DEFAULT/40 hover:bg-emerald-DEFAULT/5 text-ivory-DEFAULT font-sans text-[0.72rem] tracking-[0.12em] uppercase px-7 py-4 no-underline transition-all duration-300"
            >
              Demander une démo
            </a>
          </div>

          {/* Stats */}
          <div style={{ opacity: visible ? 1 : 0, transition: "opacity 0.9s 0.65s" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-ivory-DEFAULT/10"
          >
            {STATS.map(s => (
              <div key={s.label} className="group">
                <div className="font-serif text-[2.5rem] font-bold text-ivory-DEFAULT leading-none mb-1.5 group-hover:text-emerald-DEFAULT transition-colors duration-300">
                  {s.value}
                </div>
                <div className="font-sans text-[0.62rem] tracking-[0.05em] text-ivory-DEFAULT/35 leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Dashboard mockup ── */}
        <div style={anim(0.5)} className="hidden lg:block">
          <div className="relative ml-6">

            {/* Main dashboard card */}
            <div className="border border-ivory-DEFAULT/10 bg-navy-light/60 backdrop-blur overflow-hidden shadow-2xl shadow-black/50">
              {/* Browser chrome */}
              <div className="flex items-center gap-1.5 px-4 py-3 bg-navy-mid/70 border-b border-ivory-DEFAULT/8">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/55" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/55" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400/55" />
                <div className="ml-3 flex-1 h-4 bg-ivory-DEFAULT/8 max-w-xs" />
                <div className="w-6 h-4 bg-ivory-DEFAULT/5 ml-2" />
              </div>

              {/* Sidebar + content */}
              <div className="flex">
                {/* Mini sidebar */}
                <div className="w-10 bg-navy-DEFAULT/40 border-r border-ivory-DEFAULT/5 flex flex-col items-center gap-3 py-4">
                  {["◈", "≡", "◉", "✦", "◻"].map((ic, i) => (
                    <div key={i} className={`w-7 h-7 flex items-center justify-center text-[0.65rem] transition-colors ${i === 0 ? "bg-emerald-DEFAULT/20 text-emerald-light" : "text-ivory-DEFAULT/20 hover:text-ivory-DEFAULT/40"}`}>{ic}</div>
                  ))}
                </div>

                {/* Main content */}
                <div className="flex-1 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="font-sans text-[0.58rem] tracking-[0.15em] uppercase text-emerald-light/70 mb-0.5">Dashboard</div>
                      <div className="font-serif text-[0.95rem] font-bold text-ivory-DEFAULT">Session 2024–2025</div>
                    </div>
                    <span className="font-sans text-[0.53rem] px-2.5 py-1 border border-emerald-DEFAULT/30 bg-emerald-DEFAULT/10 text-emerald-light">● En cours</span>
                  </div>

                  {/* KPI row */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {[["142", "Étudiants"], ["89%", "Réussite"], ["6", "Sessions actives"]].map(([v, l]) => (
                      <div key={l} className="bg-navy-DEFAULT/60 border border-ivory-DEFAULT/6 p-3">
                        <div className="font-serif text-[1.4rem] font-bold text-ivory-DEFAULT leading-none">{v}</div>
                        <div className="font-sans text-[0.53rem] text-ivory-DEFAULT/35 mt-0.5">{l}</div>
                      </div>
                    ))}
                  </div>

                  {/* Table header */}
                  <div className="grid grid-cols-[1fr_52px_76px] px-2 mb-1.5">
                    {["Étudiant", "Moy.", "Statut"].map(h => (
                      <span key={h} className="font-sans text-[0.52rem] tracking-[0.1em] uppercase text-ivory-DEFAULT/25">{h}</span>
                    ))}
                  </div>

                  {/* Table rows */}
                  <div className="space-y-1">
                    {PREVIEW_ROWS.map(row => (
                      <div key={row.name} className="grid grid-cols-[1fr_52px_76px] items-center border border-ivory-DEFAULT/5 bg-navy-DEFAULT/30 px-2 py-1.5">
                        <span className="font-sans text-[0.72rem] text-ivory-DEFAULT/60">{row.name}</span>
                        <span className="font-sans text-[0.72rem] text-ivory-DEFAULT/55 text-center font-medium">{row.note}</span>
                        <span className="font-sans text-[0.57rem] px-1.5 py-0.5 text-center border leading-tight"
                          style={{ color: row.color, borderColor: `${row.color}40`, backgroundColor: `${row.color}12` }}>
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat card — top right */}
            <div className="absolute -top-5 -right-7 border border-emerald-DEFAULT/25 bg-navy-mid/95 backdrop-blur p-4 shadow-xl shadow-black/30">
              <div className="font-sans text-[0.52rem] tracking-[0.15em] uppercase text-emerald-light/65 mb-1">Délibérations</div>
              <div className="font-serif text-[2.2rem] font-bold text-ivory-DEFAULT leading-none">100%</div>
              <div className="font-sans text-[0.57rem] text-ivory-DEFAULT/30 mt-0.5">Automatisées</div>
              <div className="mt-2 flex gap-1.5">
                {[80, 100, 65, 90, 100].map((h, i) => (
                  <div key={i} className="w-1.5 bg-emerald-DEFAULT/60 rounded-sm" style={{ height: `${h * 0.18}rem` }} />
                ))}
              </div>
            </div>

            {/* Floating tech card — bottom left */}
            <div className="absolute -bottom-5 -left-7 border border-ivory-DEFAULT/10 bg-navy-mid/95 backdrop-blur p-3.5 shadow-xl shadow-black/30">
              <div className="font-sans text-[0.52rem] tracking-[0.15em] uppercase text-slate2-light mb-2">Stack technique</div>
              <div className="flex flex-wrap gap-1.5">
                {["Next.js 14", "TypeScript", "Prisma", "PostgreSQL"].map(t => (
                  <span key={t} className="font-sans text-[0.55rem] px-2 py-0.5 bg-ivory-DEFAULT/5 border border-ivory-DEFAULT/10 text-ivory-DEFAULT/45">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-14 hidden md:flex items-center gap-3 opacity-25">
        <div className="w-px h-10 bg-ivory-DEFAULT" />
        <span className="font-sans text-[0.58rem] tracking-[0.2em] uppercase text-ivory-DEFAULT">Défiler</span>
      </div>
    </section>
  );
}
