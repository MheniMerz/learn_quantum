// Lesson: Break a number apart. Shor's algorithm on N = 15 (and 21): turn factoring into period finding.
// The front row is a^x mod N. The "quantum" stage computes the real probabilities of the Fourier transform
// of the pattern that is left after measuring the answer register, then reads the period off a peak.
export default {
  id: 'factoring',
  title: 'Break a number apart',
  short: 'Shor’s algorithm',
  track: 'computing',
  kicker: 'Factoring',
  blurb: 'Factor 15 by finding the period of a repeating pattern, the trick that makes a quantum computer dangerous to encryption.',
  overview: {
    text: 'Multiplying two big primes is easy. Splitting the product back into primes is brutally hard, and secure websites rely on that. Shor’s algorithm turns factoring into spotting the period of a repeating pattern, and quantum interference is very good at that.',
    bullets: [
      { icon: 'list', text: 'Powers of a, taken modulo N, form a pattern that repeats. Its period r gives away the factors.' },
      { icon: 'wave', text: 'Interference piles the odds onto peaks spaced by (register size) / r. With most register sizes a little probability also lands between them.' },
      { icon: 'lock', text: 'Break the number and you break public-key encryption such as RSA.' },
    ],
  },
  deeper: `
    <h4>Easy one way, hard the other</h4>
    <p>Which two numbers multiply to give 15? You know at once. And 105 = 3 × 5 × 7 takes a short think. Now take a 500-digit number made from two 250-digit primes. Multiplying them is instant. Splitting the product again means searching an enormous space of candidates, and the best classical methods slow down faster than any power of the number of digits.</p>
    <h4>Why anyone cares</h4>
    <p>Public-key encryption, such as RSA, publishes a big number that is the product of two secret primes. Anyone can use it to lock a message, but unlocking needs the primes. When your browser sets up a secure connection, it leans on this lopsided difficulty. A machine that could factor quickly would undo it.</p>
    <h4>Shor's idea: find a period</h4>
    <p>Pick a number a that shares no factor with N and write down a, a², a³, … each reduced modulo N, meaning you keep only the remainder after dividing by N. The remainders must repeat, and the length of the repeat is the period r. If r is even, the numbers aʳᐟ² − 1 and aʳᐟ² + 1 multiply to a multiple of N, so greatest common divisors with N usually reveal the factors. All the difficulty is hidden in finding r.</p>
    <h4>What the quantum computer adds</h4>
    <p>Load an input register with every value of x in superposition and compute aˣ mod N for all of them in one pass. Reading the registers now would give one random pair, which is useless. Instead, measure only the answer register. The input register is left in a superposition of every x that gave that answer, and these x are evenly spaced, r apart.</p>
    <p>Now apply a quantum Fourier transform. Its amplitudes interfere: they cancel almost everywhere and add up near multiples of (register size) / r. Measuring gives one of those peaks. A little ordinary arithmetic with fractions turns the peak into r. The answer can be unlucky, but checking it by multiplying is quick, so you just repeat.</p>
    <h4>Not magic</h4>
    <p>Most problems have no known quantum shortcut. Factoring is special because it hides a periodic structure and its answers are easy to check. Searching an unsorted list gets a smaller speed-up. The other big prize is simulating molecules and materials, where describing 500 electrons needs about 10¹⁵⁰ numbers on a classical machine.</p>
    <h4>Why it is so hard to build</h4>
    <p>A blend of 0 and 1 is delicate. Two states with the same odds but opposite phase are physically different, and stray noise can flip one into the other. Error correction needs extra qubits entangled with the working ones. Promising approaches include superconducting circuits, single trapped ions and single phosphorus atoms in silicon.</p>`,
  math: `
    <p>The recipe, with the worked example N = 15, a = 7:</p>
    <div class="eq">7<sup>x</sup> mod 15 = 1, 7, 4, 13, 1, 7, 4, 13, … &nbsp; so r = 4</div>
    <p>If r is even and a<sup>r/2</sup> ≢ −1 (mod N), then (a<sup>r/2</sup> − 1)(a<sup>r/2</sup> + 1) = a<sup>r</sup> − 1 is a multiple of N, and:</p>
    <div class="eq">gcd(7² − 1, 15) = gcd(48, 15) = 3 &nbsp;&nbsp; gcd(7² + 1, 15) = gcd(50, 15) = 5</div>
    <p>A register of Q values, with the answer register measured, leaves K values x₀, x₀ + r, x₀ + 2r, … The Fourier transform gives:</p>
    <div class="eq">P(y) = | (1/√(QK)) Σ<sub>k</sub> e<sup>2πi·y(x₀ + kr)/Q</sup> |²</div>
    <p>It peaks where y/Q is close to s/r for a whole number s. For Q = 16 and r = 4 the peaks are y = 0, 4, 8, 12, each with probability ¼. The bad cases are r odd, or a<sup>r/2</sup> ≡ −1 (mod N). For N = 15, a = 14 gives r = 2 and 14 ≡ −1, so it fails.</p>
    <p>Scaling with the number of digits d: the best classical methods grow faster than any power of d. Shor’s algorithm needs roughly d³ steps, so doubling the digits costs about 8 times the work. For the classical methods the cost of the same doubling is vastly larger.</p>`,
  facts: {
    rows: [
      ['Hard direction', 'Splitting a big number into primes'],
      ['Easy direction', 'Multiplying, or checking a candidate factor'],
      ['Shor, 1994', 'Cost grows roughly as the cube of the digit count'],
      ['Needed for 15', 'This 4-qubit input register, plus a second register for aˣ mod N and some working space. General-purpose Shor needs more input qubits for precision.'],
      ['Other uses', 'Simulating molecules and materials, faster search'],
      ['Approaches', 'Superconducting circuits, trapped ions, atoms in silicon'],
    ],
    note: 'Hardware has moved on since 2017, so check recent results for qubit counts and error rates. Machines so far have been too small and noisy to factor numbers that matter for encryption.',
  },
  quiz: [
    {
      q: 'For N = 15 and a = 7 the sequence 7ˣ mod 15 runs 1, 7, 4, 13, 1, … What are the factors of 15 from this?',
      options: ['gcd(7 − 1, 15) = 3 and gcd(7 + 1, 15) = 1', '3 and 5, from gcd(7² − 1, 15) and gcd(7² + 1, 15)', '1 and 15', '7 and 8'],
      answer: 1,
      why: 'The period is r = 4, so use a^(r/2) = 7² = 49. gcd(48, 15) = 3 and gcd(50, 15) = 5.',
    },
    {
      q: 'What does the quantum Fourier transform do in Shor’s algorithm?',
      options: ['It tries every divisor at once and reads the right one', 'It copies the answer register', 'It makes amplitudes interfere so that measuring gives a peak linked to the period', 'It removes all noise from the qubits'],
      answer: 2,
      why: 'Amplitudes from evenly spaced x cancel except near multiples of Q/r. Measuring one peak gives a fraction from which r follows.',
    },
    {
      q: 'You pick a = 14 to factor 15. Why does it fail?',
      options: ['14 is even', '14 shares a factor with 15', 'r = 2 and 14 ≡ −1 (mod 15), so gcd gives only 1 and 15', 'The sequence never repeats'],
      answer: 2,
      why: 'The period is 2 and a^(r/2) = 14 ≡ −1, so gcd(13, 15) = 1 and gcd(15, 15) = 15. No factor appears, and another a is needed.',
    },
  ],
  terms: [
    ['Prime factor', 'A prime number that divides a larger number exactly. 15 = 3 × 5.'],
    ['RSA', 'A public-key code whose lock is the product of two secret primes. Breaking it means factoring that product.'],
    ['Modular arithmetic', 'Counting with remainders. 7² mod 15 is 4 because 49 = 3 × 15 + 4.'],
    ['Period', 'How many steps a repeating pattern takes before it starts over. For 7ˣ mod 15 it is 4.'],
    ['Quantum Fourier transform', 'A quantum operation that turns a regular spacing in its input into sharp peaks in its output probabilities.'],
    ['Shor’s algorithm', 'A quantum method that factors numbers by finding a period, using far fewer steps than known classical methods.'],
  ],
  code: `
from math import gcd
N, a = 15, 7

# quantum part (sketch): find the period r of a^x mod N
#   H on every x qubit, compute a^x mod N into f,
#   measure f, apply the QFT to x, measure x -> peak y
#   r comes from the fraction y / 2**n

r = 4                     # what the peak tells us
half = pow(a, r // 2)     # 7^2 = 49
print(gcd(half - 1, N))   # 3
print(gcd(half + 1, N))   # 5
`,
  circuit: {
    wires: ['x', 'x', 'x', 'f(x)'],
    ops: [
      { g: 'H', w: 0 }, { g: 'H', w: 1, same: true }, { g: 'H', w: 2, same: true },
      { g: 'aˣ mod N', w: 3 },
      { g: 'QFT', w: 1 },
      { g: 'M', w: 0 }, { g: 'M', w: 1, same: true }, { g: 'M', w: 2, same: true },
    ],
  },

  build(ctx) {
    const { kit, C, root, THREE } = ctx;
    const V = (x, y, z) => new THREE.Vector3(x, y, z);

    // ---- number theory -------------------------------------------------------
    const BASES = { 15: [2, 4, 7, 8, 11, 13], 21: [2, 4, 5, 8, 10, 11, 13] };
    const QOF = { 15: 16, 21: 64 };
    const MAXQ = 64;
    const gcd = (x, y) => { while (y) { [x, y] = [y, x % y]; } return x; };
    const modpow = (b, e, m) => { let r = 1 % m; b %= m; while (e > 0) { if (e & 1) r = (r * b) % m; b = (b * b) % m; e >>= 1; } return r; };
    const periodOf = (a, N) => { let v = a % N; for (let r = 1; r <= N; r++) { if (v === 1) return r; v = (v * a) % N; } return 0; };
    const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    const sup = (n) => String(n).split('').map((c) => SUP[+c]).join('');
    const PAL = [C.blue, C.orange, C.teal, C.violet, C.red, C.yellow];

    // Probabilities of the QFT output when the input register holds equal amplitudes on the positions xs.
    const qftProbs = (xs, Q) => {
      const P = [];
      for (let y = 0; y < Q; y++) {
        let re = 0, im = 0;
        for (const x of xs) { const ph = 2 * Math.PI * ((y * x) % Q) / Q; re += Math.cos(ph); im += Math.sin(ph); }
        P.push((re * re + im * im) / (Q * xs.length));
      }
      return P;
    };
    // Best fraction s/q with q < N for y/Q (continued fractions). Returns the denominator q.
    const bestDen = (y, Q, N) => {
      let n = y, d = Q, h0 = 0, h1 = 1, k0 = 1, k1 = 0, best = 1;
      while (d !== 0) {
        const q = Math.floor(n / d); [n, d] = [d, n - q * d];
        const h = q * h1 + h0, k = q * k1 + k0;
        h0 = h1; h1 = h; k0 = k1; k1 = k;
        if (k < N) best = k;
      }
      return best;
    };

    // ---- state -----------------------------------------------------------------
    const st = { N: 15, a: 7, Q: 16, seq: [], r: 0, stage: 0, v: -1, xs: [], P: null, y: -1, rGot: 0, fac: null, collapsed: false, coin: [0, 0, 0, 0], steps: 0 };
    let gen = 0, lock = false;
    const colorOf = new Map();

    // ---- scene ----------------------------------------------------------------
    root.add(kit.plate(13, 7, C.paper));
    const ZS = 2.2, ZP = -2.6, ZM = -0.2;
    const pitch = () => 11.6 / st.Q;
    const xAt = (i) => -5.8 + pitch() * (i + 0.5);

    const mkText = (x, y, z, size, opts) => {
      const holder = new THREE.Group(); holder.position.set(x, y, z); root.add(holder);
      let cur = null;
      return { set(t) { if (cur) { holder.remove(cur); kit.disposeTree(cur); } cur = kit.label(t, size, opts); holder.add(cur); } };
    };
    const seqTitle = mkText(0, 0.3, 3.25, 0.4, { bg: '#fffaf2', border: '#14213d' });
    const probTitle = mkText(0, 0.3, -3.2, 0.4, { bg: '#fffaf2', border: '#8a4fd6' });
    probTitle.set('chance of reading each value y');

    const seqBars = [], probBars = [];
    const seqCur = new Array(MAXQ).fill(0.02), seqTgt = new Array(MAXQ).fill(0.02), seqCol = new Array(MAXQ).fill(C.steel);
    const probCur = new Array(MAXQ).fill(0.04), probTgt = new Array(MAXQ).fill(0.04), probCol = new Array(MAXQ).fill(C.steel);
    for (let i = 0; i < MAXQ; i++) {
      const b = kit.box(1, 1, 1, C.steel); b.position.set(0, 0.18, ZS); root.add(b); seqBars.push(b);
      const p = kit.box(1, 1, 1, C.steel); p.position.set(0, 0.18, ZP); root.add(p); probBars.push(p);
    }
    const layout = () => {
      const w = pitch() * 0.78;
      for (let i = 0; i < MAXQ; i++) {
        seqBars[i].position.x = probBars[i].position.x = xAt(i);
        seqBars[i].scale.x = probBars[i].scale.x = w;
        seqBars[i].scale.z = probBars[i].scale.z = Math.min(0.7, w);
        seqBars[i].visible = probBars[i].visible = i < st.Q;
      }
    };

    // period bracket above the first r bars
    const brk = kit.box(1, 0.07, 0.14, C.orange); brk.position.set(0, 1.95, ZS); root.add(brk);
    const brkL = kit.box(0.07, 0.3, 0.14, C.orange); brkL.position.set(0, 1.8, ZS); root.add(brkL);
    const brkR = kit.box(0.07, 0.3, 0.14, C.orange); brkR.position.set(0, 1.8, ZS); root.add(brkR);
    brk.visible = brkL.visible = brkR.visible = false;
    const placeBracket = () => {
      const show = st.rGot > 0;
      brk.visible = brkL.visible = brkR.visible = show;
      if (!show) return;
      const x0 = -5.8, x1 = -5.8 + st.rGot * pitch();
      brk.scale.x = x1 - x0 - 0.05; brk.position.x = (x0 + x1) / 2;
      brkL.position.x = x0 + 0.02; brkR.position.x = x1 - 0.02;
    };

    // flag over the measured peak
    const flag = kit.cone(0.2, 0.5, C.orange); flag.rotation.x = Math.PI; flag.visible = false; root.add(flag);

    // trial division coins
    const coins = [];
    for (let i = 0; i < 4; i++) {
      const g = new THREE.Group(); g.position.set(-5.5 + i * 0.95, 0.18, ZM); root.add(g);
      const c = kit.cyl(0.4, 0.14, C.steel); g.add(c);
      const l = kit.label(String(i + 2), 0.38, { bg: '#fffaf2', border: '#14213d' }); l.position.y = 0.7; g.add(l);
      coins.push({ g, c });
    }
    const coinTitle = kit.label('divide by d', 0.34, { bg: '#fffaf2', border: '#14213d' }); coinTitle.position.set(-4.0, 1.35, ZM); root.add(coinTitle);
    const coinCols = [C.steel, C.yellow, C.red, C.green];

    // quantum stage: QFT block with a status lamp
    const qft = kit.rbox(3.4, 0.55, 1.1, C.paper, 0.14); qft.position.set(1.0, 0.18, ZM); root.add(qft);
    const qcap = kit.rbox(3.3, 0.07, 1.0, C.violet, 0.12); qcap.position.set(1.0, 0.73, ZM); root.add(qcap);
    const qlbl = kit.label('QFT', 0.5, { bg: '#fffaf2', border: '#8a4fd6' }); qlbl.position.set(1.0, 1.4, ZM); root.add(qlbl);
    const qlamp = kit.sphere(0.14, C.steel); qlamp.position.set(2.4, 0.86, ZM); root.add(qlamp);
    const qglow = kit.glow(C.violet, 1.2, 0); qglow.position.copy(qlamp.position); root.add(qglow);
    for (const [x0, z0, z1] of [[1.0, ZS - 0.8, ZS - 1.9], [1.0, ZM - 0.7, ZM - 1.6]]) {
      const ar = kit.arrow(C.ink, 1, 0.07); ar.position.set(x0, 0.35, z0); ar.set(V(0, 0, -1), Math.abs(z1 - z0)); root.add(ar);
    }

    // answer sign
    const sign = kit.rbox(1.9, 0.8, 0.8, C.paper, 0.14); sign.position.set(5.0, 0.18, ZM); root.add(sign);
    const sCap = kit.rbox(1.84, 0.06, 0.74, C.orange, 0.12); sCap.position.set(5.0, 0.98, ZM); root.add(sCap);
    const sign1 = mkText(5.0, 1.6, ZM, 0.42, { bg: '#fffaf2', border: '#14213d' });
    const sign2 = mkText(5.0, 2.15, ZM, 0.42, { bg: '#fffaf2', border: '#14213d' });

    // ---- state -> scene --------------------------------------------------------
    const hSeq = (v) => 0.15 + 1.45 * v / (st.N - 1);
    const paintSeq = () => {
      for (let i = 0; i < MAXQ; i++) {
        if (i >= st.Q) continue;
        const v = st.seq[i];
        if (st.collapsed && v !== st.v) { seqTgt[i] = 0.1; seqCol[i] = C.steel; }
        else { seqTgt[i] = hSeq(v); seqCol[i] = colorOf.get(v); }
      }
    };
    const flatSeq = () => { for (let i = 0; i < MAXQ; i++) { seqTgt[i] = 0.02; } };
    const paintProb = () => {
      const mx = st.P ? Math.max(...st.P) : 1;
      for (let i = 0; i < MAXQ; i++) {
        if (i >= st.Q || !st.P) { probTgt[i] = 0.04; probCol[i] = C.steel; continue; }
        probTgt[i] = 0.04 + 2.3 * st.P[i] / mx;
        probCol[i] = i === st.y ? C.orange : st.P[i] >= 0.35 * mx ? C.violet : C.steel;
      }
      if (st.y >= 0 && st.P) { flag.visible = true; flag.position.set(xAt(st.y), 0.18 + probTgt[st.y] + 0.55, ZP); } else flag.visible = false;
    };
    const setSign = (a, b) => { sign1.set(a); sign2.set(b); };
    const ui = () => {
      ctx.ui.set('r', st.rGot ? String(st.rGot) : '—');
      ctx.ui.set('fac', st.fac ? (st.fac === 'fail' ? 'this base fails' : `${st.fac[0]} × ${st.fac[1]}`) : '—');
      ctx.ui.set('steps', String(st.steps));
    };
    const setCoins = () => {
      const dmax = Math.floor(Math.sqrt(st.N));
      coins.forEach((c, i) => { c.g.visible = i + 2 <= dmax; c.c.material.color.set(coinCols[st.coin[i]]); });
      coinTitle.visible = true;
    };
    const applyAN = (N, a) => {
      gen++; lock = false;
      st.N = N; st.a = a; st.Q = QOF[N];
      st.seq = []; for (let x = 0; x < st.Q; x++) st.seq.push(modpow(a, x, N));
      colorOf.clear();
      for (const v of st.seq) if (!colorOf.has(v)) colorOf.set(v, PAL[colorOf.size % PAL.length]);
      st.r = periodOf(a, N); st.stage = 0; st.v = -1; st.xs = []; st.P = null; st.y = -1; st.rGot = 0; st.fac = null; st.collapsed = false; st.steps = 0;
      st.coin = [0, 0, 0, 0];
      layout(); paintSeq(); paintProb(); placeBracket(); setCoins();
      seqTitle.set(`${a}^x mod ${N}  for x = 0, 1, 2, …`);
      setSign('r = ?', '? × ?');
      ui(); ctx.highlight(-1);
    };
    applyAN(15, 7);
    for (let i = 0; i < MAXQ; i++) { seqCur[i] = seqTgt[i]; probCur[i] = probTgt[i]; }

    // ---- algorithm steps (each checks that nothing was changed while it waited) --------------
    const seqText = () => {
      const n = Math.min(st.Q, Math.max(8, st.r + 2));
      return `${st.a}^x mod ${st.N}: ${st.seq.slice(0, n).join(', ')}, … period ${st.r}`;
    };
    const stepQuantum = async (g) => {
      st.stage = 0; st.y = -1; st.rGot = 0; st.fac = null; st.P = null; st.collapsed = false; placeBracket(); paintSeq(); paintProb(); ui();
      setSign('r = ?', '? × ?');
      ctx.highlight(0);
      ctx.log(`H on every x qubit: all ${st.Q} values of x go in at once, and a^x mod ${st.N} is computed for each.`);
      qglow.material.opacity = 0.9;
      await ctx.wait(1.1); if (g !== gen) return false;
      ctx.highlight(3);
      // measure the answer register: value v with probability (number of x giving v) / Q
      let u = Math.random() * st.Q, v = st.seq[0];
      const counts = new Map(); for (const s of st.seq) counts.set(s, (counts.get(s) || 0) + 1);
      for (const [val, c] of counts) { if (u < c) { v = val; break; } u -= c; }
      st.v = v; st.xs = st.seq.map((s, i) => (s === v ? i : -1)).filter((i) => i >= 0);
      st.collapsed = true; paintSeq();
      const shown = st.xs.slice(0, 7).join(', ') + (st.xs.length > 7 ? ', …' : '');
      ctx.log(`Measure f: ${v}. Now x is in a superposition of ${shown}, spaced r apart.`);
      await ctx.wait(1.5); if (g !== gen) return false;
      ctx.highlight(4);
      st.P = qftProbs(st.xs, st.Q); paintProb();
      const mx = Math.max(...st.P);
      const peaks = []; for (let y = 0; y < st.Q; y++) if (st.P[y] >= 0.4 * mx && st.P[y] >= st.P[(y + st.Q - 1) % st.Q] && st.P[y] >= st.P[(y + 1) % st.Q]) peaks.push(y);
      ctx.log(`QFT: the amplitudes interfere. Sharp peaks at y = ${peaks.slice(0, 8).join(', ')}${peaks.length > 8 ? ', …' : ''}.`, 'ok');
      await ctx.wait(1.4); if (g !== gen) return false;
      qglow.material.opacity = 0;
      st.stage = 1; ctx.highlight(-1);
      return true;
    };
    const stepMeasure = async (g) => {
      if (!st.P) { if (!(await stepQuantum(g))) return false; }
      ctx.highlight(5);
      let u = Math.random(), y = st.Q - 1;
      for (let i = 0; i < st.Q; i++) { if (u < st.P[i]) { y = i; break; } u -= st.P[i]; }
      st.y = y; paintProb();
      ctx.log(`Measure x: y = ${y}  (chance ${(100 * st.P[y]).toFixed(0)}%).  y / ${st.Q} = ${(y / st.Q).toFixed(3)}`, 'hi');
      await ctx.wait(1.2); if (g !== gen) return false;
      const q = bestDen(y, st.Q, st.N);
      let r = 0;
      if (q > 1) for (let m = 1; m <= 4 && m * q < st.N; m++) if (modpow(st.a, m * q, st.N) === 1) { r = m * q; break; }
      if (r) {
        st.rGot = r; st.stage = 2; placeBracket(); setSign(`r = ${r}`, '? × ?');
        ctx.log(`The fraction nearest y / ${st.Q} has denominator ${q}.${r !== q ? ` ${st.a}^${q} is not 1, but ${st.a}^${r} is.` : ''} Period r = ${r}, and ${st.a}^${r} mod ${st.N} = 1.`, 'ok');
      } else {
        st.rGot = 0; placeBracket();
        ctx.log(y === 0 ? 'y = 0 carries no information. Unlucky: run the circuit again.' : `The fraction gives ${q}, which is not a period of ${st.a} mod ${st.N}. Unlucky: run again.`, 'warn');
      }
      ui(); ctx.highlight(-1);
      return !!r;
    };
    const stepFactors = async (g) => {
      if (!st.rGot) { if (!(await stepMeasure(g))) return false; }
      const { a, N, rGot: r } = st;
      if (r % 2) {
        st.fac = 'fail'; setSign(`r = ${r}`, 'fails'); ui();
        ctx.log(`r = ${r} is odd, so a^(r/2) does not exist. ${a} fails: try another base.`, 'warn'); return false;
      }
      const h = r / 2, big = a ** h, hm = modpow(a, h, N);
      if (hm === N - 1) {
        st.fac = 'fail'; setSign(`r = ${r}`, 'fails'); ui();
        ctx.log(`${a}${sup(h)} = ${big} ≡ −1 (mod ${N}). This base fails: another a must be tried.`, 'warn'); return false;
      }
      const g1 = gcd(big - 1, N), g2 = gcd(big + 1, N);
      ctx.log(`gcd(${a}${sup(h)} − 1, ${N}) = gcd(${big - 1}, ${N}) = ${g1}`, 'hi');
      await ctx.wait(0.9); if (g !== gen) return false;
      ctx.log(`gcd(${a}${sup(h)} + 1, ${N}) = gcd(${big + 1}, ${N}) = ${g2}`, 'hi');
      await ctx.wait(0.8); if (g !== gen) return false;
      if (g1 > 1 && g1 < N) {
        const other = N / g1;
        st.fac = [Math.min(g1, other), Math.max(g1, other)]; setSign(`r = ${r}`, `${st.fac[0]} × ${st.fac[1]}`); ui();
        ctx.log(`${N} = ${st.fac[0]} × ${st.fac[1]}`, 'ok'); return true;
      }
      st.fac = 'fail'; setSign(`r = ${r}`, 'fails'); ui();
      ctx.log(`Only trivial factors (1 and ${N}) turned up. Try another base.`, 'warn'); return false;
    };
    const classical = async (g) => {
      const { N } = st;
      st.coin = [0, 0, 0, 0]; st.steps = 0; setCoins(); ui();
      ctx.log(`Classical trial division of ${N}: try every divisor d up to √${N}.`, 'hi');
      const dmax = Math.floor(Math.sqrt(N));
      for (let d = 2; d <= dmax; d++) {
        st.coin[d - 2] = 1; setCoins(); st.steps++; ui();
        await ctx.wait(0.7); if (g !== gen) return;
        const rem = N % d;
        ctx.log(`Step ${st.steps}: ${N} ÷ ${d} leaves remainder ${rem}.`, rem ? '' : 'ok');
        st.coin[d - 2] = rem ? 2 : 3; setCoins();
        await ctx.wait(0.4); if (g !== gen) return;
        if (!rem) { ctx.log(`${N} = ${d} × ${N / d}, found after ${st.steps} steps.`, 'ok'); break; }
      }
      ctx.log('That is quick for 15. For a 600-digit number there are about 10³⁰⁰ divisors to try, and even the best classical methods are far too slow.', 'dim');
    };
    const act = async (fn) => {
      if (lock) return;
      lock = true; const g = gen;
      try { await fn(g); } finally { if (g === gen) lock = false; }
    };

    // ---- scene animation helpers ---------------------------------------------------
    const buildSeq = async (g) => {
      flatSeq(); st.collapsed = false;
      for (let i = 0; i < MAXQ; i++) { seqCur[i] = 0.02; }
      const per = Math.max(1, Math.round(st.Q / 14));
      for (let i = 0; i < st.Q; i += per) {
        for (let k = i; k < Math.min(st.Q, i + per); k++) { seqTgt[k] = hSeq(st.seq[k]); seqCol[k] = colorOf.get(st.seq[k]); }
        await ctx.wait(0.14); if (g !== gen) return false;
      }
      return true;
    };

    return {
      view: { zoom: 0.8, target: [0, 0.7, 0] },
      callouts: [
        { title: 'Power table', text: 'Each bar is a^x mod N. The pattern repeats.', icon: 'list', color: C.blue, side: 'bl', at: () => V(xAt(1), 1.0, ZS) },
        { title: 'Trial division', text: 'The classical way: try divisors one by one.', icon: 'search', color: C.red, side: 'l', at: [-4.5, 0.6, ZM] },
        { title: 'Fourier stage', text: 'Interference turns the pattern into peaks.', icon: 'wave', color: C.violet, side: 'tl', at: [-1.0, 1.0, ZM] },
        { title: 'Peaks', text: 'Odds of each reading y. Spaced by Q / r.', icon: 'hist', color: C.teal, side: 'tr', at: () => { let i = Math.floor(st.Q / 4); if (st.P) { let m = -1; for (let k = 1; k < st.Q; k++) if (st.P[k] > m) { m = st.P[k]; i = k; } } return V(xAt(i), 0.18 + probTgt[i] + 0.1, ZP); } },
        { title: 'Period r', text: 'From the peak we read off the repeat length.', icon: 'ruler', color: C.orange, side: 'r', at: [5.0, 1.0, ZM] },
        { title: 'The factors', text: 'gcd of a^(r/2) ± 1 with N.', icon: 'key', color: C.green, side: 'br', at: [5.0, 2.1, ZM] },
      ],
      controls: [
        { type: 'select', id: 'N', label: 'Number N', options: [['15', 'N = 15'], ['21', 'N = 21']], value: '15', onChange: (v) => {
          const N = +v; let a = st.a;
          if (!BASES[N].includes(a)) { a = N === 15 ? 7 : 2; ctx.ui.set('a', String(a)); }
          applyAN(N, a); ctx.log(`N = ${N}. Base a = ${a}.`, 'dim');
        } },
        { type: 'select', id: 'a', label: 'Base a', options: [2, 4, 5, 7, 8, 10, 11, 13].map((v) => [String(v), `a = ${v}`]), value: '7', onChange: (v) => {
          const a = +v;
          if (!BASES[st.N].includes(a)) {
            ctx.ui.set('a', String(st.a));
            ctx.log(`${a} shares the factor ${gcd(a, st.N)} with ${st.N}. That would be a lucky guess, not a job for Shor’s algorithm. Pick another base.`, 'warn');
            return;
          }
          applyAN(st.N, a);
        } },
        { type: 'button', label: 'Classical: try divisors', icon: 'search', onClick: () => act(classical) },
        { type: 'break' },
        { type: 'button', label: 'Find period', icon: 'wave', onClick: () => act(async (g) => { await stepQuantum(g); }) },
        { type: 'button', label: 'Measure', icon: 'eye', onClick: () => act(async (g) => { await stepMeasure(g); }) },
        { type: 'button', label: 'Get factors', icon: 'key', onClick: () => act(async (g) => { await stepFactors(g); }) },
        { type: 'break' },
        { type: 'readout', id: 'r', label: 'Period r', value: '—' },
        { type: 'readout', id: 'fac', label: 'Factors', value: '—' },
        { type: 'readout', id: 'steps', label: 'Division steps', value: '0' },
      ],
      update(dt, t) {
        const k = Math.min(1, dt * 7);
        for (let i = 0; i < MAXQ; i++) {
          seqCur[i] += (seqTgt[i] - seqCur[i]) * k; probCur[i] += (probTgt[i] - probCur[i]) * k;
          seqBars[i].scale.y = Math.max(0.01, seqCur[i]); probBars[i].scale.y = Math.max(0.01, probCur[i]);
          seqBars[i].material.color.set(seqCol[i]); probBars[i].material.color.set(probCol[i]);
        }
        qlamp.material.color.set(qglow.material.opacity > 0.1 ? C.violet : C.steel);
        if (flag.visible) flag.position.y = 0.18 + probCur[st.y] + 0.55 + 0.06 * Math.sin(t * 5);
      },
      async run() {
        if (lock) return;
        lock = true; applyAN(st.N, st.a); lock = true;
        const g = gen;
        ctx.clearLog();
        ctx.log(`Factor N = ${st.N} with base a = ${st.a}`, 'hi');
        if (!(await buildSeq(g))) return;
        ctx.log(seqText());
        await ctx.wait(1.2); if (g !== gen) return;
        let ok = await stepQuantum(g); if (g !== gen) return;
        let tries = 0;
        ok = await stepMeasure(g); if (g !== gen) return;
        while (!ok && tries < 6) {
          tries++;
          ctx.log('Starting the circuit again.', 'dim');
          ok = await stepQuantum(g); if (g !== gen) return;
          ok = await stepMeasure(g); if (g !== gen) return;
        }
        if (ok) await stepFactors(g);
        if (g !== gen) return;
        ctx.log('Interference found the period; a little arithmetic turned it into factors.', 'dim');
        lock = false;
      },
      stop() { applyAN(st.N, st.a); for (let i = 0; i < MAXQ; i++) { seqCur[i] = seqTgt[i]; probCur[i] = probTgt[i]; } qglow.material.opacity = 0; },
    };
  },
};
