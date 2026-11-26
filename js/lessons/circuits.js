// Lesson 7: Build a circuit. A 3-qubit circuit board in 3D with a probability bar chart behind it.
const MAX_GATES = 8;
const PRESETS = {
  empty: [],
  bell: [{ g: 'H', q: 0 }, { g: 'CX', c: 0, t: 1 }],
  ghz: [{ g: 'H', q: 0 }, { g: 'CX', c: 0, t: 1 }, { g: 'CX', c: 1, t: 2 }],
  all: [{ g: 'H', q: 0 }, { g: 'H', q: 1 }, { g: 'H', q: 2 }],
};
const specOf = (gates) => ({
  wires: ['q0', 'q1', 'q2', 'c:c'],
  ops: [
    ...gates.map((o) => (o.g === 'CX' ? { g: 'CX', c: o.c, t: o.t } : { g: o.g, w: o.q })),
    { g: 'M', w: 0, to: 3 }, { g: 'M', w: 1, to: 3, same: true }, { g: 'M', w: 2, to: 3, same: true },
  ],
});

export default {
  id: 'circuits',
  title: 'Build a circuit',
  short: 'Build a circuit',
  track: 'computing',
  kicker: 'Quantum circuits',
  blurb: 'Drop gates onto three qubit rails and see the odds of every 3-bit result.',
  overview: {
    text: 'A quantum program is a circuit: each qubit is a rail, and gates are blocks placed on it from left to right. At the end every qubit is measured. The bars behind the board show how likely each of the eight 3-bit answers is.',
    bullets: [
      { icon: 'gate', text: 'H, X and Z act on one rail. A CNOT joins two rails with a dot and a ⊕.' },
      { icon: 'hist', text: 'The bars are probabilities: one for each of 000 to 111.' },
      { icon: 'repeat', text: 'Run repeats the whole circuit 200 times, because each shot gives a single random answer.' },
    ],
  },
  deeper: `
    <p>A classical computer works in three steps. Load the input bits, send them through a long sequence of gates, then read the output bits. An adding circuit given 0101 and 0010 hands back 0111, which is 5 + 2 = 7. A quantum computer follows the same three steps, with qubits in place of bits.</p>
    <h4>What changes in the middle</h4>
    <p>Between loading and reading, the qubits can be in superposition and can be entangled. Three qubits have eight amplitudes, one for each answer from 000 to 111, and the gates act on all of them together. In a simple circuit like this one the whole run is one unitary process, and nobody, not even in principle, may find out the value of a qubit in the middle: a stray reading or lasting trace would destroy the interference. Larger programs do use planned measurements partway through, for error correction or teleportation, designed so that the useful information survives. The circuit has the same number of qubits at the output as at the input, which also makes the whole thing reversible.</p>
    <h4>A trap to avoid</h4>
    <p>You can prepare every input qubit as an equal blend and so feed in all the numbers from 0 to 7 at once. It is tempting to think that you then read all the answers. You do not. The final reading gives one bit string, chosen at random with probabilities fixed by the amplitudes. A useful program has to be designed so that interference makes wrong answers cancel and the wanted answer likely.</p>
    <h4>Factoring as the example</h4>
    <p>Peter Shor showed in 1994 how to do this for factoring, which means splitting a number into primes. Checking a proposed factor is easy, just divide. Finding the factors of a number with hundreds of digits is very hard for the best known classical methods, because the time grows almost exponentially with the number of digits. That difficulty protects much of the encryption used on the web. Shor’s circuit gives candidate factors that are only probably right. This is acceptable because each candidate is quickly checked, and a failed run can simply be repeated. The time needed grows only slowly with the length of the number.</p>
    <h4>What it will not do</h4>
    <p>Most problems that are hard for ordinary computers are not known to be any easier for quantum ones. Factoring and searching are special because their structure matches what interference can do. Another important use is simulating molecules, which is the original reason for building such machines.</p>
    <p>In this lesson the circuit is run for 200 shots. Each shot is one random bit string, and the bars show how the shots pile up.</p>`,
  math: `
    <p>Three qubits have 2<sup>3</sup> = 8 amplitudes, one for each answer:</p>
    <div class="eq">|ψ⟩ = α<sub>000</sub>|000⟩ + α<sub>001</sub>|001⟩ + … + α<sub>111</sub>|111⟩</div>
    <p>Each gate changes the amplitudes. The probability of an answer is its amplitude squared:</p>
    <div class="eq">P(x) = |α<sub>x</sub>|² &nbsp; with &nbsp; Σ P(x) = 1</div>
    <p>H on q0, then CNOT q0→q1, then CNOT q1→q2 makes the GHZ state:</p>
    <div class="eq">(|000⟩ + |111⟩)/√2</div>
    <p>Bit order follows Qiskit: in |q2 q1 q0⟩ the leftmost bit is q2 and the rightmost is q0.</p>`,
  facts: {
    rows: [
      ['Bit order', 'Leftmost bit is q2, rightmost is q0 (Qiskit order)'],
      ['H', 'Superposition: |0⟩ → (|0⟩ + |1⟩)/√2'],
      ['X', 'Bit flip: swaps |0⟩ and |1⟩'],
      ['Z', 'Phase flip: |1⟩ → −|1⟩'],
      ['CNOT ↓', 'Flips the next rail down if this rail is 1 (q2 wraps to q0)'],
      ['Limit', '8 gates on this board'],
    ],
    note: 'Real quantum programs are circuits like this one, only with many more qubits and thousands of gates, run for thousands of shots.',
  },
  quiz: [{
    q: 'You build H on q0, then CNOT q0→q1, then CNOT q1→q2, and run 200 shots. Which results appear?',
    options: ['Only 000', 'Only 111', 'About half 000 and half 111', 'All eight results equally'],
    answer: 2,
    why: 'This is the GHZ state (|000⟩ + |111⟩)/√2. All three qubits always agree, and which way they agree is random.',
  }, {
    q: 'A circuit puts all 3 input qubits into equal blends, so every number from 0 to 7 is present. Why can you not just read out the answers for all of them?',
    options: ['You can, but it takes many shots', 'A reading gives only one random bit string, so the circuit must make the wanted answer likely', 'Qubits cannot stay in superposition inside a circuit', 'The first gate destroys the blend'],
    answer: 1,
    why: 'A measurement returns one result chosen with probabilities set by the amplitudes. Useful quantum programs use interference to raise the probability of the answer they want.',
  }, {
    q: 'A quantum factoring run sometimes gives a number that is not a true factor. Why is that acceptable?',
    options: ['It never happens', 'A candidate factor is easy to check by division, so a failed run can be repeated', 'Users cannot tell the difference', 'The errors cancel over many runs'],
    answer: 1,
    why: 'Factoring is hard to do but easy to check. A wrong candidate is spotted at once, and a few repeats are enough to find the right factors.',
  }],
  terms: [
    ['Quantum circuit', 'A list of gates applied to qubits in order, followed by measurement.'],
    ['Gate', 'A reversible operation on one or more qubits, such as H, X, Z or CNOT.'],
    ['Shot', 'One run of the whole circuit ending in a measurement. It gives one bit string.'],
    ['GHZ state', 'The three-qubit entangled state (|000⟩ + |111⟩)/√2.'],
    ['Probability distribution', 'The chance of each possible measured bit string, found by squaring the amplitudes.'],
  ],
  code: `
from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator

qc = QuantumCircuit(3, 3)
qc.h(0)                   # superposition on q0
qc.cx(0, 1)               # CNOT q0 -> q1
qc.cx(1, 2)               # CNOT q1 -> q2
qc.measure([0, 1, 2], [0, 1, 2])

counts = AerSimulator().run(qc, shots=200).result().get_counts()
# e.g. {'000': 98, '111': 102}  (q2 is the leftmost bit)
`,
  circuit: specOf(PRESETS.ghz),

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const RZ = [2.0, 0.8, -0.4];                 // rail z for q0, q1, q2
    const SLOT = (i) => -4.2 + i * 1.1;          // x of gate column i
    const RAIL_Y = 0.6, TOP = 0.95;
    const BAR_Z = -2.9, BAR_X = (i) => -4.0 + i * 1.15, BAR_H = 2.4;
    let gates = PRESETS.ghz.map((g) => ({ ...g }));
    let selQ = 0;
    let shown = new Array(8).fill(0);            // bar heights as probabilities

    root.add(kit.plate(13, 8.2, C.paper));

    // ---- circuit board with three rails
    const board = kit.rbox(10.6, 0.25, 4.0, C.sand, 0.3); board.position.set(-0.6, 0.18, 0.9); root.add(board);
    const names = ['q0', 'q1', 'q2'];
    for (let q = 0; q < 3; q++) {
      const rg = new THREE.CylinderGeometry(0.07, 0.07, 9.6, 12); rg.rotateZ(Math.PI / 2);
      const rail = kit.mesh(rg, C.steel); rail.position.set(-0.1, RAIL_Y, RZ[q]);
      root.add(rail);
      const nm = kit.label(names[q], 0.42, { bg: '#fffaf2', border: '#14213d' }); nm.position.set(-5.45, 0.85, RZ[q]); root.add(nm);
      for (let i = 0; i < MAX_GATES; i++) {          // slot pads
        const pad = kit.box(0.9, 0.03, 0.9, C.cream); pad.position.set(SLOT(i), 0.43, RZ[q]); root.add(pad);
      }
    }
    for (let i = 0; i < MAX_GATES; i++) {
      const nr = kit.label(String(i + 1), 0.24, { color: '#7b8494' }); nr.position.set(SLOT(i), 0.55, 3.0); root.add(nr);
    }

    // ---- detectors at the right end
    const lamps = [];
    for (let q = 0; q < 3; q++) {
      const det = kit.device(0.9, 0.6, 0.8, C.paper, null, C.teal); det.position.set(5.6, 0.18, RZ[q]); root.add(det);
      const lamp = kit.sphere(0.15, C.steel); lamp.position.set(5.6, 1.0, RZ[q]); root.add(lamp);
      const gl = kit.glow(C.orange, 1.1, 0); gl.position.copy(lamp.position); root.add(gl);
      lamps.push({ lamp, gl });
      root.add(kit.tube([[4.9, RAIL_Y, RZ[q]], [5.0, 0.5, RZ[q]], [5.15, 0.45, RZ[q]]], C.dark, 0.06));
      const dl = kit.label('q' + q, 0.3, { color: '#14213d' }); dl.position.set(5.6, 1.55, RZ[q]); root.add(dl);
    }
    const lampsShow = (key) => {                       // key like '101', q2 leftmost
      lamps.forEach((l, q) => {
        const bit = key ? +key[2 - q] : -1;
        l.lamp.material.color.set(bit === 1 ? C.orange : bit === 0 ? C.blue : C.steel);
        l.gl.material.opacity = bit >= 0 ? 0.8 : 0;
        l.gl.material.color.set(bit === 1 ? C.orange : C.blue);
      });
    };

    // ---- bar chart behind the board
    const stage = kit.rbox(9.9, 0.12, 1.5, C.paper, 0.2); stage.position.set(0, 0.18, BAR_Z); root.add(stage);
    const bars = [], pctLabels = new Array(8).fill(null), pctGroup = new THREE.Group(); root.add(pctGroup);
    for (let i = 0; i < 8; i++) {
      const b = kit.box(0.72, 1, 0.72, C.steel); b.position.set(BAR_X(i), 0.3, BAR_Z); b.scale.y = 0.03; root.add(b); bars.push(b);
      const key = i.toString(2).padStart(3, '0');
      const l = kit.label(key, 0.36, { bg: '#fffaf2', border: '#14213d' }); l.position.set(BAR_X(i), 0.55, BAR_Z + 1.0); root.add(l);
    }
    const setBars = (p) => {
      p.forEach((v, i) => {
        bars[i].scale.y = Math.max(0.03, v * BAR_H);
        bars[i].material.color.set(v > 0.005 ? C.orange : C.steel);
      });
    };
    const setPct = (p) => {
      for (const l of pctLabels) if (l) { pctGroup.remove(l); kit.disposeTree(l); }
      p.forEach((v, i) => {
        pctLabels[i] = null;
        if (v < 0.005) return;
        const l = kit.label(`${(100 * v).toFixed(v < 0.1 || v > 0.995 ? 1 : 0).replace(/\.0$/, '')}%`, 0.4, { color: '#14213d' });
        l.position.set(BAR_X(i), 0.3 + Math.max(0.03, v * BAR_H) + 0.3, BAR_Z); pctGroup.add(l); pctLabels[i] = l;
      });
    };

    // ---- gate blocks, rebuilt on every change
    let gateGroup = new THREE.Group(); root.add(gateGroup);
    const COL = { H: C.blue, X: C.orange, Z: C.green };
    const buildGates = () => {
      root.remove(gateGroup); kit.disposeTree(gateGroup);
      gateGroup = new THREE.Group(); root.add(gateGroup);
      gates.forEach((o, i) => {
        const x = SLOT(i);
        if (o.g === 'CX') {
          const zc = RZ[o.c], zt = RZ[o.t];
          const dot = kit.sphere(0.17, C.dark); dot.position.set(x, TOP - 0.2, zc); gateGroup.add(dot);
          const ring = kit.torus(0.3, 0.06, C.dark); ring.position.set(x, TOP - 0.2, zt); gateGroup.add(ring);
          const disc = kit.cyl(0.3, 0.1, C.paper, 24); disc.position.set(x, TOP - 0.3, zt); gateGroup.add(disc);
          for (const r of [0, Math.PI / 2]) { const bar = kit.box(0.6, 0.06, 0.07, C.dark); bar.position.set(x, TOP - 0.2, zt); bar.rotation.y = r; gateGroup.add(bar); }
          const dz = zt - zc, len = Math.abs(dz);
          const link = kit.box(0.1, 0.1, len, C.dark); link.position.set(x, TOP - 0.25, (zc + zt) / 2); gateGroup.add(link);
        } else {
          const b = kit.rbox(0.8, 0.5, 0.8, COL[o.g], 0.15); b.position.set(x, 0.46, RZ[o.q]); gateGroup.add(b);
          const l = kit.label(o.g, 0.5, { color: '#ffffff' }); l.position.set(x, 1.0, RZ[o.q]); gateGroup.add(l);
        }
      });
    };

    // ---- simulation
    const simOf = () => {
      const s = new ctx.QSim(3);
      for (const o of gates) { if (o.g === 'H') s.h(o.q); else if (o.g === 'X') s.x(o.q); else if (o.g === 'Z') s.z(o.q); else s.cx(o.c, o.t); }
      return s;
    };
    const animateBars = async (target, dur = 0.5) => {
      const from = shown.slice();
      shown = target.slice();
      setPct(target);
      await ctx.tween(dur, (k) => setBars(from.map((f, i) => kit.lerp(f, target[i], k))));
      setBars(target);
    };
    const refresh = async (animated = true) => {
      buildGates();
      ctx.setCircuit(specOf(gates));
      ctx.highlight(-1);
      lampsShow(null);
      const p = simOf().probs();
      if (animated) await animateBars(p); else { shown = p.slice(); setBars(p); setPct(p); }
    };
    // initial state, no animation
    buildGates(); { const p = simOf().probs(); shown = p.slice(); setBars(p); setPct(p); }
    lampsShow(null);

    const add = (o) => {
      if (gates.length >= MAX_GATES) { ctx.log('The board is full: 8 gates at most. Press Undo or Clear to make room.', 'warn'); return; }
      gates.push(o); ctx.ui.set('preset', 'custom'); refresh();
    };

    // ---- marker that travels the rails during Run
    const marker = new THREE.Group();
    { const ball = kit.sphere(0.17, C.yellow); marker.add(ball); const g = kit.glow(C.yellow, 1.2, 0.9); marker.add(g); }
    marker.position.set(-4.9, TOP, RZ[0]); marker.visible = false; root.add(marker);
    const moveTo = async (x, z, dur) => {
      const x0 = marker.position.x, z0 = marker.position.z;
      await ctx.tween(dur, (k) => marker.position.set(kit.lerp(x0, x, k), TOP, kit.lerp(z0, z, k)));
    };
    const firstCx = () => { const i = gates.findIndex((o) => o.g === 'CX'); return i < 0 ? 1 : i; };

    return {
      view: { zoom: 0.8, target: [1.0, 1.0, 0.5] },
      callouts: [
        { title: 'Qubit rails', text: 'One rail per qubit. Time runs left to right.', icon: 'layers', color: C.blue, side: 'bl', at: [-5.2, 0.7, RZ[0]] },
        { title: 'Gate blocks', text: 'Each block is one gate, in the order placed.', icon: 'gate', color: C.orange, side: 'tl', at: () => [SLOT(0), 1.1, RZ[gates[0] ? (gates[0].q ?? gates[0].c) : 0]] },
        { title: 'CNOT', text: 'Dot on the control rail, ⊕ on the target.', icon: 'link', color: C.violet, side: 'b', at: () => { const o = gates[firstCx()]; const i = firstCx(); return o && o.g === 'CX' ? [SLOT(i), 0.9, RZ[o.t]] : [SLOT(1), 0.9, RZ[1]]; } },
        { title: 'Detectors', text: 'Lamps show the last shot: 0 blue, 1 orange.', icon: 'eye', color: C.teal, side: 'br', at: [5.6, 1.2, RZ[2]] },
        { title: 'Probability bars', text: 'Taller bar, likelier result.', icon: 'hist', color: C.orange, side: 't', at: () => [BAR_X(7), 2.8, BAR_Z] },
        { title: 'Bit order', text: 'Leftmost bit is q2, rightmost is q0.', icon: 'list', color: C.blue, side: 'l', at: [BAR_X(1), 0.7, BAR_Z + 1.0] },
      ],
      controls: [
        { type: 'select', id: 'qubit', label: 'Qubit', options: [['0', 'q0'], ['1', 'q1'], ['2', 'q2']], value: '0', onChange: (v) => { selQ = +v || 0; } },
        { type: 'button', label: 'H', icon: 'gate', onClick: () => add({ g: 'H', q: selQ }) },
        { type: 'button', label: 'X', onClick: () => add({ g: 'X', q: selQ }) },
        { type: 'button', label: 'Z', onClick: () => add({ g: 'Z', q: selQ }) },
        { type: 'button', label: 'CNOT ↓', icon: 'link', onClick: () => add({ g: 'CX', c: selQ, t: (selQ + 1) % 3 }) },
        { type: 'button', label: 'Undo', onClick: () => { if (gates.length) { gates.pop(); ctx.ui.set('preset', 'custom'); refresh(); } } },
        { type: 'button', label: 'Clear', onClick: () => { gates = []; ctx.ui.set('preset', 'empty'); refresh(); } },
        { type: 'select', id: 'preset', label: 'Preset', options: [['empty', 'Empty'], ['bell', 'Bell pair'], ['ghz', 'GHZ state'], ['all', 'Superpose all'], ['custom', 'Custom']], value: 'ghz',
          onChange: (v) => { if (PRESETS[v]) { gates = PRESETS[v].map((g) => ({ ...g })); refresh(); } } },
      ],
      async run() {
        marker.visible = true; marker.position.set(-4.9, TOP, RZ[0]);
        lampsShow(null);
        setBars(simOf().probs());
        const n = gates.length;
        ctx.log(`Circuit: ${n} gate${n === 1 ? '' : 's'}${n ? ' (' + gates.map((o) => (o.g === 'CX' ? `CX q${o.c}→q${o.t}` : `${o.g} q${o.q}`)).join(', ') + ')' : ', nothing on the rails'}.`);
        for (let i = 0; i < n; i++) {
          const o = gates[i];
          ctx.highlight(i);
          if (o.g === 'CX') { await moveTo(SLOT(i), RZ[o.c], 0.4); await moveTo(SLOT(i), RZ[o.t], 0.3); }
          else await moveTo(SLOT(i), RZ[o.q], 0.4);
        }
        ctx.highlight(n);
        await moveTo(5.0, RZ[1], 0.5);
        const sim = simOf();
        const ideal = sim.probs();
        // 200 shots, sampled and drawn in five batches of 40
        const total = {};
        let done = 0;
        for (let b = 0; b < 5; b++) {
          const part = sim.sample(40);
          for (const k in part) total[k] = (total[k] || 0) + part[k];
          done += 40;
          const freq = ideal.map((_, i) => (total[i.toString(2).padStart(3, '0')] || 0) / done);
          const last = sim.sample(1); const lastKey = Object.keys(last)[0];
          lampsShow(lastKey);
          await animateBars(freq, 0.4);
        }
        marker.visible = false;
        const keys = Object.keys(total).sort();
        ctx.log(`Counts after 200 shots: {${keys.map((k) => `'${k}': ${total[k]}`).join(', ')}}`, 'ok');
        const exp = ideal.map((p, i) => (p > 0.005 ? `${i.toString(2).padStart(3, '0')} ${(100 * p).toFixed(0)}%` : null)).filter(Boolean);
        ctx.log(`Predicted: ${exp.join(', ')}.  Bit order: q2 q1 q0.`, 'hi');
        ctx.log('A quantum program is a list of gates, then measurement, repeated many times.', 'dim');
        ctx.highlight(-1);
      },
      stop() {
        marker.visible = false; lampsShow(null); ctx.highlight(-1);
        shown = simOf().probs(); setBars(shown); setPct(shown);
      },
    };
  },
};
