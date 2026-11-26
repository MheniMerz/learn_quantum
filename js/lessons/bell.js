// Bell test: entangled photon pairs, two analysers with random settings, CHSH number S.
// Entangled source: Alice's result is a fair +1/-1, Bob's agrees with probability cos²(a - b), so E = cos 2(a - b).
// Hidden-instruction source: each pair shares a random polarisation angle and each side answers by a fixed rule.
export default {
  id: 'bell',
  title: 'Test local realism',
  short: 'Bell test',
  track: 'physics',
  kicker: 'Bell tests',
  blurb: 'Pairs of photons, two distant analysers and one number that no pre-agreed script can beat.',
  overview: {
    text: 'Common sense says each photon of a pair leaves the source carrying fixed instructions for how to answer any test. A Bell test checks that idea. Alice and Bob each pick one of two analyser angles at random, and a single number S sums up how well their answers agree. Scripts cannot push S past 2. Entangled photons reach 2.83.',
    bullets: [
      { icon: 'dice', text: 'Each side picks its analyser angle at random, far from the other, for every pair.' },
      { icon: 'list', text: 'Any pre-agreed script, however clever, keeps S at 2 or below.' },
      { icon: 'link', text: 'Entangled pairs give S = 2√2 ≈ 2.83, so no such script exists.' },
    ],
  },
  deeper: `
    <h4>Instructions in advance</h4>
    <p>Two socks of different colours, one on each foot, are correlated for a plain reason: the colours were fixed before you looked. Two dancers who memorised the same routine are correlated because they carry the same instructions. Both stories fit a worldview called local realism: things carry definite properties or instructions with them, and no influence travels faster than light.</p>
    <h4>Scoring agreement</h4>
    <p>Give every outcome a value of +1 or −1. Multiply Alice’s value by Bob’s for each pair and average. That average is the correlation: +1 if they always agree, −1 if they always disagree, 0 if they are unrelated.</p>
    <h4>The counting argument</h4>
    <p>Suppose each side could test two things, and imagine every pair came with all four answers filled in: A and A′ for Alice, B and B′ for Bob. Take Q = AB + A′B + A′B′ − AB′. Write it as A(B − B′) + A′(B + B′). Because B and B′ are each ±1, one bracket is 0 and the other is ±2. So Q is always +2 or −2, and its average cannot beat 2.</p>
    <p>In practice only one test per side is done on each pair. The argument survives if three things hold: the unmeasured answers exist anyway, the settings are chosen independently and at random, and nothing passes between the two sides while they measure. Each correlation is averaged over the pairs where that combination of settings happened to be chosen.</p>
    <h4>What nature does</h4>
    <p>Send entangled photon pairs and set the analysers at 0° and 45° for Alice, 22.5° and 67.5° for Bob. Three correlations come out near +0.71, and the one that gets subtracted comes out near −0.71, so the total is near 2.83. No script can do that.</p>
    <h4>Closing the doors</h4>
    <p>Sceptics named loopholes. If many photons are lost, detection might favour pairs that flatter the result. If the settings are not fast and random, the photons might somehow know them in advance. Early tests left these open. Fast switching of the settings arrived in 1982, fast random switching later, and in 2015 three laboratories closed both loopholes at once, one of them using electrons in diamonds 1.3 km apart. A 2017 test took its random choices from the light of distant stars.</p>
    <h4>What is given up</h4>
    <p>Either pre-existing properties or strict locality has to go. Quantum theory never lets one side signal the other, and most physicists keep locality and drop the idea of pre-existing answers. Opinions still differ.</p>`,
  math: `
    <p>The CHSH form of the test uses two angles on each side:</p>
    <div class="eq">S = E(a,b) + E(a′,b) + E(a′,b′) − E(a,b′)</div>
    <p>E is the average of (Alice’s ±1) × (Bob’s ±1) over pairs with those settings. For the entangled pair the quantum rule is:</p>
    <div class="eq">E(α,β) = cos 2(α − β)</div>
    <p>With a = 0°, a′ = 45°, b = 22.5°, b′ = 67.5°, three terms are cos 45° = 0.707 and one is cos 135° = −0.707, so the sum is:</p>
    <div class="eq">S = 4 × 0.707 = 2√2 ≈ 2.83</div>
    <p>With answers fixed in advance, S = A(B − B′) + A′(B + B′) is +2 or −2 for every pair, so |S| ≤ 2. A finite run scatters around its true value by roughly ±1/√(pairs per setting).</p>`,
  facts: {
    rows: [
      ['Alice’s angles', 'a = 0° and a′ = 45°'],
      ['Bob’s angles', 'b = 22.5° and b′ = 67.5°'],
      ['Entangled photons', 'S = 2√2 ≈ 2.83'],
      ['Any local-realistic model', '|S| ≤ 2'],
      ['Loophole-free tests', '2015, three laboratories'],
      ['Hidden model here', 'Shared angle λ, +1 if within 45°'],
    ],
    note: 'The 2015 tests used entangled photons in Vienna and Colorado and entangled electron spins 1.3 km apart in Delft. Quantum key distribution can use the same violation to certify its security.',
  },
  quiz: [
    {
      q: 'Why can a pre-agreed script never give |S| above 2?',
      options: [
        'Photons cannot carry any information',
        'With all four answers fixed, A(B − B′) + A′(B + B′) is always +2 or −2',
        'Detectors are not accurate enough',
        'Light travels too fast for the answers to change',
      ],
      answer: 1,
      why: 'One bracket is zero and the other is ±2 for every pair. Averages of ±2 cannot exceed 2.',
    },
    {
      q: 'Alice and Bob choose their analyser angles at random for each pair. Why does that matter?',
      options: [
        'It makes the photons brighter',
        'It stops the photons from knowing the settings in advance',
        'It removes the need for detectors',
        'It makes the correlations zero',
      ],
      answer: 1,
      why: 'If the choices were fixed or predictable, a script could be tuned to them. Fast random choices rule that out.',
    },
    {
      q: 'You run the hidden-instruction source for 400 pairs and get S = 2.1. What is the best reading?',
      options: [
        'Local realism is broken',
        'The true value is 2 and the 0.1 is statistical scatter',
        'The detectors are faulty',
        'Hidden instructions give 2.83',
      ],
      answer: 1,
      why: 'Each correlation rests on only about 100 pairs, so S wobbles by about ±0.15. A value that close to 2 proves nothing.',
    },
  ],
  terms: [
    ['Local realism', 'The view that things carry definite properties or instructions with them and that no influence travels faster than light.'],
    ['Correlation', 'The average of the products of two sets of ±1 results: +1 for perfect agreement, −1 for perfect disagreement, 0 for none.'],
    ['Bell test', 'An experiment on pairs with independently chosen settings that tests whether any local-realistic explanation can fit the results.'],
    ['CHSH number S', 'A sum of four correlations. Local-realistic models keep |S| ≤ 2, and entangled photons can reach 2√2.'],
    ['Loophole', 'A gap in the experiment, such as lost photons or slow settings, that a sceptic could use to rescue local realism.'],
    ['Hidden variable', 'A property assumed to be fixed at the source that settles every later answer. Here it is the shared angle λ.'],
  ],
  code: `
from qiskit import QuantumCircuit
from math import pi, cos, radians
import random

A = [0, 45]; B = [22.5, 67.5]      # analyser angles
E = {}
for i in (0, 1):
    for j in (0, 1):
        qc = QuantumCircuit(2, 2)
        qc.h(0); qc.cx(0, 1)                  # entangled pair
        qc.ry(-2*radians(A[i]), 0)            # Alice's analyser
        qc.ry(-2*radians(B[j]), 1)            # Bob's analyser
        qc.measure([0, 1], [0, 1])
        # E[i,j] = P(same) - P(different), predicted cos 2(a - b)
        E[i, j] = cos(2*radians(A[i] - B[j]))
S = E[0,0] + E[1,0] + E[1,1] - E[0,1]        # 2.83 > 2
`,

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const Yb = 1.15;                              // beam height
    const AX = 2.6, DX = 4.15;                    // analyser and detector distance from centre
    const ANG = { a: [0, 45], b: [22.5, 67.5] };  // degrees
    const rad = (d) => THREE.MathUtils.degToRad(d);
    const st = { hidden: false, pairs: 120 };
    const T = { n: [[0, 0], [0, 0]], s: [[0, 0], [0, 0]] };     // tallies per (Alice setting, Bob setting)
    const flash = { A: [0, 0], B: [0, 0] };                       // lamp flashes, index 0 = +1, 1 = -1
    const wheelTarget = { A: 0, B: 0 };
    let gaugeNow = 0, gaugeGoal = 0;

    root.add(kit.plate(11.6, 7.6, C.paper));

    // source
    const src = kit.device(2.0, 1.3, 1.4, C.paper, 'PAIR SOURCE', C.violet); src.position.set(0, 0.18, 0); root.add(src);
    for (const s of [-1, 1]) {
      const port = kit.cyl(0.2, 0.34, C.dark, 20); port.rotation.z = Math.PI / 2; port.position.set(s * 1.1, Yb, 0); root.add(port);
    }
    for (let i = 0; i < 3; i++) {
      const k = kit.cyl(0.1, 0.07, i === 1 ? C.violet : C.gold, 16); k.position.set(-0.55 + i * 0.55, 1.5, 0.3); root.add(k);
    }
    const srcGlow = kit.glow(C.violet, 1.5, 0.5); srcGlow.position.set(0, Yb, 0); root.add(srcGlow);
    for (const s of [-1, 1]) root.add(kit.line([[s * 1.3, Yb, 0], [s * (DX - 0.6), Yb, 0]], C.ink, { dashed: true, opacity: 0.35 }));

    // stations
    const mkStation = (side, col, name, setLabels) => {
      const s = side;                                   // -1 Alice, +1 Bob
      const base = kit.cyl(0.4, 0.08, C.dark); base.position.set(s * AX, 0.18, 0); root.add(base);
      const post = kit.cyl(0.09, 0.3, C.steel); post.position.set(s * AX, 0.26, 0); root.add(post);
      const ring = kit.torus(0.74, 0.075, C.steel); ring.rotation.z = Math.PI / 2; ring.position.set(s * AX, Yb, 0); root.add(ring);
      const wheel = new THREE.Group(); wheel.position.set(s * AX, Yb, 0); root.add(wheel);
      const disc = kit.glass(new THREE.CylinderGeometry(0.66, 0.66, 0.05, 40), col, 0.22, 0.8); disc.rotation.z = Math.PI / 2; wheel.add(disc);
      for (let k = -2; k <= 2; k++) {
        const z0 = k * 0.26, len = 2 * Math.sqrt(0.66 * 0.66 - z0 * z0) * 0.95;
        const sl = kit.mesh(new THREE.BoxGeometry(0.03, len, 0.025), C.ink); sl.position.z = z0; wheel.add(sl);
      }
      const nub = kit.sphere(0.1, col); nub.position.set(0, 0.74, 0); wheel.add(nub);
      // setting labels, one shown at a time
      const labels = setLabels.map((t) => { const l = kit.label(t, 0.5, { bg: '#fffaf2', border: '#' + col.toString(16).padStart(6, '0') }); l.position.set(s * AX, 2.5, 0); l.visible = false; root.add(l); return l; });
      // detector box with two lamps
      const det = kit.device(1.1, 0.7, 1.5, C.paper, null, col); det.position.set(s * DX, 0.18, 0); root.add(det);
      const lamps = [0.4, -0.4].map((z, i) => {
        const lamp = kit.sphere(0.15, C.steel); lamp.position.set(s * DX, 1.08, z); root.add(lamp);
        const gl = kit.glow(i === 0 ? C.orange : C.blue, 1.3, 0); gl.position.copy(lamp.position); root.add(gl);
        return { lamp, gl };
      });
      const nm = kit.label(name, 0.6, { bg: '#fffaf2', border: '#' + col.toString(16).padStart(6, '0') }); nm.position.set(s * DX, 2.0, 0); root.add(nm);
      root.add(kit.tube([[s * DX, 0.3, 0.8], [s * (DX - 0.5), 0.22, 1.5], [s * (DX - 1.2), 0.25, 2.2]], C.dark, 0.04));
      return { wheel, labels, lamps, s };
    };
    const SA = mkStation(-1, C.blue, 'ALICE', ['a = 0°', 'a′ = 45°']);
    const SB = mkStation(1, C.teal, 'BOB', ['b = 22.5°', 'b′ = 67.5°']);
    SA.labels[0].visible = true; SB.labels[0].visible = true;
    const stations = { A: SA, B: SB };

    // photons: each carries a bar showing its polarisation, but only in the hidden-instruction mode
    const pL = kit.photon(C.violet, 0.15), pR = kit.photon(C.violet, 0.15);
    for (const p of [pL, pR]) { p.visible = false; root.add(p); }
    const styleSource = () => {
      const c = st.hidden ? C.orange : C.violet;
      pL.setColor(c); pR.setColor(c);
      pL.bar.visible = pR.bar.visible = st.hidden;
      srcGlow.material.color.set(c);
    };

    // S gauge at the back: bar from S = 0 to S = 3 over 6.2 units, with markers at 2 and 2√2
    const GX0 = -2.7, GL = 5.4, gx = (v) => GX0 + (v / 3) * GL, GZ = -2.8;
    const gbase = kit.rbox(GL + 0.5, 0.14, 0.9, C.dark, 0.1); gbase.position.set(0, 0.18, GZ); root.add(gbase);
    const barGeo = new THREE.BoxGeometry(1, 0.36, 0.5); barGeo.translate(0.5, 0.18, 0);
    const bar = kit.mesh(barGeo, C.orange); bar.position.set(GX0, 0.32, GZ); bar.scale.x = 0.001; root.add(bar);
    const mark = (v, col, txt, h) => {
      const m = kit.box(0.08, h, 0.8, col); m.position.set(gx(v), 0.32, GZ); root.add(m);
      const l = kit.label(txt, 0.42, { bg: '#fffaf2', border: '#' + col.toString(16).padStart(6, '0') }); l.position.set(gx(v), h + 0.75, GZ); root.add(l);
    };
    mark(2, C.red, 'limit 2', 0.9); mark(2 * Math.SQRT2, C.violet, '2√2', 0.6);
    const sLab = kit.label('S', 0.45, { bg: '#fffaf2', border: '#14213d' }); sLab.position.set(GX0 - 0.55, 0.85, GZ); root.add(sLab);

    // ---- maths ----
    const pick = () => (Math.random() < 0.5 ? 0 : 1);
    const inWindow = (lam, th) => { let d = ((lam - th + 90) % 180 + 180) % 180 - 90; return Math.abs(d) < 45; };
    // returns [A, B, lambda]
    const outcome = (i, j) => {
      const a = ANG.a[i], b = ANG.b[j];
      if (st.hidden) {
        const lam = Math.random() * 180;
        return [inWindow(lam, a) ? 1 : -1, inWindow(lam, b) ? 1 : -1, lam];
      }
      const A = Math.random() < 0.5 ? 1 : -1;
      const same = Math.random() < Math.cos(rad(a - b)) ** 2;
      return [A, same ? A : -A, 0];
    };
    const corr = (i, j) => (T.n[i][j] ? T.s[i][j] / T.n[i][j] : null);
    const stats = () => {
      const e = [[corr(0, 0), corr(0, 1)], [corr(1, 0), corr(1, 1)]];
      if (e.flat().some((v) => v === null)) return { e, S: null, se: null };
      const S = e[0][0] + e[1][0] + e[1][1] - e[0][1];
      let v = 0;
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) v += (1 - e[i][j] ** 2) / T.n[i][j];
      return { e, S, se: Math.sqrt(v) };
    };
    const f2 = (v) => (v === null ? '–' : (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2));
    const showStats = () => {
      const { e, S } = stats();
      ctx.ui.set('eab', f2(e[0][0])); ctx.ui.set('eabp', f2(e[0][1]));
      ctx.ui.set('eapb', f2(e[1][0])); ctx.ui.set('eapbp', f2(e[1][1]));
      ctx.ui.set('s', S === null ? '–' : (S >= 0 ? '' : '−') + Math.abs(S).toFixed(2));
      gaugeGoal = S === null ? 0 : Math.min(3, Math.abs(S));
    };
    const reset = () => {
      T.n = [[0, 0], [0, 0]]; T.s = [[0, 0], [0, 0]];
      showStats();
    };
    const setWheel = (who, idx) => {
      const S = stations[who];
      S.labels.forEach((l, k) => { l.visible = k === idx; });
      wheelTarget[who] = rad((who === 'A' ? ANG.a : ANG.b)[idx]);
    };
    const lampOn = (who, val) => { flash[who][val > 0 ? 0 : 1] = 1; };

    const lampPos = (who, val) => { const S = stations[who]; return new THREE.Vector3(S.s * DX, 1.08, val > 0 ? 0.4 : -0.4); };
    let inFlight = 0;
    // send one pair; dur > 0 flies the photons, dur = 0 just registers the clicks
    const sendPair = async (dur) => {
      inFlight++;
      const i = pick(), j = pick();
      const [A, B, lam] = outcome(i, j);
      T.n[i][j]++; T.s[i][j] += A * B;
      setWheel('A', i); setWheel('B', j);
      if (dur > 0) {
        pL.setAngle(rad(lam)); pR.setAngle(rad(lam));
        pL.visible = pR.visible = true;
        const lA = lampPos('A', A), lB = lampPos('B', B);
        const p0L = new THREE.Vector3(-1.1, Yb, 0), p0R = new THREE.Vector3(1.1, Yb, 0);
        const mid = (p0, s) => new THREE.Vector3(s * AX, Yb, 0);
        await ctx.tween(dur, (k) => {
          const u = k < 0.55 ? k / 0.55 : 1, w = k < 0.55 ? 0 : (k - 0.55) / 0.45;
          pL.position.lerpVectors(p0L, mid(p0L, -1), u).lerp(lA, w);
          pR.position.lerpVectors(p0R, mid(p0R, 1), u).lerp(lB, w);
        }, 'linear');
        pL.visible = pR.visible = false;
      } else {
        await ctx.wait(0.03);
      }
      lampOn('A', A); lampOn('B', B);
      showStats();
      inFlight--;
      return { A, B, i, j };
    };

    const verdict = () => {
      const { e, S, se } = stats();
      return { e, S, se };
    };

    styleSource(); showStats();

    return {
      view: { zoom: 0.92, target: [0, 0.8, -0.3] },
      callouts: [
        { title: 'Pair source', text: 'Sends one photon left and one right at the same moment.', icon: 'zap', color: C.violet, side: 'b', at: [0, 1.7, 0.4] },
        { title: 'Alice’s analyser', text: 'A turning polariser. Its angle is picked at random.', icon: 'rotr', color: C.blue, side: 'tl', at: [-AX, 1.9, 0] },
        { title: 'Bob’s analyser', text: 'Same idea, far away, with his own random pick.', icon: 'rotr', color: C.teal, side: 'tr', at: [AX, 1.9, 0] },
        { title: 'Alice’s detectors', text: 'One lamp for +1 (pass), one for −1 (block).', icon: 'target', color: C.orange, side: 'l', at: [-DX, 1.1, 0.4] },
        { title: 'Bob’s detectors', text: 'He records +1 or −1 for every photon too.', icon: 'target', color: C.orange, side: 'r', at: [DX, 1.1, -0.4] },
        { title: 'Score S', text: 'Past the red post, no pre-agreed script can explain it.', icon: 'ruler', color: C.red, side: 't', at: [gx(2), 1.2, GZ] },
      ],
      controls: [
        { type: 'toggle', id: 'hidden', label: 'Hidden instructions', value: false, onChange: (on) => { st.hidden = !!on; styleSource(); reset(); } },
        { type: 'slider', id: 'pairs', label: 'Pairs', min: 40, max: 400, step: 10, value: 120, onInput: (v) => { st.pairs = Math.round(v); } },
        { type: 'button', label: 'One pair', icon: 'zap', onClick: () => { sendPair(1.3); } },
        { type: 'button', label: 'Clear', onClick: () => { reset(); ctx.clearLog(); } },
        { type: 'break' },
        { type: 'readout', id: 'eab', label: 'E(a,b)', value: '–' },
        { type: 'readout', id: 'eabp', label: 'E(a,b′)', value: '–' },
        { type: 'readout', id: 'eapb', label: 'E(a′,b)', value: '–' },
        { type: 'readout', id: 'eapbp', label: 'E(a′,b′)', value: '–' },
        { type: 'readout', id: 's', label: 'S', value: '–' },
      ],
      update(dt, t) {
        for (const who of ['A', 'B']) {
          const S = stations[who];
          S.wheel.rotation.x += (wheelTarget[who] - S.wheel.rotation.x) * Math.min(1, dt * 16);
          for (let k = 0; k < 2; k++) {
            flash[who][k] = Math.max(0, flash[who][k] - dt * 3);
            const on = flash[who][k] > 0.05;
            S.lamps[k].lamp.material.color.set(on ? (k === 0 ? C.orange : C.blue) : C.steel);
            S.lamps[k].gl.material.opacity = flash[who][k];
          }
        }
        gaugeNow += (gaugeGoal - gaugeNow) * Math.min(1, dt * 6);
        bar.scale.x = Math.max(0.001, (gaugeNow / 3) * GL);
        bar.material.color.set(gaugeNow > 2.0 ? C.violet : C.orange);
        srcGlow.material.opacity = 0.4 + 0.12 * Math.sin(t * 4);
      },
      async run() {
        reset(); ctx.clearLog();
        const N = st.pairs;
        ctx.log(st.hidden
          ? `Source: hidden instructions. Each pair shares a random angle λ. Sending ${N} pairs.`
          : `Source: entangled photon pairs. Sending ${N} pairs.`);
        ctx.log('Alice picks 0° or 45°, Bob picks 22.5° or 67.5°, at random, for every pair.', 'dim');
        const marks = new Set([Math.round(N / 3), Math.round((2 * N) / 3)]);
        for (let i = 0; i < N; i++) {
          const r = await sendPair(i < 3 ? 1.4 : 0);
          if (i < 3) ctx.log(`Pair ${i + 1}: Alice ${r.A > 0 ? '+1' : '−1'}, Bob ${r.B > 0 ? '+1' : '−1'}. Each side alone just sees a coin toss.`, 'dim');
          if (marks.has(i + 1)) { const { S } = stats(); ctx.log(`After ${i + 1} pairs: S = ${S === null ? '…' : S.toFixed(2)}`, 'hi'); }
        }
        const { e, S, se } = verdict();
        ctx.log(`Correlations: E(a,b) ${f2(e[0][0])}, E(a′,b) ${f2(e[1][0])}, E(a′,b′) ${f2(e[1][1])}, E(a,b′) ${f2(e[0][1])}`);
        ctx.log(`S = ${S.toFixed(2)} ± ${se.toFixed(2)}.  Local-realistic limit: 2.`, 'hi');
        if (S - 2 > 2 * se) ctx.log('S is above 2 by more than twice its uncertainty: strong evidence against any pre-agreed instruction set. More pairs make the case stronger.', 'ok');
        else if (S > 2) ctx.log('S is above 2 by less than the scatter. Too few pairs to say. Try more.', 'warn');
        else ctx.log('S is at or below 2, as any instruction-set model must give.', 'ok');
        ctx.log('Entangled photons break the limit. Pre-agreed answers cannot account for them.', 'dim');
      },
      stop() {
        pL.visible = pR.visible = false;
        flash.A[0] = flash.A[1] = flash.B[0] = flash.B[1] = 0;
      },
    };
  },
};
