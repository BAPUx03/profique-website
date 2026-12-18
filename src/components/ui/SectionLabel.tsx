interface SectionLabelProps {
  index: string;
  children: string;
  /** "light" is for soft backgrounds, where lime text would fail contrast. */
  tone?: "dark" | "light";
  className?: string;
}

export function SectionLabel({ index, children, tone = "dark", className = "" }: SectionLabelProps) {
  const light = tone === "light";
  return (
    <p className={`font-body text-[13px] font-semibold uppercase tracking-[0.08em] ${className}`}>
      <span className={light ? "text-brand-black" : "text-brand-lime"}>({index})</span>
      <span className={light ? "text-charcoal" : "text-muted"}> — {children}</span>
    </p>
  );
}
