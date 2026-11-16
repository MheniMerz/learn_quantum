// Static cheat sheet shown in the Reference view.
export const REFERENCE = `
<h4>Notation</h4>
<table class="facts">
<tr><th>|0⟩, |1⟩</th><td>The two basis states of a qubit. A measurement always returns one of them.</td></tr>
<tr><th>|ψ⟩ = α|0⟩ + β|1⟩</th><td>A general qubit state. α and β are complex amplitudes with |α|² + |β|² = 1.</td></tr>
<tr><th>|α|²</th><td>Probability of reading 0. |β|² is the probability of reading 1 (the Born rule).</td></tr>
<tr><th>|+⟩, |−⟩</th><td>(|0⟩ + |1⟩)/√2 and (|0⟩ − |1⟩)/√2. The X-basis states, on the equator of the Bloch sphere.</td></tr>
<tr><th>θ, φ</th><td>Bloch sphere angles: |ψ⟩ = cos(θ/2)|0⟩ + e<sup>iφ</sup> sin(θ/2)|1⟩.</td></tr>
<tr><th>|00⟩, |01⟩ …</th><td>Basis states of several qubits. n qubits have 2<sup>n</sup> of them.</td></tr>
</table>

<h4>Single-qubit gates</h4>
<table class="facts">
<tr><th>X</th><td>Bit flip. Half a turn about the x axis: |0⟩ ↔ |1⟩.</td></tr>
<tr><th>Y</th><td>Half a turn about the y axis. Flips the bit and the phase.</td></tr>
<tr><th>Z</th><td>Phase flip. Half a turn about the z axis: |+⟩ ↔ |−⟩, leaves |0⟩ alone.</td></tr>
<tr><th>H</th><td>Hadamard. Swaps the Z and X bases: |0⟩ → |+⟩, |1⟩ → |−⟩.</td></tr>
<tr><th>S</th><td>Quarter turn about z (phase of 90°). S·S = Z.</td></tr>
<tr><th>T</th><td>Eighth turn about z (phase of 45°). T·T = S.</td></tr>
<tr><th>Rx, Ry, Rz(θ)</th><td>Rotation by any angle θ about the named axis.</td></tr>
</table>

<h4>Two-qubit gates</h4>
<table class="facts">
<tr><th>CNOT (CX)</th><td>Flips the target if the control is 1. With H it makes entanglement.</td></tr>
<tr><th>CZ</th><td>Flips the phase of |11⟩ only. Symmetric between its two qubits.</td></tr>
<tr><th>SWAP</th><td>Exchanges the states of two qubits. Equal to three CNOTs.</td></tr>
</table>

<h4>The four Bell states</h4>
<table class="facts">
<tr><th>|Φ⁺⟩</th><td>(|00⟩ + |11⟩)/√2 &nbsp; results always agree</td></tr>
<tr><th>|Φ⁻⟩</th><td>(|00⟩ − |11⟩)/√2</td></tr>
<tr><th>|Ψ⁺⟩</th><td>(|01⟩ + |10⟩)/√2 &nbsp; results always differ</td></tr>
<tr><th>|Ψ⁻⟩</th><td>(|01⟩ − |10⟩)/√2</td></tr>
</table>

<h4>Networking protocols</h4>
<table class="facts">
<tr><th>BB84</th><td>Quantum key distribution with single photons in two bases. An eavesdropper causes about 25% errors in the sifted key.</td></tr>
<tr><th>E91</th><td>Key distribution from shared entangled pairs, checked with a Bell test.</td></tr>
<tr><th>Teleportation</th><td>Moves an unknown qubit state using one entangled pair and two classical bits.</td></tr>
<tr><th>Entanglement swapping</th><td>A Bell measurement in the middle joins two short entangled links into one long one.</td></tr>
<tr><th>Purification</th><td>Uses several noisy pairs to distil fewer, better ones.</td></tr>
</table>

<h4>Useful numbers</h4>
<table class="facts">
<tr><th>Superconducting qubit</th><td>Runs near 15 mK; gate times of tens of nanoseconds.</td></tr>
<tr><th>Fibre loss at 1550 nm</th><td>About 0.2 dB per km. After 100 km, 1 photon in 100 arrives.</td></tr>
<tr><th>No-cloning theorem</th><td>An unknown quantum state cannot be copied, so quantum signals cannot be amplified.</td></tr>
<tr><th>Grover speed-up</th><td>About (π/4)·√N steps to find one item among N.</td></tr>
</table>
`;
