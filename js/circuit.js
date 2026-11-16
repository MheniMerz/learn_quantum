// Draws a quantum circuit diagram as SVG.
// spec = { wires: ['q0', 'q1', 'c:bit'], ops: [ ... ] }   ("c:" prefix = classical double wire)
// ops (one column each, left to right):
//   { g: 'H', w: 0 }                  boxed single-qubit gate (any short label: X, Rz(φ), |0⟩ ...)
//   { g: 'CX', c: 0, t: 1 }           controlled-NOT        { g: 'CZ', c: 0, t: 1 }
//   { g: 'SWAP', a: 0, b: 1 }
//   { g: 'M', w: 0, to: 2 }           measurement (optional arrow down to classical wire `to`)
//   { g: 'X', w: 2, cc: 3 }           gate applied only if classical wire `cc` is 1
//   { g: 'BAR' }                      barrier (dashed vertical line)
//   add  same: true  to share the previous op's column
const NS = 'http://www.w3.org/2000/svg';
const el = (n, a = {}, t) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; return e; };

export function drawCircuit(svg, spec, hi = -1) {
  svg.replaceChildren();
  if (!spec) return;
  const wires = spec.wires, ops = spec.ops || [];
  const X0 = 44, DX = 40, Y0 = 24, DY = 34, B = 24;
  let col = -1; const cols = ops.map((o) => (o.same ? col : ++col));
  const W = X0 + (col + 1) * DX + 20, H = Y0 * 2 + (wires.length - 1) * DY;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.style.maxWidth = Math.round(W * 1.3) + 'px';
  const y = (i) => Y0 + i * DY, x = (c) => X0 + c * DX + DX / 2;
  const isC = (i) => String(wires[i]).startsWith('c:');

  if (hi >= 0 && hi < ops.length) svg.append(el('rect', { x: x(cols[hi]) - DX / 2 + 2, y: 4, width: DX - 4, height: H - 8, rx: 8, class: 'c-hi' }));

  wires.forEach((name, i) => {
    svg.append(el('text', { x: 6, y: y(i) + 4, class: 'c-name' }, String(name).replace(/^c:/, '')));
    if (isC(i)) { svg.append(el('line', { x1: X0, x2: W - 8, y1: y(i) - 1.6, y2: y(i) - 1.6, class: 'c-wire' }), el('line', { x1: X0, x2: W - 8, y1: y(i) + 1.6, y2: y(i) + 1.6, class: 'c-wire' })); }
    else svg.append(el('line', { x1: X0, x2: W - 8, y1: y(i), y2: y(i), class: 'c-wire' }));
  });

  const gateBox = (cx, cy, text, cls = '') => {
    const w = Math.max(B, text.length * 7.2 + 8);
    svg.append(el('rect', { x: cx - w / 2, y: cy - B / 2, width: w, height: B, rx: 5, class: 'c-gate ' + cls }));
    svg.append(el('text', { x: cx, y: cy + 4.2, class: 'c-label', 'text-anchor': 'middle' }, text));
  };

  ops.forEach((o, k) => {
    const cx = x(cols[k]);
    if (o.g === 'BAR') { svg.append(el('line', { x1: cx, x2: cx, y1: 6, y2: H - 6, class: 'c-bar' })); return; }
    if (o.g === 'CX' || o.g === 'CZ') {
      svg.append(el('line', { x1: cx, x2: cx, y1: y(o.c), y2: y(o.t), class: 'c-link' }));
      svg.append(el('circle', { cx, cy: y(o.c), r: 4, class: 'c-dot' }));
      if (o.g === 'CZ') svg.append(el('circle', { cx, cy: y(o.t), r: 4, class: 'c-dot' }));
      else {
        svg.append(el('circle', { cx, cy: y(o.t), r: 9, class: 'c-plus' }));
        svg.append(el('line', { x1: cx - 9, x2: cx + 9, y1: y(o.t), y2: y(o.t), class: 'c-link' }), el('line', { x1: cx, x2: cx, y1: y(o.t) - 9, y2: y(o.t) + 9, class: 'c-link' }));
      }
      return;
    }
    if (o.g === 'SWAP') {
      svg.append(el('line', { x1: cx, x2: cx, y1: y(o.a), y2: y(o.b), class: 'c-link' }));
      for (const w of [o.a, o.b]) svg.append(el('path', { d: `M${cx - 5} ${y(w) - 5}l10 10m0-10l-10 10`, class: 'c-link' }));
      return;
    }
    if (o.g === 'M') {
      if (o.to != null) {
        svg.append(el('line', { x1: cx - 1.6, x2: cx - 1.6, y1: y(o.w), y2: y(o.to), class: 'c-wire' }), el('line', { x1: cx + 1.6, x2: cx + 1.6, y1: y(o.w), y2: y(o.to), class: 'c-wire' }));
        svg.append(el('path', { d: `M${cx - 5} ${y(o.to) - 7}L${cx} ${y(o.to) - 1}L${cx + 5} ${y(o.to) - 7}z`, class: 'c-dot' }));
      }
      svg.append(el('rect', { x: cx - B / 2, y: y(o.w) - B / 2, width: B, height: B, rx: 5, class: 'c-gate c-meas' }));
      svg.append(el('path', { d: `M${cx - 7} ${y(o.w) + 5}a7 7 0 0 1 14 0`, class: 'c-arc' }), el('line', { x1: cx, y1: y(o.w) + 5, x2: cx + 6, y2: y(o.w) - 6, class: 'c-arc' }));
      return;
    }
    if (o.cc != null) {
      svg.append(el('line', { x1: cx - 1.6, x2: cx - 1.6, y1: y(o.w), y2: y(o.cc), class: 'c-wire' }), el('line', { x1: cx + 1.6, x2: cx + 1.6, y1: y(o.w), y2: y(o.cc), class: 'c-wire' }));
      svg.append(el('circle', { cx, cy: y(o.cc), r: 4, class: 'c-dot' }));
    }
    gateBox(cx, y(o.w), o.g, o.cls || '');
  });
}
