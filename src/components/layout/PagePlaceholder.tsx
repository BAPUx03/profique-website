import { SplitReveal } from "@/components/motion/SplitReveal";

/** Shared placeholder for routes that are not built yet. */
export function PagePlaceholder({ title }: { title: string }) {
  return (
    <main className="container flex min-h-screen flex-col justify-center pb-16 pt-32">
      <SplitReveal as="h1" text={title} accent="." className="text-[clamp(56px,12vw,180px)]" />
      <p className="mt-6 text-lg text-muted">Page in progress</p>
    </main>
  );
}
