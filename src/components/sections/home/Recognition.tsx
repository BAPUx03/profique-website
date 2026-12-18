import { Marquee } from "@/components/motion/Marquee";
import { Logo } from "@/components/ui/Logo";
import { recognition } from "@/content/site";

export function Recognition() {
  return (
    <section aria-label="Recognition" className="border-y border-border">
      <Marquee duration={45} className="flex h-24 items-center">
        {recognition.map((item) => (
          <span key={item} className="flex items-center">
            <span className="whitespace-nowrap font-heading text-[32px] font-bold tracking-[-0.035em] text-brand-white/40 transition-colors duration-normal hover:text-brand-white">
              {item}
            </span>
            <Logo variant="mark" color="lime" height={20} alt="" className="mx-8 shrink-0" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
