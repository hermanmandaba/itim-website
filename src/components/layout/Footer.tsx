import { NAV_LINKS } from "@/data";

const TECH_PILLS = ["Next.js 14", "TypeScript", "Prisma ORM", "PostgreSQL", "tRPC", "Tailwind CSS"];

export default function Footer() {
  return (
    <footer className="bg-navy-DEFAULT text-ivory-DEFAULT">
      {/* Main footer */}
      <div className="px-6 md:px-14 pt-16 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-14">

            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-emerald-DEFAULT flex items-center justify-center">
                  <span className="font-serif text-[0.85rem] font-bold text-ivory-DEFAULT tracking-wider">IT</span>
                </div>
                <div>
                  <div className="font-serif text-[1.05rem] font-bold tracking-wide">ITIM Thesis Defense</div>
                  <div className="font-sans text-[0.53rem] tracking-[0.2em] uppercase text-ivory-DEFAULT/45">Management System</div>
                </div>
              </div>
              <p className="font-sans text-[0.85rem] text-ivory-DEFAULT/45 leading-relaxed max-w-[320px] mb-6">
                Application web de gestion des notes, composition des jurys et automatisation des délibérations de soutenances pour l&apos;ITIM.
              </p>
              {/* Tech pills */}
              <div className="flex flex-wrap gap-1.5">
                {TECH_PILLS.map(t => (
                  <span key={t} className="font-sans text-[0.6rem] px-2.5 py-1 border border-ivory-DEFAULT/10 text-ivory-DEFAULT/35 hover:text-ivory-DEFAULT/55 transition-colors duration-300 cursor-default">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <div className="font-sans text-[0.6rem] tracking-[0.22em] uppercase text-emerald-light mb-5">Navigation</div>
              <ul className="space-y-3 list-none p-0 m-0">
                {NAV_LINKS.map(l => (
                  <li key={l.href}>
                    <a href={l.href}
                      className="font-sans text-[0.84rem] text-ivory-DEFAULT/40 hover:text-ivory-DEFAULT no-underline transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <span className="w-3 h-px bg-ivory-DEFAULT/20 group-hover:w-4 group-hover:bg-emerald-DEFAULT transition-all duration-300" />
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Institut */}
            <div>
              <div className="font-sans text-[0.6rem] tracking-[0.22em] uppercase text-emerald-light mb-5">Institut</div>
              <div className="space-y-3 font-sans text-[0.84rem] text-ivory-DEFAULT/40 leading-relaxed">
                <div>Institut des Technologies de l&apos;Information et de Management</div>
                <div className="flex items-center gap-2">
                  <span className="text-[0.7rem]">📍</span>
                  <span>République Centrafricaine</span>
                </div>
                <a href="mailto:contact@itim.edu"
                  className="flex items-center gap-2 text-ivory-DEFAULT/40 hover:text-emerald-light no-underline transition-colors duration-300">
                  <span className="text-[0.7rem]">✉️</span>
                  contact@itim.edu
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-ivory-DEFAULT/8 pt-7 flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <div className="w-1 h-4 bg-emerald-DEFAULT opacity-60" />
              <span className="font-sans text-[0.68rem] text-ivory-DEFAULT/30">© 2025 ITIM — Thesis Defense Management System</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-sans text-[0.65rem] text-ivory-DEFAULT/20">Version 1.0</span>
              <span className="text-ivory-DEFAULT/15">·</span>
              <span className="font-sans text-[0.65rem] text-ivory-DEFAULT/20">Production ready</span>
              <span className="text-ivory-DEFAULT/15">·</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-DEFAULT opacity-70 animate-pulse2" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
