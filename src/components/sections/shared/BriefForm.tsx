"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
import { useForm } from "react-hook-form";
import { PfIcon } from "@/components/brand/PfIcon";
import { Button } from "@/components/ui/Button";
import { SaveContact } from "@/components/ui/SaveContact";
import { site } from "@/content/site";
import { briefMessage, briefSchema, projectTypes, timelines, type Brief } from "@/lib/brief";
import { gsap, useGSAP } from "@/lib/gsap";

const STEPS: { title: string; fields: (keyof Brief)[] }[] = [
  { title: "About you", fields: ["name", "email", "phone", "company"] },
  { title: "What do you need?", fields: ["types"] },
  { title: "Timeline", fields: ["timeline"] },
  { title: "Your project", fields: ["message"] },
];

const FIELD =
  "mt-2 w-full rounded-md border border-charcoal bg-surface px-4 py-3 text-brand-white aria-[invalid=true]:border-[var(--error)]";

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-2 text-[15px] text-[var(--error)]">
      {message}
    </p>
  ) : null;
}

function Chip({ children, ref, ...input }: InputHTMLAttributes<HTMLInputElement> & { children: ReactNode; ref?: Ref<HTMLInputElement> }) {
  return (
    <label className="cursor-pointer">
      <input ref={ref} {...input} className="peer sr-only" />
      <span className="pf-chip inline-flex min-h-11 items-center gap-3 rounded-pill border border-charcoal px-5 py-2 font-semibold transition-[color,border-color,scale] duration-normal ease-brand hover:border-brand-white active:scale-[0.97] peer-checked:border-brand-lime peer-checked:text-brand-black peer-focus-visible:outline-3 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-brand-lime">
        {children}
      </span>
    </label>
  );
}

/** Colours of brands the studio worked on, for the dots that fly out when a brief arrives. */
const BURST = ["#d7ff00", "#ff7a32", "#ffd21f", "#1746c4", "#ff3b30", "#8a35ff", "#ffffff", "#e01b6a"];
/** Diameters of those dots in px. */
const SIZES = [10, 22, 14, 30, 8, 18, 12];
const DOTS = Array.from({ length: 40 }, (_, index) => ({ colour: BURST[(index * 5 + Math.floor(index / 8) * 3) % BURST.length], size: SIZES[index % SIZES.length] }));

const whatsappLink = (message: string) => `${site.whatsapp}?text=${encodeURIComponent(message)}`;

/** With `sent` the studio already has the brief. Otherwise the visitor sends it with one tap. */
function Success({ message, sent, name }: { message: string; sent: boolean; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      root.focus({ preventScroll: true });
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // The form was taller, so on a phone the answer can be above the screen.
      const { top } = root.getBoundingClientRect();
      if (top < 96 || top > window.innerHeight * 0.6) root.closest("section")?.scrollIntoView({ block: "start", behavior: still ? "instant" : "smooth" });
      if (still) return;

      const icon = root.querySelector<HTMLElement>("[data-badge]")!;
      const floor = root.offsetHeight - icon.offsetHeight / 2;
      const room = root.offsetWidth;
      const from = icon.offsetWidth / 2;

      const scene = gsap
        .timeline()
        // The dot gathers itself, then everything flies out of it.
        .fromTo("[data-icon-disc]", { scale: 0, transformOrigin: "center" }, { scale: 0.45, duration: 0.35, ease: "brand" })
        .to("[data-icon-disc]", { scale: 0.3, duration: 0.16, ease: "power2.in" })
        .to("[data-icon-disc]", { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.55)" }, "burst")
        .fromTo("[data-icon-ring]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, "burst+=0.1")
        .fromTo("[data-icon-check]", { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: 0.45, ease: "brand" }, "burst+=0.25")
        .from("[data-after]", { y: 28, opacity: 0, duration: 0.7, stagger: 0.09, ease: "brand", clearProps: "transform,opacity" }, "burst+=0.2");

      gsap.utils.toArray<HTMLElement>("[data-burst]").forEach((dot, index) => {
        // Two steps that have nothing in common fill the space evenly without forming a line.
        const spread = (index * 0.7549) % 1;
        const peak = 60 + ((index * 0.5698) % 1) * 190;
        const rise = 0.35 + peak / 800;
        const fall = 0.7 + peak / 500;
        const size = dot.offsetWidth;
        scene
          .set(dot, { opacity: 1 }, "burst")
          .fromTo(dot, { x: 0 }, { x: spread * (room - size) + size / 2 - from, duration: rise + fall, ease: "power1.out" }, "burst")
          .fromTo(dot, { y: 0 }, { y: -peak, duration: rise, ease: "power2.out" }, "burst")
          .to(dot, { y: floor - size / 2, duration: fall, ease: "bounce.out" }, `burst+=${rise}`)
          .to(dot, { scale: 0, duration: 0.35, ease: "back.in(2)" }, `burst+=${rise + fall + 0.15 + spread * 0.5}`);
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} tabIndex={-1} role="status" className="relative outline-none">
      <div data-badge className="relative w-28">
        <PfIcon check ring="#ffffff" weight={34} className="block w-full" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-10">
          {DOTS.map(({ colour, size }, index) => (
            <span key={index} data-burst className="absolute rounded-full opacity-0" style={{ background: colour, width: size, height: size, left: -size / 2, top: -size / 2 }} />
          ))}
        </div>
      </div>
      <h3 data-after className="mt-8 break-words">
        {sent ? `Thank you, ${name}.` : "One last tap."}
      </h3>
      <p data-after className="mt-3 max-w-[44ch] text-brand-white/80">
        {sent
          ? "Your brief is with us. We usually reply within 24 hours. Want to talk sooner? Your message is ready in WhatsApp."
          : "Your brief is written. Open WhatsApp and press send there, and it reaches us. Prefer email? That works too."}
      </p>
      <div data-after className="mt-8 flex flex-wrap gap-3">
        <Button href={whatsappLink(message)} target="_blank">
          {sent ? "Chat on WhatsApp" : "Send on WhatsApp"}
        </Button>
        {sent ? (
          <SaveContact variant="secondary" />
        ) : (
          <Button variant="secondary" href={`mailto:${site.email}?subject=${encodeURIComponent("New project brief")}&body=${encodeURIComponent(message)}`}>
            Send by email
          </Button>
        )}
      </div>
    </div>
  );
}

export function BriefForm() {
  const rootRef = useRef<HTMLFormElement>(null);
  const direction = useRef(1);
  const moved = useRef(false);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<{ message: string; sent: boolean; name: string } | null>(null);
  const {
    register,
    trigger,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Brief>({
    resolver: zodResolver(briefSchema),
    defaultValues: { name: "", email: "", phone: "", company: "", types: [], message: "" },
  });
  const isLast = step === STEPS.length - 1;

  useGSAP(
    () => {
      const panel = rootRef.current?.querySelector<HTMLElement>("fieldset:not([hidden])");
      if (!panel || !moved.current) return;
      panel.querySelector<HTMLElement>("input, textarea")?.focus({ preventScroll: true });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(panel, { x: 48 * direction.current, opacity: 0, duration: 0.5, ease: "brand", clearProps: "all" });
    },
    { scope: rootRef, dependencies: [step] },
  );

  const goTo = (next: number) => {
    direction.current = next > step ? 1 : -1;
    moved.current = true;
    setStep(next);
  };

  const send = async (brief: Brief, extra: string) => {
    const sent = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...brief, extra }),
      signal: AbortSignal.timeout(20000),
    }).then(
      (response) => response.ok,
      () => false,
    );
    setResult({ message: briefMessage(brief), sent, name: brief.name.split(/\s+/)[0] });
  };

  if (result) return <Success {...result} />;

  const errorProps = (name: keyof Brief) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      ref={rootRef}
      noValidate
      // A message leaves while the answer is being corrected. Doing that on blur would move the button away from the click.
      onChange={({ target }) => {
        const { name } = target as unknown as { name: keyof Brief };
        if (errors[name]) void trigger(name);
      }}
      onSubmit={async (event) => {
        event.preventDefault();
        const extra = String(new FormData(event.currentTarget).get("pf-extra") ?? "");
        if (isLast) await handleSubmit((brief) => send(brief, extra))(event);
        else if (await trigger(STEPS[step].fields, { shouldFocus: true })) goTo(step + 1);
      }}
    >
      <p aria-live="polite" className="text-[15px] font-semibold text-muted">
        Step {step + 1} of {STEPS.length}
        <span className="sr-only">: {STEPS[step].title}</span>
      </p>
      <div aria-hidden="true" className="relative mb-10 mt-4 h-1 rounded-full bg-border">
        <div
          className="h-full origin-left rounded-full bg-brand-lime transition-transform duration-500 ease-brand"
          style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }}
        />
        {/* The dot leads the line. */}
        <div className="absolute inset-0 transition-transform duration-500 ease-brand" style={{ transform: `translateX(${((step + 1) / STEPS.length) * 100}%)` }}>
          <span className="absolute -left-4 top-1/2 size-4 -translate-y-1/2 rounded-full bg-brand-lime" />
        </div>
      </div>

      {/* Only programs that fill in every field find this one. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <input name="pf-extra" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="min-h-[340px]">
        <fieldset hidden={step !== 0}>
          <legend className="font-heading text-3xl font-bold">About you</legend>
          <div className="mt-6 flex flex-col gap-5">
            <div>
              <label htmlFor="name">Name</label>
              <input id="name" autoComplete="name" className={FIELD} {...register("name")} {...errorProps("name")} />
              <FieldError id="name-error" message={errors.name?.message} />
            </div>
            <div>
              <label htmlFor="email">Email</label>
              <input id="email" type="email" autoComplete="email" className={FIELD} {...register("email")} {...errorProps("email")} />
              <FieldError id="email-error" message={errors.email?.message} />
            </div>
            <div>
              <label htmlFor="phone">
                Phone or WhatsApp <span className="text-muted">(optional)</span>
              </label>
              <input id="phone" type="tel" autoComplete="tel" className={FIELD} {...register("phone")} {...errorProps("phone")} />
              <FieldError id="phone-error" message={errors.phone?.message} />
            </div>
            <div>
              <label htmlFor="company">
                Company <span className="text-muted">(optional)</span>
              </label>
              <input id="company" autoComplete="organization" className={FIELD} {...register("company")} {...errorProps("company")} />
              <FieldError id="company-error" message={errors.company?.message} />
            </div>
          </div>
        </fieldset>

        <fieldset hidden={step !== 1} {...errorProps("types")}>
          <legend className="font-heading text-3xl font-bold">What do you need?</legend>
          <p className="mt-3 text-muted">Choose all that apply.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {projectTypes.map((type) => (
              <Chip key={type} type="checkbox" value={type} {...register("types")}>
                {type}
              </Chip>
            ))}
          </div>
          <FieldError id="types-error" message={errors.types?.message} />
        </fieldset>

        <fieldset hidden={step !== 2} {...errorProps("timeline")}>
          <legend className="font-heading text-3xl font-bold">Timeline</legend>
          <div className="mt-6 flex flex-wrap gap-3">
            {timelines.map((timeline) => (
              <Chip key={timeline} type="radio" value={timeline} {...register("timeline")}>
                {timeline}
              </Chip>
            ))}
          </div>
          <FieldError id="timeline-error" message={errors.timeline?.message} />
        </fieldset>

        <fieldset hidden={step !== 3}>
          <legend className="font-heading text-3xl font-bold">Your project</legend>
          <label htmlFor="message" className="mt-6 block">
            What are you building, and what should change when it is done?
          </label>
          <textarea id="message" rows={6} className={FIELD} {...register("message")} {...errorProps("message")} />
          <FieldError id="message-error" message={errors.message?.message} />
        </fieldset>
      </div>

      <div className="mt-8 flex gap-3">
        {step > 0 ? (
          <Button variant="secondary" arrow="left" onClick={() => goTo(step - 1)}>
            Back
          </Button>
        ) : null}
        <Button type="submit" disabled={isSubmitting} busy={isSubmitting && isLast}>
          {isSubmitting && isLast ? "Sending…" : isLast ? "Send my brief" : "Continue"}
        </Button>
      </div>
    </form>
  );
}
