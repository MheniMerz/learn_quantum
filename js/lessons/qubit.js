// Lesson 2: Meet the qubit. A Bloch sphere on a stand; sliders steer the state, Run measures it.
export default {
  id: 'qubit',
  title: 'Meet the qubit',
  short: 'Meet the qubit',
  track: 'computing',
  kicker: 'The qubit',
  blurb: 'One qubit, drawn as an arrow inside a sphere. Steer it, then measure it.',
  overview: {
    text: 'A bit is 0 or 1. A qubit can be 0, 1, or a blend of both called a superposition. Every pure state of one qubit is a point on this sphere: |0⟩ at the top, |1⟩ at the bottom, and all the blends in between. Noisy, mixed states sit inside it.',
    bullets: [
      { icon: 'sphere', text: 'The arrow is the state. Its height sets the odds of reading 0 or 1.' },
      { icon: 'rotr', text: 'The angle around the equator is the phase. It matters when qubits interfere.' },
      { icon: 'eye', text: 'Measuring snaps the arrow to the top or the bottom, at random.' },
    ],
  },
  deeper: `
    <p>Information is always stored in something physical. In today’s computers a bit is a tiny capacitor that is nearly full of electrons for 1 or nearly empty for 0, and the circuits make sure it is never left half full. Even though the electrons obey quantum physics, each bit is held in states so clearly different that no useful superposition of 0 and 1 survives, so these machines are called classical computers.</p>
    <h4>One quantum object, two outcomes</h4>
    <p>A qubit is a single quantum object with two distinguishable states. For a photon they can be vertical and horizontal polarisation. For an electron they can be the upper and lower of two paths. A measurement gives 0 or 1, as for a bit. The difference is that you can choose how to measure. A photon prepared diagonal gives a random answer if you ask vertical or horizontal, and a certain answer if you ask diagonal or antidiagonal. So the state of a qubit does not stand for one hidden 0 or 1.</p>
    <h4>Where bits and qubits part ways</h4>
    <ul>
    <li>A bit can be copied as often as you like. An unknown qubit cannot be copied even once, although its state can be teleported to another place.</li>
    <li>One reading tells you the value of a bit. No series of measurements on one qubit reveals its state.</li>
    <li>If many qubits were prepared identically, measuring them in different ways does reveal the state. This is called tomography.</li>
    </ul>
    <h4>The state and its phase</h4>
    <p>The state of a qubit is everything that can be known about it. It gives the probabilities for every measurement you might choose, and on the Bloch sphere it is one arrow. The states |+⟩ and |−⟩ both give 50% zeros and 50% ones when read as 0 or 1. They are still different states. Measure along the diagonal direction and |+⟩ always gives one answer and |−⟩ always gives the other. The difference between them is the phase, the angle around the equator.</p>
    <p>Phase is also why qubits are delicate. A tiny timing slip between the two parts of a photon’s state can turn diagonal into antidiagonal and spoil a calculation.</p>
    <h4>Why bother</h4>
    <p>Qubits can be entangled, and a circuit of gates acting on them can use interference between possibilities. That opens up a few problems that are very slow for ordinary computers. It does not make every problem faster.</p>`,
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
      ['Phase φ', '0° to 360°. Invisible to a 0-or-1 measurement, but other measurements can see it.'],
      ['Equator', 'All the 50/50 states: |+⟩, |−⟩, |+i⟩, |−i⟩'],
      ['After measuring', 'The state is |0⟩ or |1⟩. The blend is gone.'],
    ],
    note: 'Real qubits are things with two quantum levels: a superconducting circuit, a trapped ion, an electron spin, or the polarisation of a single photon.',
  },
  quiz: [{
    q: 'The arrow points at the equator of the Bloch sphere. You measure the qubit 1000 times, preparing it again each time. What do you see?',
    options: ['1000 zeros', 'About 500 zeros and 500 ones', 'A value of 0.5 every time', 'It depends on the phase φ'],
    answer: 1,
    why: 'At θ = 90° both probabilities are cos²(45°) = 0.5. Each shot still gives a plain 0 or 1, and the phase does not change the odds.',
  }, {
    q: 'A qubit in |+⟩ and a qubit in |−⟩ each give about 50% zeros and 50% ones when measured as 0 or 1. Are they the same state?',
    options: ['Yes, equal probabilities mean equal states', 'No, they differ in phase, and a different measurement tells them apart with certainty', 'Yes, because phase cannot be real', 'No, because |−⟩ has more energy'],
    answer: 1,
    why: 'Applying H turns |+⟩ into |0⟩ and |−⟩ into |1⟩, so a measurement set up that way always separates them. The 0 or 1 measurement alone cannot show the phase.',
  }, {
    q: 'Alice hands Bob a single qubit in a state he does not know. What can Bob do?',
    options: ['Copy it, then measure the copies to learn the state', 'Measure it once as 0 or 1 and read off the state exactly', 'Neither: no measurement on one qubit reveals its state, and it cannot be cloned', 'Measure it first along x and then along z to get both answers'],
    answer: 2,
    why: 'A single measurement gives a small amount of information and changes the qubit, so a second measurement cannot undo that. Only many identically prepared qubits allow the state to be reconstructed.',
  }],
  terms: [
    ['Qubit', 'The quantum version of a bit: a system with two basis states, |0⟩ and |1⟩, that can also be in a superposition of them.'],
    ['Bloch sphere', 'A picture of every state of one qubit as a point on a sphere. Poles are |0⟩ and |1⟩; the equator holds the 50/50 states.'],
    ['Amplitude', 'The complex number attached to each basis state. Its squared size is the probability of that result.'],
    ['Phase', 'The angle of an amplitude. One qubit’s phase cannot be measured directly, but differences in phase drive interference.'],
    ['Born rule', 'The probability of a measurement result equals the squared size of its amplitude.'],
    ['Tomography', 'Working out a quantum state by measuring many identically prepared copies in different ways. One copy is not enough.'],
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
