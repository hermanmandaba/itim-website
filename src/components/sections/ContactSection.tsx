"use client";
import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

const INFO = [
  { icon: "🏛️", label: "Développé pour", value: "ITIM — Institut des Technologies de l'Information et de Management" },
  { icon: "✉️", label: "Email",           value: "contact@itim.edu" },
  { icon: "📍", label: "Localisation",    value: "République Centrafricaine" },
];

const ROLES_OPT = [
  "Directeur pédagogique",
  "Responsable informatique",
  "Enseignant-chercheur",
  "Administrateur",
  "Autre",
];

type FormState = { name: string; role: string; email: string; institution: string; message: string };

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: "", role: "", email: "", institution: "", message: "" });
  const [toast, setToast] = useState(false);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = () => {
    if (!form.name || !form.email) { alert("Veuillez remplir les champs requis."); return; }
    const txt = encodeURIComponent(
      `*Demande de démo — ITIM Thesis Defense*\n\n*Nom:* ${form.name}\n*Rôle:* ${form.role}\n*Email:* ${form.email}\n*Établissement:* ${form.institution}\n\n*Message:*\n${form.message}`
    );
    window.open(`https://wa.me/000000000000?text=${txt}`, "_blank");
    setToast(true);
    setTimeout(() => setToast(false), 4500);
    setForm({ name: "", role: "", email: "", institution: "", message: "" });
  };

  const inputClass = "w-full bg-ivory-2 border border-navy-DEFAULT/10 focus:border-emerald-DEFAULT/50 focus:outline-none focus:bg-ivory-DEFAULT text-navy-DEFAULT px-4 py-3.5 font-sans text-[0.85rem] transition-all duration-300 placeholder:text-slate2-muted/45";

  return (
    <section id="contact" className="bg-ivory-DEFAULT py-28 px-6 md:px-14 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.022]"
        style={{ backgroundImage: "linear-gradient(#0F1E3C 1px,transparent 1px),linear-gradient(90deg,#0F1E3C 1px,transparent 1px)", backgroundSize: "60px 60px" }}
      />

      <div className="max-w-7xl mx-auto">

        {/* CTA Banner */}
        <Reveal>
          <div className="bg-navy-DEFAULT p-8 md:p-12 mb-20 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-1 bg-emerald-DEFAULT" />
            <div className="absolute inset-0 opacity-[0.035]"
              style={{ backgroundImage: "radial-gradient(circle, #F7F4EE 1px, transparent 1px)", backgroundSize: "24px 24px" }}
            />
            {/* Glow */}
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(circle at 80% 50%, rgba(5,150,105,0.1) 0%, transparent 60%)" }}
            />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-5 h-px bg-emerald-DEFAULT" />
                  <span className="font-sans text-[0.56rem] tracking-[0.25em] uppercase text-emerald-light">Disponible maintenant</span>
                </div>
                <h2 className="font-serif text-[clamp(1.6rem,4vw,2.8rem)] font-bold text-ivory-DEFAULT leading-tight">
                  Prêt à moderniser la gestion<br />de vos soutenances ?
                </h2>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                <a href="#contact"
                  onClick={e => { e.preventDefault(); document.querySelector("#contact-form")?.scrollIntoView({ behavior: "smooth" }); }}
                  className="flex items-center justify-center gap-2 bg-emerald-DEFAULT hover:bg-emerald-light text-ivory-DEFAULT font-sans text-[0.7rem] tracking-[0.12em] uppercase px-7 py-3.5 no-underline transition-all duration-300 hover:-translate-y-0.5"
                >
                  Demander une démo →
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Contact grid */}
        <div className="grid lg:grid-cols-5 gap-14" id="contact-form">
          {/* Left: info */}
          <div className="lg:col-span-2">
            <Reveal><SectionLabel>Contact</SectionLabel></Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-serif text-[clamp(1.8rem,4vw,3rem)] font-bold text-navy-DEFAULT leading-tight mb-5">
                Parlons de votre<br />
                <span className="text-emerald-DEFAULT italic font-normal">établissement</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="font-sans text-[0.88rem] text-slate2-DEFAULT leading-relaxed mb-8">
                Vous gérez les soutenances de thèses dans votre institution ? Prenez contact — nous vous montrons comment l&apos;application peut s&apos;adapter à votre contexte.
              </p>
            </Reveal>

            <div className="space-y-4">
              {INFO.map((item, i) => (
                <Reveal key={item.label} delay={0.15 + i * 0.08}>
                  <div className="flex gap-4 items-start group">
                    <div className="w-10 h-10 border border-navy-DEFAULT/12 group-hover:border-emerald-DEFAULT/30 flex items-center justify-center text-[1rem] flex-shrink-0 transition-colors duration-300 bg-ivory-2">
                      {item.icon}
                    </div>
                    <div className="pt-0.5">
                      <div className="font-sans text-[0.56rem] tracking-[0.18em] uppercase text-emerald-DEFAULT mb-1">{item.label}</div>
                      <div className="font-sans text-[0.85rem] text-slate2-DEFAULT leading-snug">{item.value}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="border border-navy-DEFAULT/8 bg-ivory-2/50 p-8">
              <div className="font-sans text-[0.58rem] tracking-[0.2em] uppercase text-slate2-light mb-6">Formulaire de contact</div>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                {[
                  { name: "name",        label: "Nom complet *",  placeholder: "Votre nom" },
                  { name: "institution", label: "Établissement",  placeholder: "Nom de votre institution" },
                ].map(f => (
                  <div key={f.name}>
                    <label className="block font-sans text-[0.57rem] tracking-[0.15em] uppercase text-slate2-light mb-2">{f.label}</label>
                    <input type="text" name={f.name} value={form[f.name as keyof FormState]} onChange={change}
                      placeholder={f.placeholder} className={inputClass} />
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block font-sans text-[0.57rem] tracking-[0.15em] uppercase text-slate2-light mb-2">Email *</label>
                  <input type="email" name="email" value={form.email} onChange={change}
                    placeholder="vous@institution.edu" className={inputClass} />
                </div>
                <div>
                  <label className="block font-sans text-[0.57rem] tracking-[0.15em] uppercase text-slate2-light mb-2">Votre rôle</label>
                  <select name="role" value={form.role} onChange={change}
                    className={`${inputClass} appearance-none cursor-pointer`}>
                    <option value="">Sélectionner...</option>
                    {ROLES_OPT.map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className="block font-sans text-[0.57rem] tracking-[0.15em] uppercase text-slate2-light mb-2">Message</label>
                <textarea name="message" value={form.message} onChange={change}
                  placeholder="Décrivez votre contexte, vos besoins spécifiques..."
                  className={`${inputClass} h-[110px] resize-none`}
                />
              </div>

              <button onClick={submit}
                className="w-full bg-navy-DEFAULT hover:bg-navy-soft text-ivory-DEFAULT py-4 font-sans text-[0.72rem] tracking-[0.15em] uppercase cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg border-none"
              >
                Envoyer la demande →
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Toast */}
      <div className={`fixed bottom-8 right-8 bg-emerald-DEFAULT text-ivory-DEFAULT px-6 py-4 font-sans text-[0.75rem] tracking-[0.1em] z-[999] shadow-xl transition-all duration-500
        ${toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12 pointer-events-none"}`}
      >
        ✓ Demande envoyée — nous vous recontactons sous 48h.
      </div>
    </section>
  );
}
