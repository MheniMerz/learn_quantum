// Lesson 2: Meet the qubit. A Bloch sphere on a stand; sliders steer the state, Run measures it.
export default {
  id: 'qubit',
  title: 'Meet the qubit',
  short: 'Meet the qubit',
  track: 'computing',
  kicker: 'The qubit',
  blurb: 'One qubit, drawn as an arrow inside a sphere. Steer it, then measure it.',
  overview: {
    text: 'A bit is 0 or 1. A qubit can be 0, 1, or a blend of both called a superposition. Every possible state of one qubit is a point on this sphere: |0⟩ at the top, |1⟩ at the bottom, and all the blends in between.',
    bullets: [
      { icon: 'sphere', text: 'The arrow is the state. Its height sets the odds of reading 0 or 1.' },
      { icon: 'rotr', text: 'The angle around the equator is the phase. It matters when qubits interfere.' },
      { icon: 'eye', text: 'Measuring snaps the arrow to the top or the bottom, at random.' },
    ],
  },
  math: `
    <p>A qubit state is written with two complex numbers called amplitudes:</p>
    <div class="eq">|ψ⟩ = α|0⟩ + β|1⟩ &nbsp; with &nbsp; |α|² + |β|² = 1</div>
    <p>On the Bloch sphere the same state is given by two angles:</p>
    <div class="eq">|ψ⟩ = cos(θ/2)|0⟩ + e<sup>iφ</sup> sin(θ/2)|1⟩</div>
    <p>The chance of each result is the amplitude squared (the Born rule):</p>
    <div class="eq">P(0) = cos²(θ/2) &nbsp;&nbsp; P(1) = sin²(θ/2)</div>
    <p>So θ = 90° gives a fair coin, whatever the phase φ is.</p>`,
  facts: {
    rows: [
      ['Basis states', '|0⟩ (north pole) and |1⟩ (south pole)'],
      ['Polar angle θ', '0° to 180°. Sets the probabilities.'],
      ['Phase φ', '0° to 360°. Invisible to a single measurement.'],
      ['Equator', 'All the 50/50 states: |+⟩, |−⟩, |+i⟩, |−i⟩'],
      ['After measuring', 'The state is |0⟩ or |1⟩. The blend is gone.'],
    ],
    note: 'Real qubits are things with two quantum levels: a superconducting circuit, a trapped ion, an electron spin, or the polarisation of a single photon.',
  },
  quiz: {
    q: 'The arrow points at the equator of the Bloch sphere. You measure the qubit 1000 times, preparing it again each time. What do you see?',
    options: ['1000 zeros', 'About 500 zeros and 500 ones', 'A value of 0.5 every time', 'It depends on the phase φ'],
    answer: 1,
    why: 'At θ = 90° both probabilities are cos²(45°) = 0.5. Each shot still gives a plain 0 or 1, and the phase does not change the odds.',
  },
  terms: [
    ['Qubit', 'The quantum version of a bit: a system with two basis states, |0⟩ and |1⟩, that can also be in a superposition of them.'],
    ['Bloch sphere', 'A picture of every state of one qubit as a point on a sphere. Poles are |0⟩ and |1⟩; the equator holds the 50/50 states.'],
    ['Amplitude', 'The complex number attached to each basis state. Its squared size is the probability of that result.'],
    ['Phase', 'The angle of an amplitude. One qubit’s phase cannot be measured directly, but differences in phase drive interference.'],
    ['Born rule', 'The probability of a measurement result equals the squared size of its amplitude.'],
  ],
  code: `
from qiskit import QuantumCircuit
from math import pi

theta, phi = pi/2, 0      # the sliders

qc = QuantumCircuit(1, 1)
qc.ry(theta, 0)           # tilt down from |0>
qc.rz(phi, 0)             # swing around the equator
qc.measure(0, 0)          # snap to 0 or 1

# run 20 shots and count the results
`,
  circuit: { wires: ['q0', 'c:c0'], ops: [{ g: '|0⟩', w: 0, cls: 'blue' }, { g: 'Ry(θ)', w: 0 }, { g: 'Rz(φ)', w: 0 }, { g: 'M', w: 0, to: 1 }] },

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    let theta = Math.PI / 2, phi = 0;

    root.add(kit.plate(7, 5.2, C.paper));
    const stand = kit.cyl([0.5, 0.75], 0.5, C.dark); stand.position.set(0, 0.18, 0); root.add(stand);
    const post = kit.cyl(0.09, 0.5, C.steel); post.position.set(0, 0.68, 0); root.add(post);

    const bloch = kit.blochSphere({ radius: 1.6 });
    bloch.position.set(0, 2.75, 0); root.add(bloch);

    // detector with two lamps: lights up 0 (blue) or 1 (orange) when a measurement lands
    const det = kit.device(1.5, 0.8, 1.1, C.paper, 'DETECTOR', C.ink); det.position.set(2.5, 0.18, 1.2); root.add(det);
    const lamp0 = kit.sphere(0.16, C.steel); lamp0.position.set(2.2, 1.14, 1.2); root.add(lamp0);
    const lamp1 = kit.sphere(0.16, C.steel); lamp1.position.set(2.8, 1.14, 1.2); root.add(lamp1);
    const cable = kit.tube([[0.6, 0.3, 0.3], [1.3, 0.24, 1.1], [1.9, 0.3, 1.2]], C.dark, 0.05); root.add(cable);

    const show = () => {
      bloch.setAngles(theta, phi);
      const p1 = Math.sin(theta / 2) ** 2;
      ctx.ui.set('p0', (100 * (1 - p1)).toFixed(0) + '%');
      ctx.ui.set('p1', (100 * p1).toFixed(0) + '%');
    };
    const lamps = (bit) => {
      lamp0.material.color.set(bit === 0 ? C.blue : C.steel);
      lamp1.material.color.set(bit === 1 ? C.orange : C.steel);
    };
    const goTo = async (t, p) => {
      const t0 = theta, p0 = phi;
      await ctx.tween(0.5, (k) => { theta = kit.lerp(t0, t, k); phi = kit.lerp(p0, p, k); show(); });
      ctx.ui.set('theta', Math.round(THREE.MathUtils.radToDeg(theta)));
      ctx.ui.set('phi', Math.round(THREE.MathUtils.radToDeg(phi)));
    };
    show();

    return {
      view: { zoom: 1.05, target: [0.3, 2.2, 0] },
      callouts: [
        { title: '|0⟩ pole', text: 'Arrow here: you always read 0.', icon: 'target', color: C.blue, side: 'tl', at: () => bloch.localToWorld(bloch.point(0, 0, 1)) },
        { title: 'State arrow', text: 'The qubit’s state. Steer it with the sliders.', icon: 'sphere', color: C.orange, side: 'tr', at: () => bloch.tip.getWorldPosition(new THREE.Vector3()) },
        { title: 'Equator', text: 'Every state here is a fair coin: 50% zero, 50% one.', icon: 'rotr', color: C.violet, side: 'l', at: () => bloch.localToWorld(bloch.point(0, -1, 0)) },
        { title: '|1⟩ pole', text: 'Arrow here: you always read 1.', icon: 'target', color: C.teal, side: 'bl', at: () => bloch.localToWorld(bloch.point(0, 0, -1)) },
        { title: 'Detector', text: 'Measures the qubit and lights 0 or 1.', icon: 'eye', color: C.red, side: 'br', at: [2.5, 1.1, 1.2] },
      ],
      controls: [
        { type: 'slider', id: 'theta', label: 'Tilt θ', min: 0, max: 180, step: 1, value: 90, unit: '°', onInput: (v) => { theta = THREE.MathUtils.degToRad(v); show(); } },
        { type: 'slider', id: 'phi', label: 'Phase φ', min: 0, max: 360, step: 1, value: 0, unit: '°', onInput: (v) => { phi = THREE.MathUtils.degToRad(v); show(); } },
        { type: 'button', label: '|0⟩', onClick: () => goTo(0, phi) },
        { type: 'button', label: '|1⟩', onClick: () => goTo(Math.PI, phi) },
        { type: 'button', label: '|+⟩', onClick: () => goTo(Math.PI / 2, 0) },
        { type: 'button', label: '|+i⟩', onClick: () => goTo(Math.PI / 2, Math.PI / 2) },
        { type: 'readout', id: 'p0', label: 'P(0)', value: '50%' },
        { type: 'readout', id: 'p1', label: 'P(1)', value: '50%' },
      ],
      async run() {
        const keep = [theta, phi];
        const p1 = Math.sin(theta / 2) ** 2;
        ctx.log(`Prepared θ = ${Math.round(theta * 180 / Math.PI)}°, φ = ${Math.round(phi * 180 / Math.PI)}°.  P(1) = ${p1.toFixed(2)}`);
        let ones = 0, bits = '';
        const shots = 20;
        for (let s = 0; s < shots; s++) {
          ctx.highlight(3);
          const bit = Math.random() < p1 ? 1 : 0;
          ones += bit; bits += bit;
          // collapse: the arrow snaps to a pole
          const from = bloch.vec.slice(), to = [0, 0, bit ? -1 : 1];
          await ctx.tween(0.16, (k) => bloch.set(kit.lerp(from[0], to[0], k), kit.lerp(from[1], to[1], k), kit.lerp(from[2], to[2], k)), 'out');
          lamps(bit);
          await ctx.wait(0.22);
          // prepare the same state again for the next shot
          ctx.highlight(1);
          lamps(-1);
          await ctx.tween(0.18, (k) => { const t = kit.lerp(bit ? Math.PI : 0, keep[0], k); bloch.setAngles(t, keep[1]); });
        }
        ctx.log('Shots: ' + bits, 'hi');
        ctx.log(`Counts: {'0': ${shots - ones}, '1': ${ones}}`, 'ok');
        ctx.log('Each shot is a plain 0 or 1. Only the tally reveals the blend.', 'dim');
        show();
      },
      stop() { lamps(-1); show(); },
    };
  },
};
