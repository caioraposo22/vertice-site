/** Utilidades compartilhadas pelas demonstrações 3D */
import * as THREE from "three";

export type Poly = [number, number][];

/** Lê um path SVG feito só de M / L / Z (como o V da marca) */
export function parsePath(d: string): Poly[] {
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

/** Centro do V da marca (viewBox 201,49 × 100) */
export const V_CX = 100.75;
export const V_CY = 50;

/** Converte um ponto do SVG do V para a cena, com escala e deslocamento */
export const vPoint = (s: number, ox = 0, oy = 0) => ([x, y]: [number, number]) =>
  new THREE.Vector2((x - V_CX) * s + ox, -(y - V_CY) * s + oy);

export function vShape(polys: Poly[], s: number, ox = 0, oy = 0) {
  const f = vPoint(s, ox, oy);
  const shape = new THREE.Shape(polys[0].map(f));
  for (const h of polys.slice(1)) shape.holes.push(new THREE.Path(h.map(f)));
  return shape;
}

export function inside(p: [number, number], poly: Poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
export function edgeDist(p: [number, number], poly: Poly) {
  let d = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, ay] = poly[j], [bx, by] = poly[i];
    const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((p[0] - ax) * dx + (p[1] - ay) * dy) / l));
    d = Math.min(d, Math.hypot(p[0] - ax - t * dx, p[1] - ay - t * dy));
  }
  return d;
}

export const clamp01 = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t);
export const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
export const easeInOut = (t: number) => {
  t = clamp01(t);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
export const easeBack = (t: number) => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const c = 1.4;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};
export const seg = (t: number, a: number, b: number) => (t - a) / (b - a);

export function canvasTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, srgb = true) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function glowTexture() {
  return canvasTexture(256, 256, (g) => {
    const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    r.addColorStop(0, "rgba(255,140,40,0.55)");
    r.addColorStop(0.4, "rgba(255,106,0,0.18)");
    r.addColorStop(1, "rgba(255,106,0,0)");
    g.fillStyle = r;
    g.fillRect(0, 0, 256, 256);
  });
}

/** Cada demonstração devolve o próprio grupo, o enquadramento e a função que desenha o tempo t */
export type Demo = {
  group: THREE.Object3D;
  /** largura × altura a enquadrar, alvo da câmera, elevação (rad) */
  frame: { w: number; h: number; target: THREE.Vector3; elev: number; margin?: number };
  update: (t: number, px: number, py: number) => void;
  materials: THREE.Material[];
};
