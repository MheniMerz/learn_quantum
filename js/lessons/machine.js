// Lesson 1: Meet the quantum computer. A dilution refrigerator "chandelier" with the can removed, plus its control rack.
export default {
  id: 'machine',
  title: 'Meet the quantum computer',
  short: 'The machine',
  track: 'computing',
  kicker: 'Inside the fridge',
  blurb: 'Take the can off a quantum computer: gold plates, coiled cables and a tiny chip colder than outer space.',
  overview: {
    text: 'A superconducting quantum computer looks like a golden chandelier. Five plates get colder step by step, down to about 15 millikelvin at the bottom, where a chip the size of a postage stamp holds the qubits. Microwave pulses travel down thin cables from the control rack to steer the qubits and read them out.',
    bullets: [
      { icon: 'snow', text: 'Each plate is colder than the one above. The chip sits on the coldest.' },
      { icon: 'wave', text: 'Microwave pulses of about 5 GHz carry the instructions down the cables.' },
      { icon: 'thermo', text: 'Heat is the enemy: it would randomly flip the qubits and scramble the answer.' },
    ],
  },
  deeper: `
    <p>The idea of a quantum computer began in 1981 with Richard Feynman. The equations that describe many interacting quantum objects cannot be solved exactly on an ordinary computer. A molecule with 500 electrons already has about 10<sup>150</sup> possible combinations to track, more than there are particles in the universe. His answer was to fight quantum with quantum: use controllable qubits to imitate the molecule. To check the result, make the molecule that the simulation recommends and test it in the lab.</p>
    <h4>Why it is so hard</h4>
    <p>A computation only works if the information it carries stays close enough to the intended state for the whole run. Error correction can repair small slips, but only if the hardware keeps them rare. The states |+⟩ and |−⟩ give the same odds when read as 0 or 1, but they are different states, and a tiny timing slip between the two parts of a photon’s state can turn one into the other. Any stray disturbance, which physicists call noise, can spoil the answer.</p>
    <h4>Heat and isolation</h4>
    <p>Jiggling atoms kick qubits. A gate made of a single phosphorus atom in silicon works only when the crystal is cooled to extreme cold, because heat makes the electron’s wave leak out of its channel. This is why the chip in this lesson sits at the bottom of a fridge, far colder than outer space, and why such machines will not be desktop computers.</p>
    <h4>Fixing errors</h4>
    <p>Qubits cannot be copied, so errors are caught another way. Extra qubits are entangled with the working ones in a known pattern. Measuring only the extra ones reveals whether an error has happened, without reading the working qubits. The error is then undone. The catch is that every extra qubit must also be controlled almost perfectly, so machines become more complex.</p>
    <h4>Prospects</h4>
    <p>Small quantum processors exist, and their results agree with theory. The challenge is engineering rather than new physics. The goal is a scalable machine, one where doubling the number of qubits makes the task only about twice as hard, not exponentially harder.</p>
    <h4>Different platforms</h4>
    <ul>
    <li>Superconducting circuits, as shown here.</li>
    <li>Single ions held in a vacuum by electric and magnetic fields.</li>
    <li>Single phosphorus atoms in silicon. The magnet of each nucleus points up for 1 and down for 0. A magnetic pulse turns it, and neighbouring atoms can be made to push on each other, which gives the two-qubit flip.</li>
    </ul>`,
  math: `
    <p>A qubit has two energy levels. For a qubit that works at frequency f, the gap between them is:</p>
    <div class="eq">E = h f = (6.63×10<sup>−34</sup> J·s) × (5×10<sup>9</sup> Hz) ≈ 3.3×10<sup>−24</sup> J</div>
    <p>Heat shakes things with an energy of about k<sub>B</sub>T. The odds that heat alone puts the qubit in |1⟩, compared with |0⟩, are:</p>
    <div class="eq">P(1) / P(0) = e<sup>−hf / k<sub>B</sub>T</sup></div>
    <p>At T = 15 mK the exponent is hf / k<sub>B</sub>T ≈ 16, so the ratio is about 10<sup>−7</sup>. Heat almost never flips the qubit.</p>
    <p>At T = 2.7 K, the temperature of outer space, the exponent is only about 0.09 and the ratio is about 0.91. The qubit would be close to a coin flip before you start.</p>`,
  facts: {
    rows: [
      ['Mixing chamber', '~15 mK (0.015 K)'],
      ['Outer space', '2.7 K'],
      ['Qubit frequency', '~5 GHz'],
      ['Gate time', '~20 to 50 ns'],
      ['Coherence time', '~100 µs to ms'],
      ['Other platforms', 'trapped ions, neutral atoms, photons, spins'],
    ],
    note: 'Superconducting chips need a fridge. Trapped ions and neutral atoms are held in vacuum chambers and cooled by lasers, photons need no cooling at all, and spin qubits in silicon also run at millikelvin temperatures.',
  },
  quiz: [{
    q: 'Why is the qubit chip cooled below the temperature of outer space (2.7 K)?',
    options: [
      'Cold qubits compute faster',
      'At 2.7 K the heat energy is comparable to the qubit’s energy gap, so heat would flip it at random',
      'Light cannot reach cold objects',
      'The control rack only works in the cold',
    ],
    answer: 1,
    why: 'The qubit’s energy gap is tiny. If the surroundings carry about that much heat energy, they keep kicking the qubit between 0 and 1 and destroy the calculation.',
  }, {
    q: 'Why does a quantum computer use extra qubits for error correction?',
    options: ['They make the machine faster', 'They are entangled with the working qubits and show when an error happened, without reading the working qubits', 'They cool the chip', 'They store copies of the data qubits'],
    answer: 1,
    why: 'A qubit cannot be copied, so errors are spotted indirectly. Measuring the extra entangled qubits reveals an error and leaves the working qubits undisturbed.',
  }, {
    q: 'A molecule has 500 electrons, and each can be treated as having two states. About how many amplitudes describe the exact state of all of them?',
    options: ['500', 'About 250,000', 'About 10^150', 'About one million'],
    answer: 2,
    why: 'Each added electron doubles the count, giving 2^500, which is about 10^150. No ordinary memory could hold that many numbers, while qubits hold such states naturally. A real molecule needs more careful counting, but this doubling is why quantum simulation is attractive.',
  }],
  terms: [
    ['Dilution refrigerator', 'A fridge that mixes two kinds of helium to reach about 10 millikelvin, far colder than outer space.'],
    ['Mixing chamber', 'The coldest plate of the fridge, where the helium isotopes mix. The qubit chip is attached to it.'],
    ['Coaxial line', 'A cable with a wire inside a metal tube. It carries microwave pulses with little loss and little noise.'],
    ['Attenuator', 'A small part on a cable that weakens a signal, so that warm electrical noise does not reach the chip.'],
    ['QPU', 'Quantum processing unit: the chip that holds the qubits.'],
    ['Coherence time', 'How long a qubit keeps its quantum state before the surroundings spoil it.'],
    ['Quantum error correction', 'Using extra qubits, entangled with the working ones, to detect and fix errors without reading the working qubits.'],
    ['Scalable', 'A design is scalable if adding more qubits makes it only a little harder to build, not exponentially harder.'],
    ['Quantum simulation', 'Using a controllable quantum system to imitate another one, such as a molecule, that is too complex for ordinary computers.'],
  ],
  code: `
from qiskit import QuantumCircuit

# One qubit and one classical bit.
qc = QuantumCircuit(1, 1)

# The chip sits at 15 mK, so the qubit rests in |0>.
qc.x(0)             # a ~40 ns microwave pulse at ~5 GHz flips it to |1>
qc.measure(0, 0)    # a readout pulse is sent down, and reflects back changed

# On a real machine each line above becomes a pulse
# generated by the control rack and sent down a coax cable.
# Expected result: {'1': 1}
`,
  circuit: { wires: ['q0', 'c:c0'], ops: [{ g: '|0⟩', w: 0, cls: 'blue' }, { g: 'X', w: 0 }, { g: 'M', w: 0, to: 1 }] },

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const cx = -1.2; // fridge axis
    const rx = 4.4;  // rack centre x
    const rad = (d) => (d * Math.PI) / 180;

    // ---------- base ----------
    root.add(kit.plate(12.6, 7, C.paper));

    // ---------- stages ----------
    const stages = [
      { name: '50 K stage', label: '50 K', T: 50, r: 1.8, y: 5.7 },
      { name: '4 K stage', label: '4 K', T: 4, r: 1.52, y: 4.65 },
      { name: 'Still', label: 'Still 0.8 K', T: 0.8, r: 1.25, y: 3.6 },
      { name: 'Cold plate', label: 'Cold plate 0.1 K', T: 0.1, r: 1.0, y: 2.55 },
      { name: 'Mixing chamber', label: 'Mixing chamber 15 mK', T: 0.015, r: 0.8, y: 1.5 },
    ];
    const TH = 0.16; // plate thickness
    const warm = new THREE.Color(0xe0762e);
    const gold = new THREE.Color(C.gold), sky = new THREE.Color(0x7fb2f0);
    const coldCol = [gold.clone(), gold.clone(), gold.clone().lerp(sky, 0.2), gold.clone().lerp(sky, 0.4), gold.clone().lerp(sky, 0.6)];
    stages.forEach((s, i) => {
      s.col = coldCol[i];
      s.mesh = kit.cyl(s.r, TH, C.gold, 48); s.mesh.position.set(cx, s.y, 0); root.add(s.mesh);
      // bolt heads around the rim
      for (let b = 0; b < 6; b++) {
        const a = rad(b * 60 + 15);
        const bolt = kit.cyl(0.07, 0.05, C.steel, 10); bolt.position.set(cx + Math.cos(a) * s.r * 0.86, s.y + TH, Math.sin(a) * s.r * 0.86); root.add(bolt);
      }
      const lab = kit.label(s.label, 0.3, { bg: '#fffaf2', border: '#14213d' });
      const a = rad(48), rr = s.r + 0.55;
      lab.position.set(cx + Math.cos(a) * rr, s.y + 0.1, Math.sin(a) * rr); root.add(lab);
    });
    // thin steel posts between plates
    for (let i = 0; i < 4; i++) {
      const up = stages[i], lo = stages[i + 1];
      for (const d of [160, 280, 40]) {
        const a = rad(d + i * 17), rr = lo.r * 0.8;
        const post = kit.cyl(0.055, up.y - (lo.y + TH), C.steel, 10);
        post.position.set(cx + Math.cos(a) * rr, lo.y + TH, Math.sin(a) * rr); root.add(post);
      }
    }
    // copper cold finger and bracket carrying the chip
    const finger = kit.cyl(0.15, 0.7, C.copper, 20); finger.position.set(cx, 0.8, 0); root.add(finger);
    const chipX = cx + 1.45, chipZ = 0.2;
    const bracket = kit.rbox(2.3, 0.15, 0.95, C.copper, 0.1); bracket.position.set(cx + 0.85, 0.8, chipZ); root.add(bracket);
    const chip = kit.box(0.85, 0.06, 0.85, C.dark); chip.position.set(chipX, 0.95, chipZ); root.add(chip);
    for (let i = 0; i < 4; i++) {
      for (const sgn of [-1, 1]) {
        const padA = kit.box(0.1, 0.03, 0.1, C.gold); padA.position.set(chipX + sgn * 0.36, 1.01, chipZ - 0.27 + i * 0.18); root.add(padA);
      }
    }
    // the qubit itself: a little gold cross in the middle of the chip
    const qubit = kit.box(0.2, 0.03, 0.2, C.gold); qubit.position.set(chipX, 1.01, chipZ); root.add(qubit);
    const arm1 = kit.box(0.5, 0.02, 0.05, C.gold); arm1.position.set(chipX, 1.01, chipZ); root.add(arm1);
    const arm2 = kit.box(0.05, 0.02, 0.5, C.gold); arm2.position.set(chipX, 1.01, chipZ); root.add(arm2);
    const chipGlow = kit.glow(C.orange, 1.5, 0.9); chipGlow.position.set(chipX, 1.2, chipZ); chipGlow.visible = false; root.add(chipGlow);

    // ---------- gantry ----------
    const frameZ = -2.7;
    for (const sx of [-1, 1]) {
      const post = kit.box(0.28, 6.15, 0.28, C.steel); post.position.set(cx + sx * 2.7, 0.18, frameZ); root.add(post);
      const foot = kit.box(0.8, 0.12, 0.8, C.dark); foot.position.set(cx + sx * 2.7, 0.18, frameZ); root.add(foot);
      const armB = kit.box(0.24, 0.24, 1.5, C.steel); armB.position.set(cx + sx * 1.4, 6.1, frameZ + 0.75 - 0.0); root.add(armB);
      const rod = kit.cyl(0.06, 0.4, C.steel, 10); rod.position.set(cx + sx * 1.4, 5.86, -1.25); root.add(rod);
    }
    const beam = kit.box(5.7, 0.28, 0.32, C.steel); beam.position.set(cx, 6.08, frameZ); root.add(beam);

    // ---------- control rack ----------
    const rz = -1.5, rw = 2.0, rd = 1.5, rh = 3.3;
    const body = kit.rbox(rw, rh, rd, C.paper, 0.12); body.position.set(rx, 0.18, rz); root.add(body);
    const rackTop = kit.rbox(rw + 0.1, 0.1, rd + 0.1, C.orange, 0.12); rackTop.position.set(rx, 0.18 + rh, rz); root.add(rackTop);
    const zf = rz + rd / 2;
    const lamps = [];
    for (let i = 0; i < 6; i++) {
      const y = 0.45 + i * 0.5;
      const unit = kit.rbox(1.75, 0.38, 0.1, C.dark, 0.05); unit.position.set(rx, y, zf); root.add(unit);
      const scr = kit.box(0.55, 0.14, 0.03, C.teal); scr.position.set(rx - 0.2, y + 0.1, zf + 0.06); root.add(scr);
      for (let l = 0; l < 3; l++) {
        const lamp = kit.sphere(0.045, C.steel); lamp.position.set(rx - 0.75 + l * 0.14, y + 0.28, zf + 0.06); root.add(lamp); lamps.push(lamp);
      }
      for (const kx of [0.45, 0.78]) {
        const knob = kit.cyl(0.09, 0.07, C.steel, 16); knob.rotation.x = Math.PI / 2; knob.position.set(rx + kx, y + 0.19, zf + 0.05); root.add(knob);
      }
    }
    const ports = [[rx - 0.6, 0.12], [rx - 0.2, 0.2], [rx + 0.2, 0.28]];
    ports.forEach((p) => { const pc = kit.cyl(0.09, 0.14, C.steel, 14); pc.position.set(p[0], 0.18 + rh + 0.1, p[1] + rz - 0.3); root.add(pc); });

    // ---------- coax lines ----------
    const yTop = stages[0].y + TH;
    const lineDefs = [
      { name: 'drive', a: 72, rho: 0.55, color: C.steel, port: 0, end: [chipX - 0.34, chipZ - 0.1], turns: 2 },
      { name: 'readout', a: 118, rho: 0.55, color: C.copper, port: 1, end: [chipX - 0.34, chipZ + 0.2], turns: 3 },
      { name: 'flux', a: 22, rho: 0.55, color: C.dark, port: 2, end: [chipX - 0.34, chipZ + 0.05], turns: 2 },
    ];
    const lines = {};
    lineDefs.forEach((L, li) => {
      const a = rad(L.a), bx = cx + Math.cos(a) * L.rho, bz = Math.sin(a) * L.rho;
      const pt = ports[L.port];
      const P = [];
      const topY = 0.18 + rh + 0.2;
      P.push([pt[0], topY, pt[1] + rz - 0.3]);
      P.push([pt[0] - 0.5, topY + 0.8, pt[1] + 0.2 + li * 0.1]);
      P.push([bx + 1.3 - li * 0.2, yTop + 0.5 + li * 0.04, bz + 0.5]);
      P.push([bx, yTop + 0.3, bz]);
      const ph = li * 1.1;
      for (let k = 0; k < 4; k++) {
        const up = stages[k], lo = stages[k + 1];
        P.push([bx, up.y + TH, bz], [bx, up.y, bz]);
        const yS = up.y, yE = lo.y + TH, N = 14;
        for (let j = 1; j < N; j++) {
          const u = j / N, amp = 0.22 * Math.sin(Math.PI * u), ang = 2 * Math.PI * L.turns * u + ph;
          P.push([bx + amp * Math.cos(ang), yS + (yE - yS) * u, bz + amp * Math.sin(ang)]);
        }
        P.push([bx, yE, bz]);
      }
      const lo = stages[4];
      P.push([bx, lo.y + TH, bz], [bx, lo.y, bz]);
      const yS = lo.y, yE = 1.1, N = 8;
      for (let j = 1; j < N; j++) {
        const u = j / N, amp = 0.09 * Math.sin(Math.PI * u), ang = 2 * Math.PI * u + ph;
        P.push([kit.lerp(bx, L.end[0], u * u) + amp * Math.cos(ang), yS + (yE - yS) * u, kit.lerp(bz, L.end[1], u * u) + amp * Math.sin(ang)]);
      }
      P.push([L.end[0], 1.06, L.end[1]]);
      const t = kit.tube(P, L.color, 0.045, { tension: 0.3 });
      root.add(t);
      lines[L.name] = t.userData.curve;
      // attenuators on the cold stages of the drive and flux lines
      if (L.name !== 'readout') {
        for (let k = 1; k < 5; k++) {
          const h = k === 4 ? 0.22 : 0.3;
          const att = kit.cyl(0.1, h, C.dark, 14); att.position.set(bx, stages[k].y - h - 0.03, bz); root.add(att);
          const capA = kit.cyl(0.115, 0.05, C.gold, 14); capA.position.set(bx, stages[k].y - 0.08, bz); root.add(capA);
        }
      }
    });
    const driveCurve = lines.drive, readCurve = lines.readout;

    // ---------- pulse glows ----------
    const trail = [kit.glow(C.yellow, 0.95, 0.95), kit.glow(C.yellow, 0.6, 0.7), kit.glow(C.yellow, 0.4, 0.5)];
    trail.forEach((g) => { g.visible = false; root.add(g); });
    const trailColor = (c) => trail.forEach((g) => g.material.color.set(c));
    const showTrail = (on) => trail.forEach((g) => { g.visible = on; });
    const moveTrail = (curve, u, dir) => {
      trail.forEach((g, i) => { g.position.copy(curve.getPointAt(kit.clamp(u - dir * i * 0.018))); });
    };

    // ---------- state ----------
    const p = [1, 1, 1, 1, 1]; // cooldown progress per stage (0 warm, 1 at working temperature)
    const LOG300 = Math.log(300);
    const tempOf = (i) => Math.exp(kit.lerp(LOG300, Math.log(stages[i].T), p[i]));
    const fmt = (T) => {
      if (T >= 100) return Math.round(T) + ' K';
      if (T >= 10) return T.toFixed(0) + ' K';
      if (T >= 1) return T.toFixed(1) + ' K';
      const mk = T * 1000;
      return (mk >= 100 ? mk.toFixed(0) : mk >= 10 ? mk.toFixed(0) : mk.toFixed(1)) + ' mK';
    };
    const tmp = new THREE.Color();
    const apply = () => {
      stages.forEach((s, i) => { tmp.copy(warm).lerp(s.col, kit.ease.inOut(p[i])); s.mesh.material.color.copy(tmp); });
      const T = tempOf(4);
      ctx.ui.set('mxc', fmt(T));
      ctx.ui.set('chip', fmt(T + 0.005 * p[4]));
      ctx.ui.set('cool', Math.round((p.reduce((a, b) => a + b, 0) / 5) * 100));
    };
    apply();
    let busy = false, excited = false;
    const setExcited = (on) => {
      excited = on;
      qubit.material.color.set(on ? C.orange : C.gold);
      chipGlow.visible = on;
    };

    const sendPulse = async (isRun = false) => {
      if (busy) return;
      busy = true;
      const cold = p[4] > 0.97;
      const sim = new ctx.QSim(1);
      setExcited(false);
      ctx.highlight(1);
      trailColor(cold ? C.yellow : C.red);
      showTrail(true);
      await ctx.tween(1.7, (k) => moveTrail(driveCurve, k, 1), 'linear');
      showTrail(false);
      let bit;
      if (cold) { sim.x(0); bit = sim.measure(0); setExcited(bit === 1); }
      else { bit = Math.random() < 0.5 ? 1 : 0; }
      chipGlow.visible = true; chipGlow.material.color.set(cold ? C.orange : C.red);
      await ctx.wait(0.5);
      ctx.highlight(2);
      trailColor(C.teal);
      showTrail(true);
      await ctx.tween(1.4, (k) => moveTrail(readCurve, 1 - k, -1), 'linear');
      showTrail(false);
      chipGlow.material.color.set(C.orange);
      if (!cold) chipGlow.visible = false;
      if (!isRun) {
        if (cold) ctx.log(`Pulse sent. Qubit read: ${bit}`, 'ok');
        else ctx.log('Chip at ' + fmt(tempOf(4)) + ': heat scrambles the qubit, the read is random (' + bit + ').', 'warn');
      }
      ctx.highlight(-1);
      busy = false;
      return bit;
    };

    return {
      view: { zoom: 0.92, target: [1.1, 3.0, 0] },
      callouts: [
        { title: 'Gold plates', text: 'Five stages, each colder than the one above.', icon: 'layers', color: C.gold, side: 'tl', at: () => new THREE.Vector3(cx - 1.75, 5.82, 0.1) },
        { title: 'Coax lines', text: 'Coiled cables carry microwave pulses down.', icon: 'wave', color: C.blue, side: 't', at: () => driveCurve.getPointAt(0.31) },
        { title: 'Control rack', text: 'Room-temperature electronics make the pulses.', icon: 'gear', color: C.orange, side: 'tr', at: [rx, 3.0, rz + 0.8] },
        { title: 'Mixing chamber', text: 'The coldest plate: about 15 millikelvin.', icon: 'snow', color: C.teal, side: 'l', at: [cx - 0.9, 1.55, 0.1] },
        { title: 'The chip (QPU)', text: 'The qubits live on this small chip.', icon: 'chip', color: C.violet, side: 'bl', at: [chipX, 1.02, chipZ] },
      ],
      controls: [
        { type: 'slider', id: 'cool', label: 'Cooldown', min: 0, max: 100, step: 1, value: 100, unit: '%', onInput: (v) => { if (busy) return; for (let i = 0; i < 5; i++) p[i] = v / 100; setExcited(false); apply(); } },
        { type: 'readout', id: 'mxc', label: 'Mixing chamber', value: '15 mK' },
        { type: 'readout', id: 'chip', label: 'Chip temp', value: '20 mK' },
        { type: 'button', label: 'Send pulse', icon: 'zap', onClick: () => { sendPulse(false); } },
      ],
      update(dt, t) {
        lamps.forEach((l, i) => {
          const on = Math.sin(t * (1.3 + (i % 5) * 0.37) + i * 1.7) > 0.2;
          l.material.color.set(on ? (i % 3 === 0 ? C.green : i % 3 === 1 ? C.yellow : C.orange) : C.steel);
        });
        if (excited) chipGlow.scale.setScalar(1.4 + Math.sin(t * 5) * 0.12);
      },
      async run() {
        busy = true; // keep the slider and button quiet while the sequence plays
        setExcited(false);
        for (let i = 0; i < 5; i++) p[i] = 0;
        apply();
        ctx.log('Start: the whole machine is at room temperature, 300 K.');
        await ctx.wait(0.8);
        const notes = ['pulse-tube cooler', 'pulse-tube cooler', 'helium still', 'dilution unit', 'dilution unit'];
        for (let i = 0; i < 5; i++) {
          await ctx.tween(1.5, (k) => { p[i] = k; apply(); });
          ctx.log(`${stages[i].name}: ${fmt(tempOf(i))} (${notes[i]})`, i === 4 ? 'hi' : '');
        }
        ctx.log('The chip is about 180 times colder than outer space (2.7 K).', 'ok');
        await ctx.wait(0.6);
        busy = false;
        ctx.log('Send an X pulse: about 5 GHz, 40 ns.');
        const bit = await sendPulse(true);
        ctx.log('Readout pulse comes back changed by the qubit state.');
        ctx.log(`Qubit read: ${bit}`, 'ok');
        ctx.log('Takeaway: qubits must be colder than outer space, or heat scrambles them.', 'dim');
      },
      stop() {
        busy = false; showTrail(false); setExcited(false); ctx.highlight(-1);
        for (let i = 0; i < 5; i++) p[i] = 1;
        apply();
      },
    };
  },
};
