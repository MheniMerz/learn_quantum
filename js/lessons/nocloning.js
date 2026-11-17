// You cannot copy a qubit. Alice prepares a photon at a secret polarisation angle. Bob has a calcite crystal and two
// detectors: one photon gives one click, which tells him very little. Many identical photons let him estimate the angle.
// A measure-and-resend copier fails because its copies come out V or H.
// Angles are measured from vertical (V = 0°, D = 45°, H = 90°). Alice only uses 0° to 90°, so Bob knows which quadrant.
export default {
  id: 'nocloning',
  title: 'You cannot copy a qubit',
  short: 'No cloning',
  track: 'physics',
  kicker: 'Measurement',
  blurb: 'Alice hides a photon polarisation. Bob gets one click, or many copies, or tries to clone it.',
  overview: {
    text: 'Alice prepares a photon at a secret polarisation angle and hands it to Bob. He has one photon and a crystal that splits light by polarisation. He gets one click, a single bit, and must guess the angle. Send many identical photons and he can work it out, but no machine can turn one photon into many.',
    bullets: [
      { icon: 'eye', text: 'One photon gives one click. The click says very little about the angle.' },
      { icon: 'rotr', text: 'The crystal setting is a choice. Asking V or H rules out asking D or A.' },
      { icon: 'copy', text: 'A copier that measures and resends makes copies at the wrong angle.' },
    ],
  },
  deeper: `
    <h4>What a measurement is</h4>
    <p>Measuring a wall with a tape does not change the wall. A quantum measurement is different, and it always has three parts: preparing the object, choosing a set-up, and reading one outcome. For a photon's polarisation the set-up is a calcite crystal that sends vertical light one way and horizontal light another, with a detector at each exit. A vertical photon always takes the first exit, a horizontal one always the second.</p>
    <p>Now send in a diagonal photon. It goes to one detector or the other, with equal odds. You know everything there is to know about this photon, yet the click cannot be predicted. This is not missing information. It is how nature behaves.</p>
    <h4>The choice matters</h4>
    <p>Turn the crystal by 45° and the roles swap: diagonal photons become certain and vertical ones become a coin toss. Each set-up asks a different yes-or-no question, and for any photon there is one set-up whose answer is certain. But you can only ask one question of a single photon. After the crystal, the photon leaves in the polarisation of the exit it took, so a second question tells you about that new polarisation, not the original one. Questions like "V or H?" and "D or A?" are called complementary.</p>
    <h4>What a state is</h4>
    <p>The state of the photon is the complete list of odds for every set-up you might choose. Alice knows it because she prepared it. It is not a hidden label that measurement uncovers.</p>
    <h4>Can Bob find the state?</h4>
    <p>With one photon, no. A click at the V detector only says the photon was not exactly horizontal. Almost any other angle could have produced it. With many identical photons, yes: the fraction that go to each detector gives the angle, and the more photons, the better. Learning a state by measuring many copies is called tomography.</p>
    <h4>Can he copy it?</h4>
    <p>Not even with a clever machine. Suppose a perfect copier existed. Bob could make a thousand copies of his single photon, run tomography on them, and learn the state of the one photon, which we just said is impossible. So no such copier can exist. The simple copier that measures and resends fails visibly: its copies leave as V or H, whatever the original angle.</p>
    <h4>Guiding principles</h4>
    <ul>
      <li>Nature is intrinsically probabilistic, even when you know the state.</li>
      <li>A state encodes the odds of every possible outcome, and cannot be found from one copy.</li>
      <li>Some questions are complementary, and a measurement changes the object.</li>
    </ul>`,
  math: `
    <p>Measure the angle θ from vertical. The photon is the state cos θ |V⟩ + sin θ |H⟩, and the crystal gives the Born odds:</p>
    <div class="eq">P(V) = cos²θ &nbsp;&nbsp; P(H) = sin²θ</div>
    <p>Rotating the crystal to D/A changes the odds to P(D) = cos²(θ − 45°). With N identical photons and a fraction f at V, Bob estimates:</p>
    <div class="eq">θ̂ = arccos √f &nbsp;&nbsp; error ≈ 1/(2√N) rad ≈ 29°/√N</div>
    <p>A measure-and-resend copier in the H/V set-up outputs V with chance cos²θ and H otherwise. A copy matches the original with probability cos²θ or sin²θ, so on average:</p>
    <div class="eq">F = cos⁴θ + sin⁴θ = 1 − ½ sin²(2θ)</div>
    <p>F = 1 only at V, H (and the other states the copier happens to be set for). At 45° it is 0.5. The best possible copier for unknown qubit states reaches 5/6 on average.</p>`,
  facts: {
    rows: [
      ['One photon, one measurement', 'One bit: one of two outcomes'],
      ['Crystal aligned with the photon', 'Outcome is certain'],
      ['Photon at 45°, H/V crystal', '50% V, 50% H'],
      ['Error after N copies', 'About 29° / √N'],
      ['Measure-and-resend copy', 'Fidelity 1 − ½ sin²(2θ)'],
    ],
    note: 'Calcite crystals and polarising beam splitters sort photons by polarisation in real labs. The impossibility of cloning an unknown state is a theorem, and it is what makes quantum cryptography secure.',
  },
  quiz: [
    {
      q: 'Bob has a single photon of unknown polarisation. His H/V crystal clicks at the V detector. What has he learned?',
      options: ['The photon was exactly vertical', 'The photon was not exactly horizontal, and is probably nearer vertical', 'The photon was diagonal', 'Nothing at all'],
      answer: 1,
      why: 'A V click is likely for photons near vertical and impossible only for exactly horizontal. One click leaves most angles open.',
    },
    {
      q: 'Alice sends Bob 1000 photons, all prepared at the same unknown angle. Can he find the angle?',
      options: ['No, the angle can never be known', 'Yes, from the fraction of clicks at each detector', 'Only if he knows how Alice prepared them', 'Only if he copies each photon first'],
      answer: 1,
      why: 'The click fraction is cos²θ, so about 1000 identical photons fix θ to within about a degree. This is tomography.',
    },
    {
      q: 'Why does a copier that measures a photon and resends two new ones fail?',
      options: ['The detectors are too slow', 'It loses half the photons', 'The measurement forces V or H, so the copies leave at the wrong angle', 'Photons cannot travel in pairs'],
      answer: 2,
      why: 'One measurement set-up gives one of two outcomes, and the photon is left in that outcome. The copies are V or H, not the original angle.',
    },
  ],
  terms: [
    ['Measurement scheme', 'The choice of what to measure, such as the orientation of a calcite crystal. H/V and D/A are two schemes.'],
    ['Quantum state', 'Everything that can be known about an object: the odds of each outcome for every measurement you might choose.'],
    ['Complementarity', 'Some questions about a photon cannot both be answered, because answering one changes the photon for the other.'],
    ['Tomography', 'Finding a state by measuring many identically prepared copies in different ways.'],
    ['No-cloning theorem', 'No machine can make an exact copy of an unknown quantum state.'],
    ['Fidelity', 'How closely a copy matches the original: 1 for a perfect copy, 0.5 for a coin toss between two polarisations.'],
  ],
  code: `
import numpy as np

rng = np.random.default_rng()
theta = np.radians(30)             # Alice's secret angle from V

# Bob's H/V crystal: a photon exits the "V" way with chance cos^2(theta)
copies = 1000
v_clicks = rng.binomial(copies, np.cos(theta) ** 2)
estimate = np.degrees(np.arccos(np.sqrt(v_clicks / copies)))
# close to 30 degrees for 1000 copies, wild for 1

# measure-and-resend copier: the output is V or H, never theta
out = 0.0 if rng.random() < np.cos(theta) ** 2 else np.pi / 2
fidelity = np.cos(theta - out) ** 2
`,

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const Y = 0.95;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const D2R = Math.PI / 180;
    const st = { theta: 30 * D2R, basis: 0, copies: 1 };      // basis 0 = H/V, 1 = D/A
    const flash = [0, 0, 0];                                   // straight detector, deflected detector, copier
    const counts = [0, 0];

    root.add(kit.plate(13, 8.2, C.paper));

    const LENS = V(-3.95, Y, 0.4), CC = V(-1.2, Y, 0.4);
    const ENDS = V(2.1, Y, 0.4), ENDD = V(-1.2, Y, -2.55);
    const CPIN = V(1.9, Y, 2.55);                              // photon enters the copier here
    const COUT = [V(5.0, Y, 2.2), V(5.0, Y, 3.4)];

    const beam = (a, b, color, op, r = 0.035) => {
      const dir = b.clone().sub(a), len = dir.length();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), kit.flat(color, op));
      m.position.copy(a).add(b).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
      m.layers.set(1); m.renderOrder = 4;
      root.add(m);
    };
    beam(LENS, CC, C.yellow, 0.3); beam(CC, ENDS, C.yellow, 0.3); beam(CC, ENDD, C.yellow, 0.3);

    // Alice: a box with a dial that shows her angle, and the prepared photon at the exit lens
    const alice = kit.device(1.4, 1.1, 1.2, C.paper, 'ALICE', C.blue); alice.position.set(-4.95, 0.18, 0.4); root.add(alice);
    const lens = kit.mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.3, 24), C.dark); lens.rotation.z = Math.PI / 2; lens.position.set(-4.2, Y, 0.4); root.add(lens);
    const dial = kit.cyl(0.32, 0.16, C.gold); dial.position.set(0, 1.12, 0); alice.add(dial);
    const dialPtr = kit.box(0.07, 0.07, 0.3, C.ink); dialPtr.position.set(0, 0.16, -0.14); dial.add(dialPtr);
    for (const sz of [-0.45, 0.45]) { const f = kit.cyl(0.12, 0.1, C.dark); f.position.set(-0.4, -0.1, sz); alice.add(f); }
    const prepared = kit.photon(C.blue, 0.17); prepared.position.copy(LENS).setX(LENS.x + 0.2); root.add(prepared);

    // Bob's calcite crystal on a post, with its optical axis arrow
    const post = (x, z) => {
      const base = kit.cyl(0.36, 0.07, C.dark); base.position.set(x, 0.18, z); root.add(base);
      const p = kit.cyl(0.09, 0.34, C.steel); p.position.set(x, 0.25, z); root.add(p);
    };
    post(CC.x, CC.z);
    const tilt = new THREE.Group(); tilt.position.copy(CC); root.add(tilt);
    {
      const block = kit.glass(new THREE.BoxGeometry(1.4, 0.8, 0.8), C.violet, 0.2, 0.9); tilt.add(block);
      const ring = kit.torus(0.62, 0.05, C.steel); ring.rotation.z = Math.PI / 2; ring.position.x = -0.78; tilt.add(ring);
      const ax = kit.arrow(C.orange, 0.8, 0.05); ax.position.set(-0.78, -0.4, 0); tilt.add(ax);
    }
    const bobLabel = kit.label('BOB', 0.4, { bg: '#fffaf2', border: '#1fa98a' }); bobLabel.position.set(CC.x, 2.35, CC.z); root.add(bobLabel);

    // detectors
    const mkDet = (x, z, ry, col) => {
      const g = new THREE.Group(); g.position.set(x, 0.18, z); g.rotation.y = ry; root.add(g);
      const body = kit.rbox(0.9, 1.2, 1.1, C.paper, 0.14); g.add(body);
      const stripe = kit.rbox(0.94, 0.1, 1.14, col, 0.14); stripe.position.y = 1.2; g.add(stripe);
      const slit = kit.box(0.04, 0.4, 0.4, C.dark); slit.position.set(-0.46, Y - 0.18, 0); g.add(slit);
      const lamp = kit.sphere(0.15, C.steel); lamp.position.set(0, 1.4, 0); g.add(lamp);
      const gl = kit.glow(col, 1.3, 0); gl.position.copy(lamp.position); g.add(gl);
      return { g, lamp, gl, col };
    };
    const dets = [mkDet(2.6, 0.4, 0, C.blue), mkDet(-1.2, -3.1, Math.PI / 2, C.orange)];
    const lbls = [null, null], lblText = ['', ''];
    const names = () => (st.basis === 0 ? ['V', 'H'] : ['D', 'A']);
    const setLabels = () => {
      const nm = names();
      for (let i = 0; i < 2; i++) {
        const t = `${nm[i]}  ${counts[i]}`;
        if (t === lblText[i]) continue;
        lblText[i] = t;
        if (lbls[i]) { dets[i].g.remove(lbls[i]); kit.disposeTree(lbls[i]); }
        lbls[i] = kit.label(t, 0.55, { bg: '#fffaf2', border: '#14213d' });
        lbls[i].position.set(0, 2.25, 0); dets[i].g.add(lbls[i]);
      }
    };
    setLabels();

    // the copier
    const copier = kit.device(1.6, 1.0, 1.4, C.paper, 'COPIER', C.violet); copier.position.set(3.0, 0.18, 2.9); root.add(copier);
    const cLamp = kit.sphere(0.15, C.steel); cLamp.position.set(0, 1.25, 0); copier.add(cLamp);
    const cGlow = kit.glow(C.violet, 1.3, 0); cGlow.position.copy(cLamp.position); copier.add(cGlow);
    {
      const hopper = kit.cone(0.4, 0.5, C.steel); hopper.position.set(-0.3, 1.06, 0); hopper.rotation.z = Math.PI; hopper.position.y = 1.62; copier.add(hopper);
      for (const sz of [-0.35, 0.35]) { const nozzle = kit.cyl(0.1, 0.45, C.dark); nozzle.rotation.z = -Math.PI / 2; nozzle.position.set(1.0, 0.55, sz); copier.add(nozzle); }
    }
    const copies = [kit.photon(C.teal, 0.17), kit.photon(C.teal, 0.17)];
    copies.forEach((c, i) => { c.position.copy(COUT[i]); c.visible = false; root.add(c); });

    // flying objects
    const ph = kit.photon(C.blue, 0.17); ph.visible = false; root.add(ph);
    const POOL = 12;
    const pool = [];
    for (let i = 0; i < POOL; i++) { const g = kit.glow(C.yellow, 0.55, 0.95); g.visible = false; root.add(g); pool.push({ g, busy: false }); }

    const pathOf = (pts) => {
      const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
      const tot = L[L.length - 1], out = new THREE.Vector3();
      return (k) => {
        const d = kit.clamp(k) * tot; let i = 1; while (i < L.length - 1 && d > L[i]) i++;
        return out.lerpVectors(pts[i - 1], pts[i], (d - L[i - 1]) / (L[i] - L[i - 1] || 1));
      };
    };

    const deg = (r) => Math.round(r / D2R);
    const phi = () => st.basis * 45 * D2R;
    const cross = () => (CC.x - LENS.x) / ((CC.x - LENS.x) + 3.3);   // fraction of the path where the crystal sits

    // Bob's best single guess after one click: mean of the angle weighted by the click odds (uniform prior on 0..90°)
    const guessAfter = (straight, p) => {
      let num = 0, den = 0;
      for (let a = 0; a <= 90; a += 0.5) {
        const c = Math.cos(a * D2R - p) ** 2, w = straight ? c : 1 - c;
        num += a * w; den += w;
      }
      return num / den;
    };
    const estimateFrom = (k, N) => Math.acos(Math.sqrt(k / N)) / D2R;

    const show = () => {
      prepared.setAngle(st.theta);
      dial.rotation.y = -st.theta;
      tilt.rotation.x = phi();
      setLabels();
    };
    show();

    const resetCounts = () => { counts[0] = counts[1] = 0; setLabels(); };

    // fly one photon (with its polarisation bar) through the crystal to the chosen detector
    const flyOne = async (straight, p, dur) => {
      const end = straight ? ENDS : ENDD;
      const path = pathOf([LENS, CC, end]), cr = cross();
      ph.visible = true; ph.setColor(C.blue); ph.setAngle(st.theta);
      let snapped = false;
      await ctx.tween(dur, (k) => {
        ph.position.copy(path(k));
        if (!snapped && k > cr) { snapped = true; ph.setAngle(straight ? p : p + Math.PI / 2); ph.setColor(straight ? C.blue : C.orange); }
      }, 'linear');
      ph.visible = false;
      flash[straight ? 0 : 1] = 1;
    };

    // send N identical photons, all measured in the current crystal setting. Returns the number going the straight way.
    const sendBurst = async (N, p, dur) => {
      resetCounts();
      const pS = Math.cos(st.theta - p) ** 2;
      let k = 0; for (let i = 0; i < N; i++) if (Math.random() < pS) k++;
      if (N === 1) {
        await flyOne(k === 1, p, dur);
      } else {
        const vis = Math.min(N, 10), frac = k / N;
        const items = [];
        for (let j = 0; j < vis; j++) {
          const slot = pool.find((q) => !q.busy); if (!slot) break;
          slot.busy = true;
          const straight = Math.random() < frac;
          items.push({ slot, straight, path: pathOf([LENS, CC, straight ? ENDS : ENDD]), start: (0.4 * dur * j) / vis, snapped: false });
        }
        await ctx.tween(dur, (kk) => {
          const t = kk * dur;
          for (const it of items) {
            const u = (t - it.start) / (dur * 0.6);
            if (u < 0 || u > 1) { it.slot.g.visible = false; if (u > 1 && it.straight !== undefined && !it.fired) { it.fired = true; flash[it.straight ? 0 : 1] = 1; } continue; }
            it.slot.g.visible = true; it.slot.g.position.copy(it.path(u));
            if (!it.snapped && u > cross()) { it.snapped = true; it.slot.g.material.color.set(it.straight ? C.blue : C.orange); }
          }
        }, 'linear');
        for (const it of items) { it.slot.busy = false; it.slot.g.visible = false; it.slot.g.material.color.set(C.yellow); }
      }
      counts[0] = k; counts[1] = N - k; setLabels();
      return k;
    };

    const outcomeText = (k, N, p) => {
      const nm = names();
      if (N === 1) return k === 1 ? nm[0] : nm[1];
      return `${nm[0]} ${k}, ${nm[1]} ${N - k}`;
    };

    // Bob's turn: send st.copies photons. Returns { est, err }
    let busy = 0;
    const bobMeasures = async (N, p, dur, verbose) => {
      busy++;
      const truth = deg(st.theta);
      const k = await sendBurst(N, p, dur);
      let est;
      if (N === 1) est = guessAfter(k === 1, p);
      else est = estimateFrom(k, N);
      const err = Math.abs(est - st.theta / D2R);
      ctx.ui.set('guess', `${est.toFixed(0)}° (off by ${err.toFixed(0)}°)`);
      if (verbose) {
        if (N === 1) {
          ctx.log(`One photon, one click at ${outcomeText(k, 1, p)}. Best guess ${est.toFixed(0)}°, truth ${truth}°, off by ${err.toFixed(0)}°.`, 'hi');
        } else {
          ctx.log(`${N} copies: ${outcomeText(k, N, p)}. Estimate ${est.toFixed(1)}°, truth ${truth}°, off by ${err.toFixed(1)}°.`, N >= 100 ? 'ok' : 'hi');
        }
      }
      busy--;
      return { est, err, k };
    };

    // a measure-and-resend copier: asks V or H, then emits two photons in whatever it saw
    const cloneAttempt = async (verbose) => {
      busy++;
      const out = Math.random() < Math.cos(st.theta) ** 2 ? 0 : Math.PI / 2;
      const F = Math.cos(st.theta - out) ** 2;
      copies.forEach((c) => { c.visible = false; });
      const path = pathOf([LENS, CPIN]);
      ph.visible = true; ph.setColor(C.blue); ph.setAngle(st.theta);
      await ctx.tween(1.0, (k) => ph.position.copy(path(k)), 'inOut');
      ph.visible = false; flash[2] = 1;
      await ctx.wait(0.25);
      copies.forEach((c, i) => { c.visible = true; c.setAngle(out); c.scale.setScalar(0.01); c.position.copy(COUT[i]); });
      await ctx.tween(0.6, (k) => copies.forEach((c) => c.scale.setScalar(Math.max(0.01, k))), 'back');
      ctx.ui.set('fid', F.toFixed(2));
      if (verbose) {
        ctx.log(`Copier read ${out === 0 ? 'V' : 'H'} and sent out two ${out === 0 ? 'vertical' : 'horizontal'} photons.`, 'hi');
        ctx.log(`Original ${deg(st.theta)}°, copies ${out === 0 ? 0 : 90}°. Fidelity of each copy ${F.toFixed(2)} (1.00 would be perfect).`, F > 0.95 ? 'ok' : 'warn');
      }
      busy--;
      return F;
    };

    const stopAll = () => {
      for (const q of pool) { q.busy = false; q.g.visible = false; q.g.material.color.set(C.yellow); }
      ph.visible = false;
      copies.forEach((c) => { c.visible = false; c.scale.setScalar(1); });
      flash[0] = flash[1] = flash[2] = 0; busy = 0;
    };

    return {
      view: { zoom: 0.95, target: [0.6, 0.9, 0.3] },
      callouts: [
        { title: 'Alice', text: 'Prepares a photon at a secret polarisation angle.', icon: 'key', color: C.blue, side: 'l', at: [-4.95, 1.6, 0.4] },
        { title: 'Calcite crystal', text: 'Splits light by polarisation. Bob can turn it.', icon: 'split', color: C.violet, side: 't', at: [CC.x, 1.4, CC.z] },
        { title: 'One click only', text: 'Each photon is detected at one exit, never both.', icon: 'target', color: C.orange, side: 'tr', at: [-1.2, 1.9, -3.1] },
        { title: 'Copier', text: 'Measures, then resends. Copies come out V or H.', icon: 'copy', color: C.red, side: 'br', at: [3.0, 1.4, 2.9] },
      ],
      controls: [
        { type: 'slider', id: 'theta', label: 'Alice’s angle', min: 0, max: 90, step: 1, value: 30, unit: '°', onInput: (v) => { st.theta = v * D2R; show(); } },
        { type: 'button', label: 'Random secret', icon: 'dice', onClick: () => { const v = Math.round(Math.random() * 90); st.theta = v * D2R; ctx.ui.set('theta', v); show(); } },
        { type: 'select', id: 'basis', label: 'Bob’s crystal', options: [['0', 'H/V'], ['1', 'D/A']], value: '0', onChange: (v) => { st.basis = +v; show(); } },
        { type: 'select', id: 'copies', label: 'Copies', options: [['1', '1'], ['10', '10'], ['100', '100'], ['1000', '1000']], value: '1', onChange: (v) => { st.copies = +v; } },
        { type: 'button', label: 'Send to Bob', icon: 'send', primary: true, onClick: () => {
          if (busy) return;
          const N = st.copies;
          if (N > 1 && st.basis !== 0) { st.basis = 0; ctx.ui.set('basis', '0'); show(); }
          bobMeasures(N, phi(), N === 1 ? 1.2 : 2.0, true);
        } },
        { type: 'button', label: 'Clone attempt', icon: 'copy', onClick: () => { if (!busy) cloneAttempt(true); } },
        { type: 'readout', id: 'guess', label: 'Bob’s guess', value: '?' },
        { type: 'readout', id: 'fid', label: 'Copy fidelity', value: '?' },
      ],
      update(dt, t) {
        for (let i = 0; i < 3; i++) flash[i] = Math.max(0, flash[i] - dt * 1.6);
        for (let i = 0; i < 2; i++) {
          const d = dets[i];
          d.lamp.material.color.set(flash[i] > 0.05 ? d.col : C.steel);
          d.gl.material.opacity = flash[i];
        }
        cLamp.material.color.set(flash[2] > 0.05 ? C.violet : C.steel);
        cGlow.material.opacity = flash[2];
        prepared.halo.material.opacity = 0.6 + 0.15 * Math.sin(t * 4);
      },
      async run() {
        const truth = deg(st.theta), keepCopies = st.copies;
        ctx.log(`Alice prepares photons at a secret angle (${truth}° from vertical). Bob does not know it.`);
        // one photon, in the crystal setting Bob picked
        ctx.log('Round 1: Bob gets a single photon.', 'dim');
        ctx.ui.set('copies', '1');
        await bobMeasures(1, phi(), 1.3, true);
        await ctx.wait(0.4);
        // many identical photons, always with the H/V crystal
        if (st.basis !== 0) { st.basis = 0; ctx.ui.set('basis', '0'); show(); }
        ctx.log('Round 2: Alice sends many identical photons. Bob uses the H/V crystal.', 'dim');
        for (const N of [10, 100, 1000]) {
          ctx.ui.set('copies', String(N));
          await bobMeasures(N, 0, 1.8, true);
          await ctx.wait(0.3);
        }
        ctx.ui.set('copies', String(keepCopies)); st.copies = keepCopies;
        // cloning
        ctx.log('Round 3: Bob tries to clone the photon with a measure-and-resend copier.', 'dim');
        await cloneAttempt(true);
        let sum = 0; const M = 400;
        for (let i = 0; i < M; i++) { const o = Math.random() < Math.cos(st.theta) ** 2 ? 0 : Math.PI / 2; sum += Math.cos(st.theta - o) ** 2; }
        const theory = 1 - 0.5 * Math.sin(2 * st.theta) ** 2;
        ctx.log(`Over ${M} attempts the mean fidelity is ${(sum / M).toFixed(2)} (theory ${theory.toFixed(2)}).`, 'ok');
        ctx.log('One photon cannot be read out or copied. Many identical photons can be read out.', 'dim');
      },
      stop() { stopAll(); },
    };
  },
};
