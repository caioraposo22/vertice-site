/** Demonstração: o V da Vértice como letra caixa, montado em camadas */
import * as THREE from "three";
import { modeById } from "./steps";
import { type Demo, type Poly, parsePath, vShape, vPoint, inside, edgeDist, ease, easeBack, seg, glowTexture } from "./geo";

const S = 1 / 48;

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

export function buildLetra(paths: { left: string; right: string }, mobile: boolean): Demo {
  const { steps, total } = modeById("letra");
  const T = steps.map((s) => s.at);
  const root = new THREE.Group();
  const tx = vPoint(S);

  const inner = new THREE.PointLight(0xff7a1a, 0, 6, 1.6);
  inner.position.set(0, 0, 0.9);
  root.add(inner);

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
    const shape = vShape(p.polys, S);

    const full = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false });
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(full, 20), mLine);
    full.dispose();
    root.add(edges);
    lines.push(edges);

    const back = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: false }), mBack);
    root.add(back);
    backs.push(back);

    const side = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false }), [mNone, mSide]);
    root.add(side);
    sides.push(side);

    for (const pt of ledPoints(p.polys, mobile ? 12 : 9.5, 3.2)) {
      const led = new THREE.Mesh(ledGeo, mLed);
      const v = tx(pt);
      led.position.set(v.x, v.y, 0.05);
      led.rotation.z = Math.PI / 4;
      root.add(led);
      leds.push({ mesh: led, delay: Math.random() * 0.55 });
    }

    const mat = new THREE.MeshPhysicalMaterial({
      color: p.face, emissive: p.glow, emissiveIntensity: 0, roughness: 0.55, metalness: 0,
      envMapIntensity: 0.25, toneMapped: false, clearcoat: 0.25, clearcoatRoughness: 0.3, transparent: true,
    });
    const face = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.035, bevelEnabled: false }), mat);
    root.add(face);
    faces.push({ mesh: face, mat });
  }

  const glowMat = new THREE.MeshBasicMaterial({ map: glowTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 3.6), glowMat);
  glow.position.z = -0.4;
  root.add(glow);

  const update = (t: number, px: number, py: number) => {
    const draw = ease(seg(t, 0, 1.1));
    for (const l of lines) l.geometry.setDrawRange(0, Math.floor(l.geometry.getAttribute("position").count * draw));
    mLine.opacity = 0.9 * (1 - 0.75 * ease(seg(t, T[4], T[5] + 0.4)));

    const kb = easeBack(seg(t, T[1], T[1] + 0.8));
    for (const b of backs) { b.position.z = -2.6 * (1 - kb); b.visible = t > T[1]; }
    mBack.opacity = ease(seg(t, T[1], T[1] + 0.4));

    const ks = ease(seg(t, T[2], T[2] + 0.9));
    for (const s of sides) { s.scale.z = Math.max(0.001, ks); s.visible = t > T[2]; }
    mSide.opacity = ease(seg(t, T[2], T[2] + 0.3));

    for (const l of leds) {
      const k = easeBack(seg(t, T[3] + l.delay, T[3] + l.delay + 0.35));
      l.mesh.visible = k > 0.001;
      l.mesh.scale.setScalar(Math.max(0.001, k));
    }

    const kf = ease(seg(t, T[4], T[4] + 0.85));
    for (const f of faces) {
      f.mesh.position.z = DEPTH + 2.4 * (1 - kf);
      f.mesh.visible = t > T[4];
      f.mat.opacity = 0.35 + 0.62 * kf;
    }

    const on = ease(seg(t, T[5], T[5] + 0.7));
    const flick = t > T[5] && t < T[5] + 0.35 ? (Math.sin(t * 90) > 0 ? 1 : 0.35) : 1;
    mLed.emissiveIntensity = 2.2 * Math.max(ease(seg(t, T[3] + 0.6, T[3] + 1.1)) * 0.35, on) * flick;
    faces[0].mat.emissiveIntensity = 0.4 * on * flick;
    faces[1].mat.emissiveIntensity = 0.3 * on * flick;
    inner.intensity = 6 * on * flick;
    glowMat.opacity = 0.85 * on * flick;

    const turn = ease(seg(t, 0.6, T[5]));
    const idle = t > total ? Math.sin((t - total) * 0.45) * 0.08 : 0;
    root.rotation.y = -0.15 - 0.42 * turn + idle + px * 0.18;
    root.rotation.x = 0.06 + 0.12 * turn - py * 0.1;
    root.position.y = Math.sin(t * 0.8) * 0.03;
  };

  return {
    group: root,
    frame: { w: 5.0, h: 2.6, target: new THREE.Vector3(0, 0, 0), elev: 0, margin: 1.12 },
    update,
    materials: [mBack, mSide, mNone, mLine, mLed, glowMat, ...faces.map((f) => f.mat)],
  };
}
