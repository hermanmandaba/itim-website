type BadgeProps = { children: React.ReactNode; variant?: "emerald" | "navy" | "amber" | "outline" };

export default function Badge({ children, variant = "outline" }: BadgeProps) {
  const styles: Record<string, string> = {
    emerald: "bg-emerald-glow text-emerald-DEFAULT border border-emerald-DEFAULT/30",
    navy:    "bg-navy-mid/20 text-navy-mist border border-navy-soft/30",
    amber:   "bg-amber-accent/10 text-amber-accent border border-amber-accent/30",
    outline: "border border-slate2-light/30 text-slate2-light",
  };
  return (
    <span className={`inline-block font-sans text-[0.6rem] tracking-[0.15em] uppercase px-2.5 py-0.5 rounded-sm ${styles[variant]}`}>
      {children}
    </span>
  );
}
