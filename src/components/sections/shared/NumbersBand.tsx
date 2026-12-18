import { CountUp } from "@/components/motion/CountUp";
import { numbers } from "@/content/site";

export function NumbersBand() {
  return (
    <section aria-label="PROFIQUE in numbers" className="container py-[clamp(96px,14vw,200px)]">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-border">
        {numbers.map((item) => (
          <div key={item.label} className="flex flex-col-reverse justify-end lg:px-8 lg:first:pl-0">
            <dt className="mt-2 text-muted">{item.label}</dt>
            <dd className="font-heading text-[clamp(52px,7.5vw,112px)] font-bold leading-none tracking-[-0.035em]">
              <CountUp value={item.value} suffix={item.suffix} suffixClassName="text-brand-lime" />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
