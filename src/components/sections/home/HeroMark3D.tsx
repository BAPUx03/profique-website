"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { MARK } from "@/lib/mark";
import { canUse3D, createStage } from "@/lib/three-stage";

/** The hand-drawn ring of the studio icon (PfIcon), in its own units. */
const RING =
  "M38 1196C-20 830 60 545 205 385C350 195 570 108 792 108C1090 108 1380 285 1560 577C1600 860 1535 1090 1385 1270C1250 1430 1070 1497 868 1497C630 1497 430 1395 300 1200C185 1030 145 830 161 610";
/** The mark is about 148 units wide; depth and bevel in the same units. */
const MARK_WIDTH = 148;

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
const ease = (amount: number) => 1 - (1 - amount) ** 3;
const band = (value: number, from: number, to: number) => Math.min(Math.max((value - from) / (to - from), 0), 1);

/**
 * The pF mark as a solid lime object in the hero, with the hand-drawn ring turning around it.
 * It takes the place of the 2D mark ([data-hero-mark]), turns towards the pointer and spins when the thrown dot hits it.
 * Scrolling brings it to the middle and flies the camera through the counter of the p, into the manifesto, which shows through the hole.
 * The canvas is fixed over the page until then, above the manifesto and below the hero's text. Without 3D the 2D mark simply stays.
 */
export function HeroMark3D() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const hero = host?.closest("section");
    const anchor = hero?.querySelector<HTMLElement>("[data-hero-mark]");
    const next = hero?.nextElementSibling as HTMLElement | null;
    if (!host || !hero || !anchor || !next || !canUse3D()) return;

    let cancelled = false;
    let cleanup = () => {};
    // Built once the browser is idle after the first paint, so the 3D never delays the page answering a tap.
    const idle = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 300));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const waiting = idle(() => void build(), { timeout: 2500 });
    const build = async () => {
      const { SVGLoader } = await import("three/examples/jsm/loaders/SVGLoader.js");
      // Satin lime needs no room to reflect: plain lights look the same and the hero starts much sooner.
      const stage = await createStage(host, { room: false });
      if (cancelled) return stage.dispose();
      const { THREE, scene, camera, size } = stage;

      // The mark: extruded from its outline, centred, one unit wide.
      const svg = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${MARK}"/></svg>`);
      const shapes = svg.paths.flatMap((path) => SVGLoader.createShapes(path));
      const geometry = new THREE.ExtrudeGeometry(shapes, { depth: 22, bevelEnabled: true, bevelThickness: 5, bevelSize: 3, bevelSegments: 6, curveSegments: 18 });
      geometry.center();
      // SVG y runs down, so the mark is flipped upright.
      geometry.scale(1 / MARK_WIDTH, -1 / MARK_WIDTH, 1 / MARK_WIDTH);
      // Kept close to the brand lime: a satin surface, a weak room and a little of its own glow, so the faces read #d7ff00
      // and the bevels give the depth.
      const lime = new THREE.MeshStandardMaterial({ color: "#d7ff00", roughness: 0.55, emissive: "#d7ff00", emissiveIntensity: 0.5 });
      const mark = new THREE.Mesh(geometry, lime);

      // Where the counter of the p sits, so the camera can fly through it.
      geometry.computeBoundingBox();
      const box = geometry.boundingBox!;
      const hole = shapes.flatMap((shape) => shape.holes)[0];
      const holePoints = hole?.getPoints(32) ?? [];
      const raw = new THREE.Box2().setFromPoints(shapes.flatMap((shape) => shape.getPoints(8)));
      const rawCentre = raw.getCenter(new THREE.Vector2());
      const holeCentre = holePoints.length
        ? holePoints.reduce((sum, point) => sum.add(point), new THREE.Vector2()).divideScalar(holePoints.length).sub(rawCentre).multiply(new THREE.Vector2(1 / MARK_WIDTH, -1 / MARK_WIDTH))
        : new THREE.Vector2(box.min.x * 0.5, 0);

      // The ring: the hand-drawn line of the icon as a thin white tube, tilted around the mark.
      const ringPath = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${RING}"/></svg>`).paths[0].subPaths[0];
      const ringPoints = ringPath.getPoints(160);
      const ringBox = new THREE.Box2().setFromPoints(ringPoints);
      const ringCentre = ringBox.getCenter(new THREE.Vector2());
      const ringScale = 1.25 / (ringBox.max.x - ringBox.min.x);
      const curve = new THREE.CatmullRomCurve3(
        ringPoints.map((point, index) => new THREE.Vector3((point.x - ringCentre.x) * ringScale, -(point.y - ringCentre.y) * ringScale, Math.sin(index / 14) * 0.03)),
      );
      const ringMaterial = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.45, emissive: "#ffffff", emissiveIntensity: 0.55, transparent: true });
      const ring = new THREE.Mesh(new THREE.TubeGeometry(curve, 320, 0.012, 10, false), ringMaterial);
      ring.rotation.set(1.15, 0.2, 0);

      const group = new THREE.Group();
      group.add(mark, ring);
      scene.add(group);

      const key = new THREE.DirectionalLight("#ffffff", 0.9);
      key.position.set(3, 4, 6);
      const rim = new THREE.DirectionalLight("#ffffff", 0.45);
      rim.position.set(-4, -2, 3);
      scene.add(key, rim, new THREE.AmbientLight("#ffffff", 0.5));

      // Where the 2D mark stands, in world units: the 3D mark starts there.
      const home = { x: 0, y: 0, scale: 1 };
      const measure = () => {
        const rect = anchor.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        home.x = (rect.left + rect.width / 2 - size.width / 2) * size.unit;
        home.y = -(top + rect.height / 2 - size.height / 2) * size.unit;
        home.scale = Math.min(rect.width, rect.height * 1.25) * 0.62 * size.unit;
      };
      stage.onResize(measure);
      measure();

      // Scroll: 0 at the top of the page, 1 when the manifesto reaches the top of the screen.
      const trigger = ScrollTrigger.create({ trigger: hero, start: "top top", endTrigger: next, end: "top top", onRefresh: measure });

      const pointer = { x: 0, y: 0 };
      const onPointer = (event: PointerEvent) => {
        pointer.x = event.clientX / window.innerWidth - 0.5;
        pointer.y = event.clientY / window.innerHeight - 0.5;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      // The thrown dot: when it flies through the mark fast enough, the mark spins in the direction it was going.
      const dot = hero.querySelector<HTMLElement>("[data-hero-dot]");
      let lastDot: DOMRect | null = null;
      let spin = 0;
      const vector = new THREE.Vector3();

      let time = 0;
      stage.onFrame((seconds) => {
        time += seconds;
        const progress = trigger.progress;
        const settle = ease(band(progress, 0, 0.55));
        const dive = band(progress, 0.55, 1);

        // To the middle of the screen, facing the camera, a little larger.
        group.position.set(mix(home.x, 0, settle), mix(home.y, 0, settle) + Math.sin(time * 1.3) * 0.04 * (1 - settle), 0);
        group.scale.setScalar(mix(home.scale, Math.min(size.height * size.unit * 0.42, size.width * size.unit * 0.5), settle));
        spin *= 0.96;
        mark.rotation.y += (pointer.x * 0.7 * (1 - settle) + spin - mark.rotation.y) * 0.08;
        mark.rotation.x += (pointer.y * 0.45 * (1 - settle) - mark.rotation.x) * 0.08;
        ring.rotation.z += seconds * 0.25;
        ringMaterial.opacity = 1 - band(progress, 0.35, 0.6);

        // Through the counter of the p: the camera lines up with the hole and goes past the mark.
        const target = vector.set(holeCentre.x, holeCentre.y, 0).multiplyScalar(group.scale.x).add(group.position);
        const reach = ease(dive) ** 1.6;
        camera.position.set(mix(0, target.x, ease(band(dive, 0, 0.5))), mix(0, target.y, ease(band(dive, 0, 0.5))), mix(10, -1, reach));
        camera.lookAt(camera.position.x, camera.position.y, camera.position.z - 1);

        if (dot && progress < 0.2) {
          const rect = dot.getBoundingClientRect();
          if (lastDot) {
            const speed = rect.left - lastDot.left;
            vector.copy(group.position).project(camera);
            const centreX = (vector.x * 0.5 + 0.5) * size.width;
            const centreY = (-vector.y * 0.5 + 0.5) * size.height;
            const reachPx = (group.scale.x / size.unit) * 0.45;
            if (Math.abs(speed) > 6 && Math.hypot(rect.left - centreX, rect.top - centreY) < reachPx) spin += speed * 0.012;
          }
          lastDot = rect;
        }
      });

      // The 3D mark is in place: the 2D one steps back.
      anchor.style.transition = "opacity 600ms";
      anchor.style.opacity = "0";
      host.style.opacity = "1";
      // Past the manifesto the canvas is not needed, so it leaves the page and its loop stops (the stage only draws what is on screen).
      const visibility = ScrollTrigger.create({
        trigger: next,
        start: "top top",
        end: "max",
        onToggle: (self) => (host.style.display = self.isActive ? "none" : ""),
      });
      if (visibility.isActive) host.style.display = "none";

      cleanup = () => {
        trigger.kill();
        visibility.kill();
        window.removeEventListener("pointermove", onPointer);
        anchor.style.opacity = "";
        stage.dispose();
      };
    };

    return () => {
      cancelled = true;
      cancelIdle(waiting);
      cleanup();
    };
  }, []);

  return <div ref={hostRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] opacity-0 transition-opacity duration-700" />;
}
