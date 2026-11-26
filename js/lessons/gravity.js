// Weigh the Earth with atoms: an atom-interferometer gravimeter in a vacuum tower.
// Each atom takes an upper and a lower arc at once. Gravity shifts the phase between them,
// and the output port reads it out: the circuit is H, phase, H, measure, like the photon interferometer.
export default {
  id: 'gravity',
  title: 'Weigh the Earth with atoms',
  short: 'Gravity sensor',
  track: 'sensing',
  kicker: 'Atom interferometer',
  blurb: 'Launch cold atoms up a vacuum tube, split each one onto two paths, and let gravity tell you what is underground.',
  overview: {
    text: 'Gravity pulls a little harder over dense rock and a little less over an empty cave. An atom interferometer feels that difference. Each cold atom takes an upper and a lower path at once, gravity shifts the phase between them, and the port the atom leaves by reports the result.',
    bullets: [
      { icon: 'split', text: 'Three laser pulses split each atom onto two paths, turn them round and rejoin them.' },
      { icon: 'wave', text: 'Gravity shifts the phase between the paths, so the odds at the two outputs depend on g.' },
      { icon: 'search', text: 'Tiny changes in g reveal ore, caves and buried tunnels without any digging.' },
    ],
  },
  deeper: `
    <h4>Why feel gravity?</h4>
    <p>Gravity is slightly stronger above dense material and slightly weaker above empty space. A sensor that can tell the difference can map what lies below the surface: ore, oil, buried walls and forgotten tunnels, all without a spade. A good enough gravity sensor could also help a vehicle find its way when satellite signals cannot reach it, for example under water.</p>
    <h4>The first experiment used neutrons</h4>
    <p>The first quantum interference pattern bent by gravity came from neutrons crossing a block of silicon. The crystal was cut so that each neutron could go straight on or be deflected, twice in a row. That gives two routes to each of two detectors. When the whole block was tilted, one route climbed higher than the other, and the beam swung gradually back and forth between the detectors.</p>
    <h4>Why climbing changes the outcome</h4>
    <p>A moving particle carries a quantum ruler whose tick spacing is Planck's constant divided by its momentum. Climbing slows the particle, which stretches its ruler. The high route and the low route therefore arrive at the meeting point with their rulers out of step, by an amount set by the height difference and by the strength of gravity. If the rulers line up, the possibilities add and the particle leaves by one port. If they are half a tick apart, they cancel there and it leaves by the other.</p>
    <h4>From neutrons to atoms</h4>
    <p>A reactor cannot be carried into a field, but a cloud of atoms can. Atoms are cooled with laser light until they barely move, then launched upwards inside a vacuum tube. A first dim pulse gives each atom a fifty-fifty chance of receiving a small push, so it ends up with two possible futures: pushed, on a higher arc, or not pushed, on a lower one.</p>
    <p>About half a second later a brighter pulse pushes with certainty. It turns the two possibilities round so that they head back towards each other. Another half second on, a third dim pulse mixes them where they meet. An atom reaching a given detector could have come by either arc, and the two routes interfere.</p>
    <h4>Reading out g</h4>
    <p>For the atoms the bookkeeping is different from the neutrons. Each laser pulse stamps the phase of the light onto the part of the atom it pushes, and that phase depends on where the atom is at that moment. Because gravity keeps pulling the atoms down between pulses, the stamps on the two arcs no longer cancel, and they add up to a phase k<sub>eff</sub>gT². The share of atoms that leave by each port therefore tells you the local gravity. Carry the instrument from place to place and small differences appear. Atom gravimeters first worked in 1991. By 1999 they reached a few parts in a billion, and later versions a few parts in ten billion. Making them portable enough for field surveys is the current goal.</p>`,
  math: `
    <p>Two laser beams pointing in opposite directions give each atom a recoil kick, written as an effective wavenumber. For rubidium light of 780 nm:</p>
    <div class="eq">k<sub>eff</sub> = 2 · 2π / λ ≈ 1.6 × 10<sup>7</sup> rad/m</div>
    <p>With pulses a time T apart, gravity g puts a phase difference between the two arcs:</p>
    <div class="eq">φ = k<sub>eff</sub> · g · T²</div>
    <p>The pulses act like H, a phase gate, then H again, so the two output ports have these odds:</p>
    <div class="eq">P(port 1) = cos²(φ/2) &nbsp;&nbsp; P(port 2) = sin²(φ/2)</div>
    <p>For T = 0.5 s the true phase is about 1.6×10<sup>7</sup> × 9.8 × 0.25 ≈ 4×10<sup>7</sup> rad, far too large to read directly. What counts is the change: a shift δg moves φ by k<sub>eff</sub>T²δg, which is 0.04 rad for δg = 10<sup>−8</sup> m/s². In this lab the phase is set to π/2 over plain rock (the steepest part of the fringe) and φ = π/2 + k<sub>eff</sub>T²Δg. With N atoms the best you can do is δg ≈ 1 / (√N · k<sub>eff</sub>T²).</p>`,
  facts: {
    rows: [
      ['Atoms', 'Rubidium or caesium, laser-cooled to microkelvin'],
      ['Pulse spacing T', 'About 0.1 to 0.5 s between the three pulses'],
      ['Phase', 'φ = k_eff g T², about 4×10⁷ rad at T = 0.5 s'],
      ['One fringe', '1.6×10⁻⁶ m/s² of change in g at T = 0.5 s'],
      ['Underground signal', 'About 10⁻⁷ to 10⁻⁵ m/s² over ore bodies and caves'],
      ['Precision', 'A few parts in 10⁹ (1999), a few parts in 10¹⁰ (2010s)'],
    ],
    note: 'This lab uses scaled drawings. In a real instrument the two arcs separate by about 1 mm for T = 0.1 s and about 6 mm for T = 0.5 s, and the atoms travel from tens of centimetres up to about a metre, depending on T. The phase formula and the sizes of g and k_eff are real.',
  },
  quiz: [
    {
      q: 'The atoms are allowed to fall for twice as long between the pulses. What happens to the gravity reading?',
      options: ['Nothing, because the phase does not depend on T', 'It is four times as sensitive, because φ grows as T²', 'It is half as sensitive', 'All atoms leave by port 1'],
      answer: 1,
      why: 'φ = k_eff g T², so doubling T quadruples the phase shift caused by any change in g. The fringes move four times as far.',
    },
    {
      q: 'What creates the phase difference between the upper and lower arc?',
      options: ['A detector records which arc the atom took', 'The laser heats one arc more than the other', 'Gravity moves the falling atom relative to the laser light, so the pulses stamp different phases on the two arcs', 'The two arcs collide in the middle'],
      answer: 2,
      why: 'Each pulse imprints the light’s phase at the atom’s position. Gravity shifts where the atom is at each pulse, so the two arcs collect different phases, k_eff·g·T² in total, and that sets which port it leaves by.',
    },
    {
      q: 'The instrument sits above a dense ore body. Compared with plain rock, what do you expect?',
      options: ['g is slightly larger, so the phase and the port counts shift', 'g is slightly smaller, so atoms fall more slowly', 'No change, because gravity ignores what is underground', 'The atoms all leave by the same port, whatever T is'],
      answer: 0,
      why: 'Dense material pulls a little harder, so g rises by a tiny amount. That shifts φ and changes the fraction of atoms in each port.',
    },
  ],
  terms: [
    ['Atom interferometer', 'A device in which laser pulses put each atom on two paths at once and then rejoin them, so the paths interfere.'],
    ['Gravimeter', 'A very sensitive instrument that measures the strength of gravity, g, at one place.'],
    ['Cold atoms', 'Atoms slowed by laser light until they barely move, so they stay inside the tube long enough to be measured.'],
    ['Fringe', 'One full cycle of the interference pattern. The output odds rise and fall once per fringe as the phase changes by 2π.'],
    ['Phase shift', 'The offset between the two paths, written φ. Here gravity sets it through φ = k_eff g T².'],
    ['Laser pulse', 'A short flash that gives an atom a small, exact push. Dim pulses split or mix paths, a bright one turns them round.'],
  ],
  code: `
from qiskit import QuantumCircuit
from math import pi

k_eff = 1.61e7            # rad/m, two-photon kick of rubidium light
T = 0.15                  # s between the pulses (the slider)
dg = 0.0                  # change in g from the rock value, m/s^2

phi = pi/2 + k_eff * T**2 * dg

qc = QuantumCircuit(1, 1)
qc.h(0)                   # pulse 1: split the atom onto two paths
qc.p(phi, 0)              # gravity: phase between the paths
qc.h(0)                   # pulses 2 and 3: turn round and recombine
qc.measure(0, 0)          # port 1 = 0, port 2 = 1

# P(port 1) = cos^2(phi/2); run 60 atoms and estimate g from the counts
`,
  circuit: { wires: ['atom'], ops: [{ g: 'H', w: 0 }, { g: 'P(φ)', w: 0 }, { g: 'H', w: 0 }, { g: 'M', w: 0 }] },

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const ZC = -0.3;                              // plane of the atom paths
    const FLOOR = 1.93, TOP = 6.2;                // inside of the tower
    const Y0 = 2.75;                              // height of the first pulse
    const G_ROCK = 9.8065;                        // m/s², the calibration value over plain rock
    const K_EFF = 1.611e7;                        // rad/m
    const DG_MAX = 1.5e-6;                        // m/s² at the ends of the "underground" slider
    const N = 60;

    const st = { T: 0.15, under: 0, ver: 0 };
    const counts = [0, 0];
    const flash = [0, 0, 0, 0, 0];                // pulse 1, 2, 3, port 1 lamp, port 2 lamp
    let busy = 0;

    const dg = () => (st.under / 100) * DG_MAX;
    const kT2 = () => K_EFF * st.T * st.T;
    const phiNow = () => Math.PI / 2 + kT2() * dg();
    const pPort1 = () => Math.cos(phiNow() / 2) ** 2;
    const deg = (r) => THREE.MathUtils.radToDeg(r);

    // ---------- base and ground cut-away ----------
    root.add(kit.plate(8.4, 5.2, C.paper));
    const earth = kit.box(7, 1.55, 3.4, C.sand); earth.position.set(0, 0.18, 0); root.add(earth);
    for (const [y, c] of [[0.55, 0xc9a87a], [0.95, C.wood], [1.3, 0xc9a87a]]) {
      const s = kit.box(7.02, 0.07, 0.02, c); s.position.set(0, y, 1.71); root.add(s);
      const r = kit.box(0.02, 0.07, 3.42, c); r.position.set(3.51, y, 0); root.add(r);
    }
    const grass = kit.box(7.1, 0.1, 3.5, C.green); grass.position.set(0, 1.73, 0); root.add(grass);

    // what is underground: a dense ore lens or an empty cavern, cut by the front face
    const ore = new THREE.Group(); ore.position.set(0, 1.0, 1.7); root.add(ore);
    {
      const body = kit.sphere(1, C.dark); body.scale.set(1.3, 0.5, 0.3); ore.add(body);
      for (const [x, y, z, r] of [[-0.55, 0.12, 0.3, 0.13], [0.2, 0.22, 0.28, 0.16], [0.7, -0.05, 0.27, 0.12], [-0.1, -0.2, 0.3, 0.1], [0.45, 0.05, 0.3, 0.09]]) {
        const n = kit.sphere(r, C.gold); n.position.set(x, y, z); ore.add(n);
      }
    }
    const cave = new THREE.Group(); cave.position.set(0, 1.0, 1.7); root.add(cave);
    {
      const body = kit.sphere(1, 0x1b1626); body.scale.set(1.3, 0.5, 0.12); cave.add(body);
      const rim = kit.sphere(1, C.copper); rim.scale.set(1.4, 0.58, 0.1); rim.position.z = -0.03; cave.add(rim);
    }
    const oreLabel = kit.label('dense ore', 0.32, { bg: '#fffaf2', border: '#14213d' }); oreLabel.position.set(0, 0.5, 2.25); root.add(oreLabel);
    const caveLabel = kit.label('cavern', 0.32, { bg: '#fffaf2', border: '#14213d' }); caveLabel.position.set(0, 0.5, 2.25); root.add(caveLabel);
    const setGround = () => {
      const v = st.under, s = 0.3 + 0.7 * Math.abs(v) / 100;
      ore.visible = v >= 5; ore.scale.setScalar(s); oreLabel.visible = v >= 5;
      cave.visible = v <= -5; cave.scale.setScalar(s); caveLabel.visible = v <= -5;
    };

    // ---------- the vacuum tower ----------
    const plate = kit.cyl(2.1, 0.12, C.steel); plate.position.set(0, 1.81, ZC); root.add(plate);
    const tube = kit.glass(new THREE.CylinderGeometry(1.9, 1.9, TOP - FLOOR, 48, 1, true), C.sky, 0.07, 0.7);
    tube.position.set(0, (FLOOR + TOP) / 2, ZC); root.add(tube);
    const cap = kit.cyl(2.05, 0.2, C.steel); cap.position.set(0, TOP, ZC); root.add(cap);
    const lens = kit.cyl(0.4, 0.1, C.dark); lens.position.set(0, TOP + 0.2, ZC); root.add(lens);
    for (const a of [0.9, 2.4, 3.9, 5.4]) {
      const bolt = kit.cyl(0.07, 0.1, C.dark); bolt.position.set(2.0 * Math.cos(a), FLOOR - 0.12, ZC + 2.0 * Math.sin(a)); root.add(bolt);
    }
    // pump on the left
    {
      const pipe = kit.mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.9, 16), C.steel); pipe.rotation.z = Math.PI / 2; pipe.position.set(-2.35, 2.2, ZC); root.add(pipe);
      const pump = kit.rbox(0.8, 0.7, 0.8, C.paper, 0.12); pump.position.set(-3.0, 1.81, ZC); root.add(pump);
      const stripe = kit.rbox(0.84, 0.08, 0.84, C.teal, 0.12); stripe.position.set(-3.0, 2.51, ZC); root.add(stripe);
    }
    // laser head on the right, fibre up to the top window
    {
      const head = kit.rbox(1.0, 0.6, 0.8, C.paper, 0.12); head.position.set(3.0, 1.81, -1.1); root.add(head);
      const stripe = kit.rbox(1.04, 0.08, 0.84, C.red, 0.12); stripe.position.set(3.0, 2.41, -1.1); root.add(stripe);
      const fibre = kit.tube([[3.0, 2.5, -1.1], [3.2, 4.0, -1.0], [2.6, 6.0, -0.6], [1.0, 6.5, -0.3], [0, 6.42, ZC]], C.dark, 0.04); root.add(fibre);
    }
    // mirror on the floor sends the beam back up, giving the opposed pair of beams
    {
      const base = kit.cyl(0.5, 0.05, C.dark); base.position.set(0, FLOOR, ZC); root.add(base);
      const m = kit.cyl(0.42, 0.05, C.gold); m.position.set(0, FLOOR + 0.05, ZC); root.add(m);
    }
    // atom source: a pedestal with a copper coil, the cloud sits above it
    const START = V(-1.3, Y0, ZC);
    {
      const ped = kit.cyl([0.2, 0.32], 0.5, C.dark); ped.position.set(-1.3, FLOOR, ZC); root.add(ped);
      const coil = kit.torus(0.34, 0.07, C.copper); coil.position.set(-1.3, FLOOR + 0.55, ZC); root.add(coil);
    }

    // two output detectors on the floor
    const OUT = [V(1.25, 2.5, ZC), V(1.75, 2.5, ZC)];
    const lamps = [], lampGlow = [];
    [C.blue, C.orange].forEach((col, i) => {
      const x = OUT[i].x;
      const body = kit.rbox(0.36, 0.45, 0.5, C.paper, 0.06); body.position.set(x, FLOOR, ZC); root.add(body);
      const stripe = kit.rbox(0.38, 0.06, 0.52, col, 0.06); stripe.position.set(x, FLOOR + 0.45, ZC); root.add(stripe);
      const lamp = kit.sphere(0.09, C.steel); lamp.position.set(x, FLOOR + 0.62, ZC); root.add(lamp);
      const gl = kit.glow(col, 0.9, 0); gl.position.copy(lamp.position); root.add(gl);
      lamps.push(lamp); lampGlow.push(gl);
    });

    // ---------- atom paths ----------
    const lay = { A: 1.4, s: 0.5 };
    const X = (tau) => -1.3 + 1.1 * tau;
    const yRef = (tau) => Y0 + lay.A * (2 * tau - tau * tau);
    const upY = (tau) => yRef(tau) + lay.s * Math.min(tau, 1);
    const loY = (tau) => yRef(tau) + lay.s * Math.max(tau - 1, 0);
    const bez = (a, c, b, u) => V((1 - u) ** 2 * a.x + 2 * (1 - u) * u * c.x + u * u * b.x, (1 - u) ** 2 * a.y + 2 * (1 - u) * u * c.y + u * u * b.y, ZC);
    const endPt = () => V(X(2), Y0 + lay.s, ZC);
    const ctrl = () => { const e = endPt(); return [V(1.1, e.y + 0.15, ZC), V(1.45, e.y + 0.45, ZC)]; };

    const pathMesh = (col, op) => {
      const m = new THREE.Mesh(new THREE.BufferGeometry(), kit.flat(col, op)); m.layers.set(1); m.renderOrder = 4; root.add(m); return m;
    };
    const setTube = (m, pts, r) => {
      m.geometry.dispose();
      m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.max(12, pts.length * 2), r, 6, false);
    };
    const pathUp = pathMesh(C.orange, 0.7), pathLo = pathMesh(C.blue, 0.7);
    const outMesh = [pathMesh(C.blue, 0.45), pathMesh(C.orange, 0.45)];

    // pulse rings, flash discs, labels
    const ringY = [0, 0, 0];
    const rings = [0, 1, 2].map(() => { const r = new THREE.Mesh(new THREE.TorusGeometry(1.97, 0.035, 8, 64), kit.flat(C.red)); r.rotation.x = Math.PI / 2; r.layers.set(1); r.position.z = ZC; root.add(r); return r; });
    const discs = [0, 1, 2].map(() => {
      const d = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.85, 0.05, 40), kit.flat(C.red, 0)); d.layers.set(1); d.renderOrder = 3; d.position.z = ZC; root.add(d); return d;
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.85, TOP - FLOOR, 40, 1, true), kit.flat(C.red, 0));
    beam.material.side = THREE.DoubleSide; beam.layers.set(1); beam.renderOrder = 2; beam.position.set(0, (FLOOR + TOP) / 2, ZC); root.add(beam);
    const pLabels = ['1 · π/2', '2 · π', '3 · π/2'].map((t, i) => {
      const l = kit.label(t, 0.27, { bg: '#fffaf2', border: '#e5484d' });
      l.position.set(i === 0 ? -2.7 : 2.7, 3, i === 0 ? ZC : ZC + 0.4); root.add(l); return l;
    });

    // atoms
    const atomObj = (r, glowSize, col) => {
      const g = new THREE.Group();
      const b = kit.sphere(r, col); b.material.transparent = true;
      const gl = kit.glow(C.yellow, glowSize, 0.85);
      g.add(gl, b); g.ball = b; g.gl = gl; g.visible = false;
      g.setOpacity = (o) => { b.material.opacity = o; gl.material.opacity = o * 0.85; };
      root.add(g); return g;
    };
    const cloud = atomObj(0.2, 1.4, C.orange);
    const aUp = atomObj(0.15, 1.0, C.orange), aLo = atomObj(0.15, 1.0, C.blue);
    aUp.setOpacity(0.6); aLo.setOpacity(0.6);

    // fringe plot board (output odds against local g)
    const board = new THREE.Group(); board.position.set(-2.9, 1.81, 1.0); board.rotation.y = 0.45; root.add(board);
    const PX = (i, n) => -0.8 + (1.6 * i) / n, PY = (p) => 0.95 + 0.8 * p;
    const curveN = 80;
    const curve = kit.line(new Array(curveN + 1).fill(0).map((_, i) => V(PX(i, curveN), PY(0.5), 0.07)), C.blue);
    {
      for (const x of [-0.6, 0.6]) { const leg = kit.box(0.1, 0.75, 0.1, C.dark); leg.position.set(x, 0, -0.1); board.add(leg); }
      const panel = kit.box(2.0, 1.4, 0.08, C.paper); panel.position.set(0, 0.7, 0); board.add(panel);
      board.add(kit.line([V(-0.85, 0.9, 0.07), V(-0.85, 1.85, 0.07)], C.ink));
      board.add(kit.line([V(-0.85, 0.9, 0.07), V(0.85, 0.9, 0.07)], C.ink));
      board.add(kit.line([V(-0.85, PY(0.5), 0.07), V(0.85, PY(0.5), 0.07)], C.ink, { dashed: true, opacity: 0.5 }));
      board.add(kit.line([V(0, 0.9, 0.07), V(0, 1.85, 0.07)], C.ink, { dashed: true, opacity: 0.5 }));
      board.add(curve);
      const t1 = kit.label('P(port 1) against g', 0.2); t1.position.set(0, 2.22, 0.1); board.add(t1);
      const t2 = kit.label('rock', 0.17); t2.position.set(0, 0.8, 0.1); board.add(t2);
    }
    const marker = kit.sphere(0.07, C.red); marker.position.set(0, PY(0.5), 0.1); board.add(marker);

    // tally bars
    const bars = [], barLabels = [null, null];
    {
      const slab = kit.rbox(1.5, 0.08, 0.7, C.dark, 0.1); slab.position.set(3.0, 1.81, 0.9); root.add(slab);
      [C.blue, C.orange].forEach((col, i) => {
        const b = kit.box(0.4, 1, 0.4, col); b.position.set(2.7 + i * 0.6, 1.89, 0.9); b.scale.y = 0.001; root.add(b); bars.push(b);
      });
    }
    const setBars = () => {
      for (let i = 0; i < 2; i++) {
        const h = Math.max(0.001, (counts[i] / N) * 1.8);
        bars[i].scale.y = h;
        if (barLabels[i]) { root.remove(barLabels[i]); kit.disposeTree(barLabels[i]); }
        const l = kit.label(`port ${i + 1}: ${counts[i]}`, 0.28, { bg: '#fffaf2', border: '#14213d' });
        l.position.set(2.7 + i * 0.6, 1.89 + h + 0.35, 0.9); root.add(l); barLabels[i] = l;
      }
    };

    // ---------- layout that depends on T ----------
    const layout = () => {
      const u = (st.T - 0.05) / 0.2;
      lay.A = 0.9 + 1.4 * u; lay.s = 0.3 + 0.5 * u;
      const mk = (fn) => { const p = []; for (let i = 0; i <= 48; i++) { const t = (2 * i) / 48; p.push(V(X(t), fn(t), ZC)); } return p; };
      setTube(pathUp, mk(upY), 0.04); setTube(pathLo, mk(loY), 0.04);
      const e = endPt(), cs = ctrl();
      for (let i = 0; i < 2; i++) {
        const p = []; for (let j = 0; j <= 14; j++) p.push(bez(e, cs[i], OUT[i], j / 14));
        setTube(outMesh[i], p, 0.03);
      }
      ringY[0] = Y0; ringY[1] = Y0 + lay.A + lay.s / 2; ringY[2] = Y0 + lay.s;
      for (let i = 0; i < 3; i++) {
        rings[i].position.y = ringY[i]; discs[i].position.y = ringY[i]; pLabels[i].position.y = ringY[i] + (i === 2 ? 0.05 : 0);
      }
      // fringe plot
      const pos = curve.geometry.attributes.position, k = kT2();
      for (let i = 0; i <= curveN; i++) {
        const d = (-1 + (2 * i) / curveN) * DG_MAX, ph = Math.PI / 2 + k * d;
        pos.setXYZ(i, PX(i, curveN), PY(Math.cos(ph / 2) ** 2), 0.07);
      }
      pos.needsUpdate = true; curve.geometry.computeBoundingSphere();
    };

    const estimate = () => {
      const n = counts[0] + counts[1];
      if (!n) return null;
      const p = counts[0] / n, ph = 2 * Math.acos(Math.sqrt(kit.clamp(p)));
      const d = (ph - Math.PI / 2) / kT2();
      return { g: G_ROCK + d, d, sigma: 1 / (Math.sqrt(n) * kT2()), n, p };
    };
    const show = () => {
      const ph = phiNow(), p = pPort1();
      ctx.ui.set('phi', deg(ph).toFixed(2) + '°');
      ctx.ui.set('p1', (100 * p).toFixed(1) + '%');
      marker.position.set(-0.8 + 1.6 * (dg() / DG_MAX + 1) / 2, PY(p), 0.1);
      const n = counts[0] + counts[1], e = estimate();
      ctx.ui.set('frac', n ? `${counts[0]}/${n} = ${(100 * counts[0] / n).toFixed(0)}%` : '—');
      ctx.ui.set('gest', e ? e.g.toFixed(7) : '—');
      setBars();
    };
    const resetCounts = () => { counts[0] = counts[1] = 0; show(); };
    const settings = () => { st.ver++; resetCounts(); };
    layout(); setGround(); show();

    const gLabel = () => (st.under <= -70 ? 'a large cavern' : st.under <= -25 ? 'a cavern' : st.under < 25 ? 'plain rock' : st.under < 70 ? 'dense ore' : 'a large ore body');

    // ---------- one atom ----------
    const land = (bit) => { counts[bit]++; flash[3 + bit] = 1; show(); };
    const fly = async (dur, animate) => {
      const sim = new ctx.QSim(1); sim.h(0); sim.phase(0, phiNow()); sim.h(0);
      const bit = Math.random() < sim.p1(0) ? 1 : 0;      // 0 = port 1, 1 = port 2
      if (animate && !busy) {
        busy++;
        const e = endPt(), c = ctrl()[bit];
        let f1 = false, f2 = false, f3 = false;
        await ctx.tween(dur, (k) => {
          if (k < 0.1) {
            cloud.visible = true; cloud.position.copy(START); cloud.setOpacity(1); cloud.scale.setScalar(1);
            aUp.visible = aLo.visible = false;
            if (!f1) { f1 = true; flash[0] = 1; }
            ctx.highlight(0);
          } else if (k < 0.8) {
            const tau = (2 * (k - 0.1)) / 0.7;
            cloud.visible = false; aUp.visible = aLo.visible = true;
            aUp.position.set(X(tau), upY(tau), ZC); aLo.position.set(X(tau), loY(tau), ZC);
            if (tau >= 1 && !f2) { f2 = true; flash[1] = 1; }
            ctx.highlight(1);
          } else {
            aUp.visible = aLo.visible = false; cloud.visible = true; cloud.setOpacity(1);
            if (!f3) { f3 = true; flash[2] = 1; }
            const w = (k - 0.8) / 0.2;
            cloud.position.copy(bez(e, c, OUT[bit], w)); cloud.scale.setScalar(kit.lerp(1.2, 0.8, w));
            ctx.highlight(w < 0.5 ? 2 : 3);
          }
        }, 'linear');
        land(bit);
        await ctx.wait(Math.min(0.5, dur * 0.2));
        cloud.visible = false; busy--;
      } else land(bit);
      return bit;
    };

    const resting = () => {
      cloud.visible = true; cloud.position.copy(START); cloud.setOpacity(1); cloud.scale.setScalar(1);
      aUp.visible = aLo.visible = false;
    };

    return {
      view: { zoom: 1.12, target: [0, 3.2, 0.2], azimuth: 45 },
      callouts: [
        { title: 'Cold atoms', text: 'A cloud of laser-cooled atoms is launched upwards.', icon: 'snow', color: C.teal, side: 'tl', at: () => START },
        { title: 'Laser pulses', text: 'Three flashes split, turn round and rejoin the paths.', icon: 'zap', color: C.red, side: 't', at: () => V(1.95, ringY[1], ZC) },
        { title: 'Two arcs', text: 'Each atom takes the upper and lower arc at once.', icon: 'split', color: C.orange, side: 'tr', at: () => V(X(1), upY(1), ZC) },
        { title: 'Two outputs', text: 'Atoms land at port 1 or port 2. The odds depend on g.', icon: 'target', color: C.blue, side: 'r', at: [1.5, 2.65, ZC] },
        { title: 'Fringe plot', text: 'Output odds against local g. Longer T makes it steeper.', icon: 'wave', color: C.violet, side: 'bl', at: [-2.9, 3.1, 1.0] },
        { title: 'The ground', text: 'Dense rock pulls harder, a cavern pulls less.', icon: 'layers', color: C.gold, side: 'b', at: [0, 1.0, 1.9] },
      ],
      controls: [
        { type: 'slider', id: 'under', label: 'What is underground', min: -100, max: 100, step: 1, value: 0,
          format: (v) => (v <= -70 ? 'large cavern' : v <= -25 ? 'cavern' : v < 25 ? 'plain rock' : v < 70 ? 'dense ore' : 'large ore body'),
          onInput: (v) => { st.under = +v; setGround(); settings(); } },
        { type: 'slider', id: 'T', label: 'Fall time T', min: 0.05, max: 0.25, step: 0.01, value: 0.15,
          format: (v) => v.toFixed(2) + ' s', onInput: (v) => { st.T = +v; layout(); settings(); } },
        { type: 'button', label: 'One atom', icon: 'zap', onClick: () => { fly(2.6, true); } },
        { type: 'button', label: 'Clear', onClick: () => { st.ver++; resetCounts(); ctx.clearLog(); } },
        { type: 'readout', id: 'phi', label: 'Phase φ', value: '90.00°' },
        { type: 'readout', id: 'p1', label: 'P(port 1)', value: '50.0%' },
        { type: 'readout', id: 'frac', label: 'Measured', value: '—' },
        { type: 'readout', id: 'gest', label: 'Estimated g (m/s²)', value: '—' },
      ],
      update(dt, t) {
        for (let i = 0; i < 5; i++) flash[i] = Math.max(0, flash[i] - dt * (i < 3 ? 2.2 : 1.6));
        const fm = Math.max(flash[0], flash[1], flash[2]);
        for (let i = 0; i < 3; i++) { discs[i].material.opacity = 0.5 * flash[i]; rings[i].material.color.set(flash[i] > 0.1 ? C.yellow : C.red); }
        beam.material.opacity = 0.14 * fm;
        for (let i = 0; i < 2; i++) { lamps[i].material.color.set(flash[3 + i] > 0.05 ? (i ? C.orange : C.blue) : C.steel); lampGlow[i].material.opacity = flash[3 + i]; }
        if (!busy) { resting(); cloud.gl.material.opacity = 0.7 + 0.15 * Math.sin(t * 3); }
      },
      async run() {
        resetCounts();
        let ver = st.ver;
        const gTrue = () => G_ROCK + dg();
        ctx.log(`Fall time T = ${st.T.toFixed(2)} s, ground: ${gLabel()}. Phase φ = ${deg(phiNow()).toFixed(1)}°, P(port 1) = ${(100 * pPort1()).toFixed(1)}%.`);
        ctx.log('Dropping atoms one at a time. Each lands at a single port.', 'dim');
        while (counts[0] + counts[1] < N) {
          const n = counts[0] + counts[1];
          await fly(n < 2 ? 2.4 : 0.22, true);
          if (st.ver !== ver) { ver = st.ver; ctx.log('Settings changed, so the tally starts again.', 'warn'); continue; }
          const m = counts[0] + counts[1];
          if (m === 2) ctx.log('The first atoms. Each one ends in port 1 or port 2, never both.', 'dim');
          if (m % 20 === 0) ctx.log(`After ${m} atoms:  port 1 = ${counts[0]},  port 2 = ${counts[1]}`, 'hi');
        }
        ctx.highlight(-1);
        const e = estimate();
        const trueNow = gTrue();
        ctx.log(`Port 1 fraction ${(100 * e.p).toFixed(0)}%.  Expected ${(100 * pPort1()).toFixed(0)}%.`, 'ok');
        ctx.log(`Estimated g = ${e.g.toFixed(7)} m/s²   true g = ${trueNow.toFixed(7)} m/s²   (±${e.sigma.toExponential(1)})`, 'ok');
        const d = e.d, s2 = 2 * e.sigma;
        if (d > s2) ctx.log(`g is ${d.toExponential(1)} m/s² above the plain-rock value. Denser material below: possible ore.`, 'hi');
        else if (d < -s2) ctx.log(`g is ${Math.abs(d).toExponential(1)} m/s² below the plain-rock value. Less mass below: possible cavern or tunnel.`, 'hi');
        else ctx.log(`The change in g is ${d.toExponential(1)} m/s², within noise of ±${e.sigma.toExponential(1)}. Looks like plain rock. A longer fall time T would look harder.`, 'hi');
        ctx.log('The phase grows as T², so a longer fall time sees smaller changes in g.', 'dim');
      },
      stop() {
        busy = 0; flash.fill(0); ctx.highlight(-1); resting(); show();
      },
    };
  },
};
