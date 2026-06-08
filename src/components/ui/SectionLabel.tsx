export default function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="w-7 h-px bg-emerald-DEFAULT inline-block" />
      <span className={`font-sans text-[0.62rem] tracking-[0.25em] uppercase ${light ? "text-emerald-light" : "text-emerald-DEFAULT"}`}>
        {children}
      </span>
    </div>
  );
}
