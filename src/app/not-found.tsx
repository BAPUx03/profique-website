import { LostDot } from "@/components/sections/notfound/LostDot";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="relative flex min-h-svh flex-col justify-center overflow-hidden">
      <header data-chapter="Page not found" className="container pb-(--section-space) pt-32">
        <h1 aria-label="404, page not found" className="pf-display text-[clamp(120px,30vw,420px)] leading-[0.8]">
          <span aria-hidden="true">
            404
            <LostDot />
          </span>
        </h1>
        <p className="mt-8 max-w-[44ch] text-lg text-brand-white/80">
          We could not find this page, and our full stop fell off looking for it. It may have moved, or the link may be wrong.
        </p>
        <div className="mt-8">
          <Button href="/">Back to home</Button>
        </div>
      </header>
    </main>
  );
}
