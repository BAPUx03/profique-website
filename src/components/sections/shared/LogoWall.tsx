import Image from "next/image";
import { TransitionLink } from "@/components/motion/TransitionLink";
import type { LogoEntry } from "@/content/types";

function LogoCard({ logo }: { logo: LogoEntry }) {
  return (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]" style={{ background: logo.background }}>
        <Image
          src={logo.src}
          alt={logo.alt}
          fill
          sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 96vw"
          className="object-contain p-[13%] transition-[scale] duration-reveal ease-brand group-hover:scale-[1.06]"
        />
      </div>
      <h3 className="mt-4 text-xl">
        <span className={logo.href ? "draw-underline" : ""}>{logo.name}</span>
      </h3>
      <p className="text-[15px] text-muted">{logo.note}</p>
    </>
  );
}

export function LogoWall({ logos }: { logos: LogoEntry[] }) {
  return (
    <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {logos.map((logo) => (
        <li key={logo.name}>
          {logo.href ? (
            <TransitionLink href={logo.href} data-cursor="view" className="group block no-underline">
              <LogoCard logo={logo} />
            </TransitionLink>
          ) : (
            <div className="group">
              <LogoCard logo={logo} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
