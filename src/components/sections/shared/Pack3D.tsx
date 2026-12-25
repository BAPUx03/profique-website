"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { canUse3D, createStage } from "@/lib/three-stage";

interface Pack3DProps {
  /**
   * "tub": the flat label wrapped round a tub that turns all the way round.
   * "pouch": the front of the pack on a gently puffed pouch. There is no artwork of the back, so it tilts but never shows one.
   */
  kind: "tub" | "pouch";
  /** The flat label (tub) or the front of the pack on a transparent background (pouch). */
  src: string;
  width: number;
  height: number;
  /** Shown until 3D is ready, and instead of it where 3D is not used. */
  fallback: ReactNode;
  label: string;
  className?: string;
}

/** Where the front of the Pick & Bite label sits, as a share of its width (same as TurningTub). */
const FRONT = 0.385;
const POUCH_TURN = 0.9;

/**
 * A pack you can pick up. Drag to turn it, pinch to bring it closer on a phone; it also turns a little as the page scrolls,
 * and rests on a slow turn (tub) or a sway (pouch). Only the real artwork is used. Three.js loads when the pack is near.
 */
export function Pack3D({ kind, src, width, height, fallback, label, className = "" }: Pack3DProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const host = hostRef.current;
    if (!root || !host || !canUse3D()) return;

    let cancelled = false;
    let cleanup = () => {};
    // Waits until the pack is close to the screen, so pages with several packs only build what is seen.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        void build();
      },
      { rootMargin: "400px" },
    );
    near.observe(root);

    const build = async () => {
      const stage = await createStage(host);
      if (cancelled) return stage.dispose();
      const { THREE, scene, camera, size } = stage;
      const texture = await new THREE.TextureLoader().loadAsync(src);
      if (cancelled) return stage.dispose();
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;

      const pack = new THREE.Group();
      scene.add(pack);
      // One unit of height for either kind, so both fit the frame the same way.
      let norm = 1;
      if (kind === "tub") {
        // The label is as long as the tub is round, so its height follows from its proportions.
        const radius = 1;
        const tall = (height / width) * 2 * Math.PI * radius;
        texture.wrapS = THREE.RepeatWrapping;
        texture.offset.x = FRONT - 0.25;
        const body = new THREE.Mesh(
          new THREE.CylinderGeometry(radius, radius * 0.97, tall, 128, 1, true),
          new THREE.MeshStandardMaterial({ map: texture, roughness: 0.42, side: THREE.DoubleSide }),
        );
        const lid = new THREE.MeshStandardMaterial({ color: "#f3ede2", roughness: 0.5 });
        const top = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.03, radius * 1.03, tall * 0.08, 128), lid);
        top.position.y = tall / 2 + tall * 0.04;
        const bottom = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.97, 96), lid);
        bottom.rotation.x = Math.PI / 2;
        bottom.position.y = -tall / 2;
        pack.add(body, top, bottom);
        norm = 1 / (tall * 1.1);
      } else {
        // A pillow: flat at the seams, fullest in the middle.
        const aspect = width / height;
        const geometry = new THREE.PlaneGeometry(aspect, 1, 48, 64);
        const position = geometry.attributes.position;
        for (let index = 0; index < position.count; index++) {
          const u = position.getX(index) / aspect + 0.5;
          const v = position.getY(index) + 0.5;
          const puff = Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 2)) * Math.sqrt(Math.max(0, 1 - (2 * v - 1) ** 6));
          position.setZ(index, puff * 0.09);
        }
        geometry.computeVertexNormals();
        const front = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ map: texture, alphaTest: 0.5, roughness: 0.35, metalness: 0.05 }));
        // The back is the same shape in shadow: there is no artwork for it, so it is never turned to face you.
        const back = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: "#111111", alphaMap: texture, alphaTest: 0.5, roughness: 0.6 }));
        back.rotation.y = Math.PI;
        pack.add(front, back);
      }

      const light = new THREE.DirectionalLight("#ffffff", 1.4);
      light.position.set(-2.5, 3, 5);
      scene.add(light, new THREE.AmbientLight("#ffffff", 0.7));
      scene.environmentIntensity = 0.6;
      camera.position.set(0, 0, 10);
      let base = 1;
      const fit = () => {
        // The pack fills about three quarters of the shorter side.
        base = Math.min(size.width, size.height) * size.unit * 0.78;
      };
      stage.onResize(fit);
      fit();

      // Turning by hand, with a little throw when let go. Two fingers bring it closer.
      const turn = { angle: 0, speed: 0, zoom: 1 };
      const pointers = new Map<number, { x: number; y: number }>();
      let pinch = 0;
      const onDown = (event: PointerEvent) => {
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
        host.setPointerCapture(event.pointerId);
        host.dataset.held = "";
      };
      const onMove = (event: PointerEvent) => {
        const last = pointers.get(event.pointerId);
        if (!last) return;
        if (pointers.size === 2) {
          const [a, b] = [...pointers.values()];
          const other = a === last ? b : a;
          const distance = Math.hypot(event.clientX - other.x, event.clientY - other.y);
          if (pinch) turn.zoom = Math.min(Math.max(turn.zoom * (distance / pinch), 0.8), 1.7);
          pinch = distance;
        } else {
          const step = ((event.clientX - last.x) / size.width) * Math.PI * 1.6;
          turn.angle += step;
          turn.speed = step;
        }
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      };
      const onUp = (event: PointerEvent) => {
        pointers.delete(event.pointerId);
        pinch = 0;
        if (pointers.size === 0) delete host.dataset.held;
      };
      host.addEventListener("pointerdown", onDown);
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerup", onUp);
      host.addEventListener("pointercancel", onUp);

      const scroll = ScrollTrigger.create({ trigger: root, start: "top bottom", end: "bottom top" });
      let time = 0;
      stage.onFrame((seconds) => {
        time += seconds;
        if (pointers.size === 0) {
          turn.angle += turn.speed;
          turn.speed *= 0.94;
          if (kind === "tub") turn.angle += seconds * 0.35;
        }
        const scrolled = (scroll.progress - 0.5) * (kind === "tub" ? Math.PI : 0.8);
        if (kind === "pouch") {
          // Springs back towards the front, so the missing back is never shown.
          if (pointers.size === 0) turn.angle *= 0.92;
          turn.angle = Math.min(Math.max(turn.angle, -POUCH_TURN), POUCH_TURN);
          pack.rotation.y = Math.min(Math.max(turn.angle + scrolled + Math.sin(time * 0.8) * 0.12, -POUCH_TURN), POUCH_TURN);
          pack.rotation.x = Math.sin(time * 0.6) * 0.05;
        } else {
          pack.rotation.y = turn.angle + scrolled;
          pack.rotation.x = 0.12;
        }
        pack.scale.setScalar(base * turn.zoom * norm);
        pack.position.y = Math.sin(time * 1.1) * 0.03;
      });

      root.dataset.ready = "";
      cleanup = () => {
        scroll.kill();
        host.removeEventListener("pointerdown", onDown);
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("pointerup", onUp);
        host.removeEventListener("pointercancel", onUp);
        delete root.dataset.ready;
        texture.dispose();
        stage.dispose();
      };
    };

    return () => {
      cancelled = true;
      near.disconnect();
      cleanup();
    };
  }, [kind, src, width, height]);

  return (
    <div ref={rootRef} role="img" aria-label={label} className={`pf-pack relative ${className}`}>
      <div className="pf-pack-fallback absolute inset-0">{fallback}</div>
      <div ref={hostRef} data-cursor="Drag" className="pf-pack-canvas absolute inset-0 cursor-grab touch-pan-y" />
    </div>
  );
}
