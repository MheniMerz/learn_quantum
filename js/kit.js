// Building blocks for lesson scenes: toon-shaded solids, glass, labels, arrows, cables, Bloch sphere.
// Units: 1 world unit ~ "a hand width". Y is up. Solids sit on the ground plane at y = 0.
// Layer 0 objects get an ink outline; layer 1 objects (glass, labels, lines) do not.
import * as THREE from '../vendor/three.module.js';

export const C = {
  ink: 0x14213d, cream: 0xf8f0e4, paper: 0xfffaf2, white: 0xffffff,
  orange: 0xf26a1b, blue: 0x2f6fde, teal: 0x1fa98a, violet: 0x8a4fd6,
  red: 0xe5484d, yellow: 0xf5b83d, green: 0x4caf6a, pink: 0xe86aa6,
  steel: 0xc3c9d1, dark: 0x2b2f3a, gold: 0xdba63f, copper: 0xcf8552,
  wood: 0xdcb98e, sky: 0x9fd0f5, sand: 0xead9bd,
};
export const css = (hex) => '#' + hex.toString(16).padStart(6, '0');

let _grad;
function gradientMap() {
  if (_grad) return _grad;
  const data = new Uint8Array([120, 185, 235, 255]);
  _grad = new THREE.DataTexture(data, 4, 1, THREE.RedFormat);
  _grad.minFilter = _grad.magFilter = THREE.NearestFilter;
  _grad.needsUpdate = true;
  return _grad;
}

// Toon material. opts: { emissive: hex, emissiveIntensity, side }
export function mat(color = C.steel, opts = {}) {
  const m = new THREE.MeshToonMaterial({ color, gradientMap: gradientMap() });
  if (opts.emissive !== undefined) { m.emissive = new THREE.Color(opts.emissive); m.emissiveIntensity = opts.emissiveIntensity ?? 1; }
  if (opts.side) m.side = opts.side;
  return m;
}

// Flat unlit colour (glows, screens, light beams).
export function flat(color, opacity = 1) {
  return new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity >= 1 });
}

export function mesh(geo, color = C.steel, opts = {}) {
  const m = new THREE.Mesh(geo, color && color.isMaterial ? color : mat(color, opts));
  m.castShadow = true;
  return m;
}

// Box centred on x/z, sitting on y = 0 (so position.y is its base).
export function box(w, h, d, color, opts) {
  const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0);
  return mesh(g, color, opts);
}

// Box with rounded vertical corners (radius r), sitting on y = 0.
export function rbox(w, h, d, color, r = 0.15, opts) {
  r = Math.min(r, w / 2 - 1e-3, d / 2 - 1e-3);
  const s = new THREE.Shape();
  const x = -w / 2, y = -d / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 6 });
  g.rotateX(-Math.PI / 2);
  return mesh(g, color, opts);
}

// Cylinder sitting on y = 0. cyl(radius, height) or cyl([rTop, rBottom], height).
export function cyl(r, h, color, seg = 32, opts) {
  const [rt, rb] = Array.isArray(r) ? r : [r, r];
  const g = new THREE.CylinderGeometry(rt, rb, h, seg); g.translate(0, h / 2, 0);
  return mesh(g, color, opts);
}

// Sphere centred on its position.
export function sphere(r, color, opts) { return mesh(new THREE.SphereGeometry(r, 32, 20), color, opts); }

// Cone with base on y = 0, tip up.
export function cone(r, h, color, seg = 24, opts) {
  const g = new THREE.ConeGeometry(r, h, seg); g.translate(0, h / 2, 0);
  return mesh(g, color, opts);
}

// Torus lying flat (axis = Y), centred on its position.
export function torus(R, r, color, opts) {
  const g = new THREE.TorusGeometry(R, r, 12, 48); g.rotateX(Math.PI / 2);
  return mesh(g, color, opts);
}

// Move an object (and children) to the no-outline layer.
export function noOutline(obj) { obj.traverse((o) => { if (!o.userData.isLabel) o.layers.set(1); }); return obj; }

// Transparent "glass" version of any geometry: faint in the middle, stronger at the rim. No outline, no shadow.
// .material.uniforms.color.value (THREE.Color) and .opacity.value can be changed later.
export function glass(geo, color = C.sky, opacity = 0.05, rim = 0.55) {
  const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    uniforms: { color: { value: new THREE.Color(color) }, opacity: { value: opacity }, rim: { value: rim }, ink: { value: new THREE.Color(0x35507a) } },
    vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying vec3 vN; uniform vec3 color, ink; uniform float opacity, rim; void main(){ float f = 1.0 - abs(normalize(vN).z); float e = pow(f, 3.0); gl_FragColor = vec4(mix(color, ink, e * 0.7), opacity + rim * e); }',
    transparent: true, depthWrite: false,
  }));
  m.layers.set(1); m.renderOrder = 5;
  return m;
}

// Soft glow blob (additive sprite). Good for photons and lit LEDs.
let _glowTex;
export function glow(color = C.orange, size = 1, opacity = 0.9) {
  if (!_glowTex) {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    _glowTex = new THREE.CanvasTexture(c);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: _glowTex, color, transparent: true, opacity, depthWrite: false }));
  s.scale.setScalar(size); s.layers.set(1); s.renderOrder = 6;
  return s;
}

// Text label that always faces the camera. size = height in world units.
// opts: { color: css string, bg: css string|null (pill background), border: css string, weight }
export function label(text, size = 0.45, opts = {}) {
  const { color = '#14213d', bg = null, border = null, weight = 700 } = opts;
  const fs = 64, pad = bg ? 22 : 6;
  const c = document.createElement('canvas'); const g = c.getContext('2d');
  const font = `${weight} ${fs}px "Barlow Semi Condensed", "Arial Narrow", sans-serif`;
  g.font = font;
  const w = Math.ceil(g.measureText(text).width) + pad * 2, h = fs + pad * 2;
  c.width = w; c.height = h;
  g.font = font; g.textBaseline = 'middle'; g.textAlign = 'center';
  if (bg) {
    g.fillStyle = bg; g.beginPath(); g.roundRect(2, 2, w - 4, h - 4, 18); g.fill();
    if (border) { g.strokeStyle = border; g.lineWidth = 4; g.stroke(); }
  }
  g.fillStyle = color; g.fillText(text, w / 2, h / 2 + 3);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false }));
  s.scale.set(size * w / h, size, 1); s.layers.set(2); s.renderOrder = 10; s.userData.isLabel = true;
  return s;
}

// Solid arrow. Returns a Group with .set(dir: Vector3, length) ; origin at the tail.
export function arrow(color = C.orange, length = 1, radius = 0.06) {
  const g = new THREE.Group();
  const shaft = cyl(radius, 1, color, 16); const head = cone(radius * 2.6, radius * 6, color, 20);
  g.add(shaft, head);
  const up = new THREE.Vector3(0, 1, 0);
  g.set = (dir, len = length) => {
    const hl = Math.min(radius * 6, len * 0.5);
    shaft.scale.y = Math.max(len - hl, 1e-3); head.position.y = len - hl; head.scale.y = hl / (radius * 6);
    g.visible = len > 0.02;
    if (dir && dir.lengthSq() > 1e-9) g.quaternion.setFromUnitVectors(up, dir.clone().normalize());
    return g;
  };
  g.set(up, length);
  return g;
}

const toV = (p) => (p.isVector3 ? p : new THREE.Vector3(...p));

// Round cable / fibre through a list of points ([x,y,z] arrays or Vector3s).
export function tube(points, color = C.dark, radius = 0.06, opts = {}) {
  const curve = new THREE.CatmullRomCurve3(points.map(toV), false, 'catmullrom', opts.tension ?? 0.35);
  const m = mesh(new THREE.TubeGeometry(curve, Math.max(24, points.length * 12), radius, 10, false), color);
  m.userData.curve = curve; // curve.getPoint(t) for moving things along it
  return m;
}

// Thin line (no outline). dashed: true for a dashed line.
export function line(points, color = C.ink, opts = {}) {
  const geo = new THREE.BufferGeometry().setFromPoints(points.map(toV));
  const m = opts.dashed
    ? new THREE.LineDashedMaterial({ color, dashSize: opts.dash ?? 0.14, gapSize: opts.gap ?? 0.1, transparent: true, opacity: opts.opacity ?? 1 })
    : new THREE.LineBasicMaterial({ color, transparent: true, opacity: opts.opacity ?? 1 });
  const l = opts.loop ? new THREE.LineLoop(geo, m) : new THREE.Line(geo, m);
  if (opts.dashed) l.computeLineDistances();
  l.layers.set(1);
  return l;
}

// Circle outline in the XZ plane (no outline layer).
export function ring(radius, color = C.ink, opts = {}) {
  const pts = [];
  for (let i = 0; i <= 72; i++) { const a = (i / 72) * Math.PI * 2; pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]); }
  return line(pts, color, opts);
}

// Low base slab that a scene sits on (like a workbench tile). Top surface at y = h.
export function plate(w, d, color = C.paper, h = 0.18, r = 0.3) {
  const p = rbox(w, h, d, color, r); p.receiveShadow = true;
  return p;
}

// Bloch vector (x, y, z) -> scene direction. Bloch z is up; x points to the lower right.
export function blochToScene(x, y, z, out = new THREE.Vector3()) { return out.set(x, z, -y); }

// Bloch sphere. Group with:
//   .set(x, y, z)            Bloch vector (length <= 1; shorter = mixed/entangled)
//   .setAngles(theta, phi)   pure state cos(θ/2)|0⟩ + e^{iφ} sin(θ/2)|1⟩
//   .vec                     current [x, y, z]
//   .point(x, y, z)          local position of a Bloch point (for callout anchors)
//   .arrow, .tip, .shell     parts, for recolouring
// opts: { radius = 1.6, color = arrow colour, labels = true, axes = true }
export function blochSphere(opts = {}) {
  const R = opts.radius ?? 1.6, col = opts.color ?? C.orange;
  const g = new THREE.Group();
  const shell = glass(new THREE.SphereGeometry(R, 48, 32), opts.shell ?? C.sky);
  g.add(shell);
  g.add(ring(R, C.ink, { opacity: 0.55 }));
  const mer1 = ring(R, C.ink, { opacity: 0.25 }); mer1.rotation.x = Math.PI / 2; g.add(mer1);
  const mer2 = ring(R, C.ink, { opacity: 0.25 }); mer2.rotation.z = Math.PI / 2; g.add(mer2);
  if (opts.axes !== false) {
    for (const [a, b] of [[[-R, 0, 0], [R, 0, 0]], [[0, -R, 0], [0, R, 0]], [[0, 0, -R], [0, 0, R]]]) {
      g.add(line([a, b], C.ink, { dashed: true, opacity: 0.45 }));
    }
  }
  if (opts.labels !== false) {
    const s = R * 0.26;
    const put = (t, x, y, z) => { const l = label(t, s); l.position.copy(blochToScene(x, y, z)).multiplyScalar(R * 1.2); g.add(l); };
    put('|0⟩', 0, 0, 1); put('|1⟩', 0, 0, -1); put('|+⟩', 1, 0, 0); put('|−⟩', -1, 0, 0);
    if (opts.labels !== 'zx') { put('|+i⟩', 0, 1, 0); put('|−i⟩', 0, -1, 0); }
  }
  const core = sphere(R * 0.05, C.ink); g.add(core);
  const arr = arrow(col, R, R * 0.035); g.add(arr);
  const tip = sphere(R * 0.085, col); g.add(tip);
  const v = new THREE.Vector3();
  g.vec = [0, 0, 1];
  g.set = (x, y, z) => {
    g.vec = [x, y, z];
    blochToScene(x, y, z, v);
    const len = v.length();
    arr.set(len > 1e-4 ? v : null, len * R * 0.93);
    tip.position.copy(v).multiplyScalar(R);
    tip.visible = true;
    return g;
  };
  g.setAngles = (theta, phi) => g.set(Math.sin(theta) * Math.cos(phi), Math.sin(theta) * Math.sin(phi), Math.cos(theta));
  g.point = (x, y, z) => blochToScene(x, y, z).multiplyScalar(R);
  g.arrow = arr; g.tip = tip; g.shell = shell; g.radius = R;
  g.set(0, 0, 1);
  return g;
}

// A photon: glowing dot with a short double-headed bar showing its polarisation angle.
// .setAngle(rad) rotates the bar (0 = vertical). .setColor(hex).
export function photon(color = C.orange, size = 0.16) {
  const g = new THREE.Group();
  const ball = mesh(new THREE.SphereGeometry(size, 20, 14), flat(color)); ball.castShadow = false; ball.layers.set(1);
  const halo = glow(color, size * 6, 0.75);
  const bar = mesh(new THREE.CylinderGeometry(size * 0.22, size * 0.22, size * 5.2, 8), flat(C.ink)); bar.castShadow = false; bar.layers.set(1);
  g.add(halo, ball, bar);
  g.setAngle = (a) => { bar.rotation.x = a; return g; };
  g.setColor = (c) => { ball.material.color.set(c); halo.material.color.set(c); return g; };
  g.bar = bar; g.ball = ball; g.halo = halo;
  return g;
}

// Sine wave drawn as a line from a to b. amp in world units, cycles = number of periods.
// Returns a Line with .setPhase(p) to animate it.
export function wave(a, b, color = C.orange, amp = 0.25, cycles = 4, n = 120) {
  const A = toV(a), B = toV(b);
  const pts = new Array(n + 1).fill(0).map(() => new THREE.Vector3());
  const l = line(pts, color);
  const up = new THREE.Vector3(0, 1, 0);
  l.setPhase = (p = 0, amplitude = amp) => {
    const pos = l.geometry.attributes.position;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const y = Math.sin(t * cycles * Math.PI * 2 - p) * amplitude;
      pos.setXYZ(i, A.x + (B.x - A.x) * t + up.x * y, A.y + (B.y - A.y) * t + y, A.z + (B.z - A.z) * t);
    }
    pos.needsUpdate = true;
    return l;
  };
  l.setPhase(0);
  return l;
}

// Small equipment box with a coloured top stripe and a text label floating above: lab kit, network node.
// Returns a Group; .top is the y of the top face.
export function device(w, h, d, color = C.paper, text = null, accent = C.orange) {
  const g = new THREE.Group();
  const body = rbox(w, h, d, color, Math.min(w, d) * 0.12); body.receiveShadow = true; g.add(body);
  const cap = rbox(w * 0.96, 0.06, d * 0.96, accent, Math.min(w, d) * 0.1); cap.position.y = h; g.add(cap);
  if (text) { const l = label(text, 0.34, { bg: '#fffaf2', border: '#14213d' }); l.position.set(0, h + 0.55, 0); g.add(l); }
  g.top = h + 0.06;
  return g;
}

export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = {
  linear: (t) => t,
  inOut: (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2),
  out: (t) => 1 - (1 - t) ** 3,
  in: (t) => t * t * t,
  back: (t) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2,
};

// Free every geometry, material and texture under obj.
export function disposeTree(obj) {
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    const ms = o.material ? [].concat(o.material) : [];
    for (const m of ms) {
      if (m.map && m.map !== _glowTex) m.map.dispose();
      m.dispose();
    }
  });
}
