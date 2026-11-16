// Tiny state-vector simulator. Qubit 0 is the least significant bit of the basis index.
// Amplitudes are stored as two Float64Arrays (re, im). Good for up to ~10 qubits.

const S2 = Math.SQRT1_2;

export class QSim {
  constructor(n = 1, rng = Math.random) {
    this.n = n;
    this.rng = rng;
    this.re = new Float64Array(1 << n);
    this.im = new Float64Array(1 << n);
    this.re[0] = 1;
  }

  reset() { this.re.fill(0); this.im.fill(0); this.re[0] = 1; return this; }

  clone() {
    const c = new QSim(this.n, this.rng);
    c.re.set(this.re); c.im.set(this.im);
    return c;
  }

  // Apply a 2x2 complex matrix [[a,b],[c,d]] given as [ar,ai, br,bi, cr,ci, dr,di] to qubit q.
  // If ctrl is a qubit index (or array of indices), the gate only acts where all controls are 1.
  apply(m, q, ctrl = null) {
    const [ar, ai, br, bi, cr, ci, dr, di] = m;
    const bit = 1 << q;
    let cmask = 0;
    if (ctrl !== null) for (const c of [].concat(ctrl)) cmask |= 1 << c;
    const { re, im } = this;
    for (let i = 0; i < re.length; i++) {
      if (i & bit) continue;
      if ((i & cmask) !== cmask) continue;
      const j = i | bit;
      const xr = re[i], xi = im[i], yr = re[j], yi = im[j];
      re[i] = ar * xr - ai * xi + br * yr - bi * yi;
      im[i] = ar * xi + ai * xr + br * yi + bi * yr;
      re[j] = cr * xr - ci * xi + dr * yr - di * yi;
      im[j] = cr * xi + ci * xr + dr * yi + di * yr;
    }
    return this;
  }

  h(q) { return this.apply([S2, 0, S2, 0, S2, 0, -S2, 0], q); }
  x(q) { return this.apply([0, 0, 1, 0, 1, 0, 0, 0], q); }
  y(q) { return this.apply([0, 0, 0, -1, 0, 1, 0, 0], q); }
  z(q) { return this.apply([1, 0, 0, 0, 0, 0, -1, 0], q); }
  s(q) { return this.apply([1, 0, 0, 0, 0, 0, 0, 1], q); }
  sdg(q) { return this.apply([1, 0, 0, 0, 0, 0, 0, -1], q); }
  t(q) { return this.apply([1, 0, 0, 0, 0, 0, S2, S2], q); }
  rx(q, a) { const c = Math.cos(a / 2), s = Math.sin(a / 2); return this.apply([c, 0, 0, -s, 0, -s, c, 0], q); }
  ry(q, a) { const c = Math.cos(a / 2), s = Math.sin(a / 2); return this.apply([c, 0, -s, 0, s, 0, c, 0], q); }
  rz(q, a) { const c = Math.cos(a / 2), s = Math.sin(a / 2); return this.apply([c, -s, 0, 0, 0, 0, c, s], q); }
  phase(q, a) { return this.apply([1, 0, 0, 0, 0, 0, Math.cos(a), Math.sin(a)], q); }
  cx(c, t) { return this.apply([0, 0, 1, 0, 1, 0, 0, 0], t, c); }
  cz(c, t) { return this.apply([1, 0, 0, 0, 0, 0, -1, 0], t, c); }
  ccx(c1, c2, t) { return this.apply([0, 0, 1, 0, 1, 0, 0, 0], t, [c1, c2]); }
  swap(a, b) { return this.cx(a, b).cx(b, a).cx(a, b); }

  // Run a named gate: gate('H', 0), gate('CX', 0, 1), gate('RZ', 0, angle)
  gate(name, ...args) {
    const f = this[name.toLowerCase()];
    if (!f) throw new Error('Unknown gate ' + name);
    return f.apply(this, args);
  }

  // Probability of each basis state, as an array of length 2^n.
  probs() {
    const p = new Array(this.re.length);
    for (let i = 0; i < p.length; i++) p[i] = this.re[i] ** 2 + this.im[i] ** 2;
    return p;
  }

  // Probability that qubit q reads 1.
  p1(q) {
    let p = 0; const bit = 1 << q;
    for (let i = 0; i < this.re.length; i++) if (i & bit) p += this.re[i] ** 2 + this.im[i] ** 2;
    return p;
  }

  // Measure qubit q in the Z basis, collapse the state, return 0 or 1.
  measure(q) {
    const p = this.p1(q);
    const out = this.rng() < p ? 1 : 0;
    const bit = 1 << q;
    const norm = Math.sqrt(out ? p : 1 - p) || 1;
    for (let i = 0; i < this.re.length; i++) {
      if (((i & bit) ? 1 : 0) === out) { this.re[i] /= norm; this.im[i] /= norm; }
      else { this.re[i] = 0; this.im[i] = 0; }
    }
    return out;
  }

  // Measure every qubit; returns a bit string with qubit n-1 on the left (like Qiskit).
  measureAll() {
    let s = '';
    for (let q = 0; q < this.n; q++) s = this.measure(q) + s;
    return s;
  }

  // Sample `shots` full measurements without disturbing the state. Returns {bitstring: count}.
  sample(shots = 100) {
    const p = this.probs(), counts = {};
    for (let k = 0; k < shots; k++) {
      let r = this.rng(), i = 0;
      while (i < p.length - 1 && r >= p[i]) { r -= p[i]; i++; }
      const key = i.toString(2).padStart(this.n, '0');
      counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
  }

  // Bloch vector [x, y, z] of qubit q (from its reduced density matrix).
  // Length is 1 for a pure single-qubit state and shrinks to 0 when q is maximally entangled.
  bloch(q) {
    const bit = 1 << q; const { re, im } = this;
    let p0 = 0, p1 = 0, cr = 0, ci = 0;
    for (let i = 0; i < re.length; i++) {
      if (i & bit) continue;
      const j = i | bit;
      p0 += re[i] ** 2 + im[i] ** 2;
      p1 += re[j] ** 2 + im[j] ** 2;
      // rho01 = sum a_i * conj(a_j)
      cr += re[i] * re[j] + im[i] * im[j];
      ci += im[i] * re[j] - re[i] * im[j];
    }
    return [2 * cr, -2 * ci, p0 - p1];
  }

  // Human-readable ket, e.g. "0.71|00⟩ + 0.71|11⟩".
  ket(digits = 2) {
    const parts = [];
    for (let i = 0; i < this.re.length; i++) {
      const r = this.re[i], m = this.im[i];
      if (r * r + m * m < 1e-6) continue;
      let amp;
      if (Math.abs(m) < 1e-6) amp = r.toFixed(digits);
      else if (Math.abs(r) < 1e-6) amp = m.toFixed(digits) + 'i';
      else amp = `(${r.toFixed(digits)}${m < 0 ? '−' : '+'}${Math.abs(m).toFixed(digits)}i)`;
      parts.push(`${amp}|${i.toString(2).padStart(this.n, '0')}⟩`);
    }
    return parts.join(' + ').replace(/\+ -/g, '− ').replace(/-/g, '−');
  }
}
