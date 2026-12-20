"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState, type InputHTMLAttributes, type ReactNode, type Ref } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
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
    <label className="cursor-pointer" data-cursor="link">
      <input ref={ref} {...input} className="peer sr-only" />
      <span className="inline-flex min-h-11 items-center rounded-pill border border-charcoal px-5 py-2 font-semibold transition-colors duration-fast hover:border-brand-white peer-checked:border-brand-lime peer-checked:bg-brand-lime peer-checked:text-brand-black peer-focus-visible:outline-3 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-brand-lime">
        {children}
      </span>
    </label>
  );
}

const LINK = "inline-flex min-h-12 items-center rounded-pill px-6 font-bold no-underline";
const whatsappLink = (message: string) => `${site.whatsapp}?text=${encodeURIComponent(message)}`;

/** With `sent` the studio already has the brief. Otherwise the visitor sends it with one tap. */
function Success({ message, sent, name }: { message: string; sent: boolean; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      ref.current?.focus({ preventScroll: true });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from("[data-circle]", { scale: 0, transformOrigin: "center", duration: 0.6, ease: "back.out(1.6)" });
      gsap.fromTo("[data-check]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, delay: 0.35, ease: "brand" });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} tabIndex={-1} role="status" className="outline-none">
      <svg viewBox="0 0 96 96" aria-hidden="true" className="size-24">
        <circle data-circle cx="48" cy="48" r="48" fill="var(--brand-lime)" />
        <path
          data-check
          d="M28 50l14 14 28-30"
          pathLength="1"
          strokeDasharray="1"
          fill="none"
          stroke="var(--brand-black)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <h3 className="mt-8 break-words">{sent ? `Thank you, ${name}.` : "One last tap."}</h3>
      <p className="mt-3 max-w-[44ch] text-brand-white/80">
        {sent
          ? "Your brief is with us. We usually reply within 24 hours. Want to talk sooner? Your message is ready in WhatsApp."
          : "Your brief is written. Open WhatsApp and press send there, and it reaches us. Prefer email? That works too."}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" data-cursor="link" className={`${LINK} bg-brand-lime text-brand-black hover:bg-brand-lime-hover`}>
          {sent ? "Chat on WhatsApp" : "Send on WhatsApp"}
        </a>
        {sent ? null : (
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("New project brief")}&body=${encodeURIComponent(message)}`}
            data-cursor="link"
            className={`${LINK} border border-brand-white hover:bg-surface`}
          >
            Send by email
          </a>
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
      <div aria-hidden="true" className="mb-10 mt-3 h-1 overflow-hidden rounded-full bg-border">
        <div
          className="h-full origin-left bg-brand-lime transition-transform duration-500 ease-brand"
          style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }}
        />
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
          <Button variant="secondary" onClick={() => goTo(step - 1)}>
            Back
          </Button>
        ) : null}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && isLast ? "Sending…" : isLast ? "Send my brief" : "Continue"}
        </Button>
      </div>
    </form>
  );
}
