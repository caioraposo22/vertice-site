/** Demonstrações de impressão 3D: vaso, medalha e chaveiro, camada por camada */
import * as THREE from "three";
import { modeById, type ModeId } from "./steps";
import { type Demo, parsePath, vShape, ease, easeBack, easeInOut, seg, canvasTexture, clamp01 } from "./geo";

/* ---------- impressora (mesa + bico) ---------- */
function buildPrinter() {
  const group = new THREE.Group();
  const grid = canvasTexture(512, 512, (g) => {
    g.fillStyle = "#141416";
    g.fillRect(0, 0, 512, 512);
    g.strokeStyle = "rgba(255,255,255,0.07)";
    g.lineWidth = 2;
    for (let i = 0; i <= 512; i += 32) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke();
    }
    g.strokeStyle = "rgba(255,106,0,0.55)";
    g.lineWidth = 4;
    g.strokeRect(10, 10, 492, 492);
  });
  const mBed = new THREE.MeshStandardMaterial({ map: grid, roughness: 0.8, metalness: 0.2 });
  const mBedSide = new THREE.MeshStandardMaterial({ color: 0x0e0e10, roughness: 0.6, metalness: 0.5 });
  const bed = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 3.2), [mBedSide, mBedSide, mBed, mBedSide, mBedSide, mBedSide]);
  bed.position.y = -0.04;
  group.add(bed);

  const mBody = new THREE.MeshStandardMaterial({ color: 0x26272b, roughness: 0.5, metalness: 0.4 });
  const mSteel = new THREE.MeshStandardMaterial({ color: 0xc9ccd2, roughness: 0.3, metalness: 1 });
  const mBrass = new THREE.MeshStandardMaterial({ color: 0xd2a24c, roughness: 0.35, metalness: 1 });
  const mOrange = new THREE.MeshStandardMaterial({ color: 0xff6a00, roughness: 0.5, toneMapped: false });
  const mGlow = new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0, toneMapped: false });

  const head = new THREE.Group();
  const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.26, 0.32), mBody);
  carriage.position.y = 0.42;
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.035, 0.33), mOrange);
  stripe.position.y = 0.36;
  const heater = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.18), mSteel);
  heater.position.y = 0.2;
  const nozzle = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.13, 20), mBrass);
  nozzle.rotation.x = Math.PI;
  nozzle.position.y = 0.075;
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), mGlow);
  head.add(carriage, stripe, heater, nozzle, tip);
  group.add(head);

  const rail = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.05, 0.06), mSteel);
  group.add(rail);

  const place = (x: number, y: number, z: number, hot: number) => {
    head.position.set(x, y, z);
    rail.position.set(0, y + 0.42, z - 0.19);
    mGlow.opacity = hot;
    head.visible = rail.visible = hot > 0.02;
  };
  return { group, place, materials: [mBed, mBedSide, mBody, mSteel, mBrass, mOrange, mGlow] };
}

/** Linhas finas de camada (relevo) para o plástico impresso */
const layerBump = () => {
  const t = canvasTexture(4, 64, (g) => {
    for (let y = 0; y < 64; y++) {
      const v = 128 + 90 * Math.sin((y / 64) * Math.PI * 2 * 4);
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(0, y, 4, 1);
    }
  }, false);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

/* ---------- vaso ---------- */
function buildVaso(): Demo {
  const { steps, total } = modeById("vaso");
  const T = steps.map((s) => s.at);
  const root = new THREE.Group();
  const printer = buildPrinter();
  root.add(printer.group);

  const H = 2.0;
  const radius = (v: number, th: number) =>
    (0.44 + 0.2 * Math.sin(v * Math.PI * 1.15 + 0.25) + 0.1 * v) * (1 + 0.045 * Math.cos(12 * th + v * 5));

  // superfície do vaso (parede fina, aberta em cima)
  const nu = 160, nv = 100;
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) {
    const v = j / nv;
    for (let i = 0; i <= nu; i++) {
      const th = (i / nu) * Math.PI * 2, r = radius(v, th);
      pos.push(Math.cos(th) * r, v * H, Math.sin(th) * r);
      uv.push(i / nu, v);
    }
  }
  for (let j = 0; j < nv; j++)
    for (let i = 0; i < nu; i++) {
      const a = j * (nu + 1) + i, b = a + nu + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();

  const cutTop = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  const cutBottom = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const bump = layerBump();
  bump.repeat.set(1, 60);
  const mPla = new THREE.MeshStandardMaterial({ color: 0xff6a00, roughness: 0.55, toneMapped: false, bumpMap: bump, bumpScale: 1.2, side: THREE.DoubleSide, clippingPlanes: [cutTop] });
  const mHot = new THREE.MeshBasicMaterial({ color: 0xffc070, side: THREE.DoubleSide, clippingPlanes: [cutTop, cutBottom], toneMapped: false });
  const vase = new THREE.Group();
  vase.add(new THREE.Mesh(geo, mPla), new THREE.Mesh(geo, mHot));
  const floor = new THREE.Mesh(new THREE.CircleGeometry(radius(0, 0) * 0.97, 64), mPla);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.004;
  vase.add(floor);
  root.add(vase);

  // desenho 3D em linhas
  const lp: number[] = [];
  for (let k = 0; k <= 10; k++) {
    const v = k / 10;
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2, b = ((i + 1) / 64) * Math.PI * 2;
      lp.push(Math.cos(a) * radius(v, a), v * H, Math.sin(a) * radius(v, a), Math.cos(b) * radius(v, b), v * H, Math.sin(b) * radius(v, b));
    }
  }
  for (let m = 0; m < 16; m++) {
    const a = (m / 16) * Math.PI * 2;
    for (let k = 0; k < 40; k++) {
      const v0 = k / 40, v1 = (k + 1) / 40;
      lp.push(Math.cos(a) * radius(v0, a), v0 * H, Math.sin(a) * radius(v0, a), Math.cos(a) * radius(v1, a), v1 * H, Math.sin(a) * radius(v1, a));
    }
  }
  const lg = new THREE.BufferGeometry();
  lg.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
  const mLine = new THREE.LineBasicMaterial({ color: 0xff6a00, transparent: true, opacity: 0.9 });
  const wire = new THREE.LineSegments(lg, mLine);
  root.add(wire);

  // plano de fatiamento
  const mSlice = new THREE.MeshBasicMaterial({ color: 0xff6a00, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false });
  const slice = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.0), mSlice);
  slice.rotation.x = -Math.PI / 2;
  root.add(slice);

  const LAYERS = 70;
  const frame = { w: 3.8, h: 3.5, target: new THREE.Vector3(0, 1.0, 0), elev: 0.34, margin: 1.08 };

  const update = (t: number, px: number) => {
    const draw = ease(seg(t, 0, 1.0));
    lg.setDrawRange(0, Math.floor(lg.getAttribute("position").count * draw));
    mLine.opacity = 0.9 - 0.7 * ease(seg(t, T[2], T[2] + 1.5)) - 0.2 * ease(seg(t, T[3], T[3] + 0.6));

    const ks = seg(t, T[1], T[2] - 0.05);
    slice.visible = ks > 0 && ks < 1;
    slice.position.y = clamp01(ks) * H;

    const p = clamp01(seg(t, T[2], T[3] - 0.2));
    const h = p >= 1 ? 99 : (Math.floor(p * LAYERS) / LAYERS) * H + 0.012;
    const printing = p > 0 && p < 1;
    vase.visible = t >= T[2];
    cutTop.constant = h;
    cutBottom.constant = -(h - 0.03);
    mHot.visible = printing;
    floor.visible = t >= T[2];

    // bico: gira junto da parede na altura da camada
    if (printing) {
      const th = t * 11, r = radius(Math.min(h / H, 1), th);
      printer.place(Math.cos(th) * r, h, Math.sin(th) * r, 1);
    } else if (t < T[2]) {
      printer.place(1.1, H + 0.6, 0.6, 0);
    } else {
      const k = easeInOut(seg(t, T[3] - 0.2, T[3] + 0.8));
      const th = (T[3] - 0.2) * 11, r = radius(1, th);
      printer.place(Math.cos(th) * r + 2.4 * k, H + 0.02 + 1.2 * k, Math.sin(th) * r + 1.0 * k, 1 - k);
    }

    const turn = t > T[3] ? (t - T[3]) * 0.5 : 0;
    vase.rotation.y = turn;
    root.rotation.y = -0.35 + px * 0.15;
    frame.elev = 0.34 - 0.12 * ease(seg(t, T[3], T[3] + 1));
  };

  return { group: root, frame, update, materials: [...printer.materials, mPla, mHot, mLine, mSlice] };
}

/* ---------- peças planas (medalha e chaveiro) ---------- */
type Part = { shape: THREE.Shape; z0: number; z1: number; mat: THREE.MeshStandardMaterial };

function buildFlat(id: ModeId, parts: Part[], extra: THREE.Object3D, extraIn: (k: number) => void, lift: number, fin: { w: number; h: number; y: number }): Demo {
  const { steps, total } = modeById(id);
  const T = steps.map((s) => s.at);
  const root = new THREE.Group();
  const printer = buildPrinter();
  root.add(printer.group);

  // a peça é desenhada em XY e impressa deitada (z local = altura na mesa)
  const piece = new THREE.Group();
  piece.rotation.x = -Math.PI / 2;
  root.add(piece);

  const mLine = new THREE.LineBasicMaterial({ color: 0xff6a00, transparent: true, opacity: 0.9 });
  const meshes: { mesh: THREE.Mesh; p: Part; base: THREE.Color }[] = [];
  const wires: THREE.LineSegments[] = [];
  const box = new THREE.Box3();
  let topZ = 0;
  for (const p of parts) {
    const g = new THREE.ExtrudeGeometry(p.shape, { depth: p.z1 - p.z0, bevelEnabled: false, curveSegments: 48 });
    const m = new THREE.Mesh(g, p.mat);
    m.position.z = p.z0;
    piece.add(m);
    meshes.push({ mesh: m, p, base: p.mat.color.clone() });
    const w = new THREE.LineSegments(new THREE.EdgesGeometry(g, 25), mLine);
    w.position.z = p.z0;
    piece.add(w);
    wires.push(w);
    g.computeBoundingBox();
    box.union(g.boundingBox!);
    topZ = Math.max(topZ, p.z1);
  }
  piece.add(extra);

  const mSlice = new THREE.MeshBasicMaterial({ color: 0xff6a00, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false });
  const slice = new THREE.Mesh(new THREE.PlaneGeometry(box.max.x - box.min.x + 0.5, box.max.y - box.min.y + 0.5), mSlice);
  slice.position.set((box.max.x + box.min.x) / 2, (box.max.y + box.min.y) / 2, 0);
  piece.add(slice);

  const LAYERS = 18;
  const frame = { w: 3.2, h: 2.4, target: new THREE.Vector3(0, 0.3, 0), elev: 0.55, margin: 1.05 };
  const cx = (box.max.x + box.min.x) / 2, cy = (box.max.y + box.min.y) / 2;
  const hw = (box.max.x - box.min.x) / 2 - 0.12, hd = (box.max.y - box.min.y) / 2 - 0.12;

  const update = (t: number, px: number) => {
    const draw = ease(seg(t, 0, 1.0));
    for (const w of wires) w.geometry.setDrawRange(0, Math.floor(w.geometry.getAttribute("position").count * draw));
    mLine.opacity = 0.9 - 0.6 * ease(seg(t, T[2], T[2] + 1.2)) - 0.3 * ease(seg(t, T[3], T[3] + 0.5));

    const ks = seg(t, T[1], T[2] - 0.05);
    slice.visible = ks > 0 && ks < 1;
    slice.position.z = clamp01(ks) * topZ + 0.003;

    const p = clamp01(seg(t, T[2], T[3] - 0.3));
    const h = (Math.ceil(p * LAYERS) / LAYERS) * topZ;
    const printing = p > 0 && p < 1;
    const pulse = 0.5 + 0.5 * Math.sin(t * 20);
    for (const { mesh, p: part, base } of meshes) {
      const k = clamp01((h - part.z0) / (part.z1 - part.z0));
      mesh.visible = k > 0.001 && t >= T[2];
      mesh.scale.z = Math.max(0.001, k);
      const growing = printing && k > 0 && k < 1;
      part.mat.emissive.setHex(0xff7a20);
      part.mat.emissiveIntensity = growing ? 0.25 + 0.2 * pulse : 0;
      part.mat.color.copy(base);
    }

    // bico: varre a área da peça na altura da camada
    if (printing) {
      const x = cx + hw * Math.sin(t * 9.0), y = cy + hd * Math.sin(t * 2.1 + 0.7);
      printer.place(x, h + 0.005, -y, 1);
    } else if (t < T[2]) printer.place(1.2, topZ + 0.8, 0.7, 0);
    else {
      const k = easeInOut(seg(t, T[3] - 0.3, T[3] + 0.5));
      printer.place(cx + 2.6 * k, topZ + 0.02 + 1.8 * k, -cy + 1.2 * k, 1 - k);
    }

    // acabamento: a peça sai da mesa, fica de pé e ganha a fita / argola
    const up = easeInOut(seg(t, T[3], T[3] + 1.1));
    piece.rotation.x = -Math.PI / 2 * (1 - up);
    piece.position.y = lift * up;
    piece.position.z = 0.35 * up;
    extra.visible = up > 0.6;
    extraIn(easeBack(seg(t, T[3] + 0.7, T[3] + 1.5)));
    const idle = t > total ? Math.sin((t - total) * 0.6) * 0.2 : 0;
    piece.rotation.y = up * (idle + px * 0.25);
    root.rotation.y = -0.25 * (1 - up) + px * 0.12 * (1 - up);
    frame.elev = 0.55 - 0.45 * up;
    frame.target.y = 0.3 + (fin.y - 0.3) * up;
    frame.w = 3.2 + (fin.w - 3.2) * up;
    frame.h = 2.4 + (fin.h - 2.4) * up;
  };

  const mats = [...printer.materials, mLine, mSlice, ...parts.map((p) => p.mat)];
  return { group: root, frame, update, materials: mats };
}

function circle(r: number, x = 0, y = 0) {
  const s = new THREE.Shape();
  s.absarc(x, y, r, 0, Math.PI * 2, false);
  return s;
}
function holeCircle(r: number, x = 0, y = 0) {
  const h = new THREE.Path();
  h.absarc(x, y, r, 0, Math.PI * 2, true);
  return h;
}

function ribbonTexture() {
  const t = canvasTexture(64, 16, (g) => {
    g.fillStyle = "#FF6A00"; g.fillRect(0, 0, 64, 16);
    g.fillStyle = "#0B0B0B"; g.fillRect(24, 0, 16, 16);
    g.fillStyle = "#FFFFFF"; g.fillRect(20, 0, 3, 16); g.fillRect(41, 0, 3, 16);
  });
  return t;
}

function buildMedalha(paths: { left: string; right: string }): Demo {
  const gold = new THREE.MeshStandardMaterial({ color: 0xd8a640, metalness: 0.55, roughness: 0.32 });
  const orange = new THREE.MeshStandardMaterial({ color: 0xff6a00, roughness: 0.5, toneMapped: false });
  const white = new THREE.MeshStandardMaterial({ color: 0xf2f2ef, roughness: 0.5 });
  const L = parsePath(paths.left), R = parsePath(paths.right);
  const s = 1.15 / 201.5;

  const ringShape = circle(0.97);
  ringShape.holes.push(holeCircle(0.87));
  const tab = circle(0.21, 0, 1.1);
  tab.holes.push(holeCircle(0.1, 0, 1.1));
  const parts: Part[] = [
    { shape: circle(1.05), z0: 0, z1: 0.1, mat: gold },
    { shape: tab, z0: 0, z1: 0.1, mat: gold },
    { shape: ringShape, z0: 0.1, z1: 0.16, mat: orange },
    { shape: vShape(L, s, 0, -0.02), z0: 0.1, z1: 0.18, mat: white },
    { shape: vShape(R, s, 0, -0.02), z0: 0.1, z1: 0.18, mat: orange },
  ];

  // fita em V saindo da argola de cima
  const tex = ribbonTexture();
  const mRib = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, side: THREE.DoubleSide });
  const extra = new THREE.Group();
  extra.position.set(0, 1.1, 0.05);
  const strips: THREE.Mesh[] = [];
  for (const dir of [-1, 1]) {
    const g = new THREE.PlaneGeometry(0.28, 1.15);
    g.translate(0, 0.575, 0);
    const m = new THREE.Mesh(g, mRib);
    m.rotation.z = dir * 0.42;
    m.position.z = dir * 0.012;
    extra.add(m);
    strips.push(m);
  }
  const d = buildFlat("medalha", parts, extra, (k) => strips.forEach((m) => (m.scale.y = Math.max(0.001, k))), 1.12, { w: 3.2, h: 4.5, y: 1.55 });
  d.materials.push(mRib);
  return d;
}

function buildChaveiro(paths: { left: string; right: string }): Demo {
  const black = new THREE.MeshStandardMaterial({ color: 0x1c1d21, roughness: 0.6 });
  const orange = new THREE.MeshStandardMaterial({ color: 0xff6a00, roughness: 0.5, toneMapped: false });
  const white = new THREE.MeshStandardMaterial({ color: 0xf2f2ef, roughness: 0.5 });
  const L = parsePath(paths.left), R = parsePath(paths.right);

  const w = 2.0, h = 1.0, r = 0.32;
  const base = new THREE.Shape();
  base.moveTo(-w / 2 + r, -h / 2);
  base.lineTo(w / 2 - r, -h / 2);
  base.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  base.lineTo(w / 2, h / 2 - r);
  base.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  base.lineTo(-w / 2 + r, h / 2);
  base.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  base.lineTo(-w / 2, -h / 2 + r);
  base.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  base.holes.push(holeCircle(0.13, -0.7, 0));
  const s = 0.98 / 201.5;
  const parts: Part[] = [
    { shape: base, z0: 0, z1: 0.09, mat: black },
    { shape: vShape(L, s, 0.2, 0), z0: 0.09, z1: 0.15, mat: white },
    { shape: vShape(R, s, 0.2, 0), z0: 0.09, z1: 0.15, mat: orange },
  ];

  // argola de metal passando pelo furo
  const mRing = new THREE.MeshStandardMaterial({ color: 0xd4d7dc, metalness: 1, roughness: 0.22 });
  const extra = new THREE.Group();
  extra.position.set(-0.7, 0, 0.045);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.028, 16, 64), mRing);
  ring.rotation.y = Math.PI / 2;
  ring.position.set(0, 0.34 - 0.0, 0);
  const ringWrap = new THREE.Group();
  ringWrap.add(ring);
  ringWrap.rotation.z = 0.55;
  extra.add(ringWrap);
  const d = buildFlat("chaveiro", parts, extra, (k) => ringWrap.scale.setScalar(Math.max(0.001, k)), 0.68, { w: 3.1, h: 2.5, y: 0.78 });
  d.materials.push(mRing);
  return d;
}

export function buildPrints(paths: { left: string; right: string }) {
  return { vaso: buildVaso(), medalha: buildMedalha(paths), chaveiro: buildChaveiro(paths) };
}
