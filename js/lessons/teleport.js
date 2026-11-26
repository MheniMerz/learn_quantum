// Lesson: Teleport a qubit. Alice and Bob share an entangled pair; Alice's Bell measurement plus two classical bits move the state.
export default {
  id: 'teleport',
  title: 'Teleport a qubit',
  short: 'Teleportation',
  track: 'networking',
  kicker: 'Quantum teleportation',
  blurb: 'Move an unknown qubit state to a far-away lab using one entangled pair and two ordinary bits.',
  overview: {
    text: 'Alice wants to send Bob the state of a qubit, but she cannot copy it and she does not know it. They share an entangled pair instead. Alice measures her message qubit together with her half of the pair, then tells Bob the two result bits. Bob uses them to fix his half, and it becomes the message.',
    bullets: [
      { icon: 'link', text: 'The entangled pair is the quantum channel. It carries no message by itself.' },
      { icon: 'send', text: 'Two ordinary bits tell Bob which fix to apply. They travel no faster than light.' },
      { icon: 'eye', text: 'Alice’s original is destroyed by the measurement. The state moves, it is not copied.' },
    ],
  },
  deeper: `
    <p>Teleportation in physics means moving a quantum state from one object to another, not moving matter. It is also more than passing on knowledge. If you know the state perfectly, you can phone a friend and describe it, and the friend can prepare a fresh photon in that state. The hard case is an unknown state. You cannot copy it, and you cannot find it out by measuring the single object you hold. So you do not have the instructions to send.</p>
    <h4>The ingredients</h4>
    <p>Alice has the message qubit. She and Bob also share an entangled pair, made at a source and split between them beforehand. The delivery can take as long as it likes, as long as it is finished before the teleportation. They also need an ordinary channel such as a telephone or a radio link.</p>
    <h4>The steps</h4>
    <ul>
    <li>Alice lets the message qubit interact with her half of the pair in an entangling gate, then applies H to the message qubit. Together with the next step this is a Bell measurement. Bob has learned nothing.</li>
    <li>Alice measures her two qubits. There are four possible outcomes, all equally likely. For each one, quantum theory says exactly how Bob’s qubit is related to the message.</li>
    <li>Alice tells Bob which outcome she saw, which takes two ordinary bits. Bob applies the matching fix, a flip, a phase flip, both or neither. His qubit is now in the message state.</li>
    </ul>
    <h4>What to notice</h4>
    <p>Nobody ever learns the state. Alice’s original is gone, because her measurement used it up, so the state has moved rather than been copied. No-cloning is respected.</p>
    <p>The process is quick but not instant. Before the two bits arrive, Bob’s qubit gives fair coin tosses whatever Alice does, and nothing about the message can be read from it. The bits travel no faster than light, so the message cannot arrive faster either.</p>
    <h4>What it is for</h4>
    <p>Teleportation was first shown with single photons in the 1990s. Later experiments used ions, atoms and superconducting circuits. It is a way to pass quantum information between distant quantum computers and across quantum networks. Teleporting a whole person would be hopeless. Each qubit of quantum information needs one entangled pair and two bits, and a body holds an unimaginable number of them.</p>`,
  math: `
    <p>Alice holds the message |ψ⟩ = α|0⟩ + β|1⟩ and half of the pair |Φ⁺⟩ = (|00⟩ + |11⟩)/√2. Rewrite the three-qubit state in Alice’s Bell basis and it splits into four equal parts, one for each Bell state |B<sub>m₀m₁</sub>⟩ of her two qubits:</p>
    <div class="eq">|ψ⟩|Φ⁺⟩ = ½ Σ |B<sub>m₀m₁</sub>⟩ ⊗ X<sup>m₁</sup> Z<sup>m₀</sup>|ψ⟩</div>
    <p>Alice’s CNOT and H turn each Bell state into the plain bits m₀m₁, so reading her qubits tells her which part she got.</p>
    <p>Each result (m₀, m₁) has probability ¼, whatever α and β are. So her bits say nothing about |ψ⟩. Bob’s qubit is the message hit by a known Pauli twist:</p>
    <div class="eq">00 → I &nbsp;&nbsp; 01 → X &nbsp;&nbsp; 10 → Z &nbsp;&nbsp; 11 → ZX</div>
    <p>Bob undoes the twist: X if m₁ = 1, then Z if m₀ = 1. His qubit is exactly |ψ⟩ again.</p>
    <p>Before the bits arrive, Bob’s half on its own is completely random (Bloch vector of length 0), so nothing can be read out early.</p>`,
  facts: {
    rows: [
      ['First done', '1997, with single photons in the lab'],
      ['Satellite demonstration', 'Up to about 1,400 km, ground to the Micius satellite (2017)'],
      ['Cost per qubit', '1 entangled pair + 2 classical bits'],
      ['Alice’s original', 'Destroyed by the measurement'],
      ['Speed limit', 'Set by the two classical bits'],
    ],
    note: 'Real teleportation has been done with photons, ions, atoms and superconducting circuits. It is a building block for quantum networks and for moving data between quantum computers.',
  },
  quiz: [{
    q: 'Why can teleportation not be used to send messages faster than light?',
    options: [
      'The entangled pair is destroyed too quickly',
      'Bob’s qubit is random until the two classical bits arrive, and those travel at light speed or slower',
      'Alice can only teleport states she already knows',
      'The measurement results take a long time to compute',
    ],
    answer: 1,
    why: 'Each of the four outcomes is equally likely, so Bob’s half looks random until he learns m₀ and m₁. Those two bits travel by ordinary means, so the state arrives no sooner than light could carry them.',
  }, {
    q: 'After her measurement, Alice sends Bob two ordinary bits. What are they for?',
    options: ['They carry the state of the message qubit', 'They tell Bob which fix to apply to his qubit', 'They create the entangled pair', 'They check for an eavesdropper'],
    answer: 1,
    why: 'The four outcomes are equally likely, so the bits say nothing about the state. They only identify which of four known corrections Bob needs.',
  }, {
    q: 'Alice has teleported a qubit to Bob. What has happened to her original qubit?',
    options: ['It is unchanged, so now both have copies', 'Its state has been destroyed by her measurement', 'It has travelled to Bob', 'It has become the entangled pair'],
    answer: 1,
    why: 'A qubit cannot be cloned, so the state is moved, not copied. Alice’s measurement leaves her qubits in a random result and the message state exists only at Bob’s end.',
  }],
  terms: [
    ['Teleportation', 'Moving the state of one qubit to another place using an entangled pair and two classical bits. No matter travels and the original is destroyed.'],
    ['Entangled pair', 'Two qubits in a joint state such as (|00⟩ + |11⟩)/√2. Measuring one gives a random result that always agrees with the other.'],
    ['Bell measurement', 'A joint measurement of two qubits that tells which of four entangled states they are in. It needs a CNOT, a Hadamard and two ordinary readouts.'],
    ['Classical bits', 'Ordinary 0s and 1s sent by cable, radio or light. Here they tell Bob which correction to apply.'],
    ['No-cloning', 'No machine can copy an unknown quantum state. Teleportation respects this because Alice’s copy is destroyed.'],
    ['Correction', 'The X and Z gates Bob applies, chosen by Alice’s two bits, to turn his qubit into the message.'],
    ['Quantum information', 'Information held in the state of qubits. It cannot be copied, and one object cannot be measured to reveal it fully.'],
  ],
  code: `
from qiskit import QuantumCircuit

theta, phi = 1.2, 0.9        # the sliders
qc = QuantumCircuit(3, 2)
qc.ry(theta, 0)              # message on q0
qc.rz(phi, 0)
qc.h(1); qc.cx(1, 2)         # share the pair
qc.cx(0, 1); qc.h(0)         # Bell measurement
qc.measure([0, 1], [0, 1])   # m0, m1
with qc.if_test((qc.clbits[1], 1)):
    qc.x(2)                  # X if m1
with qc.if_test((qc.clbits[0], 1)):
    qc.z(2)                  # then Z if m0
`,
  circuit: {
    wires: ['msg', 'A', 'B', 'c:m0', 'c:m1'],
    ops: [
      { g: 'H', w: 1 }, { g: 'CX', c: 1, t: 2 }, { g: 'BAR' },
      { g: 'CX', c: 0, t: 1 }, { g: 'H', w: 0 },
      { g: 'M', w: 0, to: 3 }, { g: 'M', w: 1, to: 4 },
      { g: 'X', w: 2, cc: 4 }, { g: 'Z', w: 2, cc: 3 },
    ],
  },

  build(ctx) {
    const { kit, C, root, THREE, QSim } = ctx;
    const deg = THREE.MathUtils.radToDeg, rad = THREE.MathUtils.degToRad;
    const GREY = 0x9aa0aa, FIBRE = 0xb59ae6;
    const ORB_Y = 1.24;
    const add = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); root.add(o); return o; };

    // ---------- base and benches ----------
    root.add(kit.plate(13.2, 7.4, C.paper));
    add(kit.device(3.8, 0.5, 3.0, C.paper, null, C.blue), -4.2, 0.18, -0.9);
    add(kit.device(3.8, 0.5, 3.0, C.paper, null, C.teal), 4.2, 0.18, -0.9);
    for (const sx of [-1, 1]) {
      const x0 = sx * 4.2;
      add(kit.box(3.2, 0.03, 0.12, sx < 0 ? C.blue : C.teal), x0, 0.18, 0.62);
      for (const dx of [-1.4, 1.4]) add(kit.cyl(0.07, 0.04, C.dark), x0 + dx, 0.74, 0.3);
    }
    const nameA = kit.label('ALICE', 0.4, { bg: '#e6f0ff', border: '#2f6fde', color: '#2f6fde' });
    const nameB = kit.label('BOB', 0.4, { bg: '#e3f6f1', border: '#1fa98a', color: '#16806a' });
    add(nameA, -4.2, 3.75, -1.0); add(nameB, 4.2, 3.75, -1.0);

    // ---------- Bloch spheres ----------
    const holderSphere = (x, color) => {
      add(kit.cyl([0.3, 0.45], 0.2, C.dark), x, 0.74, -1.5);
      add(kit.cyl(0.07, 0.3, C.steel), x, 0.94, -1.5);
      add(kit.torus(0.2, 0.04, color), x, 1.2, -1.5);
    };
    holderSphere(-5.2, C.blue); holderSphere(5.2, C.teal);
    const msg = kit.blochSphere({ radius: 0.9 }); add(msg, -5.2, 2.15, -1.5);
    const bob = kit.blochSphere({ radius: 0.9 }); add(bob, 5.2, 2.15, -1.5);

    // ---------- halves of the pair ----------
    const holderOrb = (x, color) => {
      add(kit.cyl([0.17, 0.3], 0.22, C.dark), x, 0.74, -1.5);
      add(kit.torus(0.2, 0.04, color), x, 0.96, -1.5);
    };
    holderOrb(-3.2, C.blue); holderOrb(3.2, C.teal);
    const orbA = add(kit.sphere(0.26, C.steel), -3.2, ORB_Y, -1.5);
    const orbB = add(kit.sphere(0.26, C.steel), 3.2, ORB_Y, -1.5);
    const orbAGlow = kit.glow(C.violet, 1.3, 0.8); orbAGlow.visible = false; orbA.add(orbAGlow);
    const orbBGlow = kit.glow(C.violet, 1.3, 0.8); orbBGlow.visible = false; orbB.add(orbBGlow);

    // ---------- entangled pair source ----------
    add(kit.device(1.7, 0.9, 1.3, C.paper, null, C.violet), 0, 0.18, -1.5);
    for (const sx of [-1, 1]) {
      const n = kit.cyl(0.14, 0.3, C.steel); n.rotation.z = Math.PI / 2;
      add(n, sx * 0.95, 0.65, -1.5);
    }
    for (const dx of [-0.4, 0, 0.4]) add(kit.box(0.2, 0.05, 0.03, C.dark), dx, 0.55, -0.83);
    add(kit.cyl([0.15, 0.22], 0.14, C.dark), 0, 1.14, -1.5);
    const srcOrb = add(kit.sphere(0.27, C.violet, { emissive: C.violet, emissiveIntensity: 0.25 }), 0, 1.55, -1.5);
    const srcGlow = kit.glow(C.violet, 1.2, 0.8); srcGlow.visible = false; srcOrb.add(srcGlow);
    add(kit.label('ENTANGLED PAIR SOURCE', 0.3, { bg: '#f1e8fb', border: '#8a4fd6', color: '#6a37b0' }), 0, 2.45, -1.5);

    // ---------- quantum channel: two fibres ----------
    const fibreA = kit.tube([[-0.85, 0.65, -1.5], [-1.5, 0.5, -1.5], [-2.2, 1.0, -1.5], [-2.95, ORB_Y, -1.5]], FIBRE, 0.05);
    const fibreB = kit.tube([[0.85, 0.65, -1.5], [1.5, 0.5, -1.5], [2.2, 1.0, -1.5], [2.95, ORB_Y, -1.5]], FIBRE, 0.05);
    root.add(fibreA, fibreB);
    const curveA = fibreA.userData.curve, curveB = fibreB.userData.curve;
    const gA = kit.glow(C.violet, 0.85, 0.95), gB = kit.glow(C.violet, 0.85, 0.95);
    gA.visible = gB.visible = false; root.add(gA, gB);

    // entanglement link arc between the two halves
    const arcPts = [];
    for (let i = 0; i <= 24; i++) { const u = i / 24; arcPts.push(new THREE.Vector3(kit.lerp(-3.2, 3.2, u), ORB_Y + 2.4 * Math.sin(Math.PI * u), -1.5)); }
    const link = kit.noOutline(kit.mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arcPts), 60, 0.04, 8), kit.flat(C.violet, 0.8)));
    link.visible = false; root.add(link);
    const linkTotal = link.geometry.index.count;
    const setLink = (k) => { link.geometry.setDrawRange(0, Math.floor(k * linkTotal / 6) * 6); link.visible = k > 0; };

    // ---------- Alice: Bell measurement unit with two lamps ----------
    const BELL = [-4.2, 0.74, -0.05];
    add(kit.device(2.0, 0.55, 0.9, C.paper, null, C.blue), ...BELL);
    add(kit.cyl(0.33, 0.04, C.dark), -3.6, 1.35, -0.05);
    const lampAt = (x, y, z) => { const l = kit.sphere(0.14, C.steel); add(l, x, y, z); return l; };
    const lampM0 = lampAt(-4.65, 1.5, -0.05), lampM1 = lampAt(-4.2, 1.5, -0.05);
    add(kit.cyl(0.1, 0.04, C.dark), -4.65, 1.29, -0.05); add(kit.cyl(0.1, 0.04, C.dark), -4.2, 1.29, -0.05);
    const lens = kit.cyl(0.2, 0.1, C.steel); add(lens, -3.6, 1.39, -0.05);
    const bellGlow = kit.glow(C.yellow, 1, 0.9); bellGlow.visible = false; add(bellGlow, -4.2, 1.6, -0.05);
    const setLamp = (l, bit) => l.material.color.set(bit === 1 ? C.orange : bit === 0 ? C.blue : C.steel);

    // ---------- Bob: correction unit with X and Z keys, two lamps ----------
    const KY = 1.30;
    add(kit.device(2.4, 0.5, 0.9, C.paper, null, C.teal), 4.2, 0.74, -0.05);
    const makeKey = (x, txt) => {
      const g = new THREE.Group(); g.position.set(x, KY, -0.05); root.add(g);
      g.add(kit.cyl(0.3, 0.08, C.dark));
      const cap = new THREE.Group(); cap.position.y = 0.08; g.add(cap);
      cap.add(kit.rbox(0.44, 0.2, 0.44, C.paper, 0.08));
      const lab = kit.label(txt, 0.3); lab.position.y = 0.4; cap.add(lab);
      const hint = kit.glow(C.yellow, 1.1, 0.8); hint.position.y = 0.15; hint.visible = false; cap.add(hint);
      return { g, cap, hint };
    };
    const keyX = makeKey(3.55, 'X'), keyZ = makeKey(4.3, 'Z');
    const lampR0 = lampAt(4.95, 1.5, -0.05), lampR1 = lampAt(5.25, 1.5, -0.05);
    add(kit.cyl(0.1, 0.04, C.dark), 4.95, 1.29, -0.05); add(kit.cyl(0.1, 0.04, C.dark), 5.25, 1.29, -0.05);
    const press = async (key) => {
      await ctx.tween(0.35, (k) => { key.cap.position.y = 0.08 - 0.07 * Math.sin(Math.PI * k); });
      key.cap.position.y = 0.08;
    };

    // ---------- classical channel: dark cable with yellow stripes along the front ----------
    const cable = kit.tube([
      [-4.6, 1.0, 0.42], [-4.6, 0.85, 0.8], [-4.6, 0.35, 1.5], [-4.0, 0.28, 2.7], [-2, 0.28, 2.95],
      [2, 0.28, 2.95], [4.0, 0.28, 2.7], [4.6, 0.35, 1.5], [4.6, 0.85, 0.8], [4.6, 1.0, 0.42],
    ], C.dark, 0.075);
    root.add(cable);
    const cCurve = cable.userData.curve;
    {
      const len = cCurve.getLength(), n = Math.floor(len / 0.5);
      const z = new THREE.Vector3(0, 0, 1);
      for (let i = 1; i < n; i++) {
        const u = i / n;
        const ring = kit.mesh(new THREE.TorusGeometry(0.09, 0.028, 8, 16), C.yellow);
        ring.position.copy(cCurve.getPointAt(u));
        ring.quaternion.setFromUnitVectors(z, cCurve.getTangentAt(u));
        root.add(ring);
      }
    }
    add(kit.label('CLASSICAL CHANNEL', 0.3, { bg: '#2b2f3a', color: '#f5b83d' }), 0, 0.75, 3.35);

    // bit tokens that ride the classical cable
    const makeToken = () => {
      const g = new THREE.Group(); g.visible = false; root.add(g);
      g.add(kit.rbox(0.34, 0.3, 0.34, C.yellow, 0.06));
      const halo = kit.glow(C.yellow, 1.0, 0.7); halo.position.y = 0.15; g.add(halo);
      const labs = [0, 1].map((b) => { const l = kit.label(b ? '1' : '0', 0.34, { bg: '#fffaf2', border: '#14213d' }); l.position.y = 0.6; g.add(l); return l; });
      g.setBit = (b) => { labs[0].visible = b === 0; labs[1].visible = b === 1; };
      g.setBit(0);
      return g;
    };
    const tok0 = makeToken(), tok1 = makeToken();

    // ---------- state ----------
    let theta = rad(70), phi = rad(50);
    let sim = null, orig = [0, 0, 1], step = 0, busy = false, m0 = 0, m1 = 0;

    const f2 = (v) => (Math.abs(v) < 0.005 ? 0 : v).toFixed(2).replace('-', '−');
    const vs = (v) => '(' + v.map(f2).join(', ') + ')';
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const colourBob = (c) => {
      bob.arrow.traverse((o) => { if (o.material) o.material.color.set(c); });
      bob.tip.material.color.set(c);
    };
    const setBob = (v) => {
      if (!v) { bob.set(0, 0, 0); bob.tip.visible = false; return; }
      bob.set(v[0], v[1], v[2]);
    };
    const rot = (v, axis, a) => {
      const c = Math.cos(a), s = Math.sin(a);
      return axis === 'x' ? [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c] : [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]];
    };
    const prep = () => {
      sim = new QSim(3);
      sim.ry(0, theta); sim.rz(0, phi);
      orig = sim.bloch(0);
      msg.set(orig[0], orig[1], orig[2]);
    };
    const resetAll = () => {
      step = 0; m0 = 0; m1 = 0;
      prep();
      setBob(null); colourBob(C.orange);
      for (const l of [lampM0, lampM1, lampR0, lampR1]) setLamp(l, -1);
      orbA.material.color.set(C.steel); orbB.material.color.set(C.steel);
      orbAGlow.visible = orbBGlow.visible = false;
      srcGlow.visible = bellGlow.visible = gA.visible = gB.visible = false;
      setLink(0);
      tok0.visible = tok1.visible = false;
      for (const k of [keyX, keyZ]) { k.cap.position.y = 0.08; k.hint.visible = false; }
      ctx.ui.set('bits', '—'); ctx.ui.set('fid', '—');
      ctx.highlight(-1);
    };
    resetAll();

    const hint = (n) => {
      const names = ['1 Share pair', '2 Bell measure', '3 Send bits', '4 Correct'];
      if (busy) { ctx.log('Wait for the current step to finish.', 'dim'); return false; }
      if (step >= n) { ctx.log(`“${names[n - 1]}” is already done. Press Reset to start again.`, 'dim'); return false; }
      if (step < n - 1) { ctx.log(`Press “${names[step]}” first.`, 'dim'); return false; }
      return true;
    };

    // ---------- the four steps ----------
    async function doShare() {
      busy = true;
      sim.h(1); sim.cx(1, 2);
      ctx.highlight(0);
      ctx.log('1. The source makes an entangled pair and sends one half to each side.', 'hi');
      await ctx.tween(0.5, (k) => { srcGlow.visible = true; srcGlow.scale.setScalar(0.8 + 1.0 * Math.sin(Math.PI * k)); });
      ctx.highlight(1);
      gA.visible = gB.visible = true;
      await ctx.tween(1.5, (k) => { gA.position.copy(curveA.getPoint(k)); gB.position.copy(curveB.getPoint(k)); }, 'inOut');
      gA.visible = gB.visible = false; srcGlow.visible = false;
      orbA.material.color.set(C.violet); orbB.material.color.set(C.violet);
      orbAGlow.visible = orbBGlow.visible = true;
      await ctx.tween(0.6, (k) => setLink(k));
      const b = sim.bloch(2);
      ctx.log('Alice and Bob each hold one half of the pair (|00⟩ + |11⟩)/√2.', '');
      ctx.log(`Bob’s half alone has Bloch vector length ${Math.hypot(...b).toFixed(2)}: it looks completely random.`, 'dim');
      step = 1; busy = false;
    }

    async function doMeasure() {
      busy = true;
      const before = orig.slice();
      ctx.highlight(3);
      ctx.log('2. Alice entangles her message with her half (CNOT), then applies H.', 'hi');
      sim.cx(0, 1);
      await ctx.tween(0.5, (k) => { bellGlow.visible = true; bellGlow.scale.setScalar(0.6 + 1.2 * k); });
      ctx.highlight(4);
      sim.h(0);
      await ctx.tween(0.4, () => {});
      ctx.highlight(5);
      m0 = sim.measure(0);
      ctx.highlight(6);
      m1 = sim.measure(1);
      // flash, collapse the message sphere, break the link, light the lamps
      const msgTo = sim.bloch(0), bobTo = sim.bloch(2);
      await ctx.tween(0.7, (k) => {
        bellGlow.scale.setScalar(1.8 + 1.2 * Math.sin(Math.PI * k));
        for (let i = 0; i < 3; i++) msg.vec[i] = kit.lerp(before[i], msgTo[i], k);
        msg.set(msg.vec[0], msg.vec[1], msg.vec[2]);
        setLink(1 - k);
      }, 'out');
      setLamp(lampM0, m0); setLamp(lampM1, m1);
      ctx.ui.set('bits', `${m0} ${m1}`);
      orbA.material.color.set(C.steel); orbAGlow.visible = false;
      bellGlow.visible = false;
      ctx.log(`Bell measurement: m0 = ${m0}, m1 = ${m1}.`, 'hi');
      ctx.log(`Alice’s message qubit is now |${m0}⟩. The original is gone: no cloning.`, 'warn');
      // Bob's sphere shows his (scrambled) qubit
      colourBob(GREY);
      await ctx.tween(0.7, (k) => bob.set(bobTo[0] * k, bobTo[1] * k, bobTo[2] * k));
      ctx.log(`In the simulator’s full view, Bob’s qubit now points at ${vs(bobTo)}, a twisted copy of the message ${vs(before)}.`, '');
      ctx.log('Bob cannot see this. Until the two bits arrive, his qubit looks completely random to him.', 'dim');
      step = 2; busy = false;
    }

    async function doSend() {
      busy = true;
      ctx.highlight(-1);
      ctx.log('3. Alice sends m0 and m1 along the classical channel.', 'hi');
      tok0.setBit(m0); tok1.setBit(m1);
      const T = 3.2, D = 0.5, TRAVEL = 2.5;
      const place = (tok, el, delay) => {
        const u = kit.clamp((el - delay) / TRAVEL);
        tok.visible = u > 0 && u < 1;
        tok.position.copy(cCurve.getPointAt(u)); tok.position.y += 0.2;
        return u;
      };
      let got0 = false, got1 = false;
      await ctx.tween(T, (k, raw) => {
        const el = (raw ?? k) * T;
        const u0 = place(tok0, el, 0), u1 = place(tok1, el, D);
        if (u0 >= 1 && !got0) { got0 = true; setLamp(lampR0, m0); }
        if (u1 >= 1 && !got1) { got1 = true; setLamp(lampR1, m1); }
      }, 'linear');
      tok0.visible = tok1.visible = false;
      setLamp(lampR0, m0); setLamp(lampR1, m1);
      keyX.hint.visible = m1 === 1; keyZ.hint.visible = m0 === 1;
      ctx.log(`Bob receives m0 = ${m0}, m1 = ${m1}.`, '');
      const need = [m1 ? 'X' : '', m0 ? 'Z' : ''].filter(Boolean).join(' then ');
      ctx.log(need ? `Correction needed: ${need}.` : 'Correction needed: none.', 'dim');
      step = 3; busy = false;
    }

    async function doCorrect() {
      busy = true;
      ctx.log('4. Bob applies the correction.', 'hi');
      let v = sim.bloch(2);
      const spin = async (axis) => {
        const from = v.slice();
        await ctx.tween(0.8, (k) => { const r = rot(from, axis, Math.PI * k); bob.set(r[0], r[1], r[2]); }, 'inOut');
        v = rot(from, axis, Math.PI);
      };
      if (m1 === 1) {
        ctx.highlight(7); keyX.hint.visible = false;
        await press(keyX); sim.x(2); await spin('x');
        ctx.log('Bob presses X (flip).', '');
      }
      if (m0 === 1) {
        ctx.highlight(8); keyZ.hint.visible = false;
        await press(keyZ); sim.z(2); await spin('z');
        ctx.log('Bob presses Z (phase flip).', '');
      }
      if (m0 === 0 && m1 === 0) { ctx.highlight(-1); ctx.log('Both bits are 0, so Bob’s qubit is already correct.', ''); await ctx.wait(0.5); }
      const fin = sim.bloch(2);
      colourBob(C.orange); bob.set(fin[0], fin[1], fin[2]);
      orbB.material.color.set(C.teal); orbBGlow.visible = false;
      const fid = (1 + dot(orig, fin)) / 2;
      ctx.ui.set('fid', (100 * fid).toFixed(0) + '%');
      ctx.log(`Original Bloch vector ${vs(orig)}`, 'ok');
      ctx.log(`Bob’s Bloch vector    ${vs(fin)}`, 'ok');
      ctx.log(`Fidelity = (1 + a·b)/2 = ${(100 * fid).toFixed(1)}%. The state arrived.`, 'ok');
      step = 4; busy = false;
    }

    const setTheta = (v) => {
      if (busy) { ctx.ui.set('theta', Math.round(deg(theta))); return; }
      theta = rad(v); resetAll();
    };
    const setPhi = (v) => {
      if (busy) { ctx.ui.set('phi', Math.round(deg(phi))); return; }
      phi = rad(v); resetAll();
    };

    return {
      view: { zoom: 0.72, target: [1.5, 1.3, 0.3], azimuth: 10 },
      callouts: [
        { title: 'Message qubit', text: 'The state Alice wants to send. Steer it with the sliders.', icon: 'sphere', color: C.orange, side: 'tl', at: () => msg.localToWorld(msg.point(0, 0, 1)) },
        { title: 'Pair source', text: 'Makes an entangled pair and sends a half each way by fibre.', icon: 'link', color: C.violet, side: 't', at: [0, 1.85, -1.5] },
        { title: 'Bob’s qubit', text: 'Looks random to Bob until the bits arrive and the fix is applied.', icon: 'target', color: C.teal, side: 'tr', at: () => bob.localToWorld(bob.point(0, 0, 1)) },
        { title: 'Bell measurement', text: 'Alice measures message and her half. Lamps show m0, m1.', icon: 'eye', color: C.blue, side: 'bl', at: [-4.2, 1.45, -0.05] },
        { title: 'Correction', text: 'X and Z keys: Bob presses what the two bits say.', icon: 'gate', color: C.teal, side: 'br', at: [4.2, 1.5, -0.05] },
        { title: 'Classical cable', text: 'Two ordinary bits. They cannot beat the speed of light.', icon: 'send', color: C.yellow, side: 'b', at: [0, 0.3, 2.95] },
      ],
      controls: [
        { type: 'slider', id: 'theta', label: 'Tilt θ', min: 0, max: 180, step: 1, value: 70, unit: '°', onInput: setTheta },
        { type: 'slider', id: 'phi', label: 'Phase φ', min: 0, max: 360, step: 1, value: 50, unit: '°', onInput: setPhi },
        { type: 'break' },
        { type: 'button', label: '1 Share pair', icon: 'link', onClick: () => { if (hint(1)) doShare(); } },
        { type: 'button', label: '2 Bell measure', icon: 'eye', onClick: () => { if (hint(2)) doMeasure(); } },
        { type: 'button', label: '3 Send bits', icon: 'send', onClick: () => { if (hint(3)) doSend(); } },
        { type: 'button', label: '4 Correct', icon: 'gate', onClick: () => { if (hint(4)) doCorrect(); } },
        { type: 'button', label: 'Reset', icon: 'repeat', onClick: () => { if (busy) { ctx.log('Wait for the current step to finish.', 'dim'); return; } resetAll(); ctx.log('Reset. The message is prepared again.', 'dim'); } },
        { type: 'readout', id: 'bits', label: 'Bits', value: '—' },
        { type: 'readout', id: 'fid', label: 'Fidelity', value: '—' },
      ],
      update(dt, t) {
        orbA.position.y = ORB_Y + 0.02 * Math.sin(t * 2);
        orbB.position.y = ORB_Y + 0.02 * Math.sin(t * 2 + 1);
        srcOrb.position.y = 1.55 + 0.03 * Math.sin(t * 2.4);
        orbAGlow.scale.setScalar(1.3 + 0.12 * Math.sin(t * 3));
        orbBGlow.scale.setScalar(1.3 + 0.12 * Math.sin(t * 3 + 1));
      },
      async run() {
        if (busy) { ctx.log('Wait for the current step to finish.', 'dim'); return; }
        resetAll();
        ctx.log(`Message prepared: θ = ${Math.round(deg(theta))}°, φ = ${Math.round(deg(phi))}°, Bloch ${vs(orig)}.`);
        await doShare(); await ctx.wait(0.4);
        await doMeasure(); await ctx.wait(0.4);
        await doSend(); await ctx.wait(0.4);
        await doCorrect();
        ctx.log('The state moved. Nothing travelled but two bits, and Bob had to wait for them.', 'dim');
      },
      stop() { busy = false; resetAll(); },
    };
  },
};
