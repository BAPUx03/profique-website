import type * as Three from "three";

/**
 * Whether this visitor gets the 3D pieces. Everyone else keeps the 2D version, which is also what shows until 3D has loaded.
 * Not with reduced motion, with data saver on, on phones that report little memory, without WebGL 2,
 * or where WebGL runs in software (no graphics chip).
 */
export function canUse3D(): boolean {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData || (nav.deviceMemory !== undefined && nav.deviceMemory < 4)) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) return false;
    // Without a graphics chip the browser draws WebGL in software, slowly: those visitors are better off with 2D.
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    return !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

export interface Stage {
  THREE: typeof Three;
  scene: Three.Scene;
  camera: Three.PerspectiveCamera;
  canvas: HTMLCanvasElement;
  /** Width and height of the canvas in CSS pixels, and world units per pixel at z = 0. */
  size: { width: number; height: number; unit: number };
  /** Called every frame while the canvas is on screen and the tab is visible, with seconds since the last frame. */
  onFrame: (callback: (seconds: number) => void) => void;
  /** Called whenever the canvas changes size. */
  onResize: (callback: () => void) => void;
  dispose: () => void;
}

/**
 * A transparent WebGL canvas filling `host`, lit by a soft studio room (unless `room` is false), with a camera 10 units away.
 * Three.js is loaded only here, the first time a 3D piece is needed, so it never weighs on the first paint.
 * Rendering stops while the canvas is off screen or the tab is hidden. Pixel density is capped at 2 (1.5 on phones).
 */
export async function createStage(host: HTMLElement, { room = true }: { room?: boolean } = {}): Promise<Stage> {
  const THREE = await import("three");

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, matchMedia("(pointer: coarse)").matches ? 1.5 : 2));
  // No tone mapping: brand colours stay exactly brand colours (filmic and neutral curves both wash the lime out).
  const canvas = renderer.domElement;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  // The soft studio room gives glossy things something to reflect. Building it is the costliest part of a stage
  // (its shaders compile on the main thread), so satin pieces that look the same with plain lights skip it.
  if (room) {
    const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
    const environment = new THREE.PMREMGenerator(renderer);
    scene.environment = environment.fromScene(new RoomEnvironment()).texture;
    environment.dispose();
  }

  const camera = new THREE.PerspectiveCamera(35, 1, 0.05, 100);
  camera.position.set(0, 0, 10);

  const size = { width: 1, height: 1, unit: 1 };
  const resizers: (() => void)[] = [];
  const resize = () => {
    size.width = Math.max(host.clientWidth, 1);
    size.height = Math.max(host.clientHeight, 1);
    // Height of the view at z = 0, divided by its height in pixels.
    size.unit = (2 * 10 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / size.height;
    renderer.setSize(size.width, size.height, false);
    camera.aspect = size.width / size.height;
    camera.updateProjectionMatrix();
    resizers.forEach((callback) => callback());
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);

  const frames: ((seconds: number) => void)[] = [];
  let seen = false;
  let last = 0;
  let frame = 0;
  const loop = (now: number) => {
    const seconds = Math.min((now - last) / 1000, 0.05);
    last = now;
    frames.forEach((callback) => callback(seconds));
    renderer.render(scene, camera);
    frame = requestAnimationFrame(loop);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (seen && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }
  };
  const viewObserver = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    update();
  });
  viewObserver.observe(host);
  document.addEventListener("visibilitychange", update);

  return {
    THREE,
    scene,
    camera,
    canvas,
    size,
    onFrame: (callback) => frames.push(callback),
    onResize: (callback) => resizers.push(callback),
    dispose: () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener("visibilitychange", update);
      scene.traverse((object) => {
        const mesh = object as Three.Mesh;
        mesh.geometry?.dispose();
        const material = mesh.material as Three.Material | Three.Material[] | undefined;
        (Array.isArray(material) ? material : material ? [material] : []).forEach((item) => item.dispose());
      });
      scene.environment?.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
