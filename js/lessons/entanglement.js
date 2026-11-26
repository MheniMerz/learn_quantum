// Lesson 6: Link two qubits. Two Bloch spheres, a pair source between them, and a violet link that
// appears as each sphere's own arrow shrinks to nothing.
export default {
  id: 'entanglement',
  title: 'Link two qubits',
  short: 'Entanglement',
  track: 'computing',
  kicker: 'Entanglement',
  blurb: 'Link two qubits so that neither has a definite state of its own, yet their results always match.',
  overview: {
    text: 'Put one qubit into a superposition, then use it to control a second one. The pair is now entangled: the whole has a definite state, but each qubit alone does not. Watch each arrow shrink to nothing while the violet link appears.',
    bullets: [
      { icon: 'link', text: 'An entangled pair is one shared state. It cannot be split into a state for A and a state for B.' },
      { icon: 'dice', text: 'Each result on its own is a fair coin flip, 0 or 1 at random.' },
      { icon: 'check', text: 'Compare the two results afterwards and they always match (or always differ).' },
    ],
  },
  deeper: `
    <p>John Bell liked to point at a colleague who wore socks of two different colours. See one pink sock and you know the other is not pink. There is no mystery, because the socks were chosen before anyone looked. Two dancers who rehearse the same routine and then perform in different halls look correlated in the same way. In both cases there is a shared plan that was fixed in advance.</p>
    <h4>The question</h4>
    <p>In 1964 Bell asked whether every correlation between distant objects could be explained like this. The view that objects carry definite properties or instructions, and that nothing travels faster than light, is called local realism. He found a way to test it.</p>
    <h4>An entangled pair</h4>
    <p>Take two photons prepared as an entangled pair and send them to Alice and Bob. If both measure vertical against horizontal, their results match perfectly, either always agreeing or always differing, depending on which Bell state was made. The same is true if both measure along the diagonals. Alice’s photon alone is random: each polarisation is equally likely. If they use unlike measurements, there is no correlation at all. So far this is no more than socks can do.</p>
    <h4>Beyond socks</h4>
    <p>Now let each person choose between two settings at random. Combine the four possible correlations as three added and one subtracted, to get a number Q. For any plan fixed in advance, the average of Q cannot exceed 2. For an entangled pair with Alice using 0° and 45°, and Bob using 22.5° and 67.5°, quantum theory predicts about 2.8. Experiments from Clauser in 1972 and Aspect in 1982 onwards found values above 2. In 2015 three laboratories, in Boulder, Vienna and Delft, also closed the remaining loopholes.</p>
    <h4>What entangled means</h4>
    <p>The state of the pair can be known completely, so that one measurement on the pair has a certain result, while nothing definite is known about either photon alone. An entangled state is a complete description of the whole that cannot be split into complete descriptions of the parts.</p>
    <h4>No message gets through</h4>
    <p>Whatever Alice does, Bob alone sees fair coin tosses. The match shows up only when the two lists are compared, and that needs an ordinary message. Entanglement is a resource, like energy. It drives teleportation and quantum computing, and it is made by the same gate pair used in this lesson.</p>`,
  math: `
    <p>A Hadamard on A followed by a CNOT from A to B gives the Bell state:</p>
    <div class="eq">|00⟩ → (|0⟩ + |1⟩)|0⟩/√2 → |Φ⁺⟩ = (|00⟩ + |11⟩)/√2</div>
    <p>Here |AB⟩ means qubit A first, then qubit B. A product state would look like this:</p>
    <div class="eq">(a|0⟩ + b|1⟩) ⊗ (c|0⟩ + d|1⟩) = ac|00⟩ + ad|01⟩ + bc|10⟩ + bd|11⟩</div>
    <p>To match |Φ⁺⟩ we would need ad = 0 and bc = 0, yet ac and bd both non-zero. That is impossible, so |Φ⁺⟩ is not a product: it is entangled.</p>
    <p>Each outcome has probability ½ for A alone. After A is read as 0, B must read 0; after A is read as 1, B must read 1.</p>`,
  facts: {
    rows: [
      ['|Φ⁺⟩', '(|00⟩ + |11⟩)/√2. Read as 0 or 1: always agree.'],
      ['|Φ⁻⟩', '(|00⟩ − |11⟩)/√2. Read as 0 or 1: always agree.'],
      ['|Ψ⁺⟩', '(|01⟩ + |10⟩)/√2. Read as 0 or 1: always differ.'],
      ['|Ψ⁻⟩', '(|01⟩ − |10⟩)/√2. Read as 0 or 1: always differ.'],
      ['One qubit of a Bell pair', 'Bloch arrow of length 0: a fair coin. Weaker entanglement gives a shorter arrow, not always a fair coin.'],
    ],
    note: 'Entangled pairs of photons, ions and superconducting qubits are made in labs every day. Entanglement is the resource behind quantum teleportation and quantum networks.',
  },
  quiz: [{
    q: 'Alice and Bob share an entangled pair and are far apart. Can Alice use it to send Bob a message faster than light?',
    options: [
      'Yes, measuring A instantly sets B to a chosen value',
      'Yes, but only over short distances',
      'No: Bob sees random bits, and the match only shows when results are compared by an ordinary channel',
      'No, because the qubits stop being entangled when separated',
    ],
    answer: 2,
    why: 'Each side sees a random string of 0s and 1s, whatever the other does. The correlation only appears when the two lists are compared, and that needs a normal, slower-than-light message.',
  }, {
    q: 'A Bell test combines four correlations into one number Q. Any set of instructions agreed in advance keeps its average at or below 2. What do entangled photons give?',
    options: ['At most 2', 'About 2.8, above the limit', 'Exactly 4', 'Exactly 0'],
    answer: 1,
    why: 'Quantum theory predicts 2√2 ≈ 2.8 for well-chosen angles, and experiments agree. So the correlations cannot be explained by plans fixed in advance.',
  }, {
    q: 'Alice measures her half of an entangled pair without knowing anything about Bob’s setting. What does she see?',
    options: ['Always the polarisation the source made', 'A random result, with each outcome equally likely', 'A result that depends on Bob’s setting', 'Nothing, until Bob measures'],
    answer: 1,
    why: 'The pair as a whole has a definite state, but each half alone is completely random. The correlation only appears when the two lists of results are compared.',
  }],
  terms: [
    ['Entanglement', 'A state of two or more qubits that cannot be built from separate states for each qubit, not even by mixing such states at random.'],
    ['Bell state', 'One of four maximally entangled two-qubit states: Φ⁺, Φ⁻, Ψ⁺ and Ψ⁻.'],
    ['CNOT', 'A two-qubit gate that flips the target qubit when the control qubit is 1.'],
    ['Correlation', 'A match between results measured on separate qubits. Entangled pairs show perfect correlation in this basis.'],
    ['Product state', 'A joint state that is a separate state for A times a separate state for B. Not entangled.'],
  ],
  code: `
from qiskit import QuantumCircuit

qc = QuantumCircuit(2, 2)
qc.h(0)                   # A into superposition
qc.cx(0, 1)               # link B to A: Bell state
qc.measure(0, 0)          # read A: 0 or 1 at random
qc.measure(1, 1)          # read B: always the same

# run 12 pairs and compare A with B
`,
  circuit: {
    wires: ['A', 'B', 'c:c'],
    ops: [{ g: 'H', w: 0 }, { g: 'CX', c: 0, t: 1 }, { g: 'M', w: 0, to: 2 }, { g: 'M', w: 1, to: 2 }],
  },

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const sim = new ctx.QSim(2);             // qubit 0 = A, qubit 1 = B
    const R = 1.2, SX = 3.8, SY = 2.25;

    root.add(kit.plate(13, 7, C.paper));

    // ---- two Bloch spheres on stands
    const mkSide = (sx, col, name) => {
      const stand = kit.cyl([0.45, 0.7], 0.45, C.dark); stand.position.set(sx, 0.18, 0); root.add(stand);
      const post = kit.cyl(0.08, 0.45, C.steel); post.position.set(sx, 0.6, 0); root.add(post);
      const sph = kit.blochSphere({ radius: R, color: col, labels: 'zx' });
      sph.position.set(sx, SY, 0); root.add(sph);
      const nm = kit.label(name, 0.5, { bg: '#fffaf2', border: '#' + col.toString(16).padStart(6, '0') });
      nm.position.set(sx, SY + R + 0.95, 0); root.add(nm);
      // detector with two lamps
      const det = kit.device(1.5, 0.8, 1.1, C.paper, null, col); det.position.set(sx, 0.18, 2.5); root.add(det);
      const l0 = kit.sphere(0.16, C.steel); l0.position.set(sx - 0.3, 1.14, 2.5); root.add(l0);
      const l1 = kit.sphere(0.16, C.steel); l1.position.set(sx + 0.3, 1.14, 2.5); root.add(l1);
      const t0 = kit.label('0', 0.28, { color: '#2f6fde' }); t0.position.set(sx - 0.3, 1.5, 2.5); root.add(t0);
      const t1 = kit.label('1', 0.28, { color: '#f26a1b' }); t1.position.set(sx + 0.3, 1.5, 2.5); root.add(t1);
      root.add(kit.tube([[sx, 0.3, 0.6], [sx + (sx < 0 ? 0.2 : -0.2), 0.22, 1.5], [sx, 0.3, 1.95]], C.dark, 0.05));
      return { sph, l0, l1 };
    };
    const A = mkSide(-SX, C.blue, 'Alice');
    const B = mkSide(SX, C.teal, 'Bob');
    const sides = [A, B];

    // ---- pair source between them
    const unit = kit.device(2.3, 1.0, 1.5, C.paper, 'PAIR SOURCE', C.violet); unit.position.set(0, 0.18, 0); root.add(unit);
    {
      for (const s of [-1, 1]) {
        const port = kit.cyl(0.22, 0.3, C.dark, 20); port.rotation.z = Math.PI / 2; port.position.set(s * 1.3, 0.75, 0); root.add(port);
        root.add(kit.tube([[s * 1.45, 0.75, 0], [s * 2.0, 0.4, 0.5], [s * 2.8, 0.25, 0.3], [s * 3.3, 0.28, 0.0]], C.dark, 0.05));
      }
      for (let i = 0; i < 3; i++) {
        const k = kit.cyl(0.11, 0.08, i === 1 ? C.violet : C.gold, 16); k.position.set(-0.6 + i * 0.6, 1.24, 0.35); root.add(k);
      }
      const mast = kit.cyl(0.05, 1.55, C.steel); mast.position.set(0, 1.24, -0.45); root.add(mast);
      const node = kit.sphere(0.17, C.violet); node.position.set(0, 3.0, -0.45); root.add(node);
    }

    // ---- violet link arcing between the spheres
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-SX + R * 0.95, SY + 0.2, 0), new THREE.Vector3(-1.7, SY + 0.75, -0.2),
      new THREE.Vector3(0, 3.0, -0.45), new THREE.Vector3(1.7, SY + 0.75, -0.2), new THREE.Vector3(SX - R * 0.95, SY + 0.2, 0),
    ], false, 'catmullrom', 0.4);
    const linkMat = new THREE.MeshBasicMaterial({ color: C.violet, transparent: true, opacity: 0, depthWrite: false });
    const linkTube = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.1, 10, false), linkMat);
    linkTube.layers.set(1); linkTube.renderOrder = 4; root.add(linkTube);
    const linkHalo = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.2, 10, false), new THREE.MeshBasicMaterial({ color: C.violet, transparent: true, opacity: 0, depthWrite: false }));
    linkHalo.layers.set(1); linkHalo.renderOrder = 3; root.add(linkHalo);
    const sparks = [0, 1, 2, 3].map(() => { const g = kit.glow(C.violet, 0.75, 0); root.add(g); return g; });

    // ---- state display
    let linkLevel = 0, pulse = 0;
    const fmt = (v) => v.toFixed(2).replace('-', '−');
    const ketText = () => {
      // |AB⟩ order: A is qubit 0, B is qubit 1
      const parts = [];
      for (const ab of ['00', '01', '10', '11']) {
        const i = parseInt(ab[1] + ab[0], 2);
        const r = sim.re[i], m = sim.im[i];
        if (r * r + m * m < 1e-6) continue;
        const amp = Math.abs(m) < 1e-6 ? fmt(r) : Math.abs(r) < 1e-6 ? fmt(m) + 'i' : `(${fmt(r)}${m < 0 ? '−' : '+'}${fmt(Math.abs(m))}i)`;
        parts.push(`${amp}|${ab}⟩`);
      }
      return parts.join(' + ').replace(/\+ −/g, '− ');
    };
    const vecNow = () => [sim.bloch(0), sim.bloch(1)];
    const setVecs = (vs) => {
      let avg = 0;
      vs.forEach((v, i) => {
        const len = Math.hypot(v[0], v[1], v[2]);
        sides[i].sph.set(v[0], v[1], v[2]); sides[i].sph.tip.visible = len > 0.04;
        avg += len / 2;
      });
      linkLevel = kit.clamp(1 - avg);
    };
    const refresh = () => { setVecs(vecNow()); ctx.ui.set('ket', ketText()); };
    refresh();
    const lamps = (a, b) => {
      for (const [s, bit] of [[A, a], [B, b]]) {
        s.l0.material.color.set(bit === 0 ? C.blue : C.steel);
        s.l1.material.color.set(bit === 1 ? C.orange : C.steel);
      }
    };
    lamps(-1, -1);

    // interpolate between Bloch vectors: rotate when both are pure, else straight line
    const interp = (a, b, k) => {
      const la = Math.hypot(...a), lb = Math.hypot(...b);
      if (la > 0.9 && lb > 0.9) {
        const da = new THREE.Vector3(...a).normalize(), db = new THREE.Vector3(...b).normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(da, db), qk = new THREE.Quaternion().slerp(q, k);
        return da.applyQuaternion(qk).multiplyScalar(kit.lerp(la, lb, k)).toArray();
      }
      return a.map((x, i) => kit.lerp(x, b[i], k));
    };
    // run `change` on the simulator and animate the spheres from the old to the new state
    const animate = async (change, dur = 0.5) => {
      const from = vecNow();
      change();
      ctx.ui.set('ket', ketText());
      const to = vecNow();
      await ctx.tween(dur, (k) => setVecs(from.map((f, i) => interp(f, to[i], k))));
      refresh();
    };

    const STEPS = {
      phip: [['H', 0], ['CX'], ],
      phim: [['H', 0], ['Z', 0], ['CX']],
      psip: [['X', 1], ['H', 0], ['CX']],
      psim: [['X', 1], ['H', 0], ['Z', 0], ['CX']],
    };
    const NAMES = { phip: 'Φ⁺', phim: 'Φ⁻', psip: 'Ψ⁺', psim: 'Ψ⁻' };
    const KETS = { phip: '(|00⟩ + |11⟩)/√2', phim: '(|00⟩ − |11⟩)/√2', psip: '(|01⟩ + |10⟩)/√2', psim: '(|01⟩ − |10⟩)/√2' };
    let bell = 'phip';
    const doStep = (s) => {
      if (s[0] === 'CX') sim.cx(0, 1); else sim.gate(s[0], s[1]);
    };
    const hiOf = (s) => (s[0] === 'CX' ? 1 : 0);

    const lampSide = (s, bit) => { s.l0.material.color.set(bit === 0 ? C.blue : C.steel); s.l1.material.color.set(bit === 1 ? C.orange : C.steel); };
    const measureQ = async (q) => {
      let res;
      await animate(() => { res = sim.measure(q); }, 0.35);
      lampSide(sides[q], res);
      return res;
    };

    return {
      view: { zoom: 0.85, target: [0, 1.9, 0.5] },
      callouts: [
        { title: 'Alice’s qubit', text: 'Entangled, its arrow has length zero.', icon: 'sphere', color: C.blue, side: 'tl', at: [-SX, SY + R, 0] },
        { title: 'The link', text: 'Glows when the two qubits share one state.', icon: 'link', color: C.violet, side: 't', at: [0, 3.0, -0.45] },
        { title: 'Bob’s qubit', text: 'Alone, he sees only a fair coin.', icon: 'sphere', color: C.teal, side: 'r', at: [SX, SY, 0] },
        { title: 'Pair source', text: 'H on A, then CNOT from A to B.', icon: 'gate', color: C.violet, side: 'b', at: [0, 1.3, 0.5] },
        { title: 'Detectors', text: 'Light 0 or 1 when a qubit is measured.', icon: 'eye', color: C.orange, side: 'bl', at: [-SX, 1.3, 2.5] },
      ],
      controls: [
        { type: 'button', label: 'H on A', icon: 'gate', onClick: async () => { ctx.highlight(0); await animate(() => sim.h(0)); lamps(-1, -1); } },
        { type: 'button', label: 'CNOT A→B', icon: 'link', onClick: async () => { ctx.highlight(1); pulse = 1; await animate(() => sim.cx(0, 1), 0.7); lamps(-1, -1); } },
        { type: 'button', label: 'Measure A', icon: 'eye', onClick: async () => { ctx.highlight(2); const r = await measureQ(0); ctx.log(`Measured A = ${r}.`, 'hi'); } },
        { type: 'button', label: 'Measure B', icon: 'eye', onClick: async () => { ctx.highlight(3); const r = await measureQ(1); ctx.log(`Measured B = ${r}.`, 'hi'); } },
        { type: 'button', label: 'Reset', onClick: async () => { ctx.highlight(-1); lamps(-1, -1); await animate(() => sim.reset(), 0.4); } },
        { type: 'select', id: 'bell', label: 'Bell state', options: [['phip', 'Φ⁺'], ['phim', 'Φ⁻'], ['psip', 'Ψ⁺'], ['psim', 'Ψ⁻']], value: 'phip',
          onChange: async (v) => {
            bell = STEPS[v] ? v : 'phip';
            lamps(-1, -1); sim.reset();
            for (const s of STEPS[bell]) doStep(s);
            pulse = 1;
            await animate(() => {}, 0.01);
            refresh();
            ctx.log(`Prepared |${NAMES[bell]}⟩ = ${KETS[bell]}`, 'dim');
          } },
        { type: 'readout', id: 'ket', label: 'State |AB⟩', value: '1.00|00⟩' },
      ],
      update(dt, t) {
        pulse = Math.max(0, pulse - dt * 1.2);
        const op = linkLevel * (0.75 + 0.25 * pulse);
        linkMat.opacity = Math.min(1, op * 0.85);
        linkHalo.material.opacity = op * (0.12 + 0.25 * pulse);
        sparks.forEach((g, i) => {
          const u = (t * 0.28 + i / sparks.length) % 1;
          g.position.copy(curve.getPoint(u));
          g.material.opacity = linkLevel * 0.9 * Math.sin(Math.PI * u);
        });
      },
      async run() {
        const kind = bell;
        const agree = kind === 'phip' || kind === 'phim';
        const N = 12;
        ctx.log(`Making ${N} pairs of |${NAMES[kind]}⟩ = ${KETS[kind]}. Results should ${agree ? 'agree' : 'differ'} every time.`);
        let good = 0, aOnes = 0;
        for (let i = 0; i < N; i++) {
          lamps(-1, -1);
          await animate(() => sim.reset(), 0.15);
          for (const s of STEPS[kind]) {
            ctx.highlight(hiOf(s));
            if (s[0] === 'CX') pulse = 1;
            await animate(() => doStep(s), s[0] === 'CX' ? 0.35 : 0.25);
          }
          await ctx.wait(0.15);
          ctx.highlight(2);
          const a = await measureQ(0);
          ctx.highlight(3);
          const b = await measureQ(1);
          lampSide(B, b);
          lampSide(A, a);
          const ok = agree ? a === b : a !== b;
          if (ok) good++;
          aOnes += a;
          ctx.log(`Pair ${i + 1}: A=${a} B=${b}`, ok ? '' : 'warn');
          await ctx.wait(0.12);
        }
        ctx.highlight(-1);
        ctx.log(`${good}/${N} ${agree ? 'agree' : 'differ'}`, good === N ? 'ok' : 'warn');
        ctx.log(`A read 1 in ${aOnes} of ${N} pairs: each result alone is random.`, 'hi');
        ctx.log('Each result is random, the pair is perfectly correlated, and no message is sent.', 'dim');
      },
      stop() { lamps(-1, -1); ctx.highlight(-1); refresh(); },
    };
  },
};
