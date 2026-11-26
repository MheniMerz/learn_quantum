// Lesson 3: Flip a quantum coin. A qubit goes through a Hadamard gate (or two) and is read many times.
export default {
  id: 'superposition',
  title: 'Flip a quantum coin',
  short: 'Quantum coin',
  track: 'computing',
  kicker: 'Superposition',
  blurb: 'Send qubits through a Hadamard gate and count what comes out. Add a second gate and the coin stops being random.',
  overview: {
    text: 'A Hadamard gate (H) turns a qubit that is surely 0 into an equal blend of 0 and 1, a superposition. Reading it gives a fair coin flip. One shot tells you very little: you need many shots to see the odds. Add a second H and something surprising happens.',
    bullets: [
      { icon: 'dice', text: 'One H gate: each shot reads 0 or 1 at random, about half each.' },
      { icon: 'hist', text: 'The bar chart fills as shots come in. The tally gives the odds of 0 and 1, which a single shot cannot. A second H tests whether the blend was real.' },
      { icon: 'wave', text: 'Two H gates in a row: the answer is always 0. The two paths interfere.' },
    ],
  },
  deeper: `
    <p>Two earlier experiments share a pattern. A diagonal photon entering a crystal that sorts vertical from horizontal has a vertical possibility and a horizontal possibility. An electron with two open routes has a route A possibility and a route B possibility. In both cases the two possibilities exclude each other. If you measured partway through, you would find one, never both. Without that measurement, the state is called a superposition.</p>
    <h4>A state drawn as an arrow</h4>
    <p>Draw the state as an arrow of length 1. Draw the two exclusive outcomes at right angles. The arrow’s shadows along them, of lengths a and b, are the two possibilities. Pythagoras gives a² + b² = 1, and the Born rule says the squares are the probabilities. An arrow halfway between the outcomes has shadows of 0.707 each, which gives 50% and 50%. An arrow tilted towards A has a longer shadow on A and a higher chance of A.</p>
    <h4>Combine possibilities, then square</h4>
    <p>A classical object that can reach an outcome by two routes has the chances of the routes added. A quantum object has its possibility arrows added, tip to tail, and only then is the length squared. Because arrows can point in opposite directions, they can cancel. That is why a second Hadamard gate returns the qubit to |0⟩: the two routes to |1⟩ point opposite ways and vanish. If anything records the qubit between the gates, the process is no longer one whole. The chances add as for a coin, and the second gate gives a fair flip.</p>
    <h4>What a superposition is not</h4>
    <ul>
    <li>It is not a qubit in two places at once. A measurement always finds one result.</li>
    <li>It is not simply ignorance. The qubit is not secretly 0 or 1 with a coin toss hidden from you.</li>
    <li>Quantum theory sets no size limit. But a large object like a coin constantly interacts with its surroundings, which wipes out any sign of a blend almost instantly. Experiments have still put a vibrating crystal of about 16 micrograms into a superposition.</li>
    </ul>
    <h4>What the state tells you</h4>
    <p>The quantum state holds everything that can be known about the object. It does not hand you the outcome of every measurement, as a classical state would. It gives the probabilities for each outcome of any measurement you choose. That is why the histogram in this lesson matters. One shot gives a plain 0 or 1, and only many shots on identically prepared qubits show the odds that the state contains.</p>`,
  math: `
    <p>The Hadamard gate is a 2 × 2 matrix. Acting on |0⟩ it gives an equal blend:</p>
    <div class="eq">H|0⟩ = (|0⟩ + |1⟩) / √2 = |+⟩</div>
    <p>Each result has amplitude 1/√2, and the Born rule squares it:</p>
    <div class="eq">P(0) = |1/√2|² = ½ &nbsp;&nbsp; P(1) = |1/√2|² = ½</div>
    <p>Apply H a second time. The amplitudes for |1⟩ cancel and the ones for |0⟩ add up:</p>
    <div class="eq">H|+⟩ = ½(|0⟩ + |1⟩) + ½(|0⟩ − |1⟩) = |0⟩</div>
    <p>So H·H = I, the identity. A coin that is random after one H becomes certain after two.</p>`,
  facts: {
    rows: [
      ['Gate', 'Hadamard, written H'],
      ['After one H', '|+⟩: 50% zero, 50% one'],
      ['After two H', 'back to |0⟩: 100% zero'],
      ['One shot', 'A plain 0 or 1, nothing more'],
      ['Many shots', 'A histogram that shows the odds'],
    ],
    note: 'On real chips the counts are never perfect. A real Hadamard gate is about 99.9% accurate, so a long run of 0, 1 results is a quick health check for a machine.',
  },
  quiz: [{
    q: 'You send a qubit through H, then through a second H, and read it. What do you get, and why?',
    options: [
      'Random 0 or 1, because every H randomises the qubit',
      'Always 1, because H flips the qubit twice',
      'Always 0, because H·H is the identity and the amplitudes for 1 cancel',
      'Always 0, because a qubit forgets its state when it is read',
    ],
    answer: 2,
    why: 'H applied twice does nothing overall. The two routes to |1⟩ have opposite signs and cancel, so |0⟩ is certain. That cancelling is interference.',
  }, {
    q: 'A state arrow has shadows of length 0.6 along outcome A and 0.8 along outcome B. What are the probabilities of A and B?',
    options: ['60% and 80%', '36% and 64%', '50% and 50%', '6% and 8%'],
    answer: 1,
    why: 'The Born rule squares the lengths: 0.6² = 0.36 and 0.8² = 0.64. They add to 1, as the 3-4-5 right triangle requires.',
  }, {
    q: 'A qubit starts in |0⟩. You apply H, measure it and note the result, then apply a second H and measure again. What do you see over many runs?',
    options: ['Always 0', 'Always 1', 'About half 0 and half 1', 'Alternating 0 and 1'],
    answer: 2,
    why: 'The first measurement leaves a record, so the two routes can no longer cancel. The qubit is |0⟩ or |1⟩ at random, and the second H turns either into a fair coin flip.',
  }],
  terms: [
    ['Superposition', 'A state that is a blend of |0⟩ and |1⟩, with an amplitude for each.'],
    ['Hadamard gate', 'A gate that turns |0⟩ into |+⟩ and |1⟩ into |−⟩. Applied twice it does nothing.'],
    ['Shot', 'One run of a quantum circuit from start to measurement. Real experiments use many shots.'],
    ['Measurement', 'Reading a qubit. The result is a plain 0 or 1, and the state collapses to match.'],
    ['Interference', 'Amplitudes adding up or cancelling, like waves. It is what makes quantum circuits useful.'],
    ['Quantum state', 'Everything that can be known about a quantum object. It gives the probabilities of the outcomes of any measurement you choose, not the outcomes themselves.'],
    ['State arrow', 'An arrow of length 1 whose shadows along two exclusive outcomes are their possibilities. The square of a shadow is the probability of that outcome.'],
  ],
  code: `
from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator

qc = QuantumCircuit(1, 1)
qc.h(0)                 # equal blend of 0 and 1
# qc.h(0)               # second H: always reads 0
qc.measure(0, 0)

sim = AerSimulator()
counts = sim.run(qc, shots=100).result().get_counts()
print(counts)           # e.g. {'0': 52, '1': 48}
`,
  circuit: { wires: ['q0', 'c:c0'], ops: [{ g: '|0⟩', w: 0, cls: 'blue' }, { g: 'H', w: 0 }, { g: 'M', w: 0, to: 1 }] },

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const Z = 1.2;                 // beam line
    const X_SRC = -5.0, X_G1 = -2.8, X_G2 = -0.9, X_DET = 1.0;
    const BAR_Y = 0.53, BAR_MAX = 2.6;
    const hexCss = (h) => '#' + h.toString(16).padStart(6, '0');

    root.add(kit.plate(11.6, 6.8, C.paper));

    // ---------- track and source ----------
    const rail = kit.box(7.4, 0.06, 0.45, C.steel); rail.position.set(-1.6, 0.18, Z); root.add(rail);
    const src = kit.device(1.3, 1.0, 1.1, C.paper, 'SOURCE', C.blue); src.position.set(X_SRC, 0.18, Z); root.add(src);
    const nozzle = kit.cyl(0.14, 0.4, C.dark, 16); nozzle.rotation.z = -Math.PI / 2; nozzle.position.set(X_SRC + 0.8, 0.68, Z); root.add(nozzle);
    const srcLab = kit.label('|0⟩', 0.4, { bg: '#2f6fde', color: '#fff' }); srcLab.position.set(X_SRC, 0.75, Z + 0.62); root.add(srcLab);

    // ---------- gates ----------
    const makeGate = (x) => {
      const g = new THREE.Group(); g.position.set(x, 0.18, Z);
      const blk = kit.rbox(1.3, 1.4, 1.3, C.violet, 0.18); g.add(blk);
      const top = kit.rbox(1.0, 0.07, 1.0, C.paper, 0.14); top.position.y = 1.4; g.add(top);
      const lab = kit.label('H', 1.0, { color: '#ffffff' }); lab.position.set(0, 0.72, 0); g.add(lab);
      g.blk = blk; g.lab = lab;
      return g;
    };
    const gate1 = makeGate(X_G1); root.add(gate1);
    const gate2 = makeGate(X_G2); root.add(gate2);
    const tag2 = kit.label('optional', 0.26, { bg: '#fffaf2', border: '#14213d' }); tag2.position.set(X_G2, 0.4, Z + 0.95); root.add(tag2);
    let second = false, act2 = 0, act2Target = 0;
    const applyGate2 = () => {
      gate2.position.y = 0.18 + (1 - act2) * 1.6;
      const op = kit.lerp(0.22, 1, act2);
      gate2.blk.material.transparent = true; gate2.blk.material.opacity = op; gate2.blk.material.depthWrite = op >= 0.99;
      gate2.lab.material.opacity = op;
      tag2.visible = act2 < 0.5;
    };
    applyGate2();

    // ---------- Bloch sphere ----------
    const bloch = kit.blochSphere({ radius: 0.9, labels: 'zx' });
    bloch.position.set(-1.85, 4.6, Z); root.add(bloch);
    const post = kit.cyl(0.05, 3.4, C.steel, 10); post.position.set(-1.85, 0.24, Z); root.add(post);
    const nlerp = (a, b, k) => {
      const v = [kit.lerp(a[0], b[0], k), kit.lerp(a[1], b[1], k), kit.lerp(a[2], b[2], k)];
      const n = Math.hypot(v[0], v[1], v[2]);
      return n > 1e-6 ? [v[0] / n, v[1] / n, v[2] / n] : b;
    };
    const vecTo = (v) => bloch.set(v[0], v[1], v[2]);
    const prepVec = () => { const s = new ctx.QSim(1); s.h(0); if (second) s.h(0); return s.bloch(0); };

    // ---------- detector ----------
    const det = kit.device(1.4, 1.0, 1.4, C.paper, 'DETECTOR', C.red); det.position.set(X_DET, 0.18, Z); root.add(det);
    const lamp0 = kit.sphere(0.17, C.steel); lamp0.position.set(X_DET - 0.3, 1.34, Z + 0.1); root.add(lamp0);
    const lamp1 = kit.sphere(0.17, C.steel); lamp1.position.set(X_DET + 0.3, 1.34, Z + 0.1); root.add(lamp1);
    const dl0 = kit.label('0', 0.28, { color: '#2f6fde' }); dl0.position.set(X_DET - 0.3, 0.7, Z + 0.78); root.add(dl0);
    const dl1 = kit.label('1', 0.28, { color: '#f26a1b' }); dl1.position.set(X_DET + 0.3, 0.7, Z + 0.78); root.add(dl1);
    const lamps = (bit) => {
      lamp0.material.color.set(bit === 0 ? C.blue : C.steel);
      lamp1.material.color.set(bit === 1 ? C.orange : C.steel);
    };

    // ---------- bar chart ----------
    const CX = 1.9, CZ = -2.3;
    const plinth = kit.rbox(3.6, 0.35, 2.0, C.wood, 0.2); plinth.position.set(CX, 0.18, CZ); root.add(plinth);
    const wall = kit.box(3.6, 3.3, 0.12, C.cream); wall.position.set(CX, BAR_Y, CZ - 1.15); root.add(wall);
    for (let i = 1; i <= 3; i++) {
      const gl = kit.line([[CX - 1.75, BAR_Y + i * 0.8, CZ - 1.08], [CX + 1.75, BAR_Y + i * 0.8, CZ - 1.08]], C.ink, { opacity: 0.18 }); root.add(gl);
    }
    const BAR_X = [CX - 0.8, CX + 0.8];
    const bars = [C.blue, C.orange].map((col, i) => {
      const b = kit.box(1.0, 1, 1.0, col); b.position.set(BAR_X[i], BAR_Y, CZ); b.scale.y = 0.001; b.visible = false; root.add(b); return b;
    });
    ['0', '1'].forEach((t, i) => {
      const l = kit.label(t, 0.42, { bg: hexCss([C.blue, C.orange][i]), color: '#fff' }); l.position.set(BAR_X[i], 0.5, CZ + 0.95); root.add(l);
    });
    const counts = [0, 0];
    const barH = [0, 0];       // current drawn height
    const barTarget = [0, 0];
    const cnt = [null, null];
    const setCount = (i, text) => {
      if (cnt[i]) { root.remove(cnt[i]); cnt[i].material.map.dispose(); cnt[i].material.dispose(); }
      cnt[i] = kit.label(text, 0.42, { bg: '#fffaf2', border: '#14213d' });
      root.add(cnt[i]);
      cnt[i].position.set(BAR_X[i], BAR_Y + barH[i] + 0.4, CZ);
    };
    const showCounts = () => {
      const cap = Math.max(10, Math.max(counts[0], counts[1]) * 1.2);
      for (let i = 0; i < 2; i++) barTarget[i] = (BAR_MAX * counts[i]) / cap;
      setCount(0, String(counts[0])); setCount(1, String(counts[1]));
      ctx.ui.set('c0', String(counts[0])); ctx.ui.set('c1', String(counts[1]));
    };
    const drawBars = () => {
      for (let i = 0; i < 2; i++) {
        bars[i].visible = barH[i] > 0.01;
        bars[i].scale.y = Math.max(barH[i], 0.001);
        if (cnt[i]) cnt[i].position.y = BAR_Y + barH[i] + 0.4;
      }
    };
    setCount(0, '0'); setCount(1, '0');

    // ---------- qubit particle ----------
    const qb = kit.sphere(0.17, C.blue); qb.position.set(X_SRC + 1.0, 0.55, Z); qb.visible = false; root.add(qb);
    const qHalo = kit.glow(C.blue, 0.9, 0.7); qb.add(qHalo);
    const qColour = (v) => { const c = v[2] > 0.99 ? C.blue : v[2] < -0.99 ? C.orange : C.violet; qb.material.color.set(c); qHalo.material.color.set(c); };

    // ---------- circuit ----------
    const spec = () => ({ wires: ['q0', 'c:c0'], ops: [{ g: '|0⟩', w: 0, cls: 'blue' }, { g: 'H', w: 0 }, ...(second ? [{ g: 'H', w: 0 }] : []), { g: 'M', w: 0, to: 1 }] });

    // ---------- the experiment ----------
    let busy = false, shotsN = 100, total = 0;
    const flashGate = (g, on) => g.blk.material.color.set(on ? C.orange : C.violet);
    const record = (bit) => { counts[bit]++; total++; };

    // One qubit through the apparatus. speed > 4 skips the animation.
    const fire = async (speed) => {
      const useH2 = second;
      const sim = new ctx.QSim(1);
      const v0 = sim.bloch(0);
      sim.h(0); const v1 = sim.bloch(0);
      let v2 = v1;
      if (useH2) { sim.h(0); v2 = sim.bloch(0); }
      const bit = sim.measure(0);
      const mIdx = useH2 ? 3 : 2;
      if (speed > 4) { lamps(bit); record(bit); return bit; }
      const d = (s) => s / speed;
      lamps(-1);
      vecTo(v0); qColour(v0);
      qb.position.x = X_SRC + 1.0; qb.visible = true;
      ctx.highlight(0);
      await ctx.tween(d(0.5), (k) => { qb.position.x = kit.lerp(X_SRC + 1.0, X_G1 - 0.8, k); }, 'inOut');
      ctx.highlight(1); flashGate(gate1, true);
      await ctx.tween(d(0.6), (k) => { qb.position.x = kit.lerp(X_G1 - 0.8, X_G1 + 0.8, k); vecTo(nlerp(v0, v1, kit.ease.inOut(k))); }, 'linear');
      qColour(v1); flashGate(gate1, false);
      if (useH2) {
        await ctx.tween(d(0.3), (k) => { qb.position.x = kit.lerp(X_G1 + 0.8, X_G2 - 0.8, k); }, 'linear');
        ctx.highlight(2); flashGate(gate2, true);
        await ctx.tween(d(0.6), (k) => { qb.position.x = kit.lerp(X_G2 - 0.8, X_G2 + 0.8, k); vecTo(nlerp(v1, v2, kit.ease.inOut(k))); }, 'linear');
        qColour(v2); flashGate(gate2, false);
        await ctx.tween(d(0.5), (k) => { qb.position.x = kit.lerp(X_G2 + 0.8, X_DET - 0.85, k); }, 'inOut');
      } else {
        await ctx.tween(d(0.9), (k) => { qb.position.x = kit.lerp(X_G1 + 0.8, X_DET - 0.85, k); }, 'inOut');
      }
      ctx.highlight(mIdx);
      const pole = [0, 0, bit ? -1 : 1];
      const from = bloch.vec.slice();
      await ctx.tween(d(0.25), (k) => { const w = nlerp(from, pole, k); vecTo(w); }, 'out');
      qColour(pole); lamps(bit); record(bit); showCounts();
      await ctx.tween(d(0.35), (k) => { qb.scale.setScalar(1 - k * 0.9); }, 'in');
      qb.visible = false; qb.scale.setScalar(1);
      await ctx.wait(d(0.3));
      lamps(-1); ctx.highlight(-1);
      await ctx.tween(d(0.3), (k) => vecTo(nlerp(pole, v2, k)));
      return bit;
    };

    const clearCounts = () => { counts[0] = counts[1] = 0; total = 0; showCounts(); };

    return {
      view: { zoom: 1.05, target: [0.0, 2.0, -0.3] },
      callouts: [
        { title: 'Qubit source', text: 'Every qubit starts in the state |0⟩.', icon: 'atom', color: C.blue, side: 'bl', at: [X_SRC, 0.9, Z + 0.4] },
        { title: 'Hadamard gate', text: 'H turns |0⟩ into an equal blend of 0 and 1.', icon: 'gate', color: C.violet, side: 'tl', at: [X_G1, 1.6, Z] },
        { title: 'Bloch sphere', text: 'The arrow shows the state after the gates.', icon: 'sphere', color: C.orange, side: 't', at: () => bloch.tip.getWorldPosition(new THREE.Vector3()) },
        { title: 'Counts', text: 'The bars grow with every shot.', icon: 'hist', color: C.teal, side: 'tr', at: () => new THREE.Vector3(BAR_X[1], BAR_Y + barH[1] + 0.3, CZ) },
        { title: 'Detector', text: 'Reads the qubit and lights 0 or 1.', icon: 'eye', color: C.red, side: 'br', at: [X_DET, 1.3, Z + 0.2] },
      ],
      controls: [
        { type: 'toggle', id: 'second', label: 'Second H gate', value: false, onChange: (on) => { second = on; act2Target = on ? 1 : 0; ctx.setCircuit(spec()); if (!busy) vecTo(prepVec()); } },
        { type: 'slider', id: 'shots', label: 'Shots', min: 10, max: 200, step: 10, value: 100, onInput: (v) => { shotsN = v; } },
        { type: 'button', label: 'One shot', icon: 'play', primary: true, onClick: async () => { if (busy) return; busy = true; const bit = await fire(1.4); ctx.log(`Shot ${total}: read ${bit}`, ''); busy = false; } },
        { type: 'button', label: 'Clear counts', icon: 'repeat', onClick: () => { if (!busy) clearCounts(); } },
        { type: 'readout', id: 'c0', label: 'Zeros', value: '0' },
        { type: 'readout', id: 'c1', label: 'Ones', value: '0' },
      ],
      update(dt) {
        const k = Math.min(1, dt * 6);
        act2 += (act2Target - act2) * k; if (Math.abs(act2Target - act2) < 0.002) act2 = act2Target;
        applyGate2();
        for (let i = 0; i < 2; i++) barH[i] += (barTarget[i] - barH[i]) * Math.min(1, dt * 8);
        drawBars();
      },
      async run() {
        busy = true;
        clearCounts(); vecTo(prepVec()); lamps(-1);
        const n = shotsN, useH2 = second;
        ctx.log(`Fire ${n} qubits, each prepared in |0⟩, through ${useH2 ? 'two H gates' : 'one H gate'}.`);
        let i = 0, lastShown = 0;
        const chunk = Math.max(1, Math.ceil(n / 60));
        while (i < n) {
          const speed = 1 + i * 0.6;
          if (speed <= 4) { await fire(speed); i++; }
          else {
            // fast mode: several shots per frame, bars still grow
            for (let e = 0; e < chunk && i < n; e++) { await fire(speed); i++; }
            showCounts();
            await ctx.wait(0.07);
          }
          if (i - lastShown >= 50) { lastShown = i; ctx.log(`${i} shots: ${counts[0]} zeros, ${counts[1]} ones`, 'dim'); }
        }
        showCounts(); lamps(-1); ctx.highlight(-1);
        await ctx.wait(0.5);
        vecTo(prepVec());
        const p0 = Math.round((100 * counts[0]) / n), p1 = 100 - p0;
        ctx.log(`Counts: {'0': ${counts[0]}, '1': ${counts[1]}}`, 'ok');
        ctx.log(`Zeros ${p0}%, ones ${p1}%`, 'hi');
        ctx.log(useH2 ? 'H then H brings every qubit back to |0⟩. The paths to 1 cancel.' : 'Each shot is a coin flip, but the tally settles near 50/50.', 'dim');
        busy = false;
      },
      stop() {
        busy = false; qb.visible = false; qb.scale.setScalar(1); lamps(-1); flashGate(gate1, false); flashGate(gate2, false);
        ctx.highlight(-1); vecTo(prepVec()); showCounts();
      },
    };
  },
};
