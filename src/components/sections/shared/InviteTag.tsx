/** The small "open" sign at the bottom of a scene card. */
export function InviteTag({ text, className = "bg-brand-white text-brand-black" }: { text: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-sign
      className={`absolute bottom-[4cqh] left-1/2 z-50 inline-flex min-h-10 -translate-x-1/2 items-center whitespace-nowrap rounded-pill px-5 text-[15px] font-bold transition-[scale] duration-normal ease-brand group-hover:scale-105 ${className}`}
    >
      {text}
    </span>
  );
}
