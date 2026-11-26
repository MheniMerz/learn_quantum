// Keep time with an atom: a table-top caesium beam clock.
// Atoms fly through a microwave cavity. The flip probability follows the Rabi line shape for a pi pulse,
// so the response is largest when the microwave frequency matches the atoms. A servo holds it there.
export default {
  id: 'clock',
  title: 'Keep time with an atom',
  short: 'Atomic clock',
  track: 'sensing',
  kicker: 'Atomic clocks',
  blurb: 'Tune a microwave oscillator until a beam of atoms responds most strongly, then count its cycles.',
  overview: {
    text: 'A clock is something that repeats, plus a counter. Atoms make the best repeaters, because every atom of one kind is exactly alike and nature fixes its frequency. Here a microwave oscillator is tuned until a beam of caesium atoms responds as strongly as possible, and its cycles are then counted.',
    bullets: [
      { icon: 'clock', text: 'Tune the microwaves until the most atoms flip. That pitch is the atoms’ own.' },
      { icon: 'target', text: 'A longer time with the microwaves gives a narrower line and a better clock.' },
      { icon: 'satellite', text: 'GPS, computer networks and even height surveys rely on clocks like this.' },
    ],
  },
  deeper: `
    <h4>What a clock is</h4>
    <p>A clock is any device that repeats the same motion again and again and counts the repeats. A weight on a spring, a vibrating quartz crystal and a swinging pendulum all qualify. You can only call a clock good by comparing it with other clocks that you trust. If one clock disagrees with a whole shelf of its neighbours, the odd one out is the faulty one.</p>
    <p>Two things make a clock easy to check. Its ticks should come at a very high rate, because two clocks that differ slightly drift apart sooner when there are more ticks to count. And the clocks should be as alike as possible. A good pendulum clock is still only right to about a second in twelve years.</p>
    <h4>Why atoms are the perfect pendulum</h4>
    <p>Quantum physics supplies something no factory can: perfect copies. Every atom of a given kind is exactly identical to every other, and the energy levels of its electrons are fixed. The gap between two levels sets a frequency, the energy difference divided by Planck's constant. Every undisturbed caesium atom in the universe has the same one. Fields, heat, motion and even gravity shift it slightly, so real clocks shield the atoms and correct for what remains.</p>
    <h4>The basic atomic clock</h4>
    <p>Hot caesium gives off a beam of atoms. They cross a box where microwaves push on their electrons, much as you push a child on a swing. Push at the wrong rhythm and little happens. Push at the atoms' rhythm and they flip to the higher level. A detector counts how many flipped. An electronic circuit adjusts the microwave frequency to make that count as large as it can be, and holds it there.</p>
    <p>Once it is locked, a counter tallies the microwave cycles. After 9,192,631,770 of them, one second has passed. That count is now the official definition of the second.</p>
    <h4>Better clocks</h4>
    <p>In the simple clock an atom spends about a thousandth of a second in the microwaves. The longer the time, the sharper the response, and the more exactly you can find the peak. So advanced clocks cool atoms with lasers until they barely move, toss them upwards and let them fall back through the box. That gives a time of about a second and a clock about a thousand times better. Clocks that use visible light instead of microwaves tick around a hundred thousand times faster again.</p>
    <h4>Why it matters</h4>
    <p>Satellite navigation works by timing radio signals, so its clocks must be good to a few billionths of a second. Fast data networks, power grids and financial trading need shared timing too. Clocks are so good now that raising one by a foot makes it run measurably faster, because gravity is a little weaker higher up.</p>`,
  math: `
    <p>The atoms' frequency comes from the gap between two energy levels:</p>
    <div class="eq">f₀ = (E₂ − E₁) / h = 9,192,631,770 Hz (caesium)</div>
    <p>An oscillator off by Δ hertz makes the clock run fast or slow by the fraction Δ/f₀, so over a day:</p>
    <div class="eq">error = (Δ / f₀) × 86,400 s</div>
    <p>With the microwaves on for a time t, set so that the pulse is a half-turn on resonance (Ωt = π), the chance that an atom has flipped is the Rabi line shape:</p>
    <div class="eq">P = Ω² / (Ω² + (2πΔ)²) · sin²(½ √(Ω² + (2πΔ)²) · t)</div>
    <p>The line is highest at Δ = 0, where P = 1. Its full width at half height is about 0.8 / t hertz, so a thousand times longer gives a line a thousand times narrower. Clocks at different heights differ in rate by about</p>
    <div class="eq">Δf / f = g h / c² ≈ 1.1 × 10<sup>−16</sup> per metre</div>`,
  facts: {
    rows: [
      ['The second', '9,192,631,770 cycles of caesium’s microwave transition'],
      ['Basic caesium clock', 'About 1 ms in the microwaves per atom'],
      ['Fountain clock', 'About 1 s per atom, 1 s lost in about 100 million years (2017)'],
      ['Optical clock, 2010', 'Not off by a second in under 3.7 billion years'],
      ['GPS timing', 'Nanoseconds, and light travels 30 cm in 1 ns'],
      ['Height effect', 'A third of a metre higher: gains a few parts in 10¹⁷'],
    ],
    note: 'Caesium clocks are small and cheap enough to fly on satellites and sit in mobile-phone towers. Optical clocks, as of the late 2010s, are laboratory instruments that fill a room.',
  },
  quiz: [
    {
      q: 'Why are atoms such good pendulums for a clock?',
      options: ['They swing more slowly than quartz', 'Every atom of one kind is identical and its frequency is fixed by nature', 'They can be tuned to any frequency you like', 'They do not move at all'],
      answer: 1,
      why: 'Atoms of one kind are exact copies with the same energy levels, so their undisturbed transition frequency is the same everywhere. Real clocks still have to control the small shifts from their surroundings to agree.',
    },
    {
      q: 'You increase the time the atoms spend in the microwaves from 1 ms to 1 s. What happens to the resonance line?',
      options: ['It gets 1000 times narrower', 'It gets 1000 times wider', 'It disappears', 'It moves to a different frequency'],
      answer: 0,
      why: 'The width is about 0.8 / t hertz. A longer time pins down the peak more sharply, so the clock can be set far more exactly.',
    },
    {
      q: 'An oscillator is off by one part in 10¹². About how far does the clock drift in a day?',
      options: ['86 milliseconds', '86 microseconds', '86 nanoseconds', '86 picoseconds'],
      answer: 2,
      why: '86,400 s × 10⁻¹² = 8.64 × 10⁻⁸ s, which is about 86 nanoseconds.',
    },
  ],
  terms: [
    ['Oscillator', 'Something that repeats the same motion at a steady rate. A clock counts its repeats.'],
    ['Resonance', 'The frequency at which a push produces the biggest response, like pushing a swing at its natural rhythm.'],
    ['Detuning', 'How far the oscillator’s frequency is from the atoms’ resonance, in hertz.'],
    ['Caesium second', 'One second is defined as 9,192,631,770 cycles of the radiation that flips a caesium atom between its two lowest levels.'],
    ['Servo lock', 'A feedback loop that keeps nudging the oscillator towards the peak of the atoms’ response and holds it there.'],
    ['Optical clock', 'An atomic clock that uses visible light, about 100,000 times faster than microwaves, for even finer timing.'],
  ],
  code: `
from qiskit import QuantumCircuit
from math import pi, sqrt

f0 = 9_192_631_770        # Hz, caesium
detuning = 0.0            # Hz, the tuning slider
t = 1e-3                  # s in the microwaves

Omega = pi / t            # half-turn on resonance
D = 2 * pi * detuning

qc = QuantumCircuit(1, 1)
qc.rv(Omega * t, 0, D * t, 0)   # turn about a tilted axis
qc.measure(0, 0)                # 1 = the atom flipped

# P(flip) = Omega^2/(Omega^2+D^2) * sin^2(sqrt(Omega^2+D^2) * t / 2)
# error after a day = detuning / f0 * 86400 seconds
`,
  circuit: { wires: ['atom'], ops: [{ g: '|0⟩', w: 0, cls: 'blue' }, { g: 'Rx(π)', w: 0 }, { g: 'M', w: 0 }] },

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const F0 = 9192631770;
    const ZB = 0.4, YB = 0.9;                     // beam line
    const X_START = -3.9, X_PASS = -0.4, X_END = 2.1;
    const NB = 41;

    const st = { det: Math.sign(60) * (0.6 ** 3) * 1000, texp: 0, lock: false, ver: 0, queue: 0, spawnT: 0, servoT: 0, warned: false, tAnim: 0 };
    const tOf = () => 1e-3 * Math.pow(10, st.texp);                 // seconds in the microwaves
    const rabiP = (df, t) => {
      const O = Math.PI / t, D = 2 * Math.PI * df, W = Math.sqrt(O * O + D * D);
      return (O * O / (W * W)) * Math.sin((W * t) / 2) ** 2;
    };
    const span = () => 2.5 / tOf();                                  // half-width of the display, Hz
    const binom = (n, p) => { let k = 0; for (let i = 0; i < n; i++) if (Math.random() < p) k++; return k; };
    const cubic = (v) => Math.sign(v) * Math.abs(v / 100) ** 3 * 1000;
    const inv = (d) => 100 * Math.sign(d) * Math.cbrt(Math.min(1, Math.abs(d) / 1000));

    const fmtHz = (d) => { const a = Math.abs(d); return (d < 0 ? '−' : '+') + a.toFixed(a < 1 ? 3 : a < 10 ? 2 : a < 100 ? 1 : 0); };
    const fmtTime = (s) => {
      const a = Math.abs(s);
      if (a < 1e-16) return '0 s';
      const u = a >= 1 ? [1, 's'] : a >= 1e-3 ? [1e-3, 'ms'] : a >= 1e-6 ? [1e-6, 'µs'] : a >= 1e-9 ? [1e-9, 'ns'] : a >= 1e-12 ? [1e-12, 'ps'] : [1e-15, 'fs'];
      return (a / u[0]).toPrecision(2) + ' ' + u[1];
    };
    const fmtFreq = (f) => { const [i, d] = f.toFixed(3).split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + d; };
    const errDay = () => (st.det / F0) * 86400;

    // ---------- table ----------
    root.add(kit.plate(12.6, 8.2, C.paper));

    // oven
    {
      const body = kit.rbox(1.3, 1.1, 1.2, C.copper, 0.15); body.position.set(-4.6, 0.18, ZB); root.add(body);
      const stripe = kit.rbox(1.34, 0.1, 1.24, C.red, 0.15); stripe.position.set(-4.6, 1.28, ZB); root.add(stripe);
      const nozzle = kit.mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 20), C.dark); nozzle.rotation.z = Math.PI / 2; nozzle.position.set(-3.8, YB, ZB); root.add(nozzle);
      const chim = kit.cyl(0.14, 0.4, C.steel); chim.position.set(-4.9, 1.38, ZB); root.add(chim);
      const hot = kit.glow(C.orange, 1.4, 0.6); hot.position.set(-4.6, 0.8, ZB + 0.65); root.add(hot);
    }
    // slit plate: beam passes through the gap
    {
      const lo = kit.box(0.12, 0.45, 1.0, C.steel); lo.position.set(-3.35, 0.18, ZB); root.add(lo);
      const hi = kit.box(0.12, 0.9, 1.0, C.steel); hi.position.set(-3.35, 1.0, ZB); root.add(hi);
    }
    // beam guide line
    root.add(kit.line([V(X_START - 0.3, YB, ZB), V(X_END, YB, ZB)], C.ink, { dashed: true, opacity: 0.25 }));

    // microwave cavity
    const CX = -1.5;
    {
      const bot = kit.box(2.4, 0.1, 1.3, C.copper); bot.position.set(CX, 0.18, ZB); root.add(bot);
      const top = kit.box(2.4, 0.1, 1.3, C.copper); top.position.set(CX, 1.3, ZB); root.add(top);
      for (const x of [CX - 1.15, CX + 1.15]) {
        const lo = kit.box(0.1, 0.52, 1.3, C.copper); lo.position.set(x, 0.28, ZB); root.add(lo);
        const hi = kit.box(0.1, 0.3, 1.3, C.copper); hi.position.set(x, 1.0, ZB); root.add(hi);
      }
      for (const dz of [-0.65, 0.65]) {
        const gl = kit.glass(new THREE.BoxGeometry(2.4, 1.02, 0.04), C.copper, 0.18, 0.9); gl.position.set(CX, 0.79, ZB + dz); root.add(gl);
      }
      const stub = kit.box(0.5, 0.4, 0.5, C.copper); stub.position.set(CX, 1.4, ZB); root.add(stub);
    }
    const wv = kit.wave(V(CX - 1.05, YB, ZB), V(CX + 1.05, YB, ZB), C.red, 0.17, 5);
    root.add(wv);

    // oscillator unit with knob and lock lamp
    const OSC = V(-3.5, 0.18, -1.6);
    const osc = kit.device(1.5, 0.9, 1.0, C.paper, 'OSCILLATOR', C.violet); osc.position.copy(OSC); root.add(osc);
    const knob = kit.cyl(0.24, 0.14, C.gold); knob.rotation.x = Math.PI / 2; knob.position.set(OSC.x - 0.35, OSC.y + 0.45, OSC.z + 0.55); root.add(knob);
    const pointer = kit.box(0.05, 0.05, 0.2, C.ink); pointer.position.set(0, 0.16, 0.12); knob.add(pointer);
    const lockLamp = kit.sphere(0.12, C.steel); lockLamp.position.set(OSC.x + 0.4, OSC.y + 0.98, OSC.z); root.add(lockLamp);
    const lockGlow = kit.glow(C.green, 0.9, 0); lockGlow.position.copy(lockLamp.position); root.add(lockGlow);
    root.add(kit.tube([[OSC.x + 0.75, 0.95, OSC.z], [-2.4, 1.5, -1.2], [CX, 1.7, -0.5], [CX, 1.75, ZB]], C.copper, 0.1));

    // state detector
    const DET = V(2.65, 0.18, ZB);
    const detLamp = kit.sphere(0.13, C.steel);
    const detGlow = kit.glow(C.orange, 1.1, 0);
    let detLabel = null;
    {
      const body = kit.rbox(1.1, 1.0, 1.2, C.paper, 0.14); body.position.copy(DET); root.add(body);
      const stripe = kit.rbox(1.14, 0.1, 1.24, C.orange, 0.14); stripe.position.set(DET.x, 1.18, ZB); root.add(stripe);
      const slit = kit.box(0.04, 0.3, 0.5, C.dark); slit.position.set(DET.x - 0.56, YB - 0.15, ZB); root.add(slit);
      detLamp.position.set(DET.x, 1.4, ZB); root.add(detLamp);
      detGlow.position.copy(detLamp.position); root.add(detGlow);
    }
    const det = { flipped: 0, total: 0, flash: 0 };
    const setDetLabel = () => {
      if (detLabel) { root.remove(detLabel); kit.disposeTree(detLabel); }
      detLabel = kit.label(`flipped ${det.flipped} / ${det.total}`, 0.34, { bg: '#fffaf2', border: '#14213d' });
      detLabel.position.set(DET.x, 2.0, ZB); root.add(detLabel);
    };
    setDetLabel();

    // resonance display: bars behind the beam
    const bars = [];
    const bins = new Array(NB).fill(0).map(() => ({ n: 0, k: 0 }));
    const BX = (i) => -2.2 + (4.4 * i) / (NB - 1), BH = 2.0, BZ = -3.0, BY = 0.3;
    {
      const slab = kit.rbox(5.2, 0.12, 0.9, C.dark, 0.1); slab.position.set(0, 0.18, BZ); root.add(slab);
      for (let i = 0; i < NB; i++) {
        const b = kit.box(0.09, 1, 0.3, C.teal); b.position.set(BX(i), BY, BZ); b.scale.y = 0.03; root.add(b); bars.push(b);
      }
      const l1 = kit.label('flip probability', 0.26); l1.position.set(-2.4, 2.75, BZ); root.add(l1);
      const l2 = kit.label('oscillator tuning', 0.26); l2.position.set(0, 0.28, BZ + 0.7); root.add(l2);
    }
    const curve = kit.line(new Array(81).fill(0).map((_, i) => V(-2.2 + 4.4 * i / 80, BY, BZ + 0.25)), C.violet, { dashed: true, opacity: 0.7 });
    root.add(curve);
    const marker = kit.cone(0.12, 0.28, C.orange); marker.rotation.x = Math.PI; marker.position.set(0, BY + BH + 0.55, BZ); root.add(marker);
    const setBar = (i) => {
      const b = bins[i];
      bars[i].scale.y = Math.max(0.03, b.n ? (b.k / b.n) * BH : 0);
    };
    const resetBins = () => { for (let i = 0; i < NB; i++) { bins[i].n = bins[i].k = 0; setBar(i); } };
    const binOf = (df) => { const u = Math.round(((df / span() + 1) / 2) * (NB - 1)); return u >= 0 && u < NB ? u : -1; };
    const drawCurve = () => {
      const pos = curve.geometry.attributes.position, t = tOf(), S = span();
      for (let i = 0; i <= 80; i++) pos.setXYZ(i, -2.2 + (4.4 * i) / 80, BY + BH * rabiP(-S + (2 * S * i) / 80, t), BZ + 0.25);
      pos.needsUpdate = true; curve.geometry.computeBoundingSphere(); curve.computeLineDistances();
    };

    // clock face on the right
    const clk = new THREE.Group(); clk.position.set(4.3, 0.18, -0.7); clk.rotation.y = 0.7; root.add(clk);
    const hand = new THREE.Group(), ghost = new THREE.Group();
    {
      const base = kit.cyl(0.6, 0.15, C.dark); clk.add(base);
      const post = kit.cyl(0.12, 0.9, C.steel); post.position.y = 0.15; clk.add(post);
      const dial = kit.mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.16, 40), C.paper); dial.rotation.x = Math.PI / 2; dial.position.y = 1.95; clk.add(dial);
      const bez = kit.mesh(new THREE.TorusGeometry(0.95, 0.07, 10, 40), C.gold); bez.position.y = 1.95; clk.add(bez);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2, tk = kit.box(0.05, i % 3 === 0 ? 0.2 : 0.1, 0.04, C.ink);
        tk.position.set(Math.sin(a) * 0.78, 1.95 + Math.cos(a) * 0.78 - (i % 3 === 0 ? 0.1 : 0.05), 0.1); tk.rotation.z = -a; clk.add(tk);
      }
      ghost.position.set(0, 1.95, 0.1); clk.add(ghost);
      const gh = kit.box(0.04, 0.72, 0.02, C.steel); ghost.add(gh);
      hand.position.set(0, 1.95, 0.14); clk.add(hand);
      const hh = kit.box(0.06, 0.74, 0.03, C.red); hand.add(hh);
      const hub = kit.sphere(0.08, C.ink); hub.position.set(0, 1.95, 0.15); clk.add(hub);
      const cl = kit.label('9,192,631,770 cycles = 1 s', 0.26, { bg: '#fffaf2', border: '#14213d' }); cl.position.set(0, 3.2, 0.2); clk.add(cl);
    }

    // ---------- atoms ----------
    const pool = [];
    for (let i = 0; i < 40; i++) {
      const m = kit.sphere(0.1, C.blue); m.visible = false; root.add(m);
      const gl = kit.glow(C.orange, 0.6, 0); gl.visible = false; root.add(gl);
      pool.push({ m, gl, alive: false, x: 0, spd: 1, flip: false, passed: false, bin: -1 });
    }
    const speed = () => 2.6 / (0.7 + 0.75 * st.texp);
    const emit = (flip, bin) => {
      const a = pool.find((p) => !p.alive);
      if (!a) return false;
      a.alive = true; a.x = X_START; a.spd = speed(); a.flip = flip; a.passed = false; a.bin = bin;
      a.m.material.color.set(C.blue); a.m.visible = true; a.gl.visible = false;
      a.m.position.set(a.x, YB, ZB + (Math.random() - 0.5) * 0.12);
      return true;
    };
    const killAll = () => { for (const a of pool) { a.alive = false; a.m.visible = false; a.gl.visible = false; } st.queue = 0; };

    // ---------- readouts ----------
    const show = () => {
      const t = tOf();
      ctx.ui.set('freq', fmtFreq(F0 + st.det));
      ctx.ui.set('flip', (100 * rabiP(st.det, t)).toFixed(1) + '%');
      const e = errDay();
      ctx.ui.set('err', e === 0 || Math.abs(e) < 1e-16 ? '0 s' : (e > 0 ? 'gains ' : 'loses ') + fmtTime(e));
      knob.rotation.y = -(inv(st.det) / 100) * 2.4;
      const u = kit.clamp((st.det / span() + 1) / 2);
      marker.position.x = BX(0) + (BX(NB - 1) - BX(0)) * u;
    };
    const setDet = (d) => { st.det = d; ctx.ui.set('det', inv(d)); show(); };
    drawCurve(); show();

    return {
      view: { zoom: 0.9, target: [0.3, 1.2, -0.4], azimuth: 45 },
      callouts: [
        { title: 'Atom oven', text: 'Hot caesium evaporates into a narrow beam.', icon: 'thermo', color: C.red, side: 'bl', at: [-4.6, 1.5, ZB] },
        { title: 'Oscillator', text: 'Makes the microwaves. The knob sets their pitch.', icon: 'wave', color: C.violet, side: 'tl', at: [OSC.x, 1.4, OSC.z] },
        { title: 'Microwave box', text: 'Right pitch and the atoms flip to the upper level.', icon: 'zap', color: C.copper, side: 't', at: [CX, 1.8, ZB] },
        { title: 'Resonance line', text: 'Bars fill in as you scan. The peak is the atoms’ pitch.', icon: 'hist', color: C.teal, side: 'tr', at: () => V(BX(20), BY + BH * 0.9, BZ) },
        { title: 'Clock face', text: 'The hand drifts if the tuning is off (exaggerated).', icon: 'clock', color: C.gold, side: 'r', at: () => clk.localToWorld(V(0, 1.95, 0.15)) },
        { title: 'State detector', text: 'Counts the atoms that flipped.', icon: 'eye', color: C.orange, side: 'br', at: [DET.x, 1.5, ZB] },
      ],
      controls: [
        { type: 'slider', id: 'det', label: 'Oscillator tuning', min: -100, max: 100, step: 0.5, value: 60,
          format: (v) => fmtHz(cubic(v)) + ' Hz', onInput: (v) => { st.det = cubic(+v); show(); } },
        { type: 'slider', id: 'tint', label: 'Interaction time', min: 0, max: 3, step: 0.05, value: 0,
          format: (v) => { const t = 1e-3 * Math.pow(10, v); return t < 0.9995 ? (t * 1e3).toFixed(t < 0.0095 ? 1 : 0) + ' ms' : t.toFixed(2) + ' s'; },
          onInput: (v) => { st.texp = +v; st.ver++; resetBins(); drawCurve(); show(); } },
        { type: 'toggle', id: 'lock', label: 'Lock to the atoms', value: false, onChange: (on) => { st.lock = !!on; st.servoT = 0; st.warned = false; } },
        { type: 'button', label: 'Send atoms', icon: 'send', onClick: () => { st.queue += 15; } },
        { type: 'button', label: 'Clear', onClick: () => { resetBins(); det.flipped = det.total = 0; setDetLabel(); ctx.clearLog(); } },
        { type: 'readout', id: 'freq', label: 'Frequency (Hz)', value: fmtFreq(F0 + cubic(60)) },
        { type: 'readout', id: 'flip', label: 'Flipped', value: '0%' },
        { type: 'readout', id: 'err', label: 'Error after one day', value: '' },
      ],
      update(dt, t) {
        st.tAnim += dt;
        // clock hands: both turn once in 12 scaled seconds; the red one is offset by the (exaggerated) drift
        const base = -(st.tAnim * 2 * Math.PI) / 12;
        const drift = kit.clamp(errDay() / 1e-3, -1, 1) * Math.PI * 0.9;
        ghost.rotation.z = base; hand.rotation.z = base - drift;
        wv.setPhase(t * 7);

        // queued atoms leave the nozzle
        st.spawnT -= dt;
        if (st.queue > 0 && st.spawnT <= 0) {
          st.spawnT = 0.14; st.queue--;
          emit(Math.random() < rabiP(st.det, tOf()), binOf(st.det));
        }
        // atoms in flight
        for (const a of pool) {
          if (!a.alive) continue;
          a.x += a.spd * dt;
          a.m.position.x = a.x; a.gl.position.set(a.x, YB, a.m.position.z);
          if (!a.passed && a.x > X_PASS) {
            a.passed = true;
            if (a.flip) { a.m.material.color.set(C.orange); a.gl.visible = true; a.gl.material.opacity = 0.8; }
          }
          if (a.x > X_END) {
            a.alive = false; a.m.visible = false; a.gl.visible = false;
            det.total++; if (a.flip) { det.flipped++; det.flash = 1; }
            if (a.bin >= 0) { bins[a.bin].n++; if (a.flip) bins[a.bin].k++; setBar(a.bin); }
            det.dirty = true;
          }
        }
        if (det.dirty) { det.dirty = false; setDetLabel(); }
        det.flash = Math.max(0, det.flash - dt * 2.5);
        detLamp.material.color.set(det.flash > 0.05 ? C.orange : C.steel); detGlow.material.opacity = det.flash;

        // servo: probe both sides of the line, move towards the side with more flips
        lockLamp.material.color.set(st.lock ? C.green : C.steel); lockGlow.material.opacity = st.lock ? 0.8 : 0;
        if (st.lock) {
          st.servoT += dt;
          if (st.servoT > 0.3) {
            st.servoT = 0;
            const tt = tOf(), h = 0.4 / tt, n = 300;
            const cR = binom(n, rabiP(st.det + h, tt)), cL = binom(n, rabiP(st.det - h, tt));
            if (cR + cL > 0) { st.warned = false; setDet(st.det + 0.7 * h * ((cR - cL) / (cR + cL))); }
            else if (!st.warned) {
              st.warned = true;
              ctx.log('Lock cannot see the line: no atoms flip at either probe. Tune closer, or shorten the interaction time to widen the line.', 'warn');
            }
            st.queue = Math.max(st.queue, 0) + (st.queue < 3 ? 1 : 0);
          }
        }
      },
      async run() {
        if (st.lock) { st.lock = false; ctx.ui.set('lock', false); }
        killAll(); resetBins(); det.flipped = det.total = 0; setDetLabel();
        const ver = st.ver, t = tOf(), S = span(), nAt = 40;
        ctx.log(`Interaction time ${t < 0.1 ? (t * 1e3).toFixed(1) + ' ms' : t.toFixed(2) + ' s'}. Scanning the oscillator ±${S.toFixed(S < 10 ? 2 : 0)} Hz around ${fmtFreq(F0).replace(/\.000$/, '')} Hz.`);
        ctx.highlight(1);
        const frac = new Array(NB).fill(0);
        for (let i = 0; i < NB; i++) {
          const d = -S + (2 * S * i) / (NB - 1), p = rabiP(d, t);
          setDet(d);
          const draws = []; for (let j = 0; j < nAt; j++) draws.push(Math.random() < p);
          bins[i].n = nAt; bins[i].k = draws.filter(Boolean).length; frac[i] = bins[i].k / nAt; setBar(i);
          emit(draws[0], -1); emit(draws[1], -1);
          if (i === 0) ctx.log('Each step sends 40 atoms and counts how many flip.', 'dim');
          await ctx.wait(0.17);
          if (st.ver !== ver) { ctx.log('Interaction time changed, so the scan stops.', 'warn'); return; }
        }
        // peak: centre of the bins above half the maximum
        const mx = Math.max(...frac); let sw = 0, sx = 0, above = 0;
        for (let i = 0; i < NB; i++) if (frac[i] >= 0.5 * mx) { const d = -S + (2 * S * i) / (NB - 1); sw += frac[i]; sx += d * frac[i]; above++; }
        const peak = sx / sw, width = above * (2 * S / (NB - 1));
        ctx.highlight(2);
        ctx.log(`Strongest response near ${fmtHz(peak)} Hz from the nominal value. Line width about ${width.toPrecision(2)} Hz (theory 0.8 / t = ${(0.8 / t).toPrecision(2)} Hz).`, 'hi');
        await ctx.tween(1.2, (k) => setDet(kit.lerp(-S, peak, k)), 'inOut');
        st.lock = true; ctx.ui.set('lock', true); st.servoT = 0; st.warned = false;
        ctx.log('Lock on. The servo probes both sides of the line and keeps the oscillator on the peak.', 'ok');
        await ctx.wait(4.5);
        ctx.highlight(-1);
        const e = errDay();
        ctx.log(`Locked at ${fmtFreq(F0 + st.det)} Hz. Error after one day: ${e >= 0 ? 'gains' : 'loses'} ${fmtTime(e)}.`, 'ok');
        ctx.log('A longer interaction time gives a narrower line, so the lock can be held more tightly.', 'dim');
      },
      stop() { killAll(); ctx.highlight(-1); show(); },
    };
  },
};
