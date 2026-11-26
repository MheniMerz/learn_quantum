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
<tr><th>BB84</th><td>Quantum key distribution with single photons in two bases. An eavesdropper who measures every photon causes about 25% errors in the sifted key. The public channel must be authenticated.</td></tr>
<tr><th>E91</th><td>Key distribution from shared entangled pairs, checked with a Bell test.</td></tr>
<tr><th>Teleportation</th><td>Moves an unknown qubit state using one entangled pair and two classical bits.</td></tr>
<tr><th>Entanglement swapping</th><td>A Bell measurement in the middle joins two short entangled links into one long one.</td></tr>
<tr><th>Purification</th><td>Uses several noisy pairs to distil fewer, better ones.</td></tr>
</table>

<h4>Useful numbers</h4>
<table class="facts">
<tr><th>Superconducting qubit</th><td>Runs near 15 mK; gate times of tens of nanoseconds.</td></tr>
<tr><th>Fibre loss at 1550 nm</th><td>About 0.2 dB per km. After 100 km, 1 photon in 100 arrives.</td></tr>
<tr><th>No-cloning theorem</th><td>An unknown quantum state cannot be copied, so a qubit cannot be boosted along the way like an ordinary signal.</td></tr>
<tr><th>Grover speed-up</th><td>About (π/4)·√N steps to find one item among N.</td></tr>
</table>

<h4>Milestones</h4>
<table class="facts">
<tr><th>1900</th><td>Max Planck introduces a new constant of nature to explain the glow of hot bodies, and energy turns out to come in small steps.</td></tr>
<tr><th>1905</th><td>Albert Einstein proposes that light is carried in packets of energy, later called photons.</td></tr>
<tr><th>1924</th><td>Louis de Broglie suggests that matter, such as the electron, also behaves like a wave.</td></tr>
<tr><th>1925</th><td>Werner Heisenberg, with Max Born and Pascual Jordan, builds the first complete form of quantum mechanics.</td></tr>
<tr><th>1926</th><td>Erwin Schrödinger publishes his wave equation, and Born shows that the squared size of the wave gives probabilities.</td></tr>
<tr><th>1935</th><td>Einstein, Podolsky and Rosen question whether quantum theory is complete, and Schrödinger gives the name entanglement to the strange links it allows.</td></tr>
<tr><th>1964</th><td>John Bell proves that quantum theory predicts correlations that no pre-agreed set of instructions can match.</td></tr>
<tr><th>1972</th><td>John Clauser carries out the first experimental test of Bell’s idea, with photon pairs.</td></tr>
<tr><th>1981</th><td>Richard Feynman points out that quantum systems are hard to simulate and suggests a computer that works by quantum rules.</td></tr>
<tr><th>1982</th><td>Alain Aspect and colleagues repeat the Bell test with measurement settings that change while the photons are in flight.</td></tr>
<tr><th>1984</th><td>Charles Bennett and Gilles Brassard propose the BB84 way of sharing a secret key with single photons.</td></tr>
<tr><th>1994</th><td>Peter Shor shows how a quantum computer could find the prime factors of large numbers quickly.</td></tr>
<tr><th>1997</th><td>The first laboratory teleportations of a quantum state are reported.</td></tr>
<tr><th>2015</th><td>Three laboratories, in Boulder, Vienna and Delft, run Bell tests that close the main loopholes at the same time.</td></tr>
</table>

<h4>Further reading</h4>
<p>This course draws on Michael G. Raymer, <em>Quantum Physics: What Everyone Needs to Know</em>, Oxford University Press, 2017. It is a clear, non-mathematical account of the same experiments and ideas, and a good next step for anyone who wants the story in words.</p>
`;
