/**
 * Cena 3D da hero: quatro demonstrações (letra caixa, vaso, medalha e chaveiro).
 * Carregado só no navegador (import dinâmico), para não pesar o primeiro carregamento.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { ModeId } from "./steps";
import type { Demo } from "./geo";
import { buildLetra } from "./letra";
import { buildPrints } from "./print";

export type BuildScene = {
  setMode: (m: ModeId) => void;
  /** Desenha o quadro do tempo t (s) da demonstração atual */
  render: (t: number, pointerX: number, pointerY: number) => void;
  resize: (w: number, h: number) => void;
  dispose: () => void;
};

export function createScene(canvas: HTMLCanvasElement, paths: { left: string; right: string }, mobile: boolean): BuildScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 4, 6);
  scene.add(key, new THREE.AmbientLight(0xffffff, 0.15));

  const demos: Record<ModeId, Demo> = { letra: buildLetra(paths, mobile), ...buildPrints(paths) };
  for (const d of Object.values(demos)) {
    d.group.visible = false;
    scene.add(d.group);
  }
  let mode: ModeId = "letra";
  demos[mode].group.visible = true;

  const setMode = (m: ModeId) => {
    demos[mode].group.visible = false;
    mode = m;
    demos[mode].group.visible = true;
  };

  let aspect = 1;
  const resize = (w: number, h: number) => {
    renderer.setSize(w, h, false);
    aspect = w / h;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  };

  const tanHalf = Math.tan((camera.fov * Math.PI) / 360);
  const render = (t: number, px: number, py: number) => {
    const d = demos[mode];
    d.update(t, px, py);
    const f = d.frame;
    const dist = Math.max(f.h / (2 * tanHalf), f.w / (2 * tanHalf * aspect)) * (f.margin ?? 1.1);
    camera.position.set(f.target.x, f.target.y + Math.sin(f.elev) * dist, f.target.z + Math.cos(f.elev) * dist);
    camera.lookAt(f.target);
    renderer.render(scene, camera);
  };

  const dispose = () => {
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
    });
    for (const d of Object.values(demos)) d.materials.forEach((m) => {
      const s = m as THREE.MeshStandardMaterial;
      s.map?.dispose();
      s.bumpMap?.dispose();
      m.dispose();
    });
    env.dispose();
    pmrem.dispose();
    renderer.dispose();
  };

  return { setMode, render, resize, dispose };
}
