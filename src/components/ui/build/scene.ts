/**
 * Cena 3D da hero: o V da Vértice como letra caixa, montado em camadas.
 * Carregado só no navegador (import dinâmico), para não pesar o primeiro carregamento.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

import { STEPS, TOTAL } from "./steps";


type Poly = [number, number][];

/** Lê um path SVG feito só de M / L / Z (como o V da marca) */
function parsePath(d: string): Poly[] {
  const polys: Poly[] = [];
  let cur: Poly = [];
  const re = /([MLZ])\s*([-\d.]+)?\s*([-\d.]+)?/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d))) {
    const c = m[1].toUpperCase();
    if (c === "M") {
      if (cur.length) polys.push(cur);
      cur = [[+m[2], +m[3]]];
    } else if (c === "L") cur.push([+m[2], +m[3]]);
    else {
      if (cur.length) polys.push(cur);
      cur = [];
    }
  }
  if (cur.length) polys.push(cur);
  return polys;
}

const S = 1 / 48; // unidades do SVG → cena
const CX = 100.75;
const CY = 50;
const tx = ([x, y]: [number, number]) => new THREE.Vector2((x - CX) * S, -(y - CY) * S);

function toShape(polys: Poly[]) {
  const shape = new THREE.Shape(polys[0].map(tx));
  for (const h of polys.slice(1)) shape.holes.push(new THREE.Path(h.map(tx)));
  return shape;
}

function inside(p: [number, number], poly: Poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
function edgeDist(p: [number, number], poly: Poly) {
  let d = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, ay] = poly[j], [bx, by] = poly[i];
    const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((p[0] - ax) * dx + (p[1] - ay) * dy) / l));
    d = Math.min(d, Math.hypot(p[0] - ax - t * dx, p[1] - ay - t * dy));
  }
  return d;
}
/** Pontos para os módulos de LED, dentro da letra e longe das bordas */
function ledPoints(polys: Poly[], step: number, margin: number) {
  const pts: [number, number][] = [];
  for (let y = step / 2; y < 100; y += step)
    for (let x = step / 2; x < 202; x += step) {
      const p: [number, number] = [x, y];
      if (!inside(p, polys[0]) || polys.slice(1).some((h) => inside(p, h))) continue;
      if (polys.some((poly) => edgeDist(p, poly) < margin)) continue;
      pts.push(p);
    }
  return pts;
}

const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
const easeBack = (t: number) => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const c = 1.4;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};
const seg = (t: number, a: number, b: number) => (t - a) / (b - a);

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0, "rgba(255,140,40,0.55)");
  r.addColorStop(0.4, "rgba(255,106,0,0.18)");
  r.addColorStop(1, "rgba(255,106,0,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export type BuildScene = {
  /** Desenha o quadro do tempo t (s) da montagem */
  render: (t: number, pointerX: number, pointerY: number) => void;
  resize: (w: number, h: number) => void;
  dispose: () => void;
};

export function createScene(canvas: HTMLCanvasElement, paths: { left: string; right: string }, mobile: boolean): BuildScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 4, 6);
  scene.add(key, new THREE.AmbientLight(0xffffff, 0.15));
  const inner = new THREE.PointLight(0xff7a1a, 0, 6, 1.6);
  inner.position.set(0, 0, 0.9);
  scene.add(inner);

  const root = new THREE.Group();
  scene.add(root);

  const DEPTH = 0.46;
  const parts = [
    { polys: parsePath(paths.left), face: 0xf4f4f2, glow: 0xffffff },
    { polys: parsePath(paths.right), face: 0xff6a00, glow: 0xff4a00 },
  ];

  const mBack = new THREE.MeshStandardMaterial({ color: 0x18191c, metalness: 0.6, roughness: 0.55, transparent: true });
  const mSide = new THREE.MeshStandardMaterial({ color: 0x9a9da4, metalness: 1, roughness: 0.38, envMapIntensity: 0.75, transparent: true, side: THREE.DoubleSide });
  const mNone = new THREE.MeshBasicMaterial({ visible: false });
  const mLine = new THREE.LineBasicMaterial({ color: 0xff6a00, transparent: true, opacity: 0.9 });
  const mLed = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.4 });

  const backs: THREE.Mesh[] = [];
  const sides: THREE.Mesh[] = [];
  const faces: { mesh: THREE.Mesh; mat: THREE.MeshPhysicalMaterial }[] = [];
  const lines: THREE.LineSegments[] = [];
  const leds: { mesh: THREE.Mesh; delay: number }[] = [];
  const ledGeo = new THREE.BoxGeometry(0.13, 0.06, 0.035);

  for (const p of parts) {
    const shape = toShape(p.polys);

    // contorno técnico (desenho em linha)
    const full = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false });
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(full, 20), mLine);
    full.dispose();
    root.add(edges);
    lines.push(edges);

    // fundo
    const back = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: false }), mBack);
    root.add(back);
    backs.push(back);

    // lateral: só as paredes da extrusão (grupo 1)
    const sideGeo = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false });
    const side = new THREE.Mesh(sideGeo, [mNone, mSide]);
    root.add(side);
    sides.push(side);

    // LEDs
    const pts = ledPoints(p.polys, mobile ? 12 : 9.5, 3.2);
    for (const pt of pts) {
      const led = new THREE.Mesh(ledGeo, mLed);
      const v = tx(pt);
      led.position.set(v.x, v.y, 0.05);
      led.rotation.z = Math.PI / 4;
      root.add(led);
      leds.push({ mesh: led, delay: Math.random() * 0.55 });
    }

    // frente em acrílico
    const mat = new THREE.MeshPhysicalMaterial({
      color: p.face,
      emissive: p.glow,
      emissiveIntensity: 0,
      roughness: 0.55,
      metalness: 0,
      envMapIntensity: 0.25,
      toneMapped: false,
      clearcoat: 0.25,
      clearcoatRoughness: 0.3,
      transparent: true,
    });
    const face = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.035, bevelEnabled: false }), mat);
    root.add(face);
    faces.push({ mesh: face, mat });
  }

  // brilho atrás da letra quando acende
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(5.4, 3.6),
    new THREE.MeshBasicMaterial({ map: glowTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }),
  );
  glow.position.z = -0.4;
  root.add(glow);

  const resize = (w: number, h: number) => {
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // enquadra a letra (≈ 4,2 × 2,1 unidades) com folga
    const fit = Math.max(2.6 / (2 * Math.tan((camera.fov * Math.PI) / 360)), 5.0 / camera.aspect / (2 * Math.tan((camera.fov * Math.PI) / 360)));
    camera.position.set(0, 0, fit * 1.12);
    camera.updateProjectionMatrix();
  };

  const render = (t: number, px: number, py: number) => {
    const T = STEPS.map((s) => s.at);

    // 01 desenho técnico: linhas aparecem e somem quando as peças entram
    const draw = ease(seg(t, 0, 1.1));
    for (const l of lines) {
      const n = l.geometry.getAttribute("position").count;
      l.geometry.setDrawRange(0, Math.floor(n * draw));
    }
    mLine.opacity = 0.9 * (1 - 0.75 * ease(seg(t, T[4], T[5] + 0.4)));

    // 02 fundo: chega de trás
    const kb = easeBack(seg(t, T[1], T[1] + 0.8));
    for (const b of backs) {
      b.position.z = -2.6 * (1 - kb);
      b.visible = t > T[1];
    }
    mBack.opacity = ease(seg(t, T[1], T[1] + 0.4));

    // 03 lateral: a chapa sobe a partir do fundo
    const ks = ease(seg(t, T[2], T[2] + 0.9));
    for (const s of sides) {
      s.scale.z = Math.max(0.001, ks);
      s.visible = t > T[2];
    }
    mSide.opacity = ease(seg(t, T[2], T[2] + 0.3));

    // 04 LEDs: entram um a um
    for (const l of leds) {
      const k = easeBack(seg(t, T[3] + l.delay, T[3] + l.delay + 0.35));
      l.mesh.visible = k > 0.001;
      l.mesh.scale.setScalar(Math.max(0.001, k));
    }

    // 05 frente: desce de cima e encaixa
    const kf = ease(seg(t, T[4], T[4] + 0.85));
    for (const f of faces) {
      f.mesh.position.z = DEPTH + 2.4 * (1 - kf);
      f.mesh.visible = t > T[4];
      f.mat.opacity = 0.35 + 0.62 * kf;
    }

    // 06 ligado
    const on = ease(seg(t, T[5], T[5] + 0.7));
    const flick = t > T[5] && t < T[5] + 0.35 ? (Math.sin(t * 90) > 0 ? 1 : 0.35) : 1;
    mLed.emissiveIntensity = 2.2 * Math.max(ease(seg(t, T[3] + 0.6, T[3] + 1.1)) * 0.35, on) * flick;
    faces[0].mat.emissiveIntensity = 0.4 * on * flick;
    faces[1].mat.emissiveIntensity = 0.3 * on * flick;
    inner.intensity = 6 * on * flick;
    (glow.material as THREE.MeshBasicMaterial).opacity = 0.85 * on * flick;

    // câmera: começa de frente e gira para mostrar a profundidade
    const turn = ease(seg(t, 0.6, T[5]));
    const idle = t > TOTAL ? Math.sin((t - TOTAL) * 0.45) * 0.08 : 0;
    root.rotation.y = -0.15 - 0.42 * turn + idle + px * 0.18;
    root.rotation.x = 0.06 + 0.12 * turn - py * 0.1;
    root.position.y = Math.sin(t * 0.8) * 0.03;

    renderer.render(scene, camera);
  };

  const dispose = () => {
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
    });
    [mBack, mSide, mNone, mLine, mLed, ...faces.map((f) => f.mat)].forEach((m) => m.dispose());
    env.dispose();
    pmrem.dispose();
    renderer.dispose();
  };

  return { render, resize, dispose };
}
