// Lesson 9: Photons as qubits. Single photons fly down an optical rail through polarisers (Malus's law).
export default {
  id: 'photons',
  title: 'Photons as qubits',
  short: 'Photon qubits',
  track: 'networking',
  kicker: 'Polarisation',
  blurb: 'Send single photons through polarisers and see why every filter is a measurement.',
  overview: {
    text: 'A single photon can carry one qubit in its polarisation, the direction its light wave wiggles. Vertical and horizontal play the part of |0⟩ and |1⟩. A polariser asks the photon a question: are you lined up with my axis? The photon either passes or is absorbed, and a photon that passes comes out lined up with the filter.',
    bullets: [
      { icon: 'wave', text: 'A photon at angle a passes a filter at angle b with probability cos²(a − b).' },
      { icon: 'eye', text: 'A polariser is a measurement. The photon that gets through has been changed.' },
      { icon: 'layers', text: 'Two crossed filters block everything, but a 45° filter between them lets 1 in 4 through.' },
    ],
  },
  deeper: `
    <p>Polarised sunglasses cut glare because light waves have a direction of wiggle. Light is an oscillating electric field, and its polarisation is the line along which the field swings, always across the direction of travel. It can be vertical, horizontal or anywhere between. Light can also swing round in a circle or an ellipse; this lesson sticks to light that swings along a line.</p>
    <h4>Splitting a beam</h4>
    <p>A calcite crystal lets light of one polarisation go straight on and bends the perpendicular polarisation into a second beam. Put a detector in each beam and you learn how much of the light was vertical and how much horizontal. Diagonal light splits equally. Yet diagonal light is not a plain mixture of the two. A second crystal turned to the diagonal directions passes it without any split, while ordinary sunlight, which really is a mixture, divides in two. The vertical and horizontal parts of diagonal light swing in step, and that agreement is called coherence.</p>
    <h4>One photon at a time</h4>
    <p>Now send a single diagonal photon into the vertical and horizontal crystal. It is never cut in half. One detector clicks and the other stays silent, and which one it is, is a fair coin toss. This is not a gap in our knowledge. You know everything that quantum theory allows you to know about the photon, and the outcome is still unpredictable. Turn the crystal to match the photon and the result becomes certain. For any known polarisation, some measurement has a sure answer. For circular light it needs an extra plate in front of the crystal.</p>
    <h4>Predicting the odds</h4>
    <p>Draw the polarisation as an arrow of length 1 and look at its shadows along the two crystal directions, of lengths a and b. They satisfy a² + b² = 1, and the squares are the probabilities of the two outcomes. A photon tilted 30° from horizontal exits as horizontal with probability cos²30° = 0.75 and as vertical with probability 0.25. This rule, the Born rule, is Malus’s law applied to single photons.</p>
    <h4>What a measurement does</h4>
    <ul>
    <li>The photon that comes out is lined up with the crystal. The measurement has changed it.</li>
    <li>The questions vertical or horizontal and diagonal or antidiagonal cannot both be answered for one photon. Asking the first scrambles the second.</li>
    <li>A single photon of unknown polarisation cannot be measured to find out what it was. The result horizontal only says it was not exactly vertical.</li>
    </ul>
    <p>If many photons are prepared identically, the picture changes. Measure some one way and the rest another way, and the polarisation can be reconstructed. That limit on single photons is what makes quantum key distribution secure, as the next lessons show.</p>`,
  math: `
    <p>Polarisation maps neatly onto qubit states:</p>
    <div class="eq">vertical = |0⟩ &nbsp; horizontal = |1⟩ &nbsp; diagonal (+45°) = |+⟩ &nbsp; antidiagonal (−45°) = |−⟩</div>
    <p>A photon polarised at angle a is the state cos a |0⟩ + sin a |1⟩. A filter at angle b passes it with probability (Malus's law, for single photons):</p>
    <div class="eq">P(pass) = cos²(a − b)</div>
    <p>If it passes, its new angle is b. If not, it is absorbed. Chaining filters multiplies the odds:</p>
    <div class="eq">0° → 45° → 90° : &nbsp; cos²45° · cos²45° = ½ · ½ = ¼</div>
    <p>Measuring in the wrong basis (say a vertical photon against a 45° filter) gives a 50/50 random result and resets the polarisation. Quantum key distribution (lesson 10) relies on exactly this.</p>`,
  facts: {
    rows: [
      ['Source', 'Vertical photons, angle 0°'],
      ['Pass probability', 'cos²(a − b)'],
      ['After a polariser', 'Polarised at the filter angle b'],
      ['Crossed (0° then 90°)', '0% get through'],
      ['With a 45° filter between', '25% get through'],
      ['Qubit basis states', 'V = |0⟩, H = |1⟩, ±45° = |±⟩'],
    ],
    note: 'Real photonic qubits come from attenuated lasers, quantum dots or crystals that split one photon into two. Polarisation is easy to control, but it drifts in long optical fibre, so many networks encode in timing or phase instead.',
  },
  quiz: [{
    q: 'Vertical and horizontal polarisers are crossed, so no photon gets through. You slide a 45° polariser between them. What now?',
    options: ['Still nothing, extra filters only block more', 'About 1 in 4 photons arrives', 'Half of the photons arrive', 'All photons arrive'],
    answer: 1,
    why: 'The 45° filter measures each photon and re-prepares it at 45°. It then passes the 90° analyser with probability cos²45° = ½ each time, so ½ · ½ = ¼ arrive.',
  }, {
    q: 'A photon is polarised 30° away from horizontal. It meets a crystal set to sort horizontal from vertical. What is the chance it leaves in the horizontal beam?',
    options: ['25%', '50%', '75%', '100%'],
    answer: 2,
    why: 'The chance is cos²30° = 0.866² ≈ 0.75. The vertical beam gets the remaining 25%.',
  }, {
    q: 'Bob receives one photon of unknown polarisation. He measures it with a horizontal and vertical crystal and it comes out horizontal. What can he conclude?',
    options: ['The photon was horizontally polarised', 'The photon was diagonal', 'It was not exactly vertical, and little else', 'The photon had polarisation 45°'],
    answer: 2,
    why: 'A single measurement gives only a small part of the information. Many different polarisations can give the result horizontal, so Bob cannot recover the original state.',
  }],
  terms: [
    ['Polarisation', 'The direction in which the electric field of a light wave oscillates. For a single photon it can carry a qubit.'],
    ['Polariser', 'A filter that passes light polarised along its axis and absorbs light polarised across it. For one photon it acts as a measurement.'],
    ['Malus’s law', 'The fraction of light passing a polariser is cos² of the angle between the light and the filter axis. For one photon it is the pass probability.'],
    ['Basis', 'A pair of perpendicular directions to measure along: vertical/horizontal or the two diagonals are the two used in lesson 10.'],
    ['Analyser', 'The last polariser in a chain, used to test what polarisation the photons have.'],
    ['Calcite crystal', 'A transparent mineral that sends the two perpendicular polarisations into different beams, so a detector in each beam shows which way a photon was polarised.'],
    ['Complementary measurements', 'Two questions about one photon, such as vertical or horizontal and diagonal or antidiagonal, that cannot both be answered. Asking one disturbs the other.'],
  ],
  code: `
from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator
from math import radians

b = radians(30)                  # polariser angle
qc = QuantumCircuit(1, 1)        # a vertical photon is |0>
qc.ry(-2 * b, 0)                 # rotate so the filter axis is |0>
qc.measure(0, 0)                 # 0 = passes, 1 = absorbed

counts = AerSimulator().run(qc, shots=40).result().get_counts()
# P(pass) = cos^2(30 deg) = 0.75, so about 30 of 40
`,

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const AX = 1.7;                       // height of the optical axis
    const R = 0.9;                        // polariser ring radius
    const X_SRC = -5.3, X_P1 = -2.6, X_MID = 0.1, X_ANA = 2.7, X_DET = 5.4;
    const X_OUT = -4.7, X_IN = 4.75;
    const rad = (d) => d * Math.PI / 180;
    let p1 = 30, midOn = false, anaOn = false;
    let sent = 0, detected = 0, epoch = 0;
    const flying = new Set();

    root.add(kit.plate(13, 4.2, C.paper));
    const rail = kit.box(12, 0.14, 0.5, C.steel); rail.position.set(0, 0.18, 0); root.add(rail);
    for (let i = -5; i <= 5; i++) { const t = kit.box(0.05, 0.02, 0.3, C.dark); t.position.set(i * 1.1, 0.32, 0); t.castShadow = false; root.add(t); }

    // swap the sprite inside a holder group for a fresh label
    const setLabel = (holder, text, size, opts) => {
      if (holder.sprite) { holder.remove(holder.sprite); holder.sprite.material.map.dispose(); holder.sprite.material.dispose(); }
      holder.sprite = kit.label(text, size, opts); holder.add(holder.sprite);
    };

    // ---- polariser in a ring mount
    const makePolariser = (x, accent, text) => {
      const g = new THREE.Group(); g.position.set(x, 0, 0);
      const base = kit.rbox(0.9, 0.3, 1.0, C.dark, 0.12); base.position.y = 0.32; g.add(base);
      const post = kit.cyl(0.1, AX - R - 0.6, C.steel); post.position.y = 0.62; g.add(post);
      const ringGeo = new THREE.TorusGeometry(R, 0.1, 12, 48); ringGeo.rotateY(Math.PI / 2);
      const ring = kit.mesh(ringGeo, accent); ring.position.y = AX; g.add(ring);
      const discGeo = new THREE.CylinderGeometry(R, R, 0.05, 48); discGeo.rotateZ(Math.PI / 2);
      const disc = kit.glass(discGeo, C.sky, 0.2, 0.2); disc.position.y = AX; g.add(disc);
      // transmission axis: a bar and a few parallel slats, rotating about the optical (x) axis
      const slats = new THREE.Group(); slats.position.y = AX; g.add(slats);
      const slat = (z, w, col) => {
        const len = 2 * Math.sqrt(R * R - z * z) * 0.97;
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.04, len, w), kit.flat(col, 0.9));
        m.position.z = z; m.layers.set(1); slats.add(m);
      };
      for (const z of [-0.6, -0.3, 0.3, 0.6]) slat(z, 0.03, C.ink);
      const barGeo = new THREE.BoxGeometry(0.08, R * 2 * 0.97, 0.09);
      const bar = kit.mesh(barGeo, kit.flat(C.orange)); bar.castShadow = false; bar.layers.set(1); slats.add(bar);
      const tag = new THREE.Group(); tag.position.set(0, AX + R + 0.55, 0); g.add(tag);
      setLabel(tag, text, 0.38, { bg: '#fffaf2', border: '#14213d' });
      g.slats = slats; g.tag = tag; g.ring = ring;
      g.setActive = (on) => { for (const o of [ring, disc, slats, tag]) o.visible = on; };
      g.setAngle = (deg) => { slats.rotation.x = rad(deg); return g; };
      return g;
    };
    const P1 = makePolariser(X_P1, C.orange, '30°'); P1.setAngle(p1); root.add(P1);
    const MID = makePolariser(X_MID, C.violet, '45°'); MID.setAngle(45); MID.setActive(midOn); root.add(MID);
    const ANA = makePolariser(X_ANA, C.teal, '90°'); ANA.setAngle(90); ANA.setActive(anaOn); root.add(ANA);
    const knob = kit.sphere(0.13, C.gold); knob.position.set(X_P1, AX + R + 0.02, 0.0); root.add(knob);

    // ---- source
    const src = kit.rbox(1.1, AX + 0.2, 1.0, C.paper, 0.14); src.position.set(X_SRC, 0.32, 0); root.add(src);
    const srcCap = kit.rbox(1.06, 0.06, 0.96, C.blue, 0.12); srcCap.position.set(X_SRC, 0.32 + AX + 0.2, 0); root.add(srcCap);
    const nozzle = kit.cyl(0.22, 0.45, C.steel); nozzle.rotation.z = -Math.PI / 2; nozzle.position.set(X_SRC + 0.5, AX + 0.32 - 0.2, 0); root.add(nozzle);
    const lens = kit.sphere(0.2, C.sky); lens.scale.set(0.4, 1, 1); lens.position.set(X_SRC + 0.95, AX + 0.12, 0); root.add(lens);
    const srcLamp = kit.sphere(0.13, C.steel); srcLamp.position.set(X_SRC - 0.1, AX + 0.32 + 0.35, 0.3); root.add(srcLamp);
    const srcLab = kit.label('SOURCE', 0.34, { bg: '#fffaf2', border: '#14213d' }); srcLab.position.set(X_SRC, AX + 1.0, 0); root.add(srcLab);
    const srcGlow = kit.glow(C.yellow, 0.1, 0); srcGlow.position.copy(lens.position); root.add(srcGlow);

    // ---- detector
    const det = kit.rbox(1.2, AX + 0.1, 1.1, C.paper, 0.14); det.position.set(X_DET, 0.32, 0); root.add(det);
    const detCap = kit.rbox(1.16, 0.06, 1.06, C.teal, 0.12); detCap.position.set(X_DET, 0.32 + AX + 0.1, 0); root.add(detCap);
    const aperture = kit.cyl(0.3, 0.12, C.dark); aperture.rotation.z = Math.PI / 2; aperture.position.set(X_DET - 0.6 - 0.06, AX + 0.12, 0); root.add(aperture);
    const detLamp = kit.sphere(0.17, C.steel); detLamp.position.set(X_DET - 0.1, AX + 0.32 + 0.3, 0.35); root.add(detLamp);
    const detGlow = kit.glow(C.green, 0.1, 0); detGlow.position.copy(detLamp.position); root.add(detGlow);
    const cnt = new THREE.Group(); cnt.position.set(X_DET, AX + 1.05, 0); root.add(cnt);
    const showCount = () => setLabel(cnt, String(detected), 0.5, { bg: '#fffaf2', border: '#1fa98a', color: '#14213d' });
    showCount();
    let detFlash = 0, srcFlash = 0;

    // ---- physics helpers
    const chain = () => {
      const c = [{ x: X_P1, b: p1, name: 'P1' }];
      if (midOn) c.push({ x: X_MID, b: 45, name: '45° filter' });
      if (anaOn) c.push({ x: X_ANA, b: 90, name: 'analyser' });
      return c;
    };
    const predict = () => {
      let a = 0, p = 1;
      for (const s of chain()) { p *= Math.cos(rad(a - s.b)) ** 2; a = s.b; }
      return p;
    };
    const readouts = () => {
      ctx.ui.set('sent', String(sent));
      ctx.ui.set('det', sent ? `${detected} (${(100 * detected / sent).toFixed(0)}%)` : '0');
      ctx.ui.set('pred', (100 * predict()).toFixed(1) + '%');
    };
    readouts();

    // decide the fate of one photon at the moment it is sent
    const decide = () => {
      let a = 0; const steps = [];
      for (const s of chain()) {
        const p = Math.cos(rad(a - s.b)) ** 2;
        const pass = Math.random() < p;
        steps.push({ ...s, from: a, p, pass });
        if (!pass) return { steps, ok: false };
        a = s.b;
      }
      return { steps, ok: true };
    };

    const fly = async (speed, detail) => {
      const my = epoch;
      const fate = decide();
      sent++; readouts();
      srcFlash = 1;
      const ph = kit.photon(C.yellow, 0.16); ph.position.set(X_OUT, AX, 0); ph.setAngle(0); root.add(ph); flying.add(ph);
      const dead = () => my !== epoch;
      const kill = () => { root.remove(ph); flying.delete(ph); };
      let x = X_OUT, ang = 0;
      const goto = async (nx) => {
        const x0 = x;
        await ctx.tween(Math.max(0.05, (nx - x0) / speed), (k) => { ph.position.x = kit.lerp(x0, nx, k); }, 'linear');
        x = nx;
      };
      for (const s of fate.steps) {
        await goto(s.x);
        if (dead()) return kill();
        if (s.pass) {
          const a0 = ang;
          await ctx.tween(0.18, (k) => { ang = kit.lerp(a0, rad(s.b), k); ph.setAngle(ang); });
          if (detail) ctx.log(`Photon at ${(a0 * 180 / Math.PI).toFixed(0)}° meets the ${s.name} (${s.b}°): passes with chance ${(100 * s.p).toFixed(0)}%. It is now at ${s.b}°.`, 'ok');
        } else {
          ph.setColor(C.red);
          await ctx.tween(0.3, (k) => { ph.scale.setScalar(1 - k); }, 'in');
          if (detail) ctx.log(`Photon meets the ${s.name} (${s.b}°): passes with chance ${(100 * s.p).toFixed(0)}%. Absorbed.`, 'warn');
          return kill();
        }
      }
      await goto(X_IN);
      if (dead()) return kill();
      detected++; detFlash = 1; showCount(); readouts();
      if (detail) ctx.log('Detector clicks. One photon counted.', 'hi');
      await ctx.tween(0.25, (k) => { ph.scale.setScalar(1 - k); }, 'in');
      kill();
    };

    const clear = () => {
      epoch++; sent = 0; detected = 0;
      for (const ph of [...flying]) root.remove(ph);
      flying.clear(); showCount(); readouts();
    };

    return {
      view: { zoom: 0.95, target: [0, 1.3, 0] },
      callouts: [
        { title: 'Photon source', text: 'Emits one vertical photon at a time.', icon: 'zap', color: C.blue, side: 'tl', at: [X_SRC + 0.9, AX + 0.1, 0] },
        { title: 'Polariser P1', text: 'Turn its axis with the slider.', icon: 'rotr', color: C.orange, side: 't', at: [X_P1, AX + R, 0] },
        { title: 'Middle filter', text: 'Fixed at 45° when you add it.', icon: 'layers', color: C.violet, side: 'tr', at: [X_MID, 1.0, 0] },
        { title: 'Analyser', text: 'Fixed at 90°. Crossed with a vertical photon.', icon: 'shield', color: C.teal, side: 'r', at: [X_ANA, 1.0, 0] },
        { title: 'Detector', text: 'Counts the photons that make it through.', icon: 'eye', color: C.green, side: 'br', at: [X_DET, AX + 0.4, 0.4] },
      ],
      controls: [
        { type: 'slider', id: 'p1', label: 'Polariser angle', min: 0, max: 180, step: 1, value: p1, unit: '°',
          onInput: (v) => { p1 = v; P1.setAngle(v); setLabel(P1.tag, v + '°', 0.38, { bg: '#fffaf2', border: '#14213d' }); readouts(); } },
        { type: 'toggle', id: 'mid', label: 'Add 45° filter', value: midOn, onChange: (on) => { midOn = on; MID.setActive(on); readouts(); } },
        { type: 'toggle', id: 'ana', label: 'Analyser at 90°', value: anaOn, onChange: (on) => { anaOn = on; ANA.setActive(on); readouts(); } },
        { type: 'button', label: 'One photon', icon: 'zap', onClick: () => { fly(2.2, true); } },
        { type: 'button', label: 'Clear', icon: 'repeat', onClick: clear },
        { type: 'break' },
        { type: 'readout', id: 'sent', label: 'Sent', value: '0' },
        { type: 'readout', id: 'det', label: 'Detected', value: '0' },
        { type: 'readout', id: 'pred', label: 'Predicted', value: '75.0%' },
      ],
      update(dt, t) {
        srcFlash = Math.max(0, srcFlash - dt * 3); detFlash = Math.max(0, detFlash - dt * 2.5);
        srcLamp.material.color.set(srcFlash > 0.05 ? C.yellow : C.steel);
        srcGlow.material.opacity = 0.9 * srcFlash; srcGlow.scale.setScalar(0.3 + srcFlash * 0.9);
        detLamp.material.color.set(detFlash > 0.05 ? C.green : C.steel);
        detGlow.material.opacity = 0.9 * detFlash; detGlow.scale.setScalar(0.3 + detFlash * 1.1);
        knob.position.y = AX + R + 0.02 + 0.02 * Math.sin(t * 2);
      },
      async run() {
        clear();
        const set = [`P1 at ${p1}°`];
        if (midOn) set.push('45° filter in');
        if (anaOn) set.push('analyser at 90°');
        const pr = predict();
        ctx.log('Sending 40 vertical photons. ' + set.join(', ') + '.');
        ctx.log(`Malus's law predicts ${(100 * pr).toFixed(1)}% to arrive.`, 'dim');
        const all = [];
        for (let i = 0; i < 40; i++) {
          all.push(fly(4.2, false));
          await ctx.wait(0.2);
        }
        await Promise.all(all);
        await ctx.wait(0.4);
        ctx.log(`Sent ${sent}, detected ${detected} (${(100 * detected / sent).toFixed(1)}%). Predicted ${(100 * pr).toFixed(1)}%.`, 'hi');
        if (midOn && anaOn) ctx.log('The 45° filter re-prepares each photon, so light now reaches the 90° analyser.', 'ok');
        else if (anaOn && p1 % 180 === 0) ctx.log('Crossed polarisers: a vertical photon never passes a horizontal filter.', 'warn');
        ctx.log('A polariser is a measurement. It changes the photon that passes.', 'dim');
      },
      stop() { clear(); },
    };
  },
};
