// Lesson: Build a quantum internet. Fibre loses photons, qubits cannot be amplified, so repeaters stitch short entangled links together.
export default {
  id: 'repeaters',
  title: 'Build a quantum internet',
  short: 'Quantum internet',
  track: 'networking',
  kicker: 'Repeaters and networks',
  blurb: 'Light dies in fibre and a qubit cannot be copied, so long links are built from short entangled ones.',
  overview: {
    text: 'A photon sent down fibre has a smaller chance of arriving with every kilometre. A normal network fixes that with amplifiers, but a qubit cannot be copied, so that trick is banned. A quantum repeater splits the route into short hops, makes an entangled pair on each hop, and joins them by entanglement swapping.',
    bullets: [
      { icon: 'wave', text: 'Fibre loses 0.2 dB per km. Over 400 km only one photon in 10⁸ survives.' },
      { icon: 'link', text: 'Each short hop makes its own entangled pair, retrying until it works.' },
      { icon: 'shuffle', text: 'A Bell measurement inside each repeater joins two links into one longer link.' },
    ],
  },
  deeper: `
    <p>Quantum key distribution already works, but only over limited distances. Keys have been shared at about a million secret bits per second over 20 km of fibre, and links of around 300 km have been shown. Glass absorbs light. At 0.2 dB per km only 1 photon in 100 survives 100 km, and the loss compounds with every extra stretch of fibre.</p>
    <h4>Why the usual fix fails</h4>
    <p>A phone or internet line crosses a continent by boosting the signal every few tens of kilometres. For a qubit, boosting means copying, and an unknown quantum state cannot be copied. Reading the qubit and sending a fresh one on is no better, because a measurement disturbs the state. That is exactly what an eavesdropper does, and it is how Eve gets caught.</p>
    <h4>One way round</h4>
    <p>In empty space light is not absorbed the way it is in glass fibre. The beam still spreads out, and air and pointing errors cost more, but over long ground distances that loss grows far more slowly than in fibre, so satellites can link places very far apart. Satellite key distribution has now been shown, and a satellite can serve as a relay in a network.</p>
    <h4>Another way: entanglement</h4>
    <p>Teleportation shows that a qubit does not have to travel at all. If Alice and Bob share an entangled pair, they can teleport a qubit from one to the other. So the task becomes building shared entangled pairs over a long distance. A repeater does this in short hops. Each hop makes its own entangled pair and keeps trying until a signal announces success. A quantum memory holds each success while the neighbours catch up. Then a joint measurement at the repeater node, the same Bell measurement used in teleportation, links the two pairs. Its two neighbours become entangled with each other, though they never met. This is entanglement swapping. Two ordinary bits tell the end users which small fix is needed. Repeat along the chain to cover the full route.</p>
    <h4>What is still missing</h4>
    <ul>
    <li>Sources that reliably emit exactly one photon at a known time, despite quantum randomness.</li>
    <li>Memories that hold a qubit long enough, and with little error.</li>
    <li>Nodes that work well enough to be built in large numbers.</li>
    </ul>
    <p>Physics sets no known barrier to any of these, so the remaining problems are engineering. Quantum links are likely to sit alongside existing networks rather than replace them, carrying keys and joining quantum computers where the ordinary internet cannot.</p>`,
  math: `
    <p>Fibre loss of 0.2 dB per km means the chance that a photon survives L km is:</p>
    <div class="eq">p(L) = 10<sup>−0.2·L/10</sup> = 10<sup>−L/50</sup></div>
    <p>At 100 km that is 10<sup>−2</sup> = 1%. At 400 km it is 10<sup>−8</sup>, so on average you need 100 million tries per success.</p>
    <p>With n repeaters the route has n + 1 segments of length L/(n + 1). Each segment is retried until it works. If every memory holds its pair perfectly and every swap succeeds, the average number of tries in total is about:</p>
    <div class="eq">(n + 1) · 10<sup>L/(50(n + 1))</sup> &nbsp; instead of &nbsp; 10<sup>L/50</sup></div>
    <p>For 400 km with 3 repeaters: 4 × 10<sup>2</sup> = 400 tries rather than 10<sup>8</sup>. This counts attempts, not time. Real repeaters also lose time to signalling delays, imperfect memories and swaps that sometimes fail.</p>
    <p>Entanglement swapping: Alice–R and R–Bob are entangled pairs. A Bell measurement on the two qubits at R leaves Alice and Bob entangled, although they never met. Two ordinary bits then say which Pauli fix the pair needs. With several repeaters the fixes add up, so each node’s bits are combined with the ones before.</p>`,
  facts: {
    rows: [
      ['Fibre loss', '0.2 dB/km at 1550 nm'],
      ['Survival at 100 km', '1% of photons'],
      ['Survival at 400 km', '10⁻⁸ of photons'],
      ['Amplifiers', 'Not allowed: they would copy the qubit'],
      ['Other route', 'Satellites such as Micius, which send light through space'],
    ],
    note: 'Today’s quantum networks are small testbeds with a few nodes, such as the three-node network built in Delft in 2021. A full quantum internet would serve key distribution, linking quantum computers, clock synchronisation and blind quantum computing.',
  },
  quiz: [{
    q: 'Why can we not simply place an ordinary optical amplifier every 50 km to carry qubits across a continent?',
    options: [
      'Amplifiers are too expensive to build in large numbers',
      'Amplifying means copying the unknown quantum state, which no-cloning forbids',
      'Photons cannot travel through fibre for more than 50 km',
      'Amplifiers only work with red light',
    ],
    answer: 1,
    why: 'An amplifier makes extra copies of the light signal. For an unknown qubit that would be cloning, which is impossible, and the added noise would also destroy the state.',
  }, {
    q: 'A repeater holds one entangled pair with each of its two neighbours and makes a Bell measurement on its two halves. What is the result?',
    options: ['Its two neighbours are now entangled with each other', 'The two pairs are amplified', 'The repeater’s qubit is copied to both neighbours', 'Nothing changes for the neighbours'],
    answer: 0,
    why: 'This is entanglement swapping. The measurement joins the far ends of the two short links into one longer entangled link, which the neighbours can then use for teleportation or key sharing.',
  }, {
    q: 'A photon survives 100 km of fibre with probability 1%. About how likely is it to survive 200 km?',
    options: ['2%', '0.5%', '0.01%', '0.0001%'],
    answer: 2,
    why: 'Each 100 km multiplies the chance by 0.01, so 200 km gives 0.01 × 0.01 = 0.0001, which is 0.01%. Loss compounds, which is why long links need repeaters.',
  }],
  terms: [
    ['Quantum repeater', 'A node that stores qubits and joins neighbouring entangled links, so a long link can be built from short ones.'],
    ['Entanglement swapping', 'A Bell measurement on one half of each of two entangled pairs. It entangles the two far ends, which never met.'],
    ['Quantum memory', 'A device that holds a qubit for a while, such as an atom, an ion or a defect in diamond. Repeaters wait with it for neighbours to succeed.'],
    ['Fibre loss', 'Light fades in glass. At 0.2 dB per km a photon survives 100 km with probability 1%.'],
    ['No-cloning', 'No machine can copy an unknown quantum state. This forbids amplifying a qubit.'],
    ['Heralded link', 'An entangled pair whose creation is announced by a signal, so the node knows when to stop retrying.'],
  ],
  code: `
from qiskit import QuantumCircuit

# swapping at one repeater
qc = QuantumCircuit(4, 2)    # A, R1, R2, B
qc.h(0); qc.cx(0, 1)         # pair A-R1
qc.h(3); qc.cx(3, 2)         # pair B-R2
qc.barrier()
qc.cx(1, 2); qc.h(1)         # Bell measurement
qc.measure([1, 2], [0, 1])   # A-B now entangled
`,
  circuit: {
    wires: ['A', 'R1', 'R2', 'B'],
    ops: [
      { g: 'H', w: 0 }, { g: 'CX', c: 0, t: 1 }, { g: 'H', w: 3, same: true }, { g: 'CX', c: 3, t: 2 }, { g: 'BAR' },
      { g: 'CX', c: 1, t: 2 }, { g: 'H', w: 1 }, { g: 'M', w: 1 }, { g: 'M', w: 2 },
    ],
  },

  build(ctx) {
    const { kit, C, root, THREE, QSim } = ctx;
    const add = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); root.add(o); return o; };
    const ORB_Y = 2.0, FZ = 0.85, FY = 0.3;
    const XA = -5.6, XB = 5.6;
    const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };

    // ---------- number formats ----------
    const sci = (x) => {
      if (!(x > 0)) return '0';
      let e = Math.floor(Math.log10(x)), m = x / 10 ** e;
      m = Math.round(m * 10) / 10;
      if (m >= 10) { m = 1; e++; }
      return `${m.toFixed(1)}×10${String(e).replace(/./g, (c) => SUP[c] || c)}`;
    };
    const fmtP = (p) => (p >= 0.1 ? (p * 100).toFixed(0) + '%' : p >= 0.001 ? (p * 100 >= 1 ? (p * 100).toFixed(1) : (p * 100).toFixed(2)) + '%' : sci(p));
    const fmtT = (t) => (t < 10 ? t.toFixed(1) : t < 1e4 ? Math.round(t).toLocaleString('en-GB') : sci(t));
    const fmtInt = (t) => (t < 1e6 ? t.toLocaleString('en-GB') : sci(t));
    const fmtKm = (v) => (Math.round(v * 10) / 10).toString();

    // ---------- landscape ----------
    root.add(kit.plate(13.2, 5.8, 0xdce8c6));
    add(kit.box(0.9, 0.03, 5.6, C.sky), -1.4, 0.18, 0);                                  // river
    for (const [x, z, w, d, c] of [[-3.9, -1.9, 2.2, 1.0, 0xcfe0a8], [3.6, -1.7, 2.4, 1.2, 0xe8e1b4], [1.3, -2.1, 1.6, 0.8, 0xcfe0a8], [-5.4, 1.9, 1.8, 0.9, 0xe8e1b4], [5.0, 2.0, 2.0, 0.8, 0xcfe0a8]]) {
      add(kit.box(w, 0.02, d, c), x, 0.18, z);                                            // fields
    }
    const tree = (x, z, s = 1) => {
      add(kit.cyl(0.07 * s, 0.25 * s, C.wood), x, 0.18, z);
      add(kit.cone(0.3 * s, 0.7 * s, C.green), x, 0.4 * s + 0.1, z);
    };
    for (const [x, z, s] of [[-6.1, -1.0, 1], [-5.0, -2.3, 1.2], [-3.1, -2.3, 0.9], [-2.4, -1.5, 1], [-0.6, -2.4, 1.1], [0.6, -1.4, 0.9], [2.2, -2.4, 1.2], [3.2, -2.5, 0.9], [4.8, -1.3, 1], [6.0, -2.2, 1.1], [-4.0, 1.6, 0.8], [-0.3, 2.2, 0.9], [2.6, 1.7, 0.8], [6.0, 1.3, 0.9]]) tree(x, z, s);
    const house = (x, z, c) => {
      add(kit.box(0.5, 0.35, 0.4, C.paper), x, 0.18, z);
      const r = kit.cone(0.42, 0.28, c, 4); r.rotation.y = Math.PI / 4; add(r, x, 0.53, z);
    };
    house(-4.6, -1.5, C.red); house(3.9, -1.9, C.copper); house(1.4, -1.6, C.red); house(-2.0, 1.9, C.copper);
    add(kit.cone(1.3, 1.0, 0xb7c7b0, 5), -6.0, 0.18, -2.3);
    add(kit.cone(1.0, 0.7, 0xc5d3bd, 5), 5.9, 0.18, -2.4);

    // ---------- fibre along the front with small markers ----------
    const fibre = kit.tube([[XA, FY, FZ], [-2.8, FY, FZ], [0, FY, FZ], [2.8, FY, FZ], [XB, FY, FZ]], C.dark, 0.06);
    root.add(fibre);
    for (let x = -4.2; x <= 4.2; x += 1.4) {
      if ([-2.8, 0, 2.8].some((nx) => Math.abs(x - nx) < 0.6)) continue;
      add(kit.cyl(0.05, 0.22, C.yellow), x, 0.18, FZ + 0.1);
    }

    // ---------- nodes: Alice, three huts, Bob ----------
    const nodes = [];
    const mkOrb = (g, x, ox = 0, oz = 0) => {
      const ring = kit.torus(0.2, 0.04, C.gold); ring.position.set(ox, 1.54, oz); g.add(ring);
      const orb = kit.sphere(0.3, C.steel); orb.position.set(ox, ORB_Y - 0.18, oz); g.add(orb);
      const glow = kit.glow(C.violet, 1.5, 0.8); glow.visible = false; orb.add(glow);
      return { x, ax: x + ox, az: oz, orb, glow, group: g };
    };
    const mkStation = (x, color, dir) => {
      const g = new THREE.Group(); g.position.set(x, 0.18, 0); root.add(g);
      g.add(kit.rbox(1.5, 1.3, 1.2, C.paper, 0.15));
      const cap = kit.rbox(1.56, 0.07, 1.26, color, 0.15); cap.position.y = 1.3; g.add(cap);
      for (const wx of [-0.4, 0.4]) { const w = kit.box(0.3, 0.3, 0.03, C.sky); w.position.set(wx, 0.65, 0.6); g.add(w); }
      const lens = kit.cyl(0.2, 0.25, C.steel); lens.rotation.x = Math.PI / 2; lens.position.set(0, 0.25, 0.7); g.add(lens);
      const mast = kit.cyl(0.04, 0.5, C.steel); mast.position.set(-dir * 0.5, 1.37, -0.2); g.add(mast);
      const dish = kit.cyl([0.4, 0.06], 0.14, C.paper); dish.position.set(-dir * 0.5, 1.87, -0.2); dish.rotation.z = dir * 0.7; g.add(dish);
      const pole = kit.cyl(0.05, 0.2, C.steel); pole.position.set(dir * 0.2, 1.37, 0.1); g.add(pole);
      root.add(kit.tube([[x, FY, FZ], [x, FY, 0.75], [x, FY, 0.62]], C.dark, 0.06));
      return mkOrb(g, x, dir * 0.2, 0.1);
    };
    const mkHut = (x) => {
      const g = new THREE.Group(); g.position.set(x, 0.18, 0); root.add(g);
      g.add(kit.rbox(1.1, 0.8, 0.9, C.paper, 0.12));
      const cap = kit.rbox(1.16, 0.06, 0.96, C.violet, 0.12); cap.position.y = 0.8; g.add(cap);
      const door = kit.box(0.3, 0.5, 0.03, C.dark); door.position.set(0, 0, 0.46); g.add(door);
      const pole = kit.cyl(0.07, 0.7, C.steel); pole.position.y = 0.86; g.add(pole);
      for (const dx of [-0.35, 0.35]) { const l = kit.sphere(0.07, C.yellow); l.position.set(dx, 0.5, 0.46); g.add(l); }
      const n = mkOrb(g, x);
      const stub = kit.tube([[x, FY, FZ], [x, FY, 0.65], [x, FY, 0.5]], C.dark, 0.06); g.userData.stub = stub; root.add(stub);
      return n;
    };
    const nA = mkStation(XA, C.blue, 1), nB = mkStation(XB, C.teal, -1);
    const nR = [mkHut(-2.8), mkHut(0), mkHut(2.8)];
    nodes.push(nA, nR[0], nR[1], nR[2], nB);

    const nameA = kit.label('ALICE', 0.4, { bg: '#e6f0ff', border: '#2f6fde', color: '#2f6fde' });
    const nameB = kit.label('BOB', 0.4, { bg: '#e3f6f1', border: '#1fa98a', color: '#16806a' });
    add(nameA, XA, 3.2, 0.1); add(nameB, XB, 3.2, 0.1);

    // ---------- labels (rebuilt when the distance changes) ----------
    const labelGroup = new THREE.Group(); root.add(labelGroup);
    // ruler along the front
    const rulerPts = [[XA, 0.25, 2.35], [XB, 0.25, 2.35]];
    root.add(kit.line(rulerPts, C.ink, { opacity: 0.6 }));
    for (const x of [XA, XB]) root.add(kit.line([[x, 0.25, 2.2], [x, 0.25, 2.5]], C.ink, { opacity: 0.6 }));

    // ---------- state ----------
    let dist = 400, nRep = 3, busy = false;
    const links = [];                  // { a, b, arc }  a < b are node indices
    const arcLayer = new THREE.Group(); root.add(arcLayer);
    const activeIdx = () => (nRep === 0 ? [0, 4] : nRep === 1 ? [0, 2, 4] : [0, 1, 2, 3, 4]);
    const segKm = () => dist / (nRep + 1);
    const pOf = (km) => 10 ** (-km / 50);

    const makeArc = (ia, ib) => {
      const xa = nodes[ia].ax, xb = nodes[ib].ax, span = Math.abs(xb - xa);
      const peak = Math.min(0.3 * span, 3.0) + 0.35;
      const pts = [];
      for (let i = 0; i <= 28; i++) { const u = i / 28; pts.push(new THREE.Vector3(kit.lerp(xa, xb, u), ORB_Y + peak * Math.sin(Math.PI * u), 0.1)); }
      const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 56, 0.055, 8);
      const m = kit.noOutline(kit.mesh(geo, kit.flat(C.violet, 0.9)));
      const total = geo.index.count;
      m.userData.grow = (k) => { geo.setDrawRange(0, Math.floor(k * total / 6) * 6); m.visible = k > 0; };
      m.userData.grow(0);
      arcLayer.add(m);
      return m;
    };
    const dropArc = (l) => { arcLayer.remove(l.arc); kit.disposeTree(l.arc); links.splice(links.indexOf(l), 1); };
    const clearArcs = () => { while (links.length) dropArc(links[0]); refreshOrbs(); };
    function refreshOrbs() {
      nodes.forEach((n, i) => {
        const held = links.some((l) => l.a === i || l.b === i);
        n.orb.material.color.set(held ? C.violet : C.steel);
        n.glow.visible = held;
      });
    }
    const rebuildLabels = () => {
      while (labelGroup.children.length) { const c = labelGroup.children[0]; labelGroup.remove(c); kit.disposeTree(c); }
      const xs = activeIdx().map((i) => nodes[i].x);
      if (nRep > 0) {
        for (let s = 0; s < xs.length - 1; s++) {
          const l = kit.label(`${fmtKm(segKm())} km`, 0.3, { bg: '#fffaf2', border: '#8a4fd6', color: '#6a37b0' });
          l.position.set((xs[s] + xs[s + 1]) / 2, 0.6, 1.5); labelGroup.add(l);
        }
      }
      const t = kit.label(`${fmtKm(dist)} km`, 0.4, { bg: '#14213d', color: '#fffaf2' });
      t.position.set(0, 0.55, 2.35); labelGroup.add(t);
    };
    const refresh = () => {
      const pD = pOf(dist), pS = pOf(segKm());
      ctx.ui.set('surv', fmtP(pD));
      ctx.ui.set('seg', fmtP(pS));
      ctx.ui.set('trd', fmtT(1 / pD));
      ctx.ui.set('trr', fmtT((nRep + 1) / pS));
    };
    const layout = () => {
      nodes[1].group.visible = nRep === 3; nodes[1].group.userData.stub.visible = nRep === 3;
      nodes[2].group.visible = nRep >= 1; nodes[2].group.userData.stub.visible = nRep >= 1;
      nodes[3].group.visible = nRep === 3; nodes[3].group.userData.stub.visible = nRep === 3;
      clearArcs(); rebuildLabels(); refresh();
    };

    // ---------- photons ----------
    const pool = [];
    for (let i = 0; i < 20; i++) { const p = kit.photon(C.yellow, 0.1); p.bar.visible = false; p.visible = false; p.ball.material.transparent = true; root.add(p); pool.push(p); }
    const fade = (p, a) => { p.ball.material.opacity = a; p.halo.material.opacity = 0.75 * a; };
    const hideAll = () => { for (const p of pool) p.visible = false; };
    // Fly a photon along the fibre from xa to xb. lossFrac: null = arrives, else fraction of the way where it is lost.
    async function fly(p, xa, xb, dur, lossFrac, delay = 0) {
      if (delay) await ctx.wait(delay);
      p.setColor(C.yellow); fade(p, 1); p.visible = true; p.position.set(xa, 0.6, FZ);
      const xe = lossFrac == null ? xb : xa + (xb - xa) * lossFrac;
      await ctx.tween(Math.max(0.08, dur * (lossFrac == null ? 1 : lossFrac)), (k) => { p.position.x = kit.lerp(xa, xe, k); }, 'linear');
      if (lossFrac != null) { p.setColor(C.red); await ctx.tween(0.25, (k) => fade(p, 1 - k)); p.visible = false; }
      else { p.setColor(C.green); await ctx.wait(0.12); p.visible = false; }
    }
    const flash = async (n, size = 2.4) => {
      const g = kit.glow(C.yellow, 1, 0.9); g.position.set(n.ax, ORB_Y, n.az); root.add(g);
      await ctx.tween(0.45, (k) => { g.scale.setScalar(0.6 + size * k); g.material.opacity = 0.9 * (1 - k); }, 'out');
      root.remove(g); g.material.dispose();
    };
    const sampleTries = (p) => (p >= 1 ? 1 : 1 + Math.floor(Math.log(1 - Math.random()) / Math.log1p(-p)));
    // Each link is a Bell pair Φ⁺ twisted by a known Pauli frame {x, z} (X^x Z^z on one end).
    // A merged link inherits the twists of both parts plus the new measurement results, so the
    // swap is simulated with the real frames of the two links being joined.
    const parityOdd = (s) => { let odd = 0; s.probs().forEach((pr, i) => { if ((i & 1) !== ((i >> 3) & 1)) odd += pr; }); return odd > 0.5; };
    const swapSim = (fl = { x: 0, z: 0 }, fr = { x: 0, z: 0 }) => {
      const s = new QSim(4); // qubits: 0 = left end, 1-2 = repeater memories, 3 = right end
      s.h(0); s.cx(0, 1); if (fl.x) s.x(1); if (fl.z) s.z(1);
      s.h(3); s.cx(3, 2); if (fr.x) s.x(2); if (fr.z) s.z(2);
      s.cx(1, 2); s.h(1);
      const b1 = s.measure(1), b2 = s.measure(2);
      const odd = parityOdd(s);
      const t = s.clone(); t.h(0); t.h(3); // X-basis parity tells the phase twist
      return { b1, b2, odd, frame: { x: odd ? 1 : 0, z: parityOdd(t) ? 1 : 0 } };
    };

    // animate attempts on one hop between node indices ia, ib; returns the sampled number of tries
    async function makeLink(ia, ib, label, pSeg) {
      const tries = sampleTries(pSeg);
      const fails = Math.min(tries - 1, 5);
      const xa = nodes[ia].ax, xb = nodes[ib].ax;
      const dur = Math.min(0.7, 0.18 * Math.abs(xb - xa) + 0.2);
      ctx.highlight(1);
      for (let f = 0; f < fails; f++) await fly(pool[0], xa, xb, dur, 0.2 + 0.65 * Math.random());
      await fly(pool[0], xa, xb, dur, null);
      const arc = makeArc(ia, ib);
      const l = { a: ia, b: ib, arc, frame: { x: 0, z: 0 } }; links.push(l);
      refreshOrbs();
      await ctx.tween(0.5, (k) => arc.userData.grow(k), 'out');
      ctx.log(`Link ${label}: success after ${fmtInt(tries)} ${tries === 1 ? 'try' : 'tries'}${tries > 6 ? ' (the animation shows the last 6)' : ''}.`, 'ok');
      return tries;
    }

    async function runDirect() {
      const p = pOf(dist), exp = 1 / p;
      ctx.log(`No repeaters: one photon has to cross all ${fmtKm(dist)} km. Survival ${fmtP(p)}.`);
      if (exp > 1e6) {
        ctx.log(`Expected tries for one success: ${fmtT(exp)}.`, 'warn');
        for (let f = 0; f < 6; f++) await fly(pool[0], XA, XB, 1.0, 0.1 + 0.4 * Math.random());
        ctx.log('The direct link failed in the time available. It would take far too long.', 'warn');
        return;
      }
      await makeLink(0, 4, 'A–B', p);
    }

    async function runRepeaters() {
      const idx = activeIdx(), segs = nRep + 1, pS = pOf(segKm());
      ctx.log(`${nRep} repeater${nRep > 1 ? 's' : ''}: ${segs} hops of ${fmtKm(segKm())} km. Survival per hop ${fmtP(pS)}.`);
      let total = 0;
      for (let s = 0; s < segs; s++) total += await makeLink(idx[s], idx[s + 1], String(s + 1), pS);
      ctx.log(`Total attempts over all hops: ${fmtInt(total)} (expected ${fmtT(segs / pS)}). Without repeaters: about ${fmtT(1 / pOf(dist))}.`, '');
      await ctx.wait(0.4);
      for (let k = 1; k <= nRep; k++) {
        const ir = idx[k];
        const left = links.find((l) => l.b === ir), right = links.find((l) => l.a === ir);
        const r = swapSim(left.frame, right.frame);
        ctx.log(`Repeater ${k}: Bell measurement, results ${r.b1}${r.b2}.`, 'hi');
        for (const op of [5, 6, 7, 8]) { ctx.highlight(op); await ctx.wait(0.2); }
        await flash(nodes[ir]);
        const merged = { a: left.a, b: right.b, arc: makeArc(left.a, right.b), frame: r.frame };
        const old = [left, right];
        await ctx.tween(0.7, (kk) => {
          merged.arc.userData.grow(kk);
          for (const o of old) o.arc.material.opacity = 0.9 * (1 - kk);
        }, 'inOut');
        for (const o of old) dropArc(o);
        links.push(merged); refreshOrbs();
        ctx.log(`The two ends of the merged link are now entangled: their Z results ${r.odd ? 'always differ' : 'always agree'}. Two bits tell which fix is needed.`, 'dim');
      }
    }

    layout();

    return {
      view: { zoom: 0.9, target: [0, 1.9, 0.4], azimuth: 4 },
            callouts: [
        { title: 'Alice', text: 'Sends photons and stores one half of each link.', icon: 'send', color: C.blue, side: 'tl', at: [XA, 1.7, 0.1] },
        { title: 'Bob', text: 'The far end. He wants an entangled pair with Alice.', icon: 'target', color: C.teal, side: 'tr', at: [XB, 1.7, 0.1] },
        { title: 'Quantum memory', text: 'Holds a qubit until the next hop succeeds.', icon: 'chip', color: C.violet, side: 'bl', at: [XA + 0.2, ORB_Y, 0.1] },
        { title: 'Repeater', text: 'Swaps two links into one with a Bell measurement.', icon: 'repeat', color: C.violet, side: 't', at: () => (nRep > 0 ? [0, 1.2, 0] : [0, 3.0, 0.1]) },
        { title: 'Fibre', text: 'Loses light: 0.2 dB for every kilometre.', icon: 'wave', color: C.yellow, side: 'b', at: [-3.4, FY, FZ] },
      ],
      controls: [
        { type: 'slider', id: 'dist', label: 'Distance', min: 50, max: 800, step: 10, value: 400, unit: ' km', onInput: (v) => { if (busy) { ctx.ui.set('dist', dist); return; } dist = v; clearArcs(); rebuildLabels(); refresh(); } },
        { type: 'select', id: 'rep', label: 'Repeaters', options: [['0', 'None'], ['1', '1 repeater'], ['3', '3 repeaters']], value: '3', onChange: (v) => { if (busy) { ctx.ui.set('rep', String(nRep)); return; } nRep = +v; layout(); } },
        {
          type: 'button', label: 'Send direct', icon: 'send',
          async onClick() {
            if (busy) { ctx.log('Wait for the current run to finish.', 'dim'); return; }
            busy = true; clearArcs(); ctx.highlight(-1);
            const p = pOf(dist), T = 2.6;
            ctx.log(`Sending 20 photons straight through ${fmtKm(dist)} km of fibre. Each survives with probability ${fmtP(p)}.`, 'hi');
            let arrived = 0;
            await Promise.all(pool.map(async (ph, i) => {
              const d = -50 * Math.log10(Math.random() || 1e-12);          // km travelled before loss
              const lost = d < dist;
              if (!lost) arrived++;
              await fly(ph, XA, XB, T, lost ? d / dist : null, i * 0.12);
            }));
            ctx.log(`${arrived} of 20 photons arrived.`, arrived ? 'ok' : 'warn');
            if (!arrived) ctx.log(`On average only 1 in ${fmtT(1 / p)} would get through.`, 'dim');
            busy = false;
          },
        },
        { type: 'break' },
        { type: 'readout', id: 'surv', label: 'Survival (direct)', value: '' },
        { type: 'readout', id: 'seg', label: 'Per segment', value: '' },
        { type: 'readout', id: 'trd', label: 'Avg tries, direct', value: '' },
        { type: 'readout', id: 'trr', label: 'Avg tries, repeaters', value: '' },
      ],
      update(dt, t) {
        nodes.forEach((n, i) => { n.orb.position.y = ORB_Y - 0.18 + 0.02 * Math.sin(t * 2 + i); n.glow.scale.setScalar(1.5 + 0.12 * Math.sin(t * 3 + i)); });
      },
      async run() {
        if (busy) { ctx.log('Wait for the current run to finish.', 'dim'); return; }
        busy = true;
        clearArcs(); hideAll();
        ctx.log(`Fibre loss 0.2 dB/km: a photon survives L km with probability 10^(−L/50).`, 'dim');
        if (nRep === 0) await runDirect(); else await runRepeaters();
        if (links.length === 1 && links[0].a === 0 && links[0].b === 4) {
          ctx.log('End-to-end entangled pair ready.', 'ok');
          ctx.log('Alice and Bob can now use it to teleport a qubit or to make a secret key.', '');
        }
        ctx.highlight(-1);
        ctx.log('Repeaters do not copy the signal. They stitch short entangled links into a long one.', 'dim');
        busy = false;
      },
      stop() { busy = false; hideAll(); clearArcs(); ctx.highlight(-1); },
    };
  },
};
