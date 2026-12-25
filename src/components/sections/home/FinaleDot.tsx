"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { usePageTransition } from "@/components/layout/PageTransition";
import { canUse3D, createStage } from "@/lib/three-stage";

/** How many times larger than the full stop the dot grows while it follows the pointer. */
const GROWN = 4;
const BITS = 28;
const HREF = "/contact";

/**
 * The full stop of the closing line as a glossy black sphere. At rest it sits in the place of the 2D dot ([data-finale-dot]).
 * Over the section it grows and follows the pointer; a click anywhere on the section bursts it into pieces and goes to Contact.
 * The whole section is a link underneath the text (data-cursor="Start"), so it works the same without 3D: then the 2D dot stays.
 */
export function FinaleDot() {
  const hostRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<(() => boolean) | null>(null);
  const { navigate } = usePageTransition();

  useEffect(() => {
    const host = hostRef.current;
    const section = host?.closest("section");
    const rest = section?.querySelector<HTMLElement>("[data-finale-dot]");
    if (!host || !section || !rest || !canUse3D()) return;

    let cancelled = false;
    let cleanup = () => {};
    // Built only when the section comes close, like the packs: most visits never pay for it before they get there.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        void build();
      },
      { rootMargin: "600px" },
    );
    near.observe(section);
    const build = async () => {
      const stage = await createStage(host);
      if (cancelled) return stage.dispose();
      const { THREE, scene, size } = stage;

      const black = new THREE.MeshPhysicalMaterial({ color: "#0b0b0b", roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.08, metalness: 0.1 });
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), black);
      scene.add(sphere);
      const bits = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), black, BITS);
      bits.visible = false;
      scene.add(bits);
      const light = new THREE.DirectionalLight("#ffffff", 2);
      light.position.set(-3, 5, 6);
      scene.add(light, new THREE.AmbientLight("#ffffff", 0.4));

      // Positions in pixels inside the canvas, turned into world units when used.
      const toWorld = (x: number, y: number) => [(x - size.width / 2) * size.unit, -(y - size.height / 2) * size.unit] as const;
      const pointer = { x: 0, y: 0, inside: false };
      const onMove = (event: PointerEvent) => {
        const box = host.getBoundingClientRect();
        pointer.x = event.clientX - box.left;
        pointer.y = event.clientY - box.top;
        pointer.inside = event.pointerType === "mouse";
      };
      const onLeave = () => (pointer.inside = false);
      section.addEventListener("pointermove", onMove, { passive: true });
      section.addEventListener("pointerleave", onLeave);

      const at = { x: 0, y: 0, scale: 1 };
      let placed = false;
      let burst: { time: number; speeds: { x: number; y: number; z: number }[] } | null = null;
      const matrix = new THREE.Matrix4();
      burstRef.current = () => {
        if (burst) return false;
        burst = { time: 0, speeds: Array.from({ length: BITS }, () => ({ x: (Math.random() - 0.5) * 14, y: Math.random() * 10 - 2, z: (Math.random() - 0.5) * 8 })) };
        bits.visible = true;
        return true;
      };

      stage.onFrame((seconds) => {
        const box = host.getBoundingClientRect();
        const dot = rest.getBoundingClientRect();
        const restX = dot.left + dot.width / 2 - box.left;
        const restY = dot.top + dot.height / 2 - box.top;
        const radius = (dot.width / 2) * size.unit;
        if (!placed) [at.x, at.y, placed] = [restX, restY, true];
        const following = pointer.inside && !burst;
        const [targetX, targetY] = following ? [pointer.x, pointer.y] : [restX, restY];
        at.x += (targetX - at.x) * (following ? 0.12 : 0.18);
        at.y += (targetY - at.y) * (following ? 0.12 : 0.18);
        at.scale += ((burst ? 0 : following ? GROWN : 1) - at.scale) * (burst ? 0.35 : 0.1);
        const [x, y] = toWorld(at.x, at.y);
        sphere.position.set(x, y, 0);
        sphere.scale.setScalar(radius * Math.max(at.scale, 0.0001));
        sphere.rotation.y += seconds * 0.6;

        if (burst) {
          burst.time += seconds;
          const fade = Math.max(1 - burst.time / 0.9, 0);
          burst.speeds.forEach((speed, index) => {
            const t = burst!.time;
            matrix.makeScale(radius * 0.9 * fade, radius * 0.9 * fade, radius * 0.9 * fade);
            matrix.setPosition(x + speed.x * radius * t, y + (speed.y * t - 9 * t * t) * radius, speed.z * radius * t);
            bits.setMatrixAt(index, matrix);
          });
          bits.instanceMatrix.needsUpdate = true;
        }
      });

      rest.style.opacity = "0";
      cleanup = () => {
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
        rest.style.opacity = "";
        burstRef.current = null;
        stage.dispose();
      };
    };

    return () => {
      cancelled = true;
      near.disconnect();
      cleanup();
    };
  }, []);

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // The burst plays first, then the page changes. Without 3D it goes at once.
    if (burstRef.current?.()) window.setTimeout(() => navigate(HREF), 380);
    else navigate(HREF);
  };

  return (
    <>
      <a href={HREF} onClick={onClick} tabIndex={-1} aria-hidden="true" data-cursor="Start" className="absolute inset-0 z-0" />
      <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3]" />
    </>
  );
}
