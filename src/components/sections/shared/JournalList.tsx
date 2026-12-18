"use client";

import { useRef, useState } from "react";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { ContentImage } from "@/components/ui/ContentImage";
import { Tag } from "@/components/ui/Tag";
import type { JournalPost } from "@/content/types";
import { gsap, useGSAP } from "@/lib/gsap";

interface JournalListProps {
  posts: JournalPost[];
  headingLevel?: "h2" | "h3";
}

/** Article rows. On fine pointers a cover image follows the cursor and crossfades between rows. */
export function JournalList({ posts, headingLevel: Heading = "h3" }: JournalListProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const followRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const follow = followRef.current;
      if (!root || !follow) return;
      const mm = gsap.matchMedia();
      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(follow, { xPercent: -50, yPercent: -50 });
        const moveX = gsap.quickTo(follow, "x", { duration: 0.6, ease: "power3" });
        const moveY = gsap.quickTo(follow, "y", { duration: 0.6, ease: "power3" });
        const turn = gsap.quickTo(follow, "rotation", { duration: 0.6, ease: "power3" });
        const onMove = (event: PointerEvent) => {
          moveX(event.clientX);
          moveY(event.clientY);
          turn(gsap.utils.clamp(-10, 10, event.movementX * 0.6));
        };
        // Start at the cursor instead of flying in from the corner.
        const onEnter = (event: PointerEvent) => {
          moveX(event.clientX, event.clientX);
          moveY(event.clientY, event.clientY);
        };
        root.addEventListener("pointermove", onMove);
        root.addEventListener("pointerenter", onEnter);
        return () => {
          root.removeEventListener("pointermove", onMove);
          root.removeEventListener("pointerenter", onEnter);
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} onPointerLeave={() => setActive(null)}>
      <ul className="border-t border-border">
        {posts.map((post) => (
          <li key={post.slug} className="border-b border-border">
            <TransitionLink
              href={`/journal/${post.slug}`}
              data-cursor="link"
              onPointerEnter={() => setActive(post.slug)}
              className="group flex items-center gap-4 py-6 no-underline md:gap-8 md:py-8"
            >
              <span className="relative min-w-0 flex-1 transition-[translate] duration-normal ease-brand group-hover:translate-x-3">
                <span
                  aria-hidden="true"
                  className="absolute -left-4 top-[0.9em] size-2 rounded-full bg-brand-lime opacity-0 transition-opacity duration-normal group-hover:opacity-100"
                />
                <Heading className="text-[clamp(22px,2.4vw,32px)] tracking-[-0.02em]">{post.title}</Heading>
              </span>
              <span className="hidden w-28 sm:block">
                <Tag>{post.category}</Tag>
              </span>
              <span className="w-12 text-right tabular-nums text-muted">{post.year}</span>
              <span className="relative hidden h-12 w-16 shrink-0 overflow-hidden rounded-sm [@media(pointer:coarse)]:block">
                <ContentImage src={post.cover.src} alt="" sizes="64px" />
              </span>
            </TransitionLink>
          </li>
        ))}
      </ul>
      <div
        ref={followRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 hidden h-[220px] w-[320px] [@media(pointer:fine)]:motion-safe:block"
      >
        {posts.map((post) => (
          <div
            key={post.slug}
            className={`absolute inset-0 overflow-hidden rounded-lg transition-[opacity,scale] duration-normal ease-brand ${
              active === post.slug ? "scale-100 opacity-100" : "scale-90 opacity-0"
            }`}
          >
            <ContentImage src={post.cover.src} alt="" sizes="320px" />
          </div>
        ))}
      </div>
    </div>
  );
}
