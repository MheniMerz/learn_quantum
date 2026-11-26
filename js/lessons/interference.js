// Lesson 5: Make paths interfere. A Mach-Zehnder interferometer on an optical breadboard.
// The interferometer is exactly H, phase, H on one qubit: the two arms are the two basis states.
export default {
  id: 'interference',
  title: 'Make paths interfere',
  short: 'Interference',
  track: 'computing',
  kicker: 'Interference',
  blurb: 'Send one photon down two paths at once, then steer where it lands by changing one path a little.',
  overview: {
    text: 'A single photon meets a beam splitter and takes both routes at once. At the second splitter the two paths meet again and their amplitudes add, like ripples on a pond. Turn the phase knob and the photon switches from one detector to the other.',
    bullets: [
      { icon: 'split', text: 'The first splitter puts the photon into a superposition of two paths.' },
      { icon: 'wave', text: 'The phase shifter delays one arm. That decides whether the paths add or cancel.' },
      { icon: 'eye', text: 'Watch which arm the photon takes and the interference vanishes.' },
    ],
  },
  deeper: `
    <p>Start with a pinball machine for a single electron, played in the dark. The ball can bounce left or right at the first peg, and two routes then lead to the same prize slot. A real ball reaches that slot half the time, because the chances of the two routes add: ¼ + ¼ = ½. The electron reaches it every time.</p>
    <h4>Tweaking the machine</h4>
    <p>Nudge one peg by a tiny distance and the electron now never goes to that slot, and always goes to the other one. Nudge it twice as far and the first result returns. A pinball would not notice either change. Now put a brick in one route. Each slot then gets 25%. Take the brick away and one slot drops from 25% to zero, even though a route to it has been added. The routes do not simply add their chances.</p>
    <h4>Asking which way</h4>
    <p>Mount the pegs on light springs, so that the electron sets one of them vibrating. The vibration dies away as heat, and one spring ends up slightly warmer. The result is ordinary: 50% for each slot, just like the ball. What matters is that a lasting trace of the route exists. Nobody has to read it. A trace of this kind counts as a measurement, and it rules out one of the routes. A trace that only partly tells the routes apart would only weaken the stripes.</p>
    <h4>No answer to the question</h4>
    <p>With no trace, the journey cannot be cut into observed steps. Physicists call such a process unitary. It is wrong to say the electron took the left route, wrong to say it took the right, and wrong to say it took both. If you look, you find it on one route only. Quantum theory deals with possibilities between the start and the detection, and with probabilities for what you see at the ends.</p>
    <h4>Adding arrows</h4>
    <p>Draw each possibility as an arrow. The arrows add, tip to tail, and the squared length of the result gives the probability. Two arrows of equal length pointing the same way make a long arrow. Opposite arrows cancel completely. Changing a path length by half a cycle turns one arrow round, which flips the outcome. For an electron moving at 100 metres per second the change is a few micrometres, which is why such experiments are hard.</p>
    <h4>What it is used for</h4>
    <p>In this lesson the beam splitters and the phase shifter do exactly this to a photon, and the knob sets which detector fires. Molecules with 60 carbon atoms have shown the same effect. Interferometers like this are also the basis of photonic quantum chips. Any eavesdropper who records which path a photon took destroys the interference, which is the idea behind quantum key distribution.</p>`,
  math: `
    <p>Call the two arms |0⟩ and |1⟩. The first splitter is a Hadamard gate, the phase shifter adds a phase φ to one arm, and the second splitter is another Hadamard:</p>
    <div class="eq">|0⟩ → (|0⟩ + |1⟩)/√2 → (|0⟩ + e<sup>iφ</sup>|1⟩)/√2</div>
    <div class="eq">→ ½(1 + e<sup>iφ</sup>)|0⟩ + ½(1 − e<sup>iφ</sup>)|1⟩</div>
    <p>The amplitudes are added first, and only then squared:</p>
    <div class="eq">P(D0) = |½(1 + e<sup>iφ</sup>)|² = cos²(φ/2) &nbsp;&nbsp; P(D1) = sin²(φ/2)</div>
    <p>If the path is recorded, there is nothing left to add. The probabilities of the two routes add instead: ½·½ + ½·½ = ½ at each detector.</p>`,
  facts: {
    rows: [
      ['φ = 0°', 'All photons reach D0'],
      ['φ = 90°', 'Fifty-fifty: cos²(45°) = 0.5'],
      ['φ = 180°', 'All photons reach D1'],
      ['Path detector on', 'Always 50/50, whatever φ is'],
      ['Arm blocked', 'Half the photons are lost, the rest split 50/50'],
    ],
    note: 'Photonic quantum chips use thousands of tiny Mach–Zehnder interferometers as programmable gates, with the phase set by a heater on one arm.',
  },
  quiz: [{
    q: 'The phase is set to φ = 180° and nobody watches the path. You send 100 photons. Where do they land?',
    options: ['All 100 in D0', 'All 100 in D1', 'About 50 in each', 'About 50 are lost'],
    answer: 1,
    why: 'P(D0) = cos²(90°) = 0, so the two paths cancel at D0. P(D1) = sin²(90°) = 1, so every photon arrives at D1.',
  }, {
    q: 'With the phase at 0° every photon reaches D0. You now block one arm. Out of 100 photons, about how many reach D0?',
    options: ['0', '25', '50', '100'],
    answer: 1,
    why: 'Half of the photons are absorbed by the block. The survivors are no longer in a superposition of two routes, so they split 50/50 at the second splitter, giving about 25 at each detector.',
  }, {
    q: 'A spring on one arm keeps a clear, lasting record whenever a photon passes it. Nobody ever reads the spring. What happens to the interference?',
    options: ['It stays, because nobody looked', 'It disappears, because a lasting record of the path now exists', 'It becomes stronger', 'It shifts by 90°'],
    answer: 1,
    why: 'A permanent trace of the route is a measurement, whether or not anyone reads it. The two routes can no longer combine, and each detector gets half of the photons.',
  }],
  terms: [
    ['Interference', 'Amplitudes from different paths add before they are squared, so they can reinforce or cancel each other.'],
    ['Beam splitter', 'A partly reflecting piece of glass. A single photon leaves it in a superposition of both outputs.'],
    ['Phase shifter', 'A part that delays one path by a fraction of a wavelength, shifting the phase of its amplitude by φ.'],
    ['Which-path information', 'A record of the route a photon took. A clear record destroys the interference even if nobody reads it; a blurry one only weakens it.'],
    ['Mach–Zehnder interferometer', 'Two beam splitters joined by two arms. With one qubit it is the circuit H, phase, H.'],
    ['Unitary process', 'A change that happens as one whole, with no lasting record of any step in between. Only possibilities exist in the middle, and their amplitudes combine.'],
  ],
  code: `
from qiskit import QuantumCircuit
from math import pi

phi = pi/3                # the phase slider

qc = QuantumCircuit(1, 1)
qc.h(0)                   # first beam splitter
qc.p(phi, 0)              # phase shifter in one arm
qc.h(0)                   # second beam splitter
qc.measure(0, 0)          # D0 = 0, D1 = 1

# P(0) = cos^2(phi/2), P(1) = sin^2(phi/2)
# run 40 shots and count the results
`,
  circuit: { wires: ['q0', 'c:c0'], ops: [{ g: '|0⟩', w: 0, cls: 'blue' }, { g: 'H', w: 0 }, { g: 'P(φ)', w: 0 }, { g: 'H', w: 0 }, { g: 'M', w: 0, to: 1 }] },

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const Y = 0.9;                       // beam height
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const st = { phi: Math.PI / 3, watch: false };
    const counts = [0, 0];
    const flash = [0, 0, 0];             // D0, D1, path detector

    root.add(kit.plate(13, 8.2, C.paper));

    // breadboard holes
    {
      const pts = [];
      for (let x = -6; x <= 6.01; x += 0.5) for (let z = -3.5; z <= 3.51; z += 0.5) pts.push(x, 0.19, z);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      const dots = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x8d97a6, size: 0.07, sizeAttenuation: true }));
      dots.layers.set(1); root.add(dots);
    }

    // key points of the beam paths
    const S = V(-4.8, Y, 2), A = V(-2.5, Y, 2), B = V(2.5, Y, 2), Cc = V(-2.5, Y, -2), D = V(2.5, Y, -2);
    const O0 = V(4.8, Y, -2), O1 = V(2.5, Y, -3.0);

    const beam = (a, b, color, op, r = 0.035) => {
      const dir = b.clone().sub(a), len = dir.length();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), kit.flat(color, op));
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
      m.layers.set(1); m.renderOrder = 4;
      return m;
    };
    const beams = [];
    for (const [a, b] of [[S, A], [A, B], [B, D], [A, Cc], [Cc, D], [D, O0], [D, O1]]) { const m = beam(a, b, C.red, 0.28); beams.push(m); root.add(m); }
    for (const [a, b] of [[S, A], [A, B], [B, D], [A, Cc], [Cc, D], [D, O0], [D, O1]]) root.add(kit.line([a, b], C.red, { opacity: 0.7 }));

    // path helper: returns k -> point along a polyline
    const pathOf = (pts) => {
      const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
      const tot = L[L.length - 1], out = new THREE.Vector3();
      return (k) => {
        const d = kit.clamp(k) * tot; let i = 1; while (i < L.length - 1 && d > L[i]) i++;
        return out.lerpVectors(pts[i - 1], pts[i], (d - L[i - 1]) / (L[i] - L[i - 1] || 1));
      };
    };

    // optics on posts
    const post = (x, z, h = 0.32) => {
      const base = kit.cyl(0.32, 0.07, C.dark); base.position.set(x, 0.18, z); root.add(base);
      const p = kit.cyl(0.09, h, C.steel); p.position.set(x, 0.25, z); root.add(p);
      const holder = kit.box(0.9, 0.05, 0.9, C.steel); holder.position.set(x, 0.5, z); root.add(holder);
    };
    const splitter = (x, z) => {
      post(x, z);
      const g = new THREE.Group(); g.position.set(x, 0, z);
      const cube = kit.glass(new THREE.BoxGeometry(0.7, 0.7, 0.7), C.sky, 0.12, 0.9); cube.position.y = Y; g.add(cube);
      const diag = kit.glass(new THREE.BoxGeometry(0.98, 0.7, 0.03), C.white, 0.5, 0.9); diag.position.y = Y; diag.rotation.y = Math.PI / 4; g.add(diag);
      root.add(g);
    };
    const mirror = (x, z, nx, nz) => {
      post(x, z);
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.PI / 4;
      const body = kit.box(1.0, 0.7, 0.08, C.gold); body.position.y = 0.55; g.add(body);
      const face = kit.box(0.94, 0.62, 0.02, C.white); face.position.set(0, 0.59, nx > 0 ? 0.05 : -0.05);
      g.add(face);
      root.add(g);
    };
    splitter(-2.5, 2);
    splitter(2.5, -2);
    mirror(2.5, 2, -1, -1);
    mirror(-2.5, -2, 1, 1);

    // phase shifter: glass slab on a rotating mount
    const px = 0, pz = 2;
    {
      const base = kit.cyl(0.4, 0.1, C.dark); base.position.set(px, 0.18, pz); root.add(base);
      const p = kit.cyl(0.09, 0.3, C.steel); p.position.set(px, 0.28, pz); root.add(p);
    }
    const tilt = new THREE.Group(); tilt.position.set(px, 0, pz); root.add(tilt);
    {
      const holder = kit.box(0.2, 0.05, 0.9, C.steel); holder.position.y = 0.55; tilt.add(holder);
      const slab = kit.glass(new THREE.BoxGeometry(0.14, 0.75, 0.85), C.violet, 0.28, 0.9); slab.position.y = Y; tilt.add(slab);
      for (const s of [-1, 1]) { const f = kit.box(0.05, 0.8, 0.04, C.dark); f.position.set(0, 0.52, s * 0.44); tilt.add(f); }
    }
    const knob = kit.cyl(0.2, 0.16, C.gold); knob.position.set(px + 0.55, 0.18, pz + 0.45); root.add(knob);
    const pointer = kit.box(0.05, 0.05, 0.2, C.ink); pointer.position.y = 0.16; knob.add(pointer);
    pointer.position.z = 0.1;

    // which-path detector on the lower arm
    const pathDet = new THREE.Group(); pathDet.position.set(0, 0, -2); root.add(pathDet);
    const pathLamp = kit.sphere(0.13, C.steel);
    const pathGlow = kit.glow(C.red, 1.1, 0);
    {
      const base = kit.cyl(0.32, 0.07, C.dark); base.position.y = 0.18; pathDet.add(base);
      const p = kit.cyl(0.09, 0.25, C.steel); p.position.y = 0.25; pathDet.add(p);
      const ring = kit.torus(0.38, 0.08, C.red); ring.position.y = Y; ring.rotation.z = Math.PI / 2; pathDet.add(ring);
      const cap = kit.rbox(0.5, 0.22, 0.4, C.paper, 0.08); cap.position.set(0, 1.4, 0); pathDet.add(cap);
      pathLamp.position.set(0, 1.7, 0); pathDet.add(pathLamp);
      pathGlow.position.copy(pathLamp.position); pathDet.add(pathGlow);
      const wire = kit.tube([[0, 1.3, 0], [0, 1.2, 0.2], [0, Y + 0.4, 0.1]], C.dark, 0.03); pathDet.add(wire);
      const pl = kit.label('path?', 0.3, { bg: '#fffaf2', border: '#e5484d' }); pl.position.set(0, 2.3, 0); pathDet.add(pl);
    }
    pathDet.visible = false;

    // source
    const src = kit.rbox(1.2, 1.2, 1.0, C.paper, 0.15); src.position.set(-5.4, 0.18, 2); root.add(src);
    {
      const stripe = kit.rbox(1.24, 0.12, 1.04, C.red, 0.15); stripe.position.set(-5.4, 0.98, 2); root.add(stripe);
      const lens = kit.cyl(0.2, 0.26, C.dark, 24); lens.rotation.z = -Math.PI / 2; lens.position.set(-4.82, Y, 2); root.add(lens);
      const l = kit.label('single photons', 0.34, { bg: '#fffaf2', border: '#14213d' }); l.position.set(-5.4, 2.1, 2); root.add(l);
    }
    const srcGlow = kit.glow(C.red, 1.0, 0.7); srcGlow.position.set(-4.7, Y, 2); root.add(srcGlow);

    // detectors
    const mkDet = (x, z, ry, col, name) => {
      const g = new THREE.Group(); g.position.set(x, 0.18, z); g.rotation.y = ry; root.add(g);
      const body = kit.rbox(0.9, 1.2, 1.1, C.paper, 0.14); g.add(body);
      const stripe = kit.rbox(0.94, 0.1, 1.14, col, 0.14); stripe.position.y = 1.2; g.add(stripe);
      const slit = kit.box(0.04, 0.4, 0.4, C.dark); slit.position.set(-0.46, Y - 0.18 - 0.0, 0); g.add(slit);
      const lamp = kit.sphere(0.15, C.steel); lamp.position.set(0, 1.4, 0); g.add(lamp);
      const gl = kit.glow(col, 1.3, 0); gl.position.copy(lamp.position); g.add(gl);
      return { g, lamp, gl, col, name };
    };
    const det0 = mkDet(5.35, -2, 0, C.blue, 'D0');
    const det1 = mkDet(2.5, -3.5, Math.PI / 2, C.orange, 'D1');
    const dets = [det0, det1];
    const lbls = [null, null];
    const setCount = (i) => {
      const d = dets[i];
      if (lbls[i]) { d.g.remove(lbls[i]); kit.disposeTree(lbls[i]); }
      const l = kit.label(`${d.name}  ${counts[i]}`, 0.6, { bg: '#fffaf2', border: '#14213d' });
      l.position.set(0, 2.25, 0);
      // keep label unrotated in world (sprites ignore rotation, position is local)
      d.g.add(l); lbls[i] = l;
    };
    setCount(0); setCount(1);

    // cables from detectors to a small control box
    const box = kit.rbox(0.9, 0.5, 0.6, C.dark, 0.1); box.position.set(5.2, 0.18, 0.6); root.add(box);
    root.add(kit.tube([[5.35, 0.3, -1.4], [5.3, 0.22, -0.4], [5.2, 0.4, 0.4]], C.dark, 0.04));
    root.add(kit.tube([[2.5, 0.3, -3.0], [3.6, 0.22, -2.9], [4.6, 0.25, -0.6], [5.0, 0.4, 0.5]], C.dark, 0.04));

    // photons: glows
    const gC = kit.glow(C.yellow, 0.9, 1), gA = kit.glow(C.yellow, 0.6, 0.6), gB = kit.glow(C.yellow, 0.6, 0.6);
    for (const g of [gC, gA, gB]) { g.visible = false; g.position.copy(S); root.add(g); }

    const deg = () => Math.round(THREE.MathUtils.radToDeg(st.phi));
    const pred = () => {
      const sim = new ctx.QSim(1); sim.h(0); sim.phase(0, st.phi); sim.h(0);
      const p1 = sim.p1(0);
      return st.watch ? [0.5, 0.5] : [1 - p1, p1];
    };
    const showCounts = () => {
      setCount(0); setCount(1);
      ctx.ui.set('counts', `${counts[0]} / ${counts[1]}`);
    };
    const show = () => {
      tilt.rotation.y = ((st.phi / Math.PI) - 1) * 0.6;
      knob.rotation.y = -st.phi;
      pathDet.visible = st.watch;
      const [a, b] = pred();
      ctx.ui.set('p0', (100 * a).toFixed(0) + '%');
      ctx.ui.set('p1', (100 * b).toFixed(0) + '%');
    };
    show();

    // fly one photon at the current settings; dur = seconds for the whole trip
    let busy = 0;
    const photon = async (dur) => {
      busy++;
      const watch = st.watch, phi = st.phi;
      let bit, arm = 0;
      if (watch) { arm = Math.random() < 0.5 ? 0 : 1; bit = Math.random() < 0.5 ? 0 : 1; }
      else { const s = new ctx.QSim(1); s.h(0); s.phase(0, phi); s.h(0); bit = Math.random() < s.p1(0) ? 1 : 0; }
      const out = bit ? O1 : O0;
      ctx.highlight(0);
      if (watch) {
        const path = pathOf([S, A, arm === 0 ? B : Cc, D, out]);
        gC.visible = true; gC.material.opacity = 1; gC.scale.setScalar(0.9);
        let flashed = false;
        await ctx.tween(dur, (k) => {
          gC.position.copy(path(k));
          ctx.highlight(k < 0.17 ? 1 : k < 0.83 ? 2 : 3);
          if (!flashed && k > 0.5 && arm === 1) { flashed = true; flash[2] = 1; }
        }, 'linear');
      } else {
        const leg1 = pathOf([S, A]), up = pathOf([A, B, D]), lo = pathOf([A, Cc, D]), leg3 = pathOf([D, out]);
        // between the splitters the photon is in both arms at once: two half-bright glows
        await ctx.tween(dur, (k) => {
          const stage = k < 0.17 ? 1 : k < 0.83 ? 2 : 3;
          ctx.highlight(stage);
          gC.visible = stage !== 2; gA.visible = gB.visible = stage === 2;
          if (stage === 1) { gC.position.copy(leg1(k / 0.17)); gC.scale.setScalar(0.9); }
          else if (stage === 2) { const u = (k - 0.17) / 0.66; gA.position.copy(up(u)); gB.position.copy(lo(u)); }
          else { const u = (k - 0.83) / 0.17; gC.position.copy(leg3(u)); gC.scale.setScalar(kit.lerp(1.3, 0.9, u)); }
        }, 'linear');
      }
      gC.visible = false; gA.visible = false; gB.visible = false;
      ctx.highlight(4);
      flash[bit] = 1; counts[bit]++; showCounts();
      busy--;
      return bit;
    };

    const stopAll = () => {
      for (const g of [gC, gA, gB]) g.visible = false;
      flash[0] = flash[1] = flash[2] = 0; ctx.highlight(-1);
    };

    return {
      view: { zoom: 0.78, target: [0, 0.6, 0] },
      callouts: [
        { title: 'Photon source', text: 'Fires one photon at a time into the maze.', icon: 'zap', color: C.red, side: 'l', at: [-5.4, 1.5, 2] },
        { title: 'First splitter', text: 'Puts the photon on both paths at once.', icon: 'split', color: C.blue, side: 'bl', at: [-2.5, 1.35, 2] },
        { title: 'Phase shifter', text: 'Delays one arm. Turn it with the slider.', icon: 'rotr', color: C.violet, side: 'b', at: [0, 1.4, 2] },
        { title: 'Mirror', text: 'Steers each path round the corner.', icon: 'layers', color: C.gold, side: 'tl', at: [-2.5, 1.3, -2] },
        { title: 'Second splitter', text: 'The paths meet. Amplitudes add here.', icon: 'wave', color: C.teal, side: 't', at: [2.5, 1.35, -2] },
        { title: 'Detectors', text: 'D0 and D1 count where the photons land.', icon: 'target', color: C.orange, side: 'tr', at: [2.5, 1.7, -3.5] },
      ],
      controls: [
        { type: 'slider', id: 'phi', label: 'Phase φ', min: 0, max: 360, step: 1, value: 60, unit: '°', onInput: (v) => { st.phi = THREE.MathUtils.degToRad(v); show(); } },
        { type: 'toggle', id: 'watch', label: 'Watch the path', value: false, onChange: (on) => { st.watch = !!on; show(); } },
        { type: 'button', label: 'One photon', icon: 'zap', onClick: () => { photon(1.4); } },
        { type: 'button', label: 'Clear', onClick: () => { counts[0] = counts[1] = 0; showCounts(); ctx.clearLog(); } },
        { type: 'readout', id: 'p0', label: 'P(D0)', value: '75%' },
        { type: 'readout', id: 'p1', label: 'P(D1)', value: '25%' },
        { type: 'readout', id: 'counts', label: 'Counts D0 / D1', value: '0 / 0' },
      ],
      update(dt, t) {
        for (let i = 0; i < 3; i++) flash[i] = Math.max(0, flash[i] - dt * 1.6);
        for (let i = 0; i < 2; i++) {
          const d = dets[i];
          d.lamp.material.color.set(flash[i] > 0.05 ? d.col : C.steel);
          d.gl.material.opacity = flash[i];
        }
        pathLamp.material.color.set(flash[2] > 0.05 ? C.red : C.steel);
        pathGlow.material.opacity = flash[2];
        srcGlow.material.opacity = 0.55 + 0.15 * Math.sin(t * 4);
      },
      async run() {
        counts[0] = counts[1] = 0; showCounts();
        const [p0] = pred(), N = 40;
        ctx.log(`φ = ${deg()}°, path detector ${st.watch ? 'ON' : 'off'}. Predicted P(D0) = ${(100 * p0).toFixed(0)}%, P(D1) = ${(100 * (1 - p0)).toFixed(0)}%.`);
        let n0 = 0;
        for (let i = 0; i < N; i++) {
          const bit = await photon(i < 3 ? 1.5 : 0.3);
          if (bit === 0) n0++;
          if (i === 2) ctx.log('The first three photons, one by one. Each lands at a single detector.', 'dim');
          if ((i + 1) % 10 === 0) ctx.log(`After ${i + 1} photons:  D0 = ${n0},  D1 = ${i + 1 - n0}`, 'hi');
        }
        ctx.highlight(-1);
        const f0 = n0 / N;
        ctx.log(`Measured D0 ${(100 * f0).toFixed(0)}%, D1 ${(100 * (1 - f0)).toFixed(0)}%.  Predicted D0 ${(100 * p0).toFixed(0)}%.`, 'ok');
        ctx.log(st.watch ? 'The path was recorded, so the paths could not interfere: 50/50.' : 'No path record: the two amplitudes added, so the paths can cancel.', 'dim');
        ctx.log('Amplitudes add like waves, so paths can cancel each other.', 'dim');
      },
      stop() { stopAll(); },
    };
  },
};
