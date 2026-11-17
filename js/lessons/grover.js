// Lesson 8: Grover's search. Eight drawers, one prize. Amplitude bars on a glass shelf show how the oracle
// flips one bar below the shelf and the diffusion step reflects every bar about the mean.
export default {
  id: 'grover',
  title: 'Search with Grover',
  short: 'Grover’s search',
  track: 'computing',
  kicker: 'Grover’s search',
  blurb: 'Find one marked item among eight by nudging amplitudes, and see why too many rounds backfire.',
  overview: {
    text: 'Eight drawers, one prize. A classical search opens drawers one by one, about four on average. Grover’s algorithm gives all eight drawers an equal amplitude, then repeats two moves that pump amplitude into the right one. Two rounds are enough to find it about 94% of the time.',
    bullets: [
      { icon: 'search', text: 'The oracle flips the sign of the marked bar. It hangs below the shelf.' },
      { icon: 'shuffle', text: 'Diffusion reflects every bar about the mean. The marked bar shoots up.' },
      { icon: 'repeat', text: 'About (π/4)·√N rounds is best. More rounds push the odds back down.' },
    ],
  },
  deeper: `
    <p>Finding one item in an unsorted list of N has no shortcut for an ordinary computer. It must open drawers one by one, and on average about N/2 of them. Searching a huge tree of possibilities is the kind of job where a quantum computer could help, although the gain is smaller than for factoring. Lov Grover found the method in 1996.</p>
    <h4>Start level</h4>
    <p>Prepare every drawer with the same amplitude, 1/√N. Reading now picks a drawer at random, with chance 1/N for each. That is no better than guessing.</p>
    <h4>Step 1: the oracle</h4>
    <p>The oracle is a test that recognises the right drawer when it sees it. Applied to the whole blend, it flips the sign of the marked amplitude and leaves the others alone. Probabilities come from squares, so a reading would still give 1/N. The information is stored in a sign, which is a phase.</p>
    <h4>Step 2: diffusion</h4>
    <p>Now reflect every amplitude about the average of all of them. The marked amplitude is negative, so it lies far below the average and is thrown far above it. The others sit slightly above the average and drop a little. For N = 8 each amplitude starts at 0.354. After the oracle the average is 0.265. The marked amplitude becomes 0.884 and each of the others 0.177, so P(marked) = 0.884² = 78%. Amplitude has flowed from the wrong drawers into the right one, by interference.</p>
    <h4>Repeat, then stop</h4>
    <p>Each round turns the state by the same angle, from the even blend towards the marked drawer. About (π/4)·√N rounds bring it closest. For 8 drawers that is 2 rounds and 94.5%. A third round turns it past the target and the chance falls to 33%. You need to know roughly N and how many items are marked in order to stop at the right time.</p>
    <h4>What it buys</h4>
    <p>The number of steps falls from about N/2 to about √N. For a billion items that is about 25,000 rounds instead of 500 million guesses. This is a modest gain compared with the huge one for factoring, and most problems of interest to computer scientists are not known to get any faster. Grover’s method suits problems where an answer is easy to recognise but hard to find. Even then, the final reading gives only one answer, so the program has to steer the probabilities with interference, as in the circuits lesson.</p>`,
  math: `
    <p>With N = 8 items, start with equal amplitudes, then repeat oracle and diffusion:</p>
    <div class="eq">a<sub>i</sub> = 1/√8 &nbsp;→&nbsp; oracle: a<sub>marked</sub> → −a<sub>marked</sub> &nbsp;→&nbsp; diffusion: a<sub>i</sub> → 2·mean − a<sub>i</sub></div>
    <p>Each round turns the state by an angle 2θ, where sin θ = 1/√N. After k rounds:</p>
    <div class="eq">P(marked) = sin²((2k + 1)θ) &nbsp; with &nbsp; θ = arcsin(1/√8) ≈ 20.7°</div>
    <p>That gives 12.5% at k = 0, 78.1% at k = 1, 94.5% at k = 2 and only 33.0% at k = 3.</p>
    <p>The best number of rounds is about (π/4)·√N ≈ 2 here, against N/2 = 4 guesses on average for a classical search.</p>`,
  facts: {
    rows: [
      ['Items', 'N = 8 (3 qubits)'],
      ['Start', 'Every amplitude 1/√8 ≈ 0.354'],
      ['After 1 round', 'P(marked) = 78.1%'],
      ['After 2 rounds', 'P(marked) = 94.5%'],
      ['After 3 rounds', 'P(marked) = 33.0% (overshoot)'],
      ['Speed-up', '√N rounds instead of about N/2 guesses'],
    ],
    note: 'The speed-up is quadratic, not exponential, but it helps with any problem that can be phrased as a search. For a billion items it means about 25,000 rounds instead of 500 million guesses.',
  },
  quiz: [{
    q: 'You run Grover’s search on 8 items for 3 rounds instead of 2. What happens to the chance of finding the marked item?',
    options: ['It rises to nearly 100%', 'It stays at 94.5%', 'It drops to about 33%', 'It becomes exactly 0%'],
    answer: 2,
    why: 'Each round rotates the state by a fixed angle. After two rounds it points almost at the marked item, and a third round rotates it past, so P = sin²(7θ) ≈ 33%.',
  }, {
    q: 'In the 8-drawer search the oracle has just flipped the sign of the marked amplitude. You read the qubits now. What is the chance of finding the marked drawer?',
    options: ['0%', '12.5%', '50%', '100%'],
    answer: 1,
    why: 'The probability is the amplitude squared, and squaring removes the sign. The sign flip only prepares the state for diffusion, so each drawer still has a 1 in 8 chance.',
  }, {
    q: 'About how many Grover rounds are best for a list of 1,000,000 items?',
    options: ['1,000,000', '500,000', 'About 785', 'About 20'],
    answer: 2,
    why: 'The best number is about (π/4)·√N = 0.785 × 1000, so roughly 785 rounds. A classical search would need about 500,000 tries on average.',
  }],
  terms: [
    ['Oracle', 'A step that recognises the marked item and flips the sign of its amplitude, without telling you which one it is.'],
    ['Diffusion', 'The step that reflects every amplitude about their mean. It turns a sign flip into a taller bar.'],
    ['Amplitude amplification', 'Repeating oracle and diffusion to grow the amplitude of the answer at the expense of the others.'],
    ['Grover round', 'One oracle followed by one diffusion. About (π/4)·√N rounds are best.'],
    ['Overshoot', 'Running too many rounds rotates the state past the answer, so the success chance falls again.'],
    ['Unstructured search', 'Looking for one item in a collection with no order to exploit, so an ordinary computer must try items one at a time.'],
    ['Quadratic speed-up', 'A gain where the number of steps falls from about N to about √N. Grover’s search has it, and it is far smaller than the gain for factoring.'],
  ],
  code: `
from qiskit import QuantumCircuit

qc = QuantumCircuit(3)
qc.h([0, 1, 2])                    # equal superposition

for _ in range(2):                 # 2 rounds
    # oracle: flip the sign of |101>
    qc.x(1); qc.h(2); qc.ccx(0, 1, 2); qc.h(2); qc.x(1)
    # diffusion: reflect about the mean
    qc.h([0, 1, 2]); qc.x([0, 1, 2])
    qc.h(2); qc.ccx(0, 1, 2); qc.h(2)
    qc.x([0, 1, 2]); qc.h([0, 1, 2])

qc.measure_all()                   # 101 with about 94.5%
`,
  circuit: {
    wires: ['q0', 'q1', 'q2'],
    ops: [
      { g: 'H', w: 0 }, { g: 'H', w: 1, same: true }, { g: 'H', w: 2, same: true },
      { g: 'Orc', w: 1 }, { g: 'Dif', w: 1 }, { g: 'Orc', w: 1 }, { g: 'Dif', w: 1 },
      { g: 'M', w: 0 }, { g: 'M', w: 1, same: true }, { g: 'M', w: 2, same: true },
    ],
  },

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const N = 8, SP = 1.4, X0 = -SP * (N - 1) / 2;
    const SHELF = 3.2, S = 2.4, ZB = -1.3, ZD = 1.5;
    const amps = new Float64Array(N).fill(1 / Math.sqrt(N));
    const disp = new Float64Array(N).fill(1 / Math.sqrt(N));
    let marked = 5, rounds = 0, busy = false;
    const bin = (i) => i.toString(2).padStart(3, '0');
    const px = (i) => X0 + i * SP;

    root.add(kit.plate(12.6, 6.4, C.paper));

    // glass shelf and supports
    const shelf = kit.glass(new THREE.BoxGeometry(11.4, 0.1, 1.5), C.sky, 0.16, 0.6);
    shelf.position.set(0, SHELF, ZB); root.add(shelf);
    for (const sx of [-5.7, 5.7]) {
      const post = kit.cyl(0.1, SHELF, C.steel); post.position.set(sx, 0.18, ZB - 0.6); root.add(post);
      const knob = kit.sphere(0.16, C.gold); knob.position.set(sx, SHELF + 0.05, ZB - 0.6); root.add(knob);
    }
    root.add(kit.line([[-5.7, SHELF, ZB + 0.75], [5.7, SHELF, ZB + 0.75]], C.ink, { opacity: 0.7 }));
    root.add(kit.line([[-5.7, SHELF, ZB], [5.7, SHELF, ZB]], C.ink, { opacity: 0.35 }));

    // mean line
    const meanG = new THREE.Group();
    meanG.add(kit.line([[-5.9, 0, ZB + 0.2], [5.9, 0, ZB + 0.2]], C.red, { dashed: true, dash: 0.2, gap: 0.12 }));
    const meanLab = kit.label('mean', 0.34, { color: '#e5484d' }); meanLab.position.set(6.4, 0.5, ZB + 0.2); meanG.add(meanLab);
    root.add(meanG);

    // amplitude bars (unit-height boxes centred on their position, scaled in y)
    const bars = [];
    for (let i = 0; i < N; i++) {
      const b = kit.mesh(new THREE.BoxGeometry(0.55, 1, 0.55), C.blue);
      b.position.set(px(i), SHELF, ZB); root.add(b); bars.push(b);
    }

    // drawers
    const lids = [], lidOpen = new Float64Array(N), lidTarget = new Float64Array(N);
    for (let i = 0; i < N; i++) {
      const body = kit.rbox(1.05, 0.75, 1.0, C.wood, 0.1); body.position.set(px(i), 0.18, ZD); root.add(body);
      const hole = kit.box(0.9, 0.02, 0.85, C.dark); hole.position.set(px(i), 0.18 + 0.75, ZD); hole.castShadow = false; root.add(hole);
      const hinge = new THREE.Group(); hinge.position.set(px(i), 0.18 + 0.78, ZD - 0.5); root.add(hinge);
      const lid = kit.rbox(1.05, 0.1, 1.0, C.copper, 0.1); lid.position.set(0, -0.04, 0.5); hinge.add(lid);
      const knob = kit.sphere(0.1, C.gold); knob.position.set(0, 0.12, 0.9); hinge.add(knob);
      lids.push(hinge);
      const lab = kit.label(bin(i), 0.4); lab.position.set(px(i), 0.55, ZD + 1.2); root.add(lab);
    }

    // the prize
    const gemG = new THREE.Group();
    const gem = kit.mesh(new THREE.OctahedronGeometry(0.32), C.gold, { emissive: C.yellow, emissiveIntensity: 0.35 });
    gem.scale.set(1, 1.3, 1); gemG.add(gem);
    const gemGlow = kit.glow(C.yellow, 1.8, 0.8); gemG.add(gemGlow);
    root.add(gemG);
    let gemShown = false;
    const placeGem = () => gemG.position.set(px(marked), 0.18 + 0.75, ZD);

    const prob = (i) => amps[i] * amps[i];
    const pMarked = () => prob(marked);
    const render = () => {
      let mean = 0;
      for (let i = 0; i < N; i++) {
        const h = disp[i] * S; mean += disp[i];
        bars[i].scale.y = Math.max(Math.abs(h), 1e-3);
        bars[i].position.y = SHELF + h / 2;
        bars[i].material.color.set(disp[i] >= 0 ? C.blue : C.orange);
      }
      meanG.position.y = SHELF + (mean / N) * S;
    };
    const readouts = () => {
      ctx.ui.set('rounds', String(rounds));
      ctx.ui.set('pm', (100 * pMarked()).toFixed(1) + '%');
    };
    const hideAll = () => { lidTarget.fill(0); gemShown = false; };
    const syncDisp = () => { disp.set(amps); render(); readouts(); };
    const reset = () => {
      amps.fill(1 / Math.sqrt(N)); rounds = 0; hideAll(); syncDisp();
    };
    placeGem(); gemG.visible = false; render();

    const animateTo = async (target, secs = 0.8) => {
      const from = Float64Array.from(disp);
      await ctx.tween(secs, (k) => { for (let i = 0; i < N; i++) disp[i] = kit.lerp(from[i], target[i], k); render(); });
    };
    const oracle = async () => {
      amps[marked] = -amps[marked];
      await animateTo(amps, 0.8);
      readouts();
    };
    const diffusion = async () => {
      let mean = 0; for (let i = 0; i < N; i++) mean += amps[i]; mean /= N;
      // show the mean line first, then reflect
      const t = new Float64Array(N); for (let i = 0; i < N; i++) t[i] = 2 * mean - amps[i];
      amps.set(t);
      await animateTo(amps, 1.0);
      rounds++; readouts();
    };
    const measure = async () => {
      let r = Math.random(), pick = N - 1;
      for (let i = 0; i < N; i++) { if (r < prob(i)) { pick = i; break; } r -= prob(i); }
      const hit = pick === marked;
      ctx.log(`Measured ${bin(pick)}: ${hit ? 'hit! The prize is here.' : 'miss. Empty drawer.'}`, hit ? 'ok' : 'warn');
      lidTarget[pick] = 1;
      if (hit) { placeGem(); gemShown = true; }
      amps.fill(0); amps[pick] = 1;
      await animateTo(amps, 0.5);
      readouts();
      return hit;
    };
    const guard = (fn) => async () => { if (busy) return; busy = true; await fn(); busy = false; };

    readouts();

    return {
      view: { zoom: 0.78, target: [-1.0, 1.5, 0] },
      thumb: { zoom: 0.78, target: [-1.0, 1.5, 0] },
      callouts: [
        { title: 'Drawers', text: 'Eight items, labelled by three bits.', icon: 'list', color: C.copper, side: 'bl', at: () => new THREE.Vector3(px(0), 0.7, ZD + 0.6) },
        { title: 'Amplitude bars', text: 'Height is amplitude. Below the shelf means negative.', icon: 'hist', color: C.blue, side: 'tl', at: () => new THREE.Vector3(px(1), SHELF + disp[1] * S, ZB) },
        { title: 'Marked bar', text: 'The oracle flips it. Diffusion then grows it.', icon: 'target', color: C.orange, side: 't', at: () => new THREE.Vector3(px(marked), SHELF + disp[marked] * S, ZB) },
        { title: 'Mean line', text: 'Diffusion mirrors each bar across this line.', icon: 'ruler', color: C.red, side: 'tr', at: () => new THREE.Vector3(5.2, meanG.position.y, ZB + 0.2) },
        { title: 'The prize', text: 'Revealed when you open the right drawer.', icon: 'zap', color: C.gold, side: 'r', at: () => new THREE.Vector3(px(marked), 1.2, ZD) },
      ],
      controls: [
        { type: 'select', id: 'target', label: 'Hidden item', options: Array.from({ length: N }, (_, i) => [String(i), bin(i)]), value: String(marked),
          onChange: (v) => { marked = +v; placeGem(); reset(); } },
        { type: 'button', label: 'Oracle', icon: 'search', onClick: guard(oracle) },
        { type: 'button', label: 'Diffusion', icon: 'shuffle', onClick: guard(diffusion) },
        { type: 'button', label: 'Measure', icon: 'eye', onClick: guard(measure) },
        { type: 'button', label: 'Reset', icon: 'repeat', onClick: () => { busy = false; reset(); } },
        { type: 'break' },
        { type: 'readout', id: 'rounds', label: 'Rounds', value: '0' },
        { type: 'readout', id: 'pm', label: 'P(marked)', value: '12.5%' },
      ],
      update(dt, t) {
        for (let i = 0; i < N; i++) {
          lidOpen[i] += (lidTarget[i] - lidOpen[i]) * Math.min(1, dt * 6);
          lids[i].rotation.x = -lidOpen[i] * 1.9;
        }
        gemG.visible = gemShown && lidOpen[marked] > 0.3;
        gem.rotation.y = t * 1.5;
        gemG.position.y = 0.18 + 0.75 + (gemShown ? 0.3 * lidOpen[marked] + 0.06 * Math.sin(t * 3) : 0);
      },
      async run() {
        busy = true;
        reset();
        ctx.log(`Hidden item: ${bin(marked)}. N = 8 drawers.`);
        ctx.highlight(0);
        ctx.log('Superposition: every amplitude is 1/√8 = 0.354. P(marked) = 12.5%.', 'hi');
        await ctx.wait(1.0);
        for (let r = 1; r <= 2; r++) {
          ctx.highlight(r === 1 ? 3 : 5);
          await oracle();
          ctx.log(`Round ${r}: oracle flips ${bin(marked)}. P(marked) is still ${(100 * pMarked()).toFixed(1)}%.`);
          await ctx.wait(0.5);
          ctx.highlight(r === 1 ? 4 : 6);
          await diffusion();
          ctx.log(`Round ${r}: diffusion. P(marked) = ${(100 * pMarked()).toFixed(1)}%.`, 'hi');
          await ctx.wait(0.6);
        }
        ctx.highlight(7);
        await measure();
        // reveal the real location whatever happened
        lidTarget[marked] = 1; placeGem(); gemShown = true;
        await ctx.wait(1.2);
        ctx.highlight(-1);
        ctx.log('About (π/4)·√N rounds instead of N/2 guesses. Past the best round the odds fall again.', 'dim');
        busy = false;
      },
      stop() { busy = false; syncDisp(); },
    };
  },
};
