export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex whitespace-nowrap rounded-pill border border-border px-3 py-1 text-[13px] font-semibold text-brand-white/80">
      {children}
    </span>
  );
}
