import { Logo } from "@/components/ui/Logo";

/**
 * Temporary homepage: the animated white wordmark on black, then three test blocks
 * (300vh total) for checking smooth scroll and header hide/show.
 */
export default function HomePage() {
  return (
    <main className="min-h-[300vh] bg-brand-black">
      <section className="flex h-screen flex-col items-center justify-center gap-8 px-6">
        <Logo variant="wordmark" color="white" animated height={96} priority />
        <p className="text-center text-brand-white/80">Website coming soon</p>
      </section>
      <section className="flex h-screen items-center justify-center px-6">
        <p className="text-muted">Test block 02</p>
      </section>
      <section className="flex h-screen items-center justify-center px-6">
        <p className="text-muted">Test block 03</p>
      </section>
    </main>
  );
}
