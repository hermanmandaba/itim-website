"use client";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const light = !scrolled;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-14 flex items-center justify-between
        ${scrolled
          ? "py-3 bg-ivory-DEFAULT/96 backdrop-blur-xl border-b border-navy-DEFAULT/8 shadow-sm"
          : "py-5 bg-transparent"
        }`}
      >
        {/* Logo */}
        <a href="#hero" onClick={e => { e.preventDefault(); go("#hero"); }} className="flex items-center gap-3 group no-underline">
          <div className={`w-8 h-8 flex items-center justify-center transition-colors duration-300
            ${light ? "bg-ivory-DEFAULT/15 group-hover:bg-ivory-DEFAULT/25" : "bg-navy-DEFAULT group-hover:bg-navy-soft"}`}>
            <span className={`font-serif text-[0.75rem] font-bold tracking-wider transition-colors duration-300
              ${light ? "text-ivory-DEFAULT" : "text-ivory-DEFAULT"}`}>IT</span>
          </div>
          <div className="leading-tight">
            <div className={`font-serif text-[0.95rem] font-bold tracking-wide transition-colors duration-300
              ${light ? "text-ivory-DEFAULT" : "text-navy-DEFAULT"}`}>ITIM</div>
            <div className={`font-sans text-[0.52rem] tracking-[0.2em] uppercase transition-colors duration-300
              ${light ? "text-ivory-DEFAULT/55" : "text-slate2-light"}`}>Thesis Defense</div>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7 list-none m-0 p-0">
          {NAV_LINKS.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={e => { e.preventDefault(); go(l.href); }}
                className={`font-sans text-[0.72rem] tracking-[0.08em] uppercase no-underline transition-colors duration-300 relative group
                  ${light ? "text-ivory-DEFAULT/60 hover:text-ivory-DEFAULT" : "text-slate2-DEFAULT hover:text-navy-DEFAULT"}`}
              >
                {l.label}
                <span className={`absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300
                  ${light ? "bg-emerald-DEFAULT" : "bg-emerald-DEFAULT"}`} />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="#contact" onClick={e => { e.preventDefault(); go("#contact"); }}
          className={`hidden md:flex items-center gap-1.5 font-sans text-[0.68rem] tracking-[0.12em] uppercase px-5 py-2.5 no-underline transition-all duration-300
            ${light
              ? "border border-ivory-DEFAULT/30 text-ivory-DEFAULT hover:bg-ivory-DEFAULT/10"
              : "bg-navy-DEFAULT hover:bg-navy-soft text-ivory-DEFAULT"}`}
        >
          Demander une démo
        </a>

        {/* Burger */}
        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-1">
          <span className={`w-5 h-px block transition-all duration-300 ${open ? "rotate-45 translate-y-[6px]" : ""} ${light ? "bg-ivory-DEFAULT" : "bg-navy-DEFAULT"}`} />
          <span className={`w-5 h-px block transition-all duration-300 ${open ? "opacity-0" : ""} ${light ? "bg-ivory-DEFAULT" : "bg-navy-DEFAULT"}`} />
          <span className={`w-5 h-px block transition-all duration-300 ${open ? "-rotate-45 -translate-y-[6px]" : ""} ${light ? "bg-ivory-DEFAULT" : "bg-navy-DEFAULT"}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-40 bg-navy-DEFAULT/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8">
          <button onClick={() => setOpen(false)} className="absolute top-6 right-6 text-ivory-DEFAULT/60 text-2xl bg-transparent border-none cursor-pointer">✕</button>
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={e => { e.preventDefault(); go(l.href); }}
              className="font-serif text-[2rem] font-bold text-ivory-DEFAULT no-underline hover:text-emerald-DEFAULT transition-colors duration-300"
            >{l.label}</a>
          ))}
          <a href="#contact" onClick={e => { e.preventDefault(); go("#contact"); }}
            className="mt-4 bg-emerald-DEFAULT text-ivory-DEFAULT font-sans text-[0.8rem] tracking-[0.12em] uppercase px-8 py-3 no-underline"
          >Demander une démo</a>
        </div>
      )}
    </>
  );
}
