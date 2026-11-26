// Lesson: From bits to qubits. A half adder built from XOR and AND gates, next to a reversible CNOT block.
// Flip the inputs, watch the signal travel, then run the circuits backwards: CNOT can be undone, AND cannot.
export default {
  id: 'logic',
  title: 'From bits to qubits',
  short: 'Bits to qubits',
  track: 'computing',
  kicker: 'Bits and logic gates',
  blurb: 'Build binary addition from two simple gates, then see why a quantum gate may never throw information away.',
  overview: {
    text: 'Every computer keeps its information in something physical and pushes it through logic gates. Two gates, XOR and AND, are enough to add. They also destroy information: from the answer you cannot tell what went in. Quantum gates are not allowed to do that.',
    bullets: [
      { icon: 'gate', text: 'XOR gives the sum digit and AND gives the carry. Together they add two bits.' },
      { icon: 'zap', text: 'Flip A and B and watch the signal travel. Wires glow orange when they carry a 1.' },
      { icon: 'repeat', text: 'The CNOT block keeps its inputs recoverable. Run it backwards and nothing is lost.' },
    ],
  },
  deeper: `
    <h4>Information has a body</h4>
    <p>A bit sounds abstract, yet it always lives in something real: a groove in a disc, a magnet pointing up or down, a charge on a tiny capacitor. So the laws of physics set what storing and processing information can mean.</p>
    <h4>What a computer does</h4>
    <p>A computer takes in information, changes it by a programmed series of steps and hands back a result. Gear-driven adding machines did this, then relay machines, and since the 1940s all-electronic circuits. In a chip, a bit is a capacitor nearly full of electrons (1) or nearly empty (0). Electrons obey quantum rules inside the transistors, but each bit is held in states so clearly different, and so constantly disturbed by the surroundings, that no useful blend of 0 and 1 survives. Classical physics describes the information well, so we call these classical computers.</p>
    <h4>Gates and an adder</h4>
    <p>Text is stored as strings of bits, and logic gates do the work. An AND gate outputs 1 only if both inputs are 1. An XOR gate outputs 1 only if its inputs differ. These two, plus a steady 1 to feed in where needed, are enough to build every classical computer. Feed the same inputs to one of each and you get a half adder: XOR is the sum digit, AND is the carry, and 1 + 1 gives sum 0 with carry 1, which is binary 10. Join OR from one AND and two XOR gates, chain more gates, and you can add numbers of any length.</p>
    <p>Notice what these gates do with their inputs. Two bits go in and one comes out, so from the output you cannot work out the input. Information is thrown away.</p>
    <h4>How small can a gate get?</h4>
    <p>A gate in the first electronic computers was a glass vacuum tube as big as your thumb. By 1970 it measured about 10 000 nanometres. By 2012 chips were made on a process called “22 nanometre”. That name no longer measures any one feature, but the smallest parts, such as the gate of a transistor, were about 30 nanometres long, roughly 150 silicon atoms. At the extreme, one phosphorus atom buried in silicon can act as a gate, but only when kept extremely cold. At this scale single atoms behave randomly, and quantum physics takes over.</p>
    <h4>Carriers that behave quantum mechanically</h4>
    <p>Suppose each bit is a single photon or electron with two states, such as horizontal and vertical polarisation. That object is a qubit. Measured, it gives 0 or 1, but before that it can be a superposition of both, and the result is then random. A qubit cannot be copied, and no series of measurements can reveal its state.</p>
    <p>Such a blend survives only if the gates act as one undivided, reversible (unitary) process. So a quantum gate needs as many outputs as inputs, and the outputs must fix the inputs. The CNOT gate does this: the control passes through unchanged and flips the target if it is 1. Feed it a control in a superposition and the two qubits come out entangled.</p>`,
  math: `
    <p>The half adder in symbols, where ⊕ is XOR and · is AND:</p>
    <div class="eq">Sum = A ⊕ B &nbsp;&nbsp; Carry = A · B</div>
    <p>AND maps four inputs to two outputs. For output 0, three inputs fit (00, 01, 10), so the gate cannot be undone. CNOT keeps A and writes A ⊕ B into B:</p>
    <div class="eq">|A, B⟩ → |A, A ⊕ B⟩</div>
    <p>Apply it twice and you are back where you started, because A ⊕ A ⊕ B = B:</p>
    <div class="eq">|A, A ⊕ B⟩ → |A, A ⊕ A ⊕ B⟩ = |A, B⟩</div>
    <p>With a control in superposition, linearity does the rest:</p>
    <div class="eq">(|0⟩ + |1⟩)/√2 ⊗ |0⟩ → (|00⟩ + |11⟩)/√2</div>`,
  facts: {
    rows: [
      ['AND', 'Outputs 1 only if A = 1 and B = 1'],
      ['XOR', 'Outputs 1 only if A and B differ'],
      ['Half adder', 'Sum = A XOR B, Carry = A AND B'],
      ['Gate size, 1970', 'About 10 000 nm'],
      ['Transistor gate length, 2012', 'About 30 nm (the “22 nm” process), roughly 150 atoms'],
      ['Quantum gates', 'Reversible: as many outputs as inputs'],
    ],
    note: 'A classical chip holds billions of gates. A quantum processor has far fewer qubits and needs extreme cold or isolation to keep them in superposition.',
  },
  quiz: [
    {
      q: 'An AND gate outputs 0. How many different input pairs could have produced that?',
      options: ['One', 'Two', 'Three', 'Four'],
      answer: 2,
      why: 'Inputs 00, 01 and 10 all give 0. Only 11 gives 1. That is why an AND gate cannot be run backwards.',
    },
    {
      q: 'Why must a quantum gate be reversible?',
      options: ['So it runs faster', 'So the qubits can be copied', 'Because the whole process must stay one undivided unitary step, so the outputs fix the inputs', 'Because qubits cannot carry a 1'],
      answer: 2,
      why: 'Superposition survives only through unitary processes. These have as many outputs as inputs and can always be undone.',
    },
    {
      q: 'In 2012 a transistor gate was about 30 nm long. A silicon atom is about 0.2 nm across. Roughly how many atoms is that?',
      options: ['About 10', 'About 100', 'About 10 000', 'About a million'],
      answer: 1,
      why: '30 nm divided by 0.2 nm is 150, so a hundred or two atoms. At this scale quantum effects can no longer be ignored.',
    },
  ],
  terms: [
    ['Bit', 'A binary digit: 0 or 1, stored in something physical such as a charge on a capacitor.'],
    ['Logic gate', 'A small circuit that turns input bits into an output bit by a fixed rule.'],
    ['Half adder', 'An XOR gate and an AND gate sharing two inputs. They give the sum digit and the carry of two bits.'],
    ['Reversible gate', 'A gate whose outputs fix its inputs, so it can be run backwards. All quantum gates are reversible.'],
    ['Qubit', 'A quantum bit: a two-state quantum object that can be 0, 1 or a superposition of both.'],
    ['CNOT gate', 'Two-qubit gate that flips the target qubit if the control qubit is 1. The control is left unchanged.'],
  ],
  code: `
from qiskit import QuantumCircuit

# CNOT on every input pair: A is kept, B becomes A xor B
for a in (0, 1):
    for b in (0, 1):
        qc = QuantumCircuit(2, 2)
        if a: qc.x(0)          # A = 1
        if b: qc.x(1)          # B = 1
        qc.cx(0, 1)            # control A, target B
        qc.measure([0, 1], [0, 1])
        # outputs (A, A xor B): all four pairs differ

# apply cx a second time and the inputs come back
`,
  circuit: { wires: ['A', 'B'], ops: [{ g: 'CX', c: 0, t: 1 }] },

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const ZT = -1.5, ZB = 1.5;                       // gate rows
    const st = { a: 1, b: 1, mode: 'half', wOut: true, lampOn: true, flashIn: 0, flashGate: 0 };
    const user = { a: 1, b: 1 };
    let busy = 0, gen = 0;

    const GATES = { and: (a, b) => a & b, or: (a, b) => a | b, xor: (a, b) => a ^ b };
    const outputs = (mode, a, b) => (mode === 'half' ? [a ^ b, a & b] : mode === 'not' ? [1 - a] : [GATES[mode](a, b)]);
    const NAMES = { half: 'Half adder', and: 'AND', or: 'OR', xor: 'XOR', not: 'NOT' };

    // ---- boards -------------------------------------------------------------
    root.add(kit.plate(13, 6.2, C.paper));
    const boardL = kit.rbox(7.2, 0.06, 5.4, 0x56b08a, 0.2); boardL.position.set(-2.85, 0.18, 0); root.add(boardL);
    const boardR = kit.rbox(5.2, 0.06, 5.4, C.sky, 0.2); boardR.position.set(3.85, 0.18, 0); root.add(boardR);
    const BY = 0.24;

    const pill = (t, size = 0.4, border = '#14213d') => kit.label(t, size, { bg: '#fffaf2', border });
    const lh = pill('Half adder', 0.42); lh.position.set(-5.0, 0.65, -2.95); root.add(lh);
    const lc = pill('Reversible (CNOT)', 0.42); lc.position.set(3.85, 0.65, -2.95); root.add(lc);

    // ---- wires --------------------------------------------------------------
    const wires = [];
    const mkWire = (pts, y, val, kind, vis = () => true) => {
      const m = kit.tube(pts.map(([x, z]) => V(x, y, z)), C.dark, 0.07, { tension: 0 });
      root.add(m);
      const w = { m, val, kind, vis };
      wires.push(w);
      return w;
    };
    const isHalf = () => st.mode === 'half';
    const notNot = () => st.mode !== 'not';
    const YA = 0.5, YB = 0.62, YO = 0.55;
    // inputs to the half adder / single gate
    mkWire([[-5.1, -0.8], [-4.6, -0.8], [-4.6, ZT - 0.35], [-3.4, ZT - 0.35]], YA, () => st.a, 'in');
    mkWire([[-4.6, -0.8], [-4.6, ZB - 0.35], [-3.4, ZB - 0.35]], YA, () => st.a, 'in', isHalf);
    mkWire([[-5.1, 0.8], [-4.1, 0.8], [-4.1, ZT + 0.35], [-3.4, ZT + 0.35]], YB, () => st.b, 'in', notNot);
    mkWire([[-4.1, 0.8], [-4.1, ZB + 0.35], [-3.4, ZB + 0.35]], YB, () => st.b, 'in', isHalf);
    // gate outputs
    const topVal = () => outputs(st.mode, st.a, st.b)[0];
    const botVal = () => st.a & st.b;
    mkWire([[-1.8, ZT], [-0.7, ZT]], YO, topVal, 'out');
    mkWire([[-1.8, ZB], [-0.7, ZB]], YO, botVal, 'out', isHalf);
    // CNOT
    const CZ0 = -0.9, CZ1 = 0.9;
    mkWire([[1.9, CZ0], [3.5, CZ0]], 0.5, () => st.a, 'in');
    mkWire([[1.9, CZ1], [3.2, CZ1]], 0.5, () => st.b, 'in');
    mkWire([[3.5, CZ0], [5.4, CZ0]], 0.5, () => st.a, 'out');
    mkWire([[3.8, CZ1], [5.4, CZ1]], 0.5, () => st.a ^ st.b, 'out');

    // junction dots
    for (const [x, z, y] of [[-4.6, -0.8, YA], [-4.1, 0.8, YB]]) { const j = kit.sphere(0.13, C.dark); j.position.set(x, y, z); root.add(j); }

    // ---- switches -----------------------------------------------------------
    const mkSwitch = (x, z, name, col) => {
      const g = new THREE.Group(); g.position.set(x, BY, z); root.add(g);
      g.add(kit.rbox(0.9, 0.28, 0.7, C.dark, 0.1));
      const slot = kit.box(0.5, 0.04, 0.12, C.steel); slot.position.y = 0.28; g.add(slot);
      const lever = new THREE.Group(); lever.position.y = 0.3; g.add(lever);
      lever.add(kit.cyl(0.07, 0.8, C.steel));
      const knob = kit.sphere(0.18, C.steel); knob.position.y = 0.88; lever.add(knob);
      const l = pill(name, 0.5, col); l.position.set(-0.1, 1.75, 0); g.add(l);
      return { g, lever, knob, ang: 0.55 };
    };
    const swA = mkSwitch(-5.6, -0.8, 'A', '#2f6fde');
    const swB = mkSwitch(-5.6, 0.8, 'B', '#1fa98a');

    // ---- gate blocks --------------------------------------------------------
    const CAP = { and: C.blue, or: C.teal, xor: C.violet, not: C.red };
    const mkGate = (z, names) => {
      const g = new THREE.Group(); g.position.set(-2.6, BY, z); root.add(g);
      g.add(kit.rbox(1.6, 0.8, 1.0, C.paper, 0.12));
      const cap = kit.rbox(1.54, 0.07, 0.94, C.violet, 0.1); cap.position.y = 0.8; g.add(cap);
      for (const s of [-0.35, 0.35]) { const p = kit.box(0.22, 0.1, 0.14, C.steel); p.position.set(-0.8, 0.3, s); g.add(p); }
      const po = kit.box(0.22, 0.1, 0.14, C.steel); po.position.set(0.8, 0.3, 0); g.add(po);
      for (const [sx, sz] of [[-0.6, -0.35], [0.6, -0.35], [-0.6, 0.35], [0.6, 0.35]]) { const s = kit.cyl(0.06, 0.03, C.dark, 12); s.position.set(sx, 0.87, sz); g.add(s); }
      const labels = {};
      for (const n of names) { const l = pill(n.toUpperCase(), 0.5, '#14213d'); l.position.set(0, 1.45, 0); l.visible = false; g.add(l); labels[n] = l; }
      return { g, cap, labels, type: names[0] };
    };
    const gTop = mkGate(ZT, ['xor', 'and', 'or', 'not']);
    const gBot = mkGate(ZB, ['and']);

    // ---- lamps --------------------------------------------------------------
    const lamps = [];
    const mkLamp = (x, z, val, texts, on = () => true) => {
      const g = new THREE.Group(); g.position.set(x, BY, z); root.add(g);
      g.add(kit.cyl(0.3, 0.45, C.dark));
      const bulb = kit.sphere(0.25, C.steel); bulb.position.y = 0.68; g.add(bulb);
      const gl = kit.glow(C.orange, 1.7, 0); gl.position.y = 0.68; g.add(gl);
      const labels = {};
      for (const k in texts) { const l = pill(texts[k], 0.42); l.position.set(0, 1.5, 0); l.visible = false; g.add(l); labels[k] = l; }
      const lamp = { g, bulb, gl, val, labels, on };
      lamps.push(lamp);
      return lamp;
    };
    const lampTop = mkLamp(-0.4, ZT, topVal, { half: 'Sum', one: 'OUT' }, () => st.lampOn);
    const lampBot = mkLamp(-0.4, ZB, botVal, { half: 'Carry' }, () => st.lampOn);
    const inLamps = [mkLamp(1.55, CZ0, () => st.a, { x: 'A in' }), mkLamp(1.55, CZ1, () => st.b, { x: 'B in' })];
    const lampCtl = mkLamp(5.75, CZ0, () => st.a, { x: 'A' }, () => st.lampOn);
    const lampTgt = mkLamp(5.75, CZ1, () => st.a ^ st.b, { x: 'A xor B' }, () => st.lampOn);
    for (const l of lamps) { const k = Object.keys(l.labels)[0]; if (k === 'x') l.labels.x.visible = true; }
    lampBot.g.visible = false;

    // ---- CNOT block ---------------------------------------------------------
    {
      const pad = kit.rbox(1.3, 0.1, 2.5, C.paper, 0.15); pad.position.set(3.5, BY, 0); root.add(pad);
      const dot = kit.sphere(0.2, C.ink); dot.position.set(3.5, 0.5, CZ0); root.add(dot);
      const rod = kit.box(0.09, 0.09, CZ1 - CZ0 - 0.3, C.ink); rod.position.set(3.5, 0.46, 0); root.add(rod);
      const ring = kit.torus(0.3, 0.07, C.ink); ring.position.set(3.5, 0.5, CZ1); root.add(ring);
      const c1 = kit.box(0.54, 0.07, 0.08, C.ink); c1.position.set(3.5, 0.46, CZ1); root.add(c1);
      const c2 = kit.box(0.08, 0.07, 0.54, C.ink); c2.position.set(3.5, 0.46, CZ1); root.add(c2);
      const l = pill('CNOT', 0.5); l.position.set(3.5, 1.35, 0); root.add(l);
    }

    // ---- signal glows ---------------------------------------------------------
    const pool = [];
    for (let i = 0; i < 8; i++) { const g = kit.glow(C.yellow, 0.75, 1); g.visible = false; root.add(g); pool.push(g); }
    const hidePool = () => pool.forEach((g) => { g.visible = false; });
    const fly = async (list, dur, rev = false) => {
      const ws = list.slice(0, pool.length);
      if (!ws.length) { await ctx.wait(dur * 0.4); return; }
      await ctx.tween(dur, (k) => {
        ws.forEach((w, i) => { pool[i].visible = true; pool[i].position.copy(w.m.userData.curve.getPoint(rev ? 1 - k : k)); });
      }, 'linear');
      hidePool();
    };
    const live = (kind) => wires.filter((w) => w.kind === kind && w.vis() && w.val());

    // ---- state helpers ----------------------------------------------------------
    const setLabels = () => {
      const m = st.mode;
      for (const n in gTop.labels) gTop.labels[n].visible = (m === 'half' ? 'xor' : m) === n;
      gTop.type = m === 'half' ? 'xor' : m;
      gBot.labels.and.visible = m === 'half';
      lampTop.labels.half.visible = m === 'half';
      lampTop.labels.one.visible = m !== 'half';
      lampBot.labels.half.visible = m === 'half';
      lampBot.g.visible = m === 'half';
      gBot.g.visible = m === 'half';
    };
    setLabels();

    const bitsStr = (a, b) => `A=${a}, B=${b}`;
    const outStr = (mode, a, b) => {
      const o = outputs(mode, a, b);
      return mode === 'half' ? `Sum ${o[0]}, Carry ${o[1]}` : `OUT ${o[0]}`;
    };
    const combos = (mode) => (mode === 'not' ? [[0, 0], [1, 0]] : [[0, 0], [0, 1], [1, 0], [1, 1]]);
    const tableLog = (mode) => {
      ctx.clearLog();
      ctx.log(`${NAMES[mode]}: truth table`, 'hi');
      for (const [a, b] of combos(mode)) {
        const cur = a === st.a && (mode === 'not' || b === st.b);
        const o = outputs(mode, a, b);
        const left = mode === 'not' ? `A=${a}` : `A=${a} B=${b}`;
        ctx.log(`${left}  →  ${mode === 'half' ? `Sum ${o[0]}  Carry ${o[1]}` : `OUT ${o[0]}`}`, cur ? 'ok' : '');
      }
      const outs = combos(mode).map(([a, b]) => outputs(mode, a, b).join(''));
      const distinct = new Set(outs).size;
      const notes = {
        half: 'XOR makes the sum digit, AND makes the carry. 1 + 1 gives 10 in binary.',
        and: '1 only when both inputs are 1.',
        or: 'Built from one AND and two XOR gates. 1 if either input is 1, or both.',
        xor: '1 only when the inputs differ.',
        not: 'Flips the bit. The one classical gate that loses nothing.',
      };
      ctx.log(notes[mode], 'dim');
      ctx.log(distinct < outs.length ? `${outs.length} inputs, ${distinct} different outputs: information is lost.` : 'Every input gives a different output: it can be undone.', distinct < outs.length ? 'warn' : 'ok');
    };

    const setAB = (a, b) => { st.a = a; st.b = b; ctx.ui.set('a', !!a); ctx.ui.set('b', !!b); };
    const show = () => {
      const o = outputs(st.mode, st.a, st.b);
      ctx.ui.set('out', st.mode === 'half' ? `Sum ${o[0]}, Carry ${o[1]}` : `${o[0]}`);
      ctx.ui.set('cnot', `A=${st.a}, B′=${st.a ^ st.b}`);
    };
    show();

    // ---- run backwards -----------------------------------------------------------
    const backwards = async () => {
      const g = gen; busy++;
      const a = st.a, b = st.b, mode = st.mode;
      ctx.log('Run backwards from the outputs', 'hi');
      ctx.highlight(0);
      ctx.log(`CNOT output is (${a}, ${a ^ b}). Feed it in from the right.`);
      await fly(live('out').filter((w) => w.val() && wires.indexOf(w) >= 8), 0.9, true);
      if (g !== gen) return;
      st.flashIn = 1;
      ctx.log(`CNOT again: (${a}, ${a ^ a ^ b}) = (${a}, ${b}). Inputs recovered.`, 'ok');
      await ctx.wait(1.0);
      if (g !== gen) return;
      ctx.highlight(-1);
      const o = outputs(mode, a, b);
      const key = (x, y) => outputs(mode, x, y).join('');
      const cands = combos(mode).filter(([x, y]) => key(x, y) === o.join(''));
      ctx.log(`${NAMES[mode]} output is ${o.join(', ')}. Which inputs gave that?`);
      await fly(wires.filter((w) => w.kind === 'out' && wires.indexOf(w) < 6 && w.vis() && w.val()), 0.9, true);
      if (g !== gen) return;
      if (cands.length > 1) {
        st.flashGate = 1;
        const list = cands.map(([x, y]) => (mode === 'not' ? `A=${x}` : `A=${x} B=${y}`)).join('  or  ');
        ctx.log(`${list}. Cannot tell: the information is gone.`, 'warn');
      } else {
        ctx.log(`Only ${bitsStr(cands[0][0], cands[0][1])} fits this output, so nothing was lost this time.`, 'ok');
        const outs = combos(mode).map(([x, y]) => key(x, y));
        const distinct = new Set(outs).size;
        if (distinct < outs.length) ctx.log(`But the gate gives only ${distinct} different outputs for ${outs.length} inputs. Other inputs cannot be recovered.`, 'warn');
      }
      await ctx.wait(1.0);
      busy--;
    };

    return {
      view: { zoom: 0.9, target: [0.2, 0.5, 0] },
      callouts: [
        { title: 'Input switches', text: 'Flip A and B. Each is one bit.', icon: 'gate', color: C.blue, side: 'l', at: [-5.6, 1.4, -0.2] },
        { title: 'XOR gate', text: 'Outputs 1 only if the inputs differ.', icon: 'chip', color: C.violet, side: 'tl', at: [-2.6, 1.2, ZT] },
        { title: 'AND gate', text: 'Outputs 1 only if both inputs are 1.', icon: 'chip', color: C.blue, side: 'bl', at: [-2.6, 1.2, ZB] },
        { title: 'Output lamps', text: 'Sum and carry. Orange means 1.', icon: 'bulb', color: C.orange, side: 't', at: () => V(-0.4, 1.0, ZT) },
        { title: 'CNOT block', text: 'Flips B if A is 1. A passes through unchanged.', icon: 'repeat', color: C.teal, side: 'tr', at: [3.5, 0.9, 0] },
        { title: 'Nothing lost', text: 'Outputs fix the inputs, so it can be undone.', icon: 'check', color: C.violet, side: 'br', at: [5.75, 1.2, CZ1] },
      ],
      controls: [
        { type: 'toggle', id: 'a', label: 'Input A', value: true, onChange: (on) => { if (busy) { ctx.ui.set('a', !!st.a); return; } user.a = on ? 1 : 0; st.a = user.a; st.wOut = st.lampOn = true; show(); ctx.log(`${bitsStr(st.a, st.b)}  →  ${outStr(st.mode, st.a, st.b)};  CNOT gives (${st.a}, ${st.a ^ st.b})`, 'dim'); } },
        { type: 'toggle', id: 'b', label: 'Input B', value: true, onChange: (on) => { if (busy) { ctx.ui.set('b', !!st.b); return; } user.b = on ? 1 : 0; st.b = user.b; st.wOut = st.lampOn = true; show(); ctx.log(`${bitsStr(st.a, st.b)}  →  ${outStr(st.mode, st.a, st.b)};  CNOT gives (${st.a}, ${st.a ^ st.b})`, 'dim'); } },
        { type: 'select', id: 'gate', label: 'Gate', options: [['half', 'Half adder'], ['and', 'AND'], ['or', 'OR'], ['xor', 'XOR'], ['not', 'NOT']], value: 'half', onChange: (v) => { if (busy) { ctx.ui.set('gate', st.mode); return; } st.mode = v; setLabels(); show(); tableLog(v); } },
        { type: 'button', label: 'Run backwards', icon: 'rotl', onClick: () => { if (busy) return; backwards(); } },
        { type: 'break' },
        { type: 'readout', id: 'out', label: 'Gate output', value: 'Sum 0, Carry 1' },
        { type: 'readout', id: 'cnot', label: 'CNOT output', value: 'A=1, B′=0' },
      ],
      update(dt) {
        for (const w of wires) {
          w.m.visible = w.vis();
          const on = w.val() && (w.kind === 'in' || st.wOut);
          w.m.material.color.set(on ? C.orange : C.dark);
        }
        for (const l of lamps) {
          const on = l.val() && l.on();
          l.bulb.material.color.set(on ? C.orange : C.steel);
          l.gl.material.opacity = on ? 0.85 : 0;
        }
        for (const l of inLamps) {
          if (st.flashIn > 0.05) { l.gl.material.color.set(C.teal); l.gl.material.opacity = Math.max(l.gl.material.opacity, st.flashIn); }
          else l.gl.material.color.set(C.orange);
        }
        for (const [sw, v] of [[swA, st.a], [swB, st.b]]) {
          const target = v ? -0.55 : 0.55;
          sw.ang += (target - sw.ang) * Math.min(1, dt * 10);
          sw.lever.rotation.z = sw.ang;
          sw.knob.material.color.set(v ? C.orange : C.steel);
        }
        st.flashIn = Math.max(0, st.flashIn - dt * 0.9);
        st.flashGate = Math.max(0, st.flashGate - dt * 0.5);
        gTop.cap.material.color.set(st.flashGate > 0.05 ? C.red : CAP[gTop.type]);
        gBot.cap.material.color.set(st.flashGate > 0.05 && st.mode === 'half' ? C.red : CAP.and);
      },
      async run() {
        const g = gen; busy++;
        const mode = st.mode, keep = [user.a, user.b];
        ctx.clearLog();
        ctx.log(`${NAMES[mode]} and CNOT, all inputs`, 'hi');
        for (const [a, b] of combos(mode)) {
          st.wOut = st.lampOn = false; setAB(a, b); show();
          ctx.highlight(-1);
          await ctx.wait(0.5); if (g !== gen) return;
          await fly(live('in'), 0.9); if (g !== gen) return;
          st.wOut = true;
          await fly(live('out'), 0.7); if (g !== gen) return;
          st.lampOn = true; ctx.highlight(0);
          const left = mode === 'not' ? `A=${a}` : `A=${a} B=${b}`;
          ctx.log(`${left}  →  ${outStr(mode, a, b)}   |   CNOT: (${a}, ${a ^ b})`);
          await ctx.wait(0.7); if (g !== gen) return;
        }
        ctx.highlight(-1);
        const outs = combos(mode).map(([a, b]) => outputs(mode, a, b).join(''));
        const distinct = new Set(outs).size;
        const cn = combos(mode).map(([a, b]) => `${a}${a ^ b}`);
        ctx.log(`${NAMES[mode]} outputs: ${outs.join(', ')}`, distinct < outs.length ? 'warn' : 'ok');
        ctx.log(`CNOT outputs: ${cn.join(', ')}`, 'ok');
        await ctx.wait(1.0); if (g !== gen) return;
        // reversibility test on one input pair where the gate loses information
        setAB(1, 0); st.wOut = st.lampOn = true; show();
        await ctx.wait(0.6); if (g !== gen) return;
        busy--;                       // backwards() manages its own busy count
        await backwards(); if (g !== gen) return;
        busy++;
        setAB(keep[0], keep[1]); show();
        st.wOut = st.lampOn = true;
        ctx.log('A quantum gate must be undoable, or a blend of 0 and 1 could not pass through it.', 'dim');
        busy--;
      },
      stop() {
        gen++; busy = 0; hidePool();
        st.wOut = st.lampOn = true; st.flashIn = st.flashGate = 0;
        setAB(user.a, user.b); show(); ctx.highlight(-1);
      },
    };
  },
};
