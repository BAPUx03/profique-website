import { PfIcon } from "@/components/brand/PfIcon";
import { WORDMARK } from "@/lib/wordmark";

/** The icon with the name beside it, for dark backgrounds. The ring draws itself on arrival and again under the pointer of a `group`. */
export function BrandLockup() {
  return (
    <span role="img" aria-label="Profique" className="pf-lockup inline-flex items-center gap-2.5 md:gap-3">
      <PfIcon ring="#ffffff" weight={54} className="block h-10 w-auto md:h-11" />
      {/* The name without its pF, cropped to the letters. */}
      <svg viewBox="181 6 400 110.5" fill="#ffffff" aria-hidden="true" className="block h-[26px] w-auto md:h-7">
        {WORDMARK.slice(1).map((letter) => (
          <path key={letter.x} d={letter.d} />
        ))}
      </svg>
    </span>
  );
}
