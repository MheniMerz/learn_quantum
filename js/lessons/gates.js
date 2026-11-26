// Lesson 4: Turn the qubit. Single-qubit gates are rotations of the Bloch sphere about an axis.
const mat = (a, b, c, d, pre = '') =>
  pre + '<span style="display:inline-block;vertical-align:middle;text-align:center;border-left:2px solid currentColor;border-right:2px solid currentColor;border-radius:6px;padding:0 .55em;line-height:1.35">' +
  `${a}&emsp;${b}<br>${c}&emsp;${d}</span>`;

export default {
  id: 'gates',
  title: 'Turn the qubit',
  short: 'Quantum gates',
  track: 'computing',
  kicker: 'Quantum gates',
  blurb: 'Gates turn the qubit’s arrow around the Bloch sphere. Press the keys and watch the true path.',
  overview: {
    text: 'A quantum gate changes the state of a qubit, and on the Bloch sphere every gate is a rotation. X, Y and Z are half turns about the x, y and z axes. H is a half turn about a tilted axis. S and T are smaller turns about z. Press a key and watch the arrow swing round.',
    bullets: [
      { icon: 'rotr', text: 'The coloured rod shows the axis the arrow turns around.' },
      { icon: 'gate', text: 'X flips 0 and 1. Z flips the sign of |1⟩. H makes and unmakes superpositions.' },
      { icon: 'shuffle', text: 'Order matters: H then Z is not the same as Z then H.' },
    ],
  },
  deeper: `
    <p>An ordinary logic gate throws information away. An AND gate takes in two bits and gives out one, and an output of 0 could have come from three different inputs. XOR has the same problem. Look at the output and you cannot work out what went in, so these gates are not reversible.</p>
    <h4>Gates that can be undone</h4>
    <p>A quantum gate has to be a unitary process, one that leaves no record of any value inside it. That forces two rules. The gate must be reversible, so the input can always be recovered from the output. It must also give out as many qubits as it takes in. On the Bloch sphere a single-qubit gate is a rotation, and the opposite rotation undoes it. This is why H followed by H changes nothing.</p>
    <h4>A small set is enough</h4>
    <p>Theorists have shown that one-qubit rotations together with CNOT can build any computation on qubits. A short fixed menu also works: H, T and CNOT can approximate any computation as closely as you like. H and CNOT on their own are not enough. Circuits made only from them, even with S added, can be simulated efficiently on an ordinary computer.</p>
    <ul>
    <li>One-qubit rotations, such as H, which turns a definite state into an equal blend, and T. For a photon this can be a crystal that turns the polarisation by 45°. For the magnet of an atomic nucleus it is a short magnetic pulse.</li>
    <li>A two-qubit gate that flips one qubit, the target, when the other, the control, is 1. This is CNOT. Unlike classical XOR it passes the control through unchanged, and that makes it reversible.</li>
    </ul>
    <h4>What CNOT does to a blend</h4>
    <p>If the control is plainly |0⟩ or |1⟩, CNOT behaves like a classical gate. Now put the control in (|0⟩ + |1⟩)/√2 and the target in |0⟩. The |0⟩ possibility leaves the target alone and the |1⟩ possibility flips it. Both possibilities survive, and the output is (|00⟩ + |11⟩)/√2. Neither qubit has a definite arrow of its own any more; on its own, each behaves like a fair coin. This is entanglement, made by one H and one CNOT. The same kind of correlation is used to test whether nature can be explained by hidden values.</p>
    <h4>Phase gates and order</h4>
    <p>Z, S and T change only phase, which one measurement cannot see. A later H turns the phase into a difference in probabilities, as in H Z H = X. Swapping the order of two gates usually gives a different result, so the order of the keys you press matters.</p>
    <h4>Different hardware, same gates</h4>
    <p>The set of gates is the same whatever the qubits are made of. In one design, nuclei of single phosphorus atoms in silicon hold the qubits, with magnet up for 1 and down for 0. A pulse of magnetic field rotates one qubit, and two neighbouring atoms can be made to push on each other, giving a CNOT.</p>`,
  math: `
    <p>Every single-qubit gate is a rotation of the sphere. Written as 2 × 2 matrices acting on (α, β):</p>
    <div class="eq">${mat(0, 1, 1, 0, 'X = ')} &nbsp;&nbsp; ${mat(1, 0, 0, '−1', 'Z = ')}</div>
    <div class="eq">${mat(1, 1, 1, '−1', 'H = (1/√2) ')}</div>
    <p>X, Y and Z turn the sphere 180° about the x, y and z axes. S turns it 90° about z and T turns it 45° about z, so S = T·T and Z = S·S.</p>
    <p>H is a 180° turn about the axis halfway between x and z. It swaps the poles with the x ends, so a rotation, a flip and a rotation back gives:</p>
    <div class="eq">H Z H = X</div>`,
  facts: {
    rows: [
      ['X, Y, Z', '180° about x, y, z'],
      ['H', '180° about the (x + z)/√2 axis'],
      ['S', '90° about z, a quarter turn'],
      ['T', '45° about z, an eighth turn'],
      ['Reversible', 'Every gate can be undone by another gate'],
    ],
    note: 'On superconducting chips an X or H gate is a ~20 to 50 ns microwave pulse. Z, S and T turns are even cheaper: the control software just shifts the reference phase, so they cost no time at all.',
  },
  quiz: [{
    q: 'A qubit starts in |0⟩. You apply H, then Z, then H. Where does the arrow end up?',
    options: ['|0⟩ at the top', '|1⟩ at the bottom', '|+⟩ on the equator', '|−⟩ on the equator'],
    answer: 1,
    why: 'H lifts the arrow to |+⟩ on the x axis. Z turns it half way round z to |−⟩. The second H drops it to the south pole, |1⟩. So H Z H acts like X.',
  }, {
    q: 'Why can an ordinary AND gate not be used as a quantum gate?',
    options: ['It is too slow', 'It has two inputs and one output, so it discards information and cannot be reversed', 'It only works on |0⟩', 'It needs to be cooled'],
    answer: 1,
    why: 'A quantum gate is unitary, so it must be reversible and give out as many qubits as go in. AND loses information: an output of 0 could come from three different inputs.',
  }, {
    q: 'A CNOT has its control in (|0⟩ + |1⟩)/√2 and its target in |0⟩. What state comes out?',
    options: ['|00⟩', '|11⟩', '(|00⟩ + |11⟩)/√2, an entangled state', '(|00⟩ + |01⟩)/√2'],
    answer: 2,
    why: 'Where the control is |0⟩ the target stays 0, and where the control is |1⟩ the target flips to 1. Both possibilities remain, and the two qubits are entangled.',
  }],
  terms: [
    ['Quantum gate', 'An operation on a qubit. It is reversible and, on the Bloch sphere, a rotation.'],
    ['Pauli gates', 'X, Y and Z: half turns about the x, y and z axes. X is the quantum NOT.'],
    ['Hadamard gate', 'H: a half turn about the axis between x and z. It swaps |0⟩ with |+⟩ and |1⟩ with |−⟩.'],
    ['Phase gates', 'S and T: turns about the z axis by 90° and 45°. They change the phase but not P(0) or P(1).'],
    ['Rotation axis', 'The line through the sphere’s centre that a gate turns the arrow around.'],
    ['Universal gate set', 'A small collection of gates that can be combined to make any computation. One-qubit rotations plus CNOT are enough for qubits, and H, T and CNOT can approximate anything. H and CNOT alone are not enough.'],
    ['Control and target', 'In a CNOT, the control qubit decides whether the target qubit is flipped. The control passes through unchanged.'],
  ],
  code: `
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

qc = QuantumCircuit(1)
qc.h(0)      # |0> -> |+>
qc.z(0)      # |+> -> |->
qc.h(0)      # |-> -> |1>

print(Statevector(qc))
# Statevector([0.+0.j, 1.+0.j])  that is |1>
# So H, Z, H does the same job as X.
`,
  circuit: { wires: ['q0'], ops: [{ g: '|0⟩', w: 0, cls: 'blue' }, { g: 'H', w: 0 }, { g: 'Z', w: 0 }, { g: 'H', w: 0 }] },

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const R = 1.7;
    const S2 = Math.SQRT1_2;
    const PI = Math.PI;
    const GATES = {
      X: { ax: [1, 0, 0], ang: PI, col: C.orange, dur: 1.0 },
      Y: { ax: [0, 1, 0], ang: PI, col: C.green, dur: 1.0 },
      Z: { ax: [0, 0, 1], ang: PI, col: C.blue, dur: 1.0 },
      H: { ax: [S2, 0, S2], ang: PI, col: C.violet, dur: 1.0 },
      S: { ax: [0, 0, 1], ang: PI / 2, col: C.teal, dur: 0.7 },
      T: { ax: [0, 0, 1], ang: PI / 4, col: C.pink, dur: 0.55 },
    };
    const NAMES = Object.keys(GATES);

    // Rodrigues rotation of Bloch vector v about unit axis n by angle a (right-hand rule, z turns x towards y).
    const rot = (v, n, a) => {
      const c = Math.cos(a), s = Math.sin(a), d = n[0] * v[0] + n[1] * v[1] + n[2] * v[2];
      const cr = [n[1] * v[2] - n[2] * v[1], n[2] * v[0] - n[0] * v[2], n[0] * v[1] - n[1] * v[0]];
      return [0, 1, 2].map((i) => v[i] * c + cr[i] * s + n[i] * d * (1 - c));
    };

    // ---------- base and stand ----------
    root.add(kit.plate(10, 6.6, C.paper));
    const ped = kit.cyl([0.55, 0.95], 0.45, C.dark, 36); ped.position.set(0, 0.18, -0.9); root.add(ped);
    const ring = kit.torus(0.78, 0.07, C.gold); ring.position.set(0, 0.63, -0.9); root.add(ring);
    const SY = 3.15;
    const post = kit.cyl(0.11, SY - R - 0.63 + 0.25, C.steel, 16); post.position.set(0, 0.63, -0.9); root.add(post);
    const bloch = kit.blochSphere({ radius: R });
    bloch.position.set(0, SY, -0.9); root.add(bloch);

    // ---------- rotation axis rod ----------
    const L = R * 2.5;
    const rod = new THREE.Group(); rod.position.copy(bloch.position);
    const shaft = kit.cyl(0.05, L, C.orange, 12); shaft.position.y = -L / 2;
    const capTop = kit.cone(0.14, 0.34, C.orange, 16); capTop.position.y = L / 2;
    const capBot = kit.cone(0.14, 0.34, C.orange, 16); capBot.rotation.x = PI; capBot.position.y = -L / 2;
    rod.add(shaft, capTop, capBot); rod.visible = false; root.add(rod);
    const upV = new THREE.Vector3(0, 1, 0);
    const setRod = (ax, col) => {
      rod.quaternion.setFromUnitVectors(upV, kit.blochToScene(ax[0], ax[1], ax[2]).normalize());
      [shaft, capTop, capBot].forEach((m) => m.material.color.set(col));
    };
    let rodAxis = [1, 0, 0];
    setRod(rodAxis, C.orange);

    // ---------- path trail ----------
    const TR = 48;
    const trGeo = new THREE.BufferGeometry();
    trGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(TR * 3), 3));
    const trail = new THREE.Line(trGeo, new THREE.LineBasicMaterial({ color: C.orange, transparent: true, opacity: 0.9 }));
    trail.layers.set(1); trail.frustumCulled = false; trail.visible = false; bloch.add(trail);
    const setTrail = (v0, n, total) => {
      const pos = trGeo.attributes.position;
      for (let j = 0; j < TR; j++) {
        const p = rot(v0, n, (total * j) / (TR - 1));
        const q = bloch.point(p[0], p[1], p[2]);
        pos.setXYZ(j, q.x, q.y, q.z);
      }
      pos.needsUpdate = true;
    };

    // ---------- keycaps ----------
    const deck = kit.rbox(8.3, 0.22, 1.9, C.dark, 0.25); deck.position.set(1.0, 0.18, 2.45); root.add(deck);
    const caps = {};
    NAMES.forEach((nm, i) => {
      const g = new THREE.Group(); g.position.set(-2.125 + i * 1.25, 0.4, 2.45);
      const well = kit.rbox(1.12, 0.06, 1.12, C.ink, 0.2); g.add(well);
      const cap = kit.rbox(1.0, 0.55, 1.0, GATES[nm].col, 0.2); cap.position.y = 0.06; g.add(cap);
      const lab = kit.label(nm, 0.62, { color: '#ffffff' }); lab.position.y = 0.86; cap.add(lab);
      caps[nm] = cap; root.add(g);
    });
    const pressKey = (nm, down) => { if (caps[nm]) caps[nm].position.y = down ? 0.06 - 0.2 : 0.06; };
    const releaseAll = () => NAMES.forEach((n) => pressKey(n, false));

    // ---------- state ----------
    const sim = new ctx.QSim(1);
    let history = [];
    const pending = [];
    let running = false;

    const stateName = (v) => {
      const t = [['|0⟩', [0, 0, 1]], ['|1⟩', [0, 0, -1]], ['|+⟩', [1, 0, 0]], ['|−⟩', [-1, 0, 0]], ['|+i⟩', [0, 1, 0]], ['|−i⟩', [0, -1, 0]]];
      for (const [n, p] of t) if (Math.hypot(v[0] - p[0], v[1] - p[1], v[2] - p[2]) < 1e-3) return n;
      return null;
    };
    const spec = () => ({ wires: ['q0'], ops: [{ g: '|0⟩', w: 0, cls: 'blue' }, ...history.slice(-6).map((g) => ({ g, w: 0 }))] });
    const refresh = () => {
      ctx.ui.set('ket', sim.ket());
      const h = history.length > 10 ? '… ' + history.slice(-10).join(' ') : history.join(' ');
      ctx.ui.set('seq', h || 'none yet');
      ctx.setCircuit(spec());
    };
    const snap = () => { const b = sim.bloch(0); bloch.set(b[0], b[1], b[2]); };

    const showRod = async (ax, col, on) => {
      if (on) { rodAxis = ax; setRod(ax, col); rod.visible = true; }
      await ctx.tween(on ? 0.25 : 0.3, (k) => { rod.scale.setScalar(on ? Math.max(k, 0.01) : Math.max(1 - k, 0.01)); }, on ? 'out' : 'in');
      if (!on) rod.visible = false;
    };
    const turn = async (ax, total, dur, col) => {
      const v0 = bloch.vec.slice();
      trail.material.color.set(col); trail.visible = true;
      await ctx.tween(dur, (k) => {
        const v = rot(v0, ax, total * k);
        bloch.set(v[0], v[1], v[2]);
        setTrail(v0, ax, total * k);
      }, 'inOut');
    };

    const doGate = async (name) => {
      const g = GATES[name];
      ctx.highlight(Math.min(history.length + 1, 6));
      pressKey(name, true);
      await showRod(g.ax, g.col, true);
      await turn(g.ax, g.ang, g.dur, g.col);
      history.push(name); sim.gate(name, 0);
      snap(); refresh();
      const sn = stateName(sim.bloch(0));
      ctx.log(`${name}:  ${sn ? sn + ' = ' : ''}${sim.ket()}`);
      await ctx.wait(0.15);
      pressKey(name, false);
      await showRod(g.ax, g.col, false);
      trail.visible = false;
      ctx.highlight(-1);
    };

    const rebuild = () => { sim.reset(); history.forEach((n) => sim.gate(n, 0)); };

    const doUndo = async () => {
      if (!history.length) { ctx.log('Nothing to undo.', 'dim'); return; }
      const name = history[history.length - 1], g = GATES[name];
      await showRod(g.ax, g.col, true);
      await turn(g.ax, -g.ang, g.dur * 0.8, g.col);
      history.pop(); rebuild(); snap(); refresh();
      ctx.log(`Undo ${name}:  ${sim.ket()}`, 'dim');
      await showRod(g.ax, g.col, false);
      trail.visible = false;
    };

    const doReset = async (silent = false) => {
      history = []; sim.reset();
      const v = bloch.vec.slice(), t = [0, 0, 1];
      const dot = v[0] * t[0] + v[1] * t[1] + v[2] * t[2];
      const ang = Math.acos(Math.max(-1, Math.min(1, dot)));
      if (ang > 1e-3) {
        let ax = [v[1] * t[2] - v[2] * t[1], v[2] * t[0] - v[0] * t[2], v[0] * t[1] - v[1] * t[0]];
        const n = Math.hypot(ax[0], ax[1], ax[2]);
        ax = n > 1e-6 ? ax.map((c) => c / n) : [1, 0, 0];
        await turn(ax, ang, 0.6, C.ink);
        trail.visible = false;
      }
      snap(); refresh(); ctx.highlight(-1);
      if (!silent) ctx.log('Reset to |0⟩.', 'dim');
    };

    const pump = async () => {
      if (running) return;
      running = true;
      while (pending.length) { const job = pending.shift(); await job(); }
      running = false;
    };
    const enqueue = (job) => { pending.push(job); pump(); };

    snap(); refresh();

    const gateBtn = (nm) => ({ type: 'button', label: nm, icon: 'gate', onClick: () => enqueue(() => doGate(nm)) });

    return {
      view: { zoom: 1.0, target: [0, 1.1, 0.3] },
      callouts: [
        { title: '|0⟩ pole', text: 'The start: the arrow points straight up.', icon: 'target', color: C.blue, side: 'tl', at: () => bloch.localToWorld(bloch.point(0, 0, 1)) },
        { title: 'State arrow', text: 'The qubit’s state. Gates turn it.', icon: 'sphere', color: C.orange, side: 'tr', at: () => bloch.tip.getWorldPosition(new THREE.Vector3()) },
        { title: 'Rotation axis', text: 'The rod shows what the gate turns around.', icon: 'rotr', color: C.violet, side: 'l', at: () => bloch.localToWorld(bloch.point(-1.0 * S2, 0, -1.0 * S2)) },
        { title: '|1⟩ pole', text: 'X sends the arrow here from the top.', icon: 'target', color: C.teal, side: 'bl', at: () => bloch.localToWorld(bloch.point(0, 0, -1)) },
        { title: 'Gate keys', text: 'Each key presses down as its gate fires.', icon: 'gate', color: C.red, side: 'b', at: [1.0, 0.7, 2.45] },
      ],
      controls: [
        gateBtn('X'), gateBtn('Y'), gateBtn('Z'), gateBtn('H'), gateBtn('S'), gateBtn('T'),
        { type: 'button', label: 'Reset |0⟩', icon: 'home', onClick: () => enqueue(() => doReset()) },
        { type: 'button', label: 'Undo', icon: 'rotl', onClick: () => enqueue(doUndo) },
        { type: 'readout', id: 'ket', label: 'State', value: '1.00|0⟩' },
        { type: 'readout', id: 'seq', label: 'Gates', value: 'none yet' },
      ],
      update(dt, t) {
        ring.rotation.y = t * 0.3;
      },
      async run() {
        running = true; pending.length = 0;
        await doReset(true);
        ctx.log('Goal: show that H, Z, H does the same job as X.', 'hi');
        await ctx.wait(0.6);
        await doGate('H');
        await ctx.wait(0.4);
        await doGate('Z');
        await ctx.wait(0.4);
        await doGate('H');
        await ctx.wait(0.4);
        ctx.log('Start |0⟩, end |1⟩. Same as X.', 'ok');
        ctx.log('Gates are rotations, and the order matters: Z, H, H would end at |0⟩.', 'dim');
        running = false; pump();
      },
      stop() {
        pending.length = 0; running = false;
        releaseAll(); rod.visible = false; trail.visible = false; ctx.highlight(-1);
        snap(); refresh();
      },
    };
  },
};
