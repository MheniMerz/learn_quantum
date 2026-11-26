// Decoherence: a qubit in |+⟩ is bumped by environment particles. Each hit entangles it a little with one
// environment qubit (controlled-Ry), and tracing that qubit out shrinks the Bloch arrow's x,y part by
// f = cos(θ/2). The fringe meter's contrast is that equatorial length. P(0) and P(1) stay at 50%.
export default {
  id: 'decoherence',
  title: 'Why the cat is never both',
  short: 'Decoherence',
  track: 'physics',
  kicker: 'Decoherence',
  blurb: 'Watch the surroundings leak away a qubit’s superposition, one bump at a time.',
  overview: {
    text: 'A qubit in a superposition can show interference. But air molecules and light bump into everything, and each bump copies a faint record of the qubit’s state into the surroundings. The odds of 0 and 1 stay put, yet the interference fades. Big objects get bumped far more, so a cat never shows a trace of it.',
    bullets: [
      { icon: 'sphere', text: 'The arrow shrinks toward the centre as the environment learns about the qubit.' },
      { icon: 'wave', text: 'The fringe meter flattens: the qubit no longer interferes with itself.' },
      { icon: 'snow', text: 'Cold and vacuum slow the process. That is why quantum computers are kept chilled and shielded.' },
    ],
  },
  deeper: `
    <h4>Two kinds of description</h4>
    <p>For a stone, the classical state fixes every measurement result in advance. For a quantum object, the state only gives probabilities, and these are not a stand-in for missing information: they are built into the world. A superposition is a state where more than one result is possible, and interference shows it.</p>
    <h4>Which-path records kill interference</h4>
    <p>Send a particle through two routes and let something record which one it took, even a spring that warms slightly. The fringes vanish and the odds become those of a ball. What matters is the physical trace, not anyone reading it. A pinball would leave sound, heat and scattered light everywhere, so it always behaves as if it took one route.</p>
    <h4>The measurement problem</h4>
    <p>Quantum theory has two kinds of process: smooth reversible evolution, and a measurement that gives one definite result. It does not say where one ends and the other begins. A collapse would have to reach distant detectors instantly. It cannot be used to send a signal, so it does not let anything outrun light, but it sits uneasily with relativity, and many physicists prefer to treat the quantum state as bookkeeping that is updated when new information arrives.</p>
    <h4>How decoherence helps</h4>
    <p>A real detector does not just flip one switch. It sets off an avalanche of thousands of electrons, and the result is copied into a memory and then into many records. Every part of that chain becomes entangled with the measured system. Look at the system alone and its interference has gone: it now behaves just like “either this or that”. The superposition has not vanished; it has spread out into the system and its surroundings together. To undo the measurement you would need to know and reverse the state of everything that holds the record, which is hopeless in practice. This is called decoherence. It explains why we never see interference between everyday alternatives. Whether it also explains why one definite result happens is still debated.</p>
    <h4>Is that the whole story?</h4>
    <p>Not everyone thinks so. In principle, one could still reverse the whole entangled process, so the result has not become truly irreversible. A reply says that a measurement is defined by a permanent, copied record, and a copied record cannot be reversed without breaking the copies. Views on the meaning of quantum probability also differ. Some treat it as a degree of belief that an observer updates, while the randomness itself belongs to nature. Others find that too personal. The question is open.</p>`,
  math: `
    <p>One collision rotates an environment qubit by θ only if the qubit is |1⟩:</p>
    <div class="eq">(|0⟩ + |1⟩)|e⟩/√2 → (|0⟩|e₀⟩ + |1⟩|e₁⟩)/√2, &nbsp; ⟨e₀|e₁⟩ = cos(θ/2)</div>
    <p>Ignoring the environment, the off-diagonal term of the qubit’s density matrix shrinks by f = cos(θ/2) per hit, so after n hits:</p>
    <div class="eq">coherence = f<sup>n</sup> &nbsp;→&nbsp; e<sup>−t/T₂</sup>, &nbsp; T₂ = 1 / (ν · ln(1/f))</div>
    <p>Here ν is the number of hits per second. The probabilities do not change:</p>
    <div class="eq">P(0) = P(1) = ½ &nbsp; at every step</div>
    <p>Fringe contrast V = √(x² + y²), the length of the Bloch arrow’s equatorial part. A hotter, denser environment raises ν, and a bigger object raises it further.</p>`,
  facts: {
    rows: [
      ['Per-hit factor here', 'f = cos(0.4) ≈ 0.92'],
      ['Probabilities', 'Stay 50 / 50 throughout'],
      ['Molecule (1 nm), room air', 'Toy figure: ~10⁻¹⁰ s'],
      ['Dust grain (10 µm), room air', 'Toy figure: ~10⁻²² s'],
      ['Cat (1 m), room air', 'Toy figure: ~10⁻³⁷ s'],
    ],
    note: 'The times are rough order-of-magnitude illustrations on a made-up scaling; real values depend on the environment and on how far apart the superposed positions are. Superconducting qubits sit near 0.01 K inside shielding, and still last only microseconds to milliseconds.',
  },
  quiz: [
    {
      q: 'During decoherence the arrow shrinks toward the centre. What happens to P(0) and P(1) for this qubit?',
      options: ['They drift toward 0%', 'They stay at 50% each', 'P(0) grows and P(1) shrinks', 'They swap places'],
      answer: 1,
      why: 'Only the equatorial part of the arrow shrinks. The height, which sets P(0) and P(1), is unchanged. What is lost is the ability to interfere.',
    },
    {
      q: 'Why does a dust grain show no quantum interference but a single molecule can?',
      options: [
        'Dust cannot be described by quantum theory',
        'The grain is bumped by so many particles that its surroundings quickly record its position',
        'Dust is always observed by people',
        'Dust has no mass',
      ],
      answer: 1,
      why: 'Bigger objects scatter far more air and light, so the record spreads into the environment almost at once and the interference is hidden.',
    },
    {
      q: 'Why are quantum computers cooled and shielded?',
      options: [
        'To make the qubits heavier',
        'To keep the environment from recording the qubits’ states',
        'To make the lasers brighter',
        'To slow the clock',
      ],
      answer: 1,
      why: 'Stray heat, gas and radiation act as the environment. Removing them lengthens the time that qubits keep their superpositions.',
    },
  ],
  terms: [
    ['Decoherence', 'The loss of a superposition’s ability to interfere, as the system becomes entangled with its environment.'],
    ['Coherence', 'How well a qubit keeps the fixed phase relationship between its 0 and 1 parts. Here, the equatorial length of the Bloch arrow.'],
    ['Environment', 'Everything that can interact with the system: air molecules, light, vibrations, stray fields.'],
    ['Which-path information', 'A physical record of which route a particle took. Even an unread record destroys interference.'],
    ['Measurement problem', 'The puzzle that quantum theory has no clear line between smooth evolution and a measurement with one definite result.'],
    ['T₂', 'The dephasing time: how long a qubit’s coherence takes to shrink by a factor of e.'],
  ],
  code: `
from qiskit import QuantumCircuit
from qiskit.quantum_info import DensityMatrix, partial_trace

theta = 0.8                          # strength of one collision
qc = QuantumCircuit(2)
qc.h(0)                              # qubit in |+>
qc.cry(theta, 0, 1)                  # environment qubit records |1>

rho = partial_trace(DensityMatrix(qc), [1])   # ignore the environment
coherence = 2 * abs(rho.data[0, 1])           # cos(theta/2) = 0.92
p1 = rho.data[1, 1].real                      # still 0.5

# n collisions: coherence = 0.92**n, p1 = 0.5 every time
`,

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
    const BC = V3(-2.4, 2.45, 0), RB = 1.5;                 // Bloch sphere centre and radius
    const THETA = 0.8;
    const st = { env: 0.8, size: 40, iso: false, active: false, r: 1, simT: 0 };

    // one collision, done with the simulator: system in |+⟩, environment qubit rotated if the system is |1⟩
    const F = (() => {
      const sim = new ctx.QSim(2);
      sim.h(0);
      const c = Math.cos(THETA / 2), s = Math.sin(THETA / 2);
      sim.apply([c, 0, -s, 0, s, 0, c, 0], 1, 0);
      const b = sim.bloch(0);
      return Math.hypot(b[0], b[1]);
    })();
    const LNF = -Math.log(F);

    // illustrative physics: real T₂ in room air (toy scaling) and the slowed on-screen clock
    const logSize = (u) => -15 + 15 * (u / 100);
    const logTreal = (u) => -10 - 3 * (logSize(u) + 9);
    const nameOf = (u) => { const l = logSize(u); return l < -12 ? 'electron-sized' : l < -7.5 ? 'molecule' : l < -3.5 ? 'dust grain' : l < -1 ? 'marble' : 'cat'; };
    const sup = (n) => String(n).replace(/-/g, '⁻').replace(/[0-9]/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]);
    const tScreen = () => {
      const base = Math.min(200, Math.max(0.05, 1.5 * Math.pow(10, 0.08 * (logTreal(st.size) + 10))));
      return (base / st.env) * (st.iso ? 12 : 1);
    };
    const nu = () => 1 / (tScreen() * LNF);                  // hits per second on screen
    const realText = () => {
      const L = logTreal(st.size) - Math.log10(st.env) + (st.iso ? 9 : 0);
      return '≈ 10' + sup(Math.round(L)) + ' s';
    };

    // ----- scene -----
    root.add(kit.plate(11.6, 7.4, C.paper));
    const stand = kit.cyl([0.5, 0.75], 0.5, C.dark); stand.position.set(BC.x, 0.18, 0); root.add(stand);
    const post = kit.cyl(0.09, 0.6, C.steel); post.position.set(BC.x, 0.68, 0); root.add(post);
    const bloch = kit.blochSphere({ radius: RB, labels: 'zx', color: C.orange });
    bloch.position.copy(BC); root.add(bloch);
    bloch.set(1, 0, 0);

    // object name labels (one shown at a time)
    const NAMES = ['electron-sized', 'molecule', 'dust grain', 'marble', 'cat'];
    const nameLab = {};
    for (const n of NAMES) { const l = kit.label('object: ' + n, 0.4, { bg: '#fffaf2', border: '#14213d' }); l.position.set(BC.x, 0.55, 1.7); l.visible = false; root.add(l); nameLab[n] = l; }
    const showName = () => { const n = nameOf(st.size); for (const k of NAMES) nameLab[k].visible = k === n; };
    showName();

    // isolation shell
    const shell = kit.glass(new THREE.BoxGeometry(4.2, 4.2, 4.2), C.sky, 0.07, 0.7); shell.position.copy(BC); shell.visible = false; root.add(shell);
    const shellLab = kit.label('VACUUM + COLD', 0.45, { bg: '#fffaf2', border: '#2f6fde' }); shellLab.position.set(BC.x, 5.0, 0); shellLab.visible = false; root.add(shellLab);

    // fringe meter
    const MX = 3.4, NB = 24, BW = 0.12, BS = 0.14, HMAX = 1.6, BY = 0.55;
    const meter = new THREE.Group(); meter.position.set(MX, 0, -0.4); meter.rotation.y = Math.PI / 4; root.add(meter);
    const mbase = kit.rbox(4.0, 0.16, 1.0, C.dark, 0.1); mbase.position.set(0, 0.18, 0); meter.add(mbase);
    const panel = kit.box(3.7, 2.3, 0.12, C.paper); panel.position.set(0, 0.34, -0.25); meter.add(panel);
    const stripe = kit.box(3.74, 0.1, 0.14, C.violet); stripe.position.set(0, 2.64, -0.25); meter.add(stripe);
    const bars = [];
    for (let k = 0; k < NB; k++) {
      const b = kit.box(BW, 1, 0.14, C.orange); b.position.set((k - (NB - 1) / 2) * BS, BY, -0.12); meter.add(b); bars.push(b);
    }
    meter.add(kit.line([[-1.7, BY + HMAX / 2, -0.02], [1.7, BY + HMAX / 2, -0.02]], C.ink, { dashed: true, opacity: 0.6 }));
    const mLab = kit.label('INTERFERENCE FRINGES', 0.42, { bg: '#fffaf2', border: '#8a4fd6' }); mLab.position.set(0, 3.25, -0.25); meter.add(mLab);
    const setBars = (V) => {
      for (let k = 0; k < NB; k++) {
        const h = HMAX * 0.5 * (1 + V * Math.cos((2 * Math.PI * k) / 12));
        bars[k].scale.y = Math.max(0.02, h);
      }
    };
    setBars(1);

    // environment particles
    const NP = 36, BOX = { x0: -5.1, x1: 0.3, y0: 0.7, y1: 4.5, z0: -2.5, z1: 2.5 };
    const parts = [];
    for (let i = 0; i < NP; i++) {
      const m = kit.sphere(0.13, C.yellow); root.add(m);
      const p = { m, pos: V3(0, 0, 0), vel: V3(0, 0, 0), mode: 'drift', age: 0, from: V3(0, 0, 0), to: V3(0, 0, 0), dur: 0.35, tagged: false };
      // deterministic start
      const h = (a) => { const v = Math.sin((i + 1) * 12.9898 + a * 78.233) * 43758.5453; return v - Math.floor(v); };
      p.pos.set(BOX.x0 + h(1) * (BOX.x1 - BOX.x0), BOX.y0 + h(2) * (BOX.y1 - BOX.y0), BOX.z0 + h(3) * (BOX.z1 - BOX.z0));
      const sp = 0.6 + 0.8 * h(4);
      p.vel.set(h(5) - 0.5, h(6) - 0.5, h(7) - 0.5).normalize().multiplyScalar(sp);
      m.position.copy(p.pos);
      parts.push(p);
    }
    const visCount = () => (st.iso ? 3 : Math.round(4 + 32 * st.env));
    const keepOut = () => (st.iso ? 2.6 : RB + 0.4);
    const randDir = () => V3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
    const tag = (p, on) => { p.tagged = on; p.m.material.color.set(on ? C.violet : C.yellow); };

    let shellFlash = 0;
    const showReadouts = () => {
      ctx.ui.set('coh', Math.round(st.r * 100) + '%');
      const z = bloch.vec[2];
      ctx.ui.set('p0', Math.round(50 * (1 + z)) + '%');
      ctx.ui.set('p1', Math.round(50 * (1 - z)) + '%');
      ctx.ui.set('treal', realText());
    };
    const show = () => { bloch.set(st.r, 0, 0); setBars(st.r); showReadouts(); };
    const prepare = () => {
      st.r = 1; st.simT = 0; st.active = true;
      for (const p of parts) { tag(p, false); if (p.mode !== 'drift') { p.mode = 'drift'; p.vel.copy(randDir()).multiplyScalar(0.9); } }
      show();
    };
    const hit = () => { st.r *= F; shellFlash = 1; show(); };
    const startHit = () => {
      const n = visCount();
      let pick = null;
      for (let t = 0; t < 8 && !pick; t++) { const p = parts[Math.floor(Math.random() * n)]; if (p && p.mode === 'drift') pick = p; }
      if (!pick) { hit(); return; }
      const dir = pick.pos.clone().sub(BC).normalize();
      pick.mode = 'in'; pick.age = 0; pick.dur = 0.35;
      pick.from.copy(pick.pos); pick.to.copy(BC).addScaledVector(dir, RB + 0.12); pick.dir = dir;
    };
    const poisson = (lam) => { let L = Math.exp(-lam), k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L && k < 60); return k - 1; };
    const setIso = (on) => { st.iso = !!on; shell.visible = st.iso; shellLab.visible = st.iso; showReadouts(); };
    show();

    return {
      view: { zoom: 0.82, target: [0.5, 1.9, 0] },
      callouts: [
        { title: 'The qubit', text: 'Starts in |+⟩, a fair blend of 0 and 1.', icon: 'sphere', color: C.orange, side: 'tl', at: () => bloch.localToWorld(bloch.point(0, 0, 1)) },
        { title: 'Arrow shrinks', text: 'Each hit shortens the arrow toward the centre.', icon: 'rotr', color: C.red, side: 't', at: () => bloch.tip.getWorldPosition(new THREE.Vector3()) },
        { title: 'Environment', text: 'Air molecules and light bump into the qubit.', icon: 'globe', color: C.teal, side: 'l', at: [-4.6, 2.2, 1.6] },
        { title: 'Tagged particle', text: 'A hit leaves a record in the particle: it turns violet.', icon: 'search', color: C.violet, side: 'bl', at: [-3.4, 1.0, 2.0] },
        { title: 'Fringe meter', text: 'Its contrast is the arrow’s equatorial length.', icon: 'wave', color: C.violet, side: 'tr', at: [MX, 2.7, -0.4] },
        { title: 'Odds stay 50/50', text: 'The height of the arrow never changes.', icon: 'dice', color: C.blue, side: 'r', at: [BC.x + 1.3, BC.y + 0.05, 0.6] },
      ],
      controls: [
        { type: 'slider', id: 'env', label: 'Environment', min: 5, max: 100, step: 1, value: 80, unit: '%', onInput: (v) => { st.env = Math.max(0.05, v / 100); showReadouts(); } },
        { type: 'slider', id: 'size', label: 'Object size', min: 0, max: 100, step: 1, value: 40, format: (v) => nameOf(+v), onInput: (v) => { st.size = +v; showName(); showReadouts(); } },
        { type: 'toggle', id: 'iso', label: 'Isolate (vacuum + cold)', value: false, onChange: (on) => setIso(on) },
        { type: 'button', label: 'Prepare |+⟩', icon: 'play', primary: true, onClick: () => prepare() },
        { type: 'break' },
        { type: 'readout', id: 'coh', label: 'Coherence', value: '100%' },
        { type: 'readout', id: 'p0', label: 'P(0)', value: '50%' },
        { type: 'readout', id: 'p1', label: 'P(1)', value: '50%' },
        { type: 'readout', id: 'treal', label: 'Toy T₂ (illustrative)', value: '≈ 10⁻¹⁰ s' },
      ],
      update(dt, t) {
        if (st.active) {
          st.simT += dt;
          const n = poisson(nu() * dt);
          for (let i = 0; i < n; i++) startHit();
        }
        const n = visCount(), slow = st.iso ? 0.35 : 1, ko = keepOut();
        for (let i = 0; i < NP; i++) {
          const p = parts[i];
          p.m.visible = i < n || p.mode !== 'drift';
          if (p.mode === 'in') {
            p.age += dt;
            const k = Math.min(1, p.age / p.dur);
            p.pos.lerpVectors(p.from, p.to, k);
            if (k >= 1) { hit(); tag(p, true); p.mode = 'out'; p.age = 0; p.vel.copy(p.dir).multiplyScalar(2.2); }
          } else if (p.mode === 'out') {
            p.age += dt; p.pos.addScaledVector(p.vel, dt);
            if (p.age > 0.9) { p.mode = 'drift'; p.vel.copy(randDir()).multiplyScalar(0.9); if (p.vel.dot(p.pos.clone().sub(BC)) < 0) p.vel.negate(); }
          } else {
            p.pos.addScaledVector(p.vel, dt * slow);
            if (p.pos.x < BOX.x0 || p.pos.x > BOX.x1) p.vel.x *= -1;
            if (p.pos.y < BOX.y0 || p.pos.y > BOX.y1) p.vel.y *= -1;
            if (p.pos.z < BOX.z0 || p.pos.z > BOX.z1) p.vel.z *= -1;
            p.pos.x = Math.min(BOX.x1, Math.max(BOX.x0, p.pos.x));
            p.pos.y = Math.min(BOX.y1, Math.max(BOX.y0, p.pos.y));
            p.pos.z = Math.min(BOX.z1, Math.max(BOX.z0, p.pos.z));
            const d = p.pos.clone().sub(BC), L = d.length();
            if (L < ko) { d.divideScalar(L || 1); p.pos.copy(BC).addScaledVector(d, ko); const vn = p.vel.dot(d); if (vn < 0) p.vel.addScaledVector(d, -2 * vn); }
          }
          p.m.position.copy(p.pos);
        }
        shellFlash = Math.max(0, shellFlash - dt * 4);
        bloch.tip.scale.setScalar(1 + 0.5 * shellFlash);
      },
      async run() {
        ctx.clearLog();
        const waitSim = async (target) => { let g = 0; while (st.simT < target && g++ < 4000) await ctx.wait(0.05); };
        const phase = async (label, secs) => {
          prepare();
          ctx.log(`${label}: T₂ on screen about ${tScreen().toFixed(1)} s (screen time is slowed).`, 'dim');
          for (let k = 1; k <= secs; k++) {
            await waitSim(k);
            ctx.log(`t = ${k} s:  coherence ${Math.round(st.r * 100)}%,  P(0) = ${Math.round(50 * (1 + bloch.vec[2]))}%, P(1) = ${Math.round(50 * (1 - bloch.vec[2]))}%`, k === secs ? 'hi' : '');
          }
          return st.r;
        };
        setIso(false); ctx.ui.set('iso', false);
        ctx.log(`Qubit in |+⟩ (${nameOf(st.size)}), environment ${Math.round(st.env * 100)}%. Real-world scale in room air: ${realText()} (order of magnitude only).`);
        const a = await phase('Open to the air', 5);
        ctx.log(`Probabilities are still 50 / 50, but only ${Math.round(a * 100)}% of the interference is left.`, 'warn');
        setIso(true); ctx.ui.set('iso', true);
        await ctx.wait(0.5);
        const b = await phase('Isolated: vacuum and cold', 5);
        ctx.log(`${Math.round(b * 100)}% of the coherence is left. Fewer bumps, slower loss.`, 'ok');
        ctx.log('A bigger object is bumped more often. Quantum computers are cooled and shielded to keep qubits coherent.', 'dim');
      },
      stop() {
        st.active = false;
        for (const p of parts) { if (p.mode !== 'drift') { p.mode = 'drift'; p.vel.copy(randDir()).multiplyScalar(0.9); } }
      },
    };
  },
};
