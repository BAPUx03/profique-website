import type { Metadata } from "next";
import { Logo, type LogoColor, type LogoVariant } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ReplayLogo } from "@/components/brand/ReplayLogo";

export const metadata: Metadata = {
  title: "Brand system",
  robots: { index: false, follow: false },
};

/** Temporary page for verifying the brand setup. Not linked from the site. */

const PALETTE: { name: string; token: string; hex: string; textOnSwatch: string }[] = [
  { name: "Electric lime", token: "brand-lime", hex: "#D7FF00", textOnSwatch: "text-brand-black" },
  { name: "Lime hover", token: "brand-lime-hover", hex: "#C5EA00", textOnSwatch: "text-brand-black" },
  { name: "Ink (background)", token: "brand-black", hex: "#0B0B0B", textOnSwatch: "text-brand-white" },
  { name: "White (text)", token: "brand-white", hex: "#FFFFFF", textOnSwatch: "text-brand-black" },
  { name: "Charcoal", token: "charcoal", hex: "#424242", textOnSwatch: "text-brand-white" },
  { name: "Surface", token: "surface", hex: "#171717", textOnSwatch: "text-brand-white" },
  { name: "Border", token: "border", hex: "#2C2C2C", textOnSwatch: "text-brand-white" },
  { name: "Soft neutral", token: "soft", hex: "#F4F4F1", textOnSwatch: "text-brand-black" },
  { name: "Muted", token: "muted", hex: "#8A8A8A", textOnSwatch: "text-brand-black" },
];

const LOGO_VARIANTS: LogoVariant[] = ["wordmark", "mark"];
const LOGO_COLORS: LogoColor[] = ["white", "black", "lime"];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-8 border-t border-border pt-12">
      <h2 className="text-[clamp(24px,3vw,36px)] tracking-[-0.02em]">{title}</h2>
      {children}
    </section>
  );
}

export default function BrandPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-col gap-16 px-[clamp(20px,4vw,64px)] pb-16 pt-32">
      <header className="flex flex-col gap-4">
        <p className="text-muted">Brand setup check · temporary page</p>
        <h1>PROFIQUE brand system</h1>
      </header>

      <Section title="Logos">
        {LOGO_VARIANTS.map((variant) => (
          <div key={variant} className="flex flex-col gap-6">
            <p className="text-muted">{variant}</p>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="grid gap-6 rounded-lg border border-border bg-brand-black p-8">
                <p className="text-muted text-sm">Dark background</p>
                {LOGO_COLORS.map((color) => (
                  <Logo key={color} variant={variant} color={color} height={variant === "wordmark" ? 56 : 80} />
                ))}
              </div>
              <div className="grid gap-6 rounded-lg bg-soft p-8">
                <p className="text-sm text-charcoal">Light background</p>
                {LOGO_COLORS.filter((c) => c !== "white").map((color) => (
                  <Logo key={color} variant={variant} color={color} height={variant === "wordmark" ? 56 : 80} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </Section>

      <Section title="Animated logo">
        <div className="rounded-lg border border-border bg-brand-black p-8">
          <ReplayLogo variant="wordmark" color="white" height={72} />
        </div>
      </Section>

      <Section title="Colour palette">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {PALETTE.map((swatch) => (
            <li
              key={swatch.token}
              className={`flex min-h-32 flex-col justify-end gap-1 rounded-lg border border-border p-4 ${swatch.textOnSwatch}`}
              style={{ backgroundColor: swatch.hex }}
            >
              <span className="text-sm font-bold">{swatch.name}</span>
              <code className="font-mono text-xs">{swatch.hex}</code>
              <code className="font-mono text-xs opacity-80">bg-{swatch.token}</code>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Type scale">
        <div className="flex flex-col gap-6">
          <div>
            <p className="mb-2 text-sm text-muted">h1 · Rubik 700 · -0.035em · 1.08</p>
            <h1>Creative that moves</h1>
          </div>
          <div>
            <p className="mb-2 text-sm text-muted">h2 · Rubik 700 · -0.035em · 1.08</p>
            <h2>Brand systems built to last</h2>
          </div>
          <div>
            <p className="mb-2 text-sm text-muted">h3 · Rubik 700 · -0.035em · 1.08</p>
            <h3>Strategy, identity and web</h3>
          </div>
          <div>
            <p className="mb-2 text-sm text-muted">p · Inter 400 · 16px · 1.6</p>
            <p>
              PROFIQUE is a premium creative and brand studio. We shape identities, websites and
              campaigns that feel considered at every scale.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="primary" href="/brand">
            Primary link
          </Button>
          <Button variant="secondary" href="/brand">
            Secondary link
          </Button>
          <Button variant="primary">Primary button</Button>
          <Button variant="secondary">Secondary button</Button>
        </div>
        <p className="text-sm text-muted">
          Hover to see the text roll. Tab to check the lime focus ring.
        </p>
      </Section>
    </main>
  );
}
