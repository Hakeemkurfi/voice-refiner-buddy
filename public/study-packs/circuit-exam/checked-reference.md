# Fundamentals of Electric Circuits — exam-ready solutions

Source: Totalproblems_adn_support_for_exams.pdf. Original PDF page numbers are retained; page 1 is the cover. Repeated pages and continuations are grouped. Corrections to the supplied answers are listed separately in source-corrections.md.

## pages 2–3 — Resistor and source power

### Task
The slides show \(U=10\,\mathrm V\), \(I=1\,\mathrm A\), and the powers of the \(10\,\Omega\) resistor and \(10\,\mathrm V\) source. No separate question sentence is printed.

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall.
- Left vertical line, at its centre: a small circle on the line, + on the top side and − on the bottom side, write \(10\,\mathrm V\) beside it.
- Right vertical line, at its centre: a small box on the line, write \(10\,\Omega\) beside it.
- Put a dot on the top line, label it \(A\), and a dot on the bottom line, label it \(B\). Draw current \(I\) downward on the right vertical line, from \(A\) to \(B\).

Mark \(U=V_A-V_B\). Actual source current is upward; a downward reference current is \(-I\).

### Verified solution
\[
I=\frac{U}{R}=\frac{10}{10}=1\,\mathrm A.
\]
\[
p_R=I^2R=1^2(10)=\boxed{10\,\mathrm W\text{ absorbed}}.
\]
\[
p_s=U(-I)=10(-1)=\boxed{-10\,\mathrm W}.
\]
The source supplies \(\boxed{10\,\mathrm W}\).
\[
\sum p=10-10=0.
\]

---

## page 4 — Power supplied by the voltage source

### Exact task
\[
P_{us}=\underline{\hspace{1.5cm}}\ \mathrm W\quad\text{(supplied)}.
\]
Options: **A:** 0, **B:** 1, **C:** 2, **D:** 4.

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches.
- Left vertical line, lower half: a small circle with an arrow inside pointing up, write \(2\,\mathrm A\) beside it; upper half: a small box on the line, write \(1\,\Omega\) beside it.
- Middle vertical line, at its centre: a small box on the line, write \(2\,\Omega\) beside it.
- Right vertical line, at its centre: a small circle on the line, + on the top side and − on the bottom side, write \(4\,\mathrm V\) beside it.
- Put a dot on the top line labelled \(a\) and a dot on the bottom line labelled \(b\).

Define voltage-source current \(i_s\) downward.

### Verified solution
\[
V_a-V_b=4\,\mathrm V,\qquad i_{2\Omega}=\frac42=2\,\mathrm A.
\]
KCL at \(a\):
\[
2=i_{2\Omega}+i_s=2+i_s\Rightarrow i_s=0.
\]
\[
P_{us}=-4i_s=\boxed{0\,\mathrm W}.
\]
**Multiple-choice answer: \(\boxed{\mathrm A}\).**

---

## page 5 — Branch voltages

### Exact task
“Please find the branch’s voltage.”

Find \(U_1,U_2,U_3,U_4\) with the printed polarities.

### Circuit-drawing directions
Draw two rectangles side by side sharing the middle vertical line, with a second pair of rectangles directly above them. Erase the upper half of the middle vertical line: there must be no connection between \(t\) and \(2\).
- Put a dot at each junction. Label the middle horizontal line's left end \(1\), centre \(2\), and right end \(3\); label the top line's centre \(t\), and the common bottom line \(0\).
- Top line, left half: a small box on the line, write \(4\,\mathrm V\) beside it; mark \(+\) left and \(-\) right. Top line, right half: a small box on the line, write \(U_3\) beside it; mark \(+\) left and \(-\) right.
- Middle horizontal line, left half: a small box on the line, write \(U_1\) beside it; mark \(-\) left and \(+\) right. Middle horizontal line, right half: a small box on the line, write \(8\,\mathrm V\) beside it; mark \(+\) left and \(-\) right.
- Lower left, lower middle, and lower right vertical lines, at their centres: a small box on the line, write \(2\,\mathrm V\), \(U_2\), and \(U_4\), respectively, beside it. On each, mark \(+\) above and \(-\) below.

Mark \(V_t-V_2=6\,\mathrm V\); the image does not show a physical element joining these two points.

### Verified solution
Set \(V_0=0\):
\[
V_1=2,\qquad V_t=V_1-4=-2\,\mathrm V,
\]
\[
V_2=V_t-6=-8\,\mathrm V,\qquad V_3=V_2-8=-16\,\mathrm V.
\]
\[
U_1=V_2-V_1=-8-2=\boxed{-10\,\mathrm V},
\]
\[
U_2=V_2-V_0=\boxed{-8\,\mathrm V},
\]
\[
U_3=V_t-V_3=-2-(-16)=\boxed{14\,\mathrm V},
\]
\[
U_4=V_3-V_0=\boxed{-16\,\mathrm V}.
\]

---

## page 6 — Open-terminal voltage U_cd

### Exact task
\[
U_{cd}=\underline{\hspace{1.5cm}}\ \mathrm V.
\]
Options: **A:** 10, **B:** 50, **C:** −30, **D:** −28.4.

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Add a horizontal line halfway between the top and bottom lines. Put a dot at its left junction labelled \(a\) and at its right junction labelled \(b\).
- Top line, left to right at four evenly spaced positions: a small box on the line, write \(2\,\Omega\) beside it; a small circle on the line, + on the left side and − on the right side, write \(12\,\mathrm V\) beside it; a small box on the line, write \(1\,\Omega\) beside it; a small box on the line, write \(2\,\Omega\) beside it.
- Bottom line, left to right at four evenly spaced positions: a small box on the line, write \(2\,\Omega\) beside it; a small circle on the line, + on the left side and − on the right side, write \(8\,\mathrm V\) beside it; a small box on the line, write \(1\,\Omega\) beside it; a small box on the line, write \(2\,\Omega\) beside it.
- Middle horizontal line, near the left end: leave a gap in the line, write \(c\) and \(d\) at the left and right ends. To the right of the gap: a small circle on the line, + on the left side and − on the right side, write \(40\,\mathrm V\) beside it; farther right: a small box on the line, write \(4\,\Omega\) beside it. The line between \(a\) and \(c\) is an ideal wire.

Leave \(c,d\) disconnected. Define both outer-path currents from \(a\) toward \(b\), rightward along the top and bottom lines.

### Verified solution
Let \(V=V_a-V_b\). Each outer path has \(5\,\Omega\):
\[
i_t=\frac{V-12}{5},\qquad i_b=\frac{V-8}{5}.
\]
The open middle branch carries zero current:
\[
i_t+i_b=0\Rightarrow\frac{V-12}{5}+\frac{V-8}{5}=0.
\]
\[
2V-20=0\Rightarrow V=10\,\mathrm V.
\]
\[
V_c=V_a,\qquad V_d=V_b+40,
\]
\[
U_{cd}=V_c-V_d=10-40=\boxed{-30\,\mathrm V}.
\]
**Multiple-choice answer: \(\boxed{\mathrm C}\).**

---

## page 7 — Power of every component

### Exact task
“Compute the power absorbed or supplied by each component of the circuit.”

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches.
- Top line, between the left and middle vertical lines: a small circle on the line, + on the left side and − on the right side, write \(u_s\) beside it.
- Left vertical line, at its centre: a small box on the line, write \(8\,\Omega\) beside it.
- Middle vertical line, at its centre: a small diamond, + on the top side and − on the bottom side, write \(0.6i_1\) beside it.
- Right vertical line, at its centre: a small box on the line, write \(0.6\,\Omega\) beside it.
- Put dots at the top-left corner \(a\), the top-middle junction \(b\), and on the common bottom line \(0\), marked ground. Draw \(i=0.8\,\mathrm A\) rightward through \(u_s\), and \(i_1=0.5\,\mathrm A\) downward through \(0.6\,\Omega\).

The dependent-source coefficient is \(0.6\,\Omega\).

### Verified solution
\[
V_b=(0.6)(0.5)=0.3\,\mathrm V.
\]
The \(8\,\Omega\) current is \(0.8\,\mathrm A\) upward:
\[
V_a=-8(0.8)=-6.4\,\mathrm V.
\]
\[
u_s=V_a-V_b=-6.4-0.3=-6.7\,\mathrm V.
\]
Dependent-source downward current:
\[
i_d=i-i_1=0.8-0.5=0.3\,\mathrm A.
\]

| Component | Signed absorbed power | Classification |
|---|---:|---|
| 8 Ω | \(0.8^2(8)=\boxed{5.12\,\mathrm W}\) | Absorbs |
| 0.6 Ω | \(0.5^2(0.6)=\boxed{0.15\,\mathrm W}\) | Absorbs |
| Dependent voltage source | \(0.3(0.3)=\boxed{0.09\,\mathrm W}\) | Absorbs |
| Independent voltage source | \((-6.7)(0.8)=\boxed{-5.36\,\mathrm W}\) | Supplies 5.36 W |

\[
5.12+0.15+0.09-5.36=0.
\]

---

## page 8 — Load resistance for greatest voltage

### Exact task
“\(R_L=\underline{\hspace{1cm}}\,\Omega\), the largest voltage can be got.”

Options: **A:** 2, **B:** 1, **C:** 0, **D:** ∞.

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. On the left vertical line, upper half, draw a small circle on the line, + on the top side and − on the bottom side, write \(U_s\) beside it; lower half, draw a small box on the line, write \(2\,\Omega\) beside it. On the right vertical line, at its centre, draw a small box on the line, write \(R_L\) beside it. Mark \(u\) across \(R_L\), \(+\) above and \(-\) below. Draw loop-current arrows \(I\) rightward on top, downward on the right, leftward on the bottom, and upward on the left.

### Verified solution
\[
I=\frac{U_s}{2+R_L},\qquad u=IR_L=\frac{U_sR_L}{2+R_L}.
\]
For \(U_s>0\):
\[
\frac{du}{dR_L}=\frac{2U_s}{(2+R_L)^2}>0.
\]
\[
\boxed{R_L\rightarrow\infty,\qquad u\rightarrow U_s,\qquad I\rightarrow0}.
\]
**Multiple-choice answer: \(\boxed{\mathrm D}\).**

---

## page 9 — Current through a midpoint short circuit

### Exact task
\[
I=\underline{\hspace{1.5cm}}\ \mathrm A.
\]
Options: **A:** 0, **B:** 0.5, **C:** −0.5, **D:** 1.

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Add a horizontal wire between the midpoints of the middle and right vertical lines only.
- Left vertical line, at its centre: a small circle with an arrow inside pointing up, write \(3\,\mathrm A\) beside it.
- Middle vertical line, upper half: a small box on the line, write \(2\,\Omega\) beside it; lower half: a small box on the line, write \(4\,\Omega\) beside it.
- Right vertical line, upper and lower halves: a small box on the line, write \(4\,\Omega\) beside it in each half.
- Put dots on the top line \(t\), bottom line \(0\), middle midpoint \(x\), and right midpoint \(y\). Draw \(I\) rightward on the midpoint wire, \(x\) to \(y\).

### Verified solution
\[
R_{t,x}=2\parallel4=\frac43\,\Omega,\qquad R_{x,0}=4\parallel4=2\,\Omega.
\]
\[
V_t-V_x=3\left(\frac43\right)=4\,\mathrm V,\qquad V_x=3(2)=6\,\mathrm V.
\]
At \(x\):
\[
i_{2\Omega}=\frac42=2\,\mathrm A,\qquad i_{\text{lower-left}}=\frac64=1.5\,\mathrm A.
\]
\[
I=2-1.5=\boxed{0.5\,\mathrm A\text{ rightward}}.
\]
**Multiple-choice answer: \(\boxed{\mathrm B}\).**

---

## page 10 — Voltage and current division

### Exact task
“Please find \(U_1\) and \(I_2\).”

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Add a second horizontal line below the top line, between the left and middle vertical lines only, making a small rectangle there.
- Left vertical line, below that small rectangle: a small circle on the line, + on the top side and − on the bottom side, write \(24\,\mathrm V\) beside it.
- Small rectangle, upper horizontal side: a small box on the line, write \(12\,\Omega\) beside it; lower horizontal side: a small box on the line, write \(6\,\Omega\) beside it.
- Middle vertical line below the small rectangle: a small box on the line, write \(10\,\Omega\) beside it; right vertical line: a small box on the line, write \(40\,\Omega\) beside it.
- Put a dot at the small rectangle's left junction \(a\), a dot at its right junction \(b\), and a dot on the bottom line \(0\), marked ground.

Mark \(U_1=V_a-V_b\); draw \(I_2\) downward through \(10\,\Omega\).

### Verified solution
\[
R_A=12\parallel6=\frac{12(6)}{12+6}=4\,\Omega,
\]
\[
R_B=10\parallel40=\frac{10(40)}{10+40}=8\,\Omega.
\]
\[
I=\frac{24}{4+8}=2\,\mathrm A.
\]
\[
U_1=IR_A=2(4)=\boxed{8\,\mathrm V}.
\]
\[
V_b=24-8=16\,\mathrm V,\qquad I_2=\frac{16}{10}=\boxed{1.6\,\mathrm A\text{ downward}}.
\]

---

## page 11(a) — Equivalent resistance

### Task
Find \(R_{ab}\) for circuit (a); no separate question sentence is printed.

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Label the top-left corner \(x\), bottom-left \(y\), top-right \(p\), and bottom-right \(q\). Add a vertical line just inside the right side, joining the same top and bottom wires. Add a horizontal lead leftward at each left corner, ending at open terminal \(a\) above and \(b\) below; do not join the lead ends.
- Upper lead, at its centre: a small box on the line, write \(1\,\Omega\) beside it; lower lead: a small box on the line, write \(2\,\Omega\) beside it.
- Left vertical line: a small box on the line, write \(2\,\Omega\) beside it; top line: a small box on the line, write \(2\,\Omega\) beside it; bottom line: a small box on the line, write \(3\,\Omega\) beside it.
- Each of the two right vertical lines: a small box on the line, write \(2\,\Omega\) beside it. Put a dot at every wire junction.

### Verified solution
\[
2\parallel2=1\,\Omega,
\]
\[
R_{\text{outer}}=2+1+3=6\,\Omega,
\]
\[
R_{xy}=2\parallel6=\frac{12}{8}=1.5\,\Omega.
\]
\[
R_{ab}=1+1.5+2=\boxed{4.5\,\Omega}.
\]

---

## page 11(b) — Equivalent resistance

### Task
Find \(R_{ab}\) for circuit (b).

### Circuit-drawing directions
Draw three separate small rectangles arranged as an inverted U: one horizontal at the top, one vertical on the right, and one horizontal at the bottom. Join only the top rectangle's right port to the right rectangle's upper port, and the right rectangle's lower port to the bottom rectangle's right port. The free left ports are open terminals \(a\) above and \(b\) below; do not connect them.
- Top rectangle, upper horizontal side: a small box on the line, write \(4\,\Omega\) beside it; lower horizontal side: a small box on the line, write \(2\,\Omega\) beside it.
- Right rectangle, left vertical side: a small box on the line, write \(6\,\Omega\) beside it; right vertical side: a small box on the line, write \(9\,\Omega\) beside it.
- Bottom rectangle, upper horizontal side: a small box on the line, write \(6\,\Omega\) beside it; lower horizontal side: a small box on the line, write \(4\,\Omega\) beside it. Put a dot at each parallel-group junction.

### Verified solution
\[
R_{ab}=(4\parallel2)+(6\parallel9)+(6\parallel4)
\]
\[
=\frac{4(2)}{4+2}+\frac{6(9)}{6+9}+\frac{6(4)}{6+4}
\]
\[
=\frac43+\frac{18}{5}+\frac{12}{5}=\frac43+6
=\boxed{\frac{22}{3}\,\Omega\approx7.333\,\Omega}.
\]

---

## page 12 — Equivalent resistance with an outer short

### Exact task
“Please find the equivalent resistance.”

Figures (a) and (b) are the original circuit and its redraw, not two independent problems.

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Put dots at the corners: \(a\) top-left, \(b\) bottom-left, \(c\) top-right, \(d\) bottom-right. Add the diagonal line between bottom-left and top-right. At the centre of each of the four sides and the diagonal, draw a small box on the line, write \(20\,\Omega\) beside it. Add an ideal wire outside the rectangle, above the top side and to the right of the right side, joining only \(a\) and \(d\); it must not touch \(c\).

### Verified solution
\[
V_d=V_a.
\]
- Edge \(ab\): \(20\,\Omega\) directly across the port.
- Edge \(bd\): another \(20\,\Omega\) directly across the port.
- Edges \(ac,dc\): \(20\parallel20=10\,\Omega\), followed by \(cb=20\,\Omega\).

\[
R_{ab}=20\parallel20\parallel(10+20)
\]
\[
=\left(\frac1{20}+\frac1{20}+\frac1{30}\right)^{-1}=\boxed{7.5\,\Omega}.
\]

---

## page 13 — Equivalent resistance of a triangular network

### Exact task
\[
R_{ab}=\underline{\hspace{1.5cm}}.
\]

### Circuit-drawing directions
Draw a triangle with a vertical left side and its third corner to the right. Put dots at the upper-left corner \(x\), lower-left corner \(y\), and right corner \(z\). At the centre of each triangle side, draw a small box on the line, write \(4\,\Omega\) beside it. Add a horizontal lead leftward at \(x\), ending at open terminal \(a\), and another leftward at \(y\), ending at terminal \(b\); put a small box on the line, write \(4\,\Omega\) beside it at the centre of each lead. Add an ideal wire outside the triangle, below it, joining only \(b\) and \(z\). Leave \(a,b\) unjoined.

### Verified solution
Since \(z\) and \(b\) are the same node:
\[
R_{yb}=4\parallel4=2\,\Omega,
\]
\[
R_{xb}=4\parallel(4+2)=4\parallel6=\frac{24}{10}=2.4\,\Omega.
\]
\[
R_{ab}=4+2.4=\boxed{6.4\,\Omega}.
\]

---

## page 14 — Equivalent source and load current

### Exact task
“Find \(R_{ab}\), and use equivalence net to get \(i\).”

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Add a small rectangle above the top line between the middle and right vertical lines; its two horizontal sides share their end nodes \(x,a\).
- Left vertical line, upper half: a small box on the line, write \(3\,\Omega\) beside it; lower half: a small circle on the line, + on the bottom side and − on the top side, write \(6\,\mathrm V\) beside it.
- Middle vertical line, upper half: a small box on the line, write \(6\,\Omega\) beside it; lower half: a small circle on the line, + on the top side and − on the bottom side, write \(9\,\mathrm V\) beside it.
- Small rectangle, lower horizontal side: a small box on the line, write \(1\,\Omega\) beside it; upper horizontal side: a small circle with an arrow inside pointing right, write \(2\,\mathrm A\) beside it.
- Right vertical line: a small box on the line, write \(2\,\Omega\) beside it.
- Put dots at \(x\), the top-middle junction, \(a\), the top-right junction, and \(b\), the common bottom line. Draw load current \(i\) downward on the right vertical line.

### Verified solution

#### Network resistance, excluding the load
Deactivate independent sources:
\[
R_{\mathrm{Th}}=1+(3\parallel6)=1+\frac{18}{9}=\boxed{3\,\Omega}.
\]

#### Open-circuit voltage
Remove the \(2\,\Omega\) load. At \(a\):
\[
\frac{V_a-V_x}{1}=2\Rightarrow V_a=V_x+2.
\]
The \(x\)-to-\(a\) parallel combination draws zero net current from \(x\):
\[
\frac{V_x+6}{3}+\frac{V_x-9}{6}=0.
\]
\[
2V_x+12+V_x-9=0\Rightarrow V_x=-1\,\mathrm V.
\]
\[
V_{\mathrm{Th}}=V_a=-1+2=\boxed{1\,\mathrm V}.
\]

#### Loaded current
\[
i=\frac{V_{\mathrm{Th}}}{R_{\mathrm{Th}}+2}=\frac1{3+2}=\boxed{0.2\,\mathrm A\text{ downward}}.
\]
\[
U_{ab}=2i=\boxed{0.4\,\mathrm V}.
\]

**Equivalent drawing:** Draw a rectangle, about twice as wide as tall. Label the top-right corner \(a\) and bottom line \(b\), with dots. On the left vertical line draw a small circle on the line, + on the top side and − on the bottom side, write \(1\,\mathrm V\) beside it; on the top line draw a small box on the line, write \(3\,\Omega\) beside it; on the right vertical line draw a small box on the line, write \(2\,\Omega\) beside it.

---

## page 15 — Parallel and series ideal sources

### Task
No question sentence is printed. The slide gives terminal relations for two source combinations.

### (a) Parallel combination
**Drawing:** Draw a rectangle, about twice as wide as tall. Label the top line \(a\), bottom line \(b\), with a dot on each. On the left vertical line draw a small circle on the line, + on the top side and − on the bottom side, write \(10\,\mathrm V\) beside it; on the right vertical line draw a small circle with an arrow inside pointing up, write \(5\,\mathrm A\) beside it.

\[
\boxed{U_{ab}=10\,\mathrm V}.
\]
For external load current \(i_L\) flowing from \(a\) into the load, define voltage-source current \(i_v\) downward:
\[
5=i_v+i_L\Rightarrow i_v=5-i_L.
\]
The port is equivalent to an ideal \(10\,\mathrm V\) source.

For the illustrated open port:
\[
i_L=0,\quad i_v=5\,\mathrm A,
\]
\[
p_v=10(5)=50\,\mathrm W,\qquad p_i=-10(5)=-50\,\mathrm W.
\]

### (b) Series combination
**Drawing:** Draw a straight horizontal line with open terminals \(a\) at the left end and \(b\) at the right end. On the left half draw a small circle on the line, + on the left side and − on the right side, write \(10\,\mathrm V\) beside it; on the right half draw a small circle with an arrow inside pointing right, write \(5\,\mathrm A\) beside it.

\[
\boxed{I_{ab}=5\,\mathrm A}.
\]
The port is equivalent to an ideal current source directed \(a\to b\). Its voltage is not fixed:
\[
U_{ab}=10+u_{\text{current source}}.
\]

---

## page 16 — Source transformation

### Exact task
\[
U_s=\underline{\hspace{1.5cm}}\ \mathrm V.
\]
Options: **A:** 6, **B:** 60, **C:** −60, **D:** 66.

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Add a horizontal line through the midpoints of the vertical sides, making two rectangles stacked vertically. Label the common top line \(a\), middle line \(m\), and bottom line \(b\), with a dot on each.
- Left vertical line, upper half: a small box on the line, write \(10\,\Omega\) beside it; right vertical line, upper half: a small circle with an arrow inside pointing up, write \(6\,\mathrm A\) beside it.
- Left vertical line, lower half: a small circle on the line, + on the top side and − on the bottom side, write \(6\,\mathrm V\) beside it; right vertical line, lower half: a small circle with an arrow inside pointing down, write \(2\,\mathrm A\) beside it. Put a dot at each middle-line junction.

### Verified solution
At an open port:
\[
\frac{V_a-V_m}{10}=6\Rightarrow V_a-V_m=60\,\mathrm V.
\]
\[
V_m-V_b=6\,\mathrm V.
\]
\[
U_s=V_a-V_b=60+6=\boxed{66\,\mathrm V}.
\]
Deactivate the sources:
\[
R_{\mathrm{Th}}=\boxed{10\,\Omega}.
\]
**Equivalent drawing:** Draw a straight vertical line with open terminals \(a\) at the top and \(b\) at the bottom. On its upper half draw a small box on the line, write \(10\,\Omega\) beside it; on its lower half draw a small circle on the line, + on the top side and − on the bottom side, write \(66\,\mathrm V\) beside it.

**Multiple-choice answer: \(\boxed{\mathrm D}\).**

---

## page 17 — Voltage across a 5 Ω load

### Exact task
“Find \(U\).”

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches.
- Left vertical line, upper half: a small box on the line, write \(5\,\Omega\) beside it; lower half: a small circle on the line, + on the top side and − on the bottom side, write \(10\,\mathrm V\) beside it.
- Middle vertical line, upper half: a small circle on the line, + on the top side and − on the bottom side, write \(10\,\mathrm V\) beside it; lower half: a small circle with an arrow inside pointing up, write \(6\,\mathrm A\) beside it.
- Right vertical line, at its centre: a small box on the line, write \(5\,\Omega\) beside it.
- Label a dot on the top line \(a\), and a dot on the bottom line \(b\). Draw \(I\) downward on the right vertical line; mark \(U\) \(+\) above and \(-\) below it.

### Verified solution
\[
\frac{U-10}{5}+\frac U5=6.
\]
\[
2U-10=30\Rightarrow\boxed{U=20\,\mathrm V}.
\]
\[
I=\frac{20}{5}=\boxed{4\,\mathrm A\text{ downward}}.
\]
Equivalent Norton form:
\[
I_N=6+\frac{10}{5}=8\,\mathrm A,\qquad R_N=5\,\Omega.
\]
\[
U=8(5\parallel5)=8(2.5)=20\,\mathrm V.
\]

---

## page 18 — Active one-port equivalent

### Task
No separate question sentence is printed. Determine the displayed one-port voltage–current relation and equivalent source.

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Leave a gap in the right vertical line, write \(a\) and \(b\) at the upper and lower ends. Add a small rectangle straddling the right half of the top line, with end junctions \(x\) on the left and \(a\) on the right.
- Left vertical line: a small circle on the line, + on the top side and − on the bottom side, write \(10\,\mathrm V\) beside it; label its upper corner \(n\).
- Top line, between \(n\) and \(x\): a small box on the line, write \(1\,\Omega\) beside it.
- Small rectangle, lower horizontal side: a small box on the line, write \(2\,\Omega\) beside it; upper horizontal side: a small diamond with an arrow inside pointing left, write \(0.5U\) beside it.
- Put a dot at each wire junction. Mark \(U=V_a-V_b\), and draw \(I\) entering at \(a\), leftward.

The dependent-source coefficient is \(0.5\,\mathrm S\).

### Verified solution
\[
i_{1\Omega}=I,\qquad i_{2\Omega}=I-0.5U\quad(a\to x).
\]
KVL:
\[
U=10+I+2(I-0.5U)=10+3I-U.
\]
\[
2U=3I+10\Rightarrow\boxed{U=5+1.5I}.
\]
\[
\boxed{V_{\mathrm{Th}}=5\,\mathrm V,\qquad R_{\mathrm{Th}}=1.5\,\Omega}.
\]
For output current \(i_o=-I\):
\[
U=5-1.5i_o,\qquad I_{\mathrm{sc,out}}=\frac5{1.5}=\boxed{\frac{10}{3}\,\mathrm A}.
\]
**Equivalent drawing:** Draw a rectangle, about twice as wide as tall. Leave a gap in the right vertical line, write \(a\) and \(b\) at the upper and lower ends. On the left vertical line draw a small circle on the line, + on the top side and − on the bottom side, write \(5\,\mathrm V\) beside it; on the top line draw a small box on the line, write \(1.5\,\Omega\) beside it. The bottom line is an ideal return wire.

---

## page 19 — Resistance of a dependent-source one-port

### Task
Determine the equivalent resistance; no separate question sentence is printed.

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Leave a gap in the right vertical line, write \(a\) and \(b\) at the upper and lower ends. The left vertical and bottom lines are ideal wires. Add a small rectangle straddling the right half of the top line, with junction \(x\) at its left end and \(a\) at its right end. On the top line left of \(x\), draw a small box on the line, write \(1\,\Omega\) beside it. On the small rectangle's lower horizontal side draw a small box on the line, write \(2\,\Omega\) beside it; on its upper horizontal side draw a small diamond with an arrow inside pointing left, write \(0.5U\) beside it. Put a dot at each wire junction. Mark \(U=V_a-V_b\), \(I\) entering at \(a\), leftward.

### Verified solution
\[
U=I+2(I-0.5U)=3I-U.
\]
\[
2U=3I\Rightarrow\boxed{R_{\mathrm{in}}=\frac UI=\frac32=1.5\,\Omega}.
\]
**Equivalent drawing:** Draw a straight vertical line with open terminals \(a\) at the top and \(b\) at the bottom. At its centre draw a small box on the line, write \(1.5\,\Omega\) beside it.

---

## page 20 — Resistance with positive feedback

### Task
Determine the equivalent resistance; no separate question sentence is printed.

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Label the top-left corner \(x\), top-right \(a\), and bottom line \(b\), with dots. Add short open port leads to the right at \(a,b\), leaving them unjoined.
- Top line: a small box on the line, write \(2\,\Omega\) beside it; left vertical line: a small box on the line, write \(1\,\Omega\) beside it.
- Right vertical line: a small diamond with an arrow inside pointing up, write \(0.2U_1\) beside it.
- Mark \(U_1=V_x-V_b\), \(+\) above and \(-\) below the left resistor. Mark \(U=V_a-V_b\), test current \(I\) entering at \(a\), leftward.

The dependent-source coefficient is \(0.2\,\mathrm S\).

### Verified solution
Let \(j\) flow through both resistors:
\[
j=I+0.2U_1,\qquad U_1=1j.
\]
\[
U_1=I+0.2U_1\Rightarrow0.8U_1=I\Rightarrow U_1=\frac54I.
\]
\[
U=(2+1)j=3U_1=3\left(\frac54I\right)=\frac{15}{4}I.
\]
\[
\boxed{R_{\mathrm{in}}=\frac UI=\frac{15}{4}=3.75\,\Omega}.
\]
**Equivalent drawing:** Draw a straight vertical line with open terminals \(a\) at the top and \(b\) at the bottom. At its centre draw a small box on the line, write \(3.75\,\Omega\) beside it.

---

## pages 21–22 — Current with a dependent voltage source

### Exact task
“Find \(I\).”

Page 22 continues page 21.

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches.
- Left vertical line, upper half: a small box on the line, write \(5\,\Omega\) beside it; lower half: a small circle on the line, + on the top side and − on the bottom side, write \(3\,\mathrm V\) beside it.
- Middle vertical line, upper half: a small box on the line, write \(3\,\Omega\) beside it; lower half: a small diamond, + on the top side and − on the bottom side, write \(3.6U_1\) beside it.
- Right vertical line, upper half: a small box on the line, write \(4\,\Omega\) beside it; lower half: a small box on the line, write \(2\,\Omega\) beside it. Mark \(U_1\) across the lower resistor, \(+\) above and \(-\) below.
- Put a dot on the top line labelled \(a\), on the bottom line labelled \(b\), and at the middle branch junctions. Draw \(I\) rightward along the top wire from the left branch into the other two branches.

### Verified solution
Let \(U_0=V_a-V_b\). Right branch:
\[
I_1=\frac{U_0}{4+2}=\frac{U_0}{6},\qquad U_1=2I_1=\frac{U_0}{3}.
\]
Centre branch, downward current \(I_2\):
\[
U_0=3I_2+3.6U_1=3I_2+1.2U_0.
\]
\[
I_2=-\frac{U_0}{15}.
\]
Right-hand network input current:
\[
I_0=I_1+I_2=\frac{U_0}{6}-\frac{U_0}{15}=\frac{U_0}{10}.
\]
\[
R_{\mathrm{in}}=\frac{U_0}{I_0}=\boxed{10\,\Omega}.
\]
\[
I=\frac3{5+10}=\boxed{0.2\,\mathrm A\text{ rightward}}.
\]
Additional values:
\[
U_0=10I=2\,\mathrm V,\qquad U_1=\frac23\,\mathrm V,
\]
\[
I_1=\frac13\,\mathrm A,\qquad I_2=-\frac2{15}\,\mathrm A,
\]
\[
3.6U_1=2.4\,\mathrm V.
\]
**Equivalent drawing:** Draw a rectangle, about twice as wide as tall. Label the top line \(a\) and bottom line \(b\). On the left vertical line, upper half, draw a small box on the line, write \(5\,\Omega\) beside it; lower half, draw a small circle on the line, + on the top side and − on the bottom side, write \(3\,\mathrm V\) beside it. On the right vertical line draw a small box on the line, write \(10\,\Omega\) beside it, replacing the original centre and right branches together. Draw \(0.2\,\mathrm A\) loop-current arrows rightward on top, downward on the right, leftward on the bottom, and upward on the left.

---

## page 23 — Branch-current method

### Exact task
“Solving the Current of Each Branch by Using the Branch Method.”

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 2 internal vertical lines between the top and bottom lines, giving 4 parallel branches.
- Top line, between the two middle vertical lines: a small box on the line, write \(2\,\Omega\) beside it.
- Left vertical line, upper half: a small circle on the line, + on the top side and − on the bottom side, write \(12\,\mathrm V\) beside it; lower half: a small box on the line, write \(2\,\Omega\) beside it.
- First internal vertical line, upper half: a small box on the line, write \(3\,\Omega\) beside it; lower half: a small circle with an arrow inside pointing up, write \(4\,\mathrm A\) beside it. Mark the current source voltage \(U\), \(+\) above and \(-\) below.
- Second internal vertical line, upper half: a small box on the line, write \(4\,\Omega\) beside it; lower half: a small circle on the line, + on the top side and − on the bottom side, write \(8\,\mathrm V\) beside it.
- Right vertical line: a small box on the line, write \(12\,\Omega\) beside it.
- Label the top-left part \(a\), top-right part \(c\), and common bottom line \(b\); put a dot at every junction. Draw \(i_1\) upward on the left vertical line, \(i_2\) rightward through the top resistor, \(i_3\) upward on the second internal vertical line, and \(i_4\) downward on the right vertical line.

### Verified solution
KCL:
\[
i_1+4=i_2,\qquad i_2+i_3=i_4.
\]
KVL:
\[
2i_2-4i_3+8+2i_1-12=0,
\]
\[
4i_3+12i_4-8=0.
\]
Substitute:
\[
i_2=i_1+4,\qquad i_4=i_1+4+i_3.
\]
\[
4i_1-4i_3+4=0\Rightarrow i_3=i_1+1,
\]
\[
12i_1+16i_3+40=0.
\]
\[
12i_1+16(i_1+1)+40=0\Rightarrow28i_1=-56.
\]
\[
\boxed{i_1=-2\,\mathrm A,\quad i_2=2\,\mathrm A,\quad i_3=-1\,\mathrm A,\quad i_4=1\,\mathrm A}.
\]
Actual directions:
- \(i_1\): \(2\,\mathrm A\) downward.
- \(i_2\): \(2\,\mathrm A\) rightward.
- \(i_3\): \(1\,\mathrm A\) downward.
- \(i_4\): \(1\,\mathrm A\) downward.

For the additionally marked source voltage:
\[
V_c=12i_4=12\,\mathrm V,\qquad V_a=V_c+2i_2=16\,\mathrm V.
\]
The \(3\,\Omega\) current is \(4\,\mathrm A\) upward:
\[
U-V_a=3(4)=12\Rightarrow\boxed{U=28\,\mathrm V}.
\]

---

## page 24 — Unknown voltage, currents, and supplying components

### Exact task
“Identify the values of \(u_1,i_2,i_3,i_4,\) and \(i_5\) in the circuit diagram, and determine which components supply the electrical power.”

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Add a small rectangle above the top line between the middle and right vertical lines.
- Left vertical line: a small circle with an arrow inside pointing up, write \(1\,\mathrm A\) beside it, voltage \(u_1\) \(+\) above and \(-\) below.
- Top line, between left and middle vertical lines: a small box on the line, write \(2\,\Omega\) beside it.
- Middle vertical line: a small box on the line, write \(1\,\Omega\) beside it.
- Small rectangle, lower horizontal side: a small box on the line, write \(5\,\Omega\) beside it; upper horizontal side: a small circle on the line, + on the right side and − on the left side, write \(5\,\mathrm V\) beside it.
- Right vertical line: a small box on the line, write \(1\,\Omega\) beside it.
- Put dots at the top-middle junction \(a\), top-right junction \(c\), and common bottom line \(b\). Draw \(i_2\) down the middle resistor, \(i_4\) leftward through \(5\,\Omega\), \(i_3\) rightward through the voltage source, and \(i_5\) down the right resistor.

### Verified solution
Set \(V_b=0\). The voltage source imposes:
\[
V_c-V_a=5.
\]
\[
i_4=\frac{V_c-V_a}{5}=\boxed{1\,\mathrm A}.
\]
KCL for the \(a,c\) supernode:
\[
V_a+V_c=1.
\]
Together:
\[
2V_c=6\Rightarrow V_c=3\,\mathrm V,\qquad V_a=-2\,\mathrm V.
\]
\[
i_2=\frac{V_a}{1}=\boxed{-2\,\mathrm A},\qquad i_5=\frac{V_c}{1}=\boxed{3\,\mathrm A}.
\]
At \(c\):
\[
i_3=i_4+i_5=1+3=\boxed{4\,\mathrm A}.
\]
The left \(2\,\Omega\) carries \(1\,\mathrm A\) toward \(a\):
\[
u_1-V_a=1(2)=2,
\]
\[
u_1=-2+2=\boxed{0\,\mathrm V}.
\]

### Power accounting

| Component | Signed absorbed power |
|---|---:|
| Left 2 Ω | \(1^2(2)=2\,\mathrm W\) |
| Centre 1 Ω | \((-2)^2(1)=4\,\mathrm W\) |
| Upper 5 Ω | \(1^2(5)=5\,\mathrm W\) |
| Right 1 Ω | \(3^2(1)=9\,\mathrm W\) |
| 5 V source | \(-5i_3=-5(4)=\boxed{-20\,\mathrm W}\) |
| 1 A source | \(-u_1(1)=\boxed{0\,\mathrm W}\) |

\[
2+4+5+9-20+0=0.
\]
\[
\boxed{\text{Only the }5\,\mathrm V\text{ source supplies power: }20\,\mathrm W.}
\]

---

## Page 25 — Self-conductance of node A

### Exact task
“Self-conductance of node A is ___ S.” Options A: 16; B: 2; C: 0.35; D: 0.85.

### Drawing
Draw three rectangles in a row, sharing their internal vertical lines. Label the four top corners L, A, B, H from left to right, and the common bottom line 0, marked ground. Put a dot at every junction.
- Top line, left, middle, and right sections: a small box on the line, write 2 Ω beside it; a small box on the line, write 10 Ω beside it; a small box on the line, write 40 Ω beside it.
- First and second internal vertical lines, at their centres: a small box on the line, write 4 Ω beside it; a small box on the line, write 2 Ω beside it.
- Left vertical line: a small circle on the line, + on the top side and − on the bottom side, write 10 V beside it; right vertical line: a small circle on the line, + on the bottom side and − on the top side, write 20 V beside it.

### Verified solution
\[
G_{AA}=1/2+1/4+1/10=0.5+0.25+0.1=\boxed{0.85\ \mathrm S}.
\]
**Answer D.**

---

## Pages 26–27 — Branch currents by nodal analysis

### Exact task
“Using the Node Method to Calculate the Current of Each Branch.”

### Drawing
Draw three rectangles in a row, sharing their internal vertical lines. Label the four top corners L, A, B, H from left to right, and the common bottom line 0, marked ground. Put a dot at every junction.
- Top line, left, middle, and right sections: a small box on the line, write 20 kΩ beside it; a small box on the line, write 10 kΩ beside it; a small box on the line, write 40 kΩ beside it.
- First and second internal vertical lines, at their centres: a small box on the line, write 40 kΩ beside it; a small box on the line, write 20 kΩ beside it.
- Left vertical line: a small circle on the line, + on the top side and − on the bottom side, write 180 V beside it; right vertical line: a small circle on the line, + on the bottom side and − on the top side, write 240 V beside it. Set VL = +180 V and VH = −240 V. Draw I1, I2, I3 rightward through the three top resistors and I4, I5 downward through the shunts.

### Verified solution
Using kΩ and mA:
\[
(U_A-180)/20+U_A/40+(U_A-U_B)/10=0,
\]
\[
(U_B-U_A)/10+U_B/20+(U_B+240)/40=0.
\]
\[
7U_A-4U_B=360,\qquad -4U_A+7U_B=-240.
\]
\[
\boxed{U_A=520/11=47.2727\ \mathrm V},\quad
\boxed{U_B=-80/11=-7.27273\ \mathrm V}.
\]
\[
I_1=(180-U_A)/20=\boxed{6.63636\ \mathrm{mA}},
\]
\[
I_2=(U_A-U_B)/10=\boxed{5.45455\ \mathrm{mA}},
\]
\[
I_3=(U_B+240)/40=\boxed{5.81818\ \mathrm{mA}},
\]
\[
I_4=U_A/40=\boxed{1.18182\ \mathrm{mA}},\quad
I_5=U_B/20=\boxed{-0.363636\ \mathrm{mA}}.
\]
Checks: I1 = I2 + I4; I2 = I3 + I5.

---

## Pages 28–29 — Node conductance and nodal equations

### Exact task
Page 28: “Conductance of node 1 is ___ S.” Options A: 2; B: 5; C: 7; D: 2.5. Page 29 supplies equations for the same circuit.

### Drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 2 internal vertical lines between the top and bottom lines, giving 4 parallel branches. Replace the top-line section between the third and fourth vertical lines by the lowest horizontal component path. Add two horizontal lines above the top line, each joining only the third and fourth vertical lines, making three parallel horizontal paths there. Label their left end 1 and right end 2; label the common bottom line 0, marked ground. Put a dot at every junction.
- Left vertical line, upper half: a small box on the line, write 2 Ω beside it; lower half: a small circle with an arrow inside pointing down, write iS1 beside it.
- First internal vertical line: a small box on the line, write 1 Ω beside it; second internal vertical line: a small circle with an arrow inside pointing down, write iS2 beside it. Its top joins node 1, not node 2; the first three vertical lines share node 1 and only the fourth has node 2 at its top.
- Right vertical line: a small box on the line, write 1 Ω beside it.
- Three horizontal paths between 1 and 2, lower and middle paths: a small box on the line, write 2 Ω beside it on each; upper path: a small circle with an arrow inside pointing left, write iS3 beside it. Keep the top wires of nodes 1 and 2 separated except through these three paths.

### Verified solution
The resistor in series with ideal source iS1 contributes no voltage-dependent branch current:
\[
G_{11}=1+1/2+1/2=\boxed{2\ \mathrm S}.
\]
**Answer A.** Complete equations:
\[
\boxed{2u_{n1}-u_{n2}=-i_{S1}-i_{S2}+i_{S3}},
\]
\[
\boxed{-u_{n1}+2u_{n2}=-i_{S3}}.
\]
\[
\boxed{u_{n1}=(-2i_{S1}-2i_{S2}+i_{S3})/3},
\quad
\boxed{u_{n2}=(-i_{S1}-i_{S2}-i_{S3})/3}.
\]
Currents in A give voltages in V.

---

## Page 30 — Nodal equations with a voltage-source branch

### Task
Obtain the nodal description after the indicated transformations. No numerical component values or explicit numerical question are supplied.

### Drawing
Draw a rectangle, about twice as wide as tall. Add a middle vertical line and two horizontal paths above the top line between the middle and right vertical lines. Label the top-middle junction a, top-right b, and bottom line c. Put a dot at each junction.
- Three horizontal a-to-b paths, lowest to highest: a small box on the line, write R3 beside it; a small box on the line, write R2 beside it; a small circle on the line, + on the left side and − on the right side, write US2 beside it.
- Left vertical line, upper half: a small box on the line, write R4 beside it; lower half: a small circle with an arrow inside pointing down, write IS beside it. Its top wire joins a.
- Middle vertical line: a small box on the line, write R5 beside it. Right vertical line, upper half: a small box on the line, write R1 beside it; lower half: a small circle on the line, + on the top side and − on the bottom side, write US1 beside it. Choose b as reference.
- Transformed drawing: retain the shape and the a-to-b paths. On the left vertical line replace the R4-current-source pair by a small circle with an arrow inside pointing down, write IS beside it. Replace the right vertical branch by two parallel vertical lines between b and c: on one draw a small box on the line, write R1 beside it; on the other draw a small circle with an arrow inside pointing up, write US1/R1 beside it.

### Verified solution
\[
\boxed{U_a=U_{S2}}.
\]
KCL at c:
\[
(U_c-U_a)/R_5+(U_c+U_{S1})/R_1=I_S.
\]
\[
\boxed{-U_a/R_5+(1/R_5+1/R_1)U_c=I_S-U_{S1}/R_1}.
\]
\[
\boxed{U_c=\frac{U_{S2}/R_5+I_S-U_{S1}/R_1}{1/R_5+1/R_1}}.
\]

---

## Page 31 — Nodal equations with dependent sources

### Exact task
“Write the node equations.”

### Drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 2 internal vertical lines between the top and bottom lines, giving 4 parallel branches. Label the top-left part 1, top-right part 2, and the common bottom line 0, marked ground. Put a dot at each junction.
- Top line, between the internal vertical lines: a small box on the line, write R3 beside it.
- Left vertical line, upper half: a small box on the line, write RS beside it; lower half: a small circle on the line, + on the top side and − on the bottom side, write US beside it.
- First internal vertical line, upper half: a small box on the line, write R2 beside it; lower half: a small diamond, + on the top side and − on the bottom side, write μU4 beside it. Draw I2 downward here.
- Second internal vertical line: a small box on the line, write R4 beside it, U4 + above and − below.
- Right vertical line: a small diamond with an arrow inside pointing down, write βI2 beside it.

### Verified solution
\[
U_4=U_{n2},\qquad I_2=(U_{n1}-\mu U_{n2})/R_2.
\]
\[
(U_{n1}-U_S)/R_S+(U_{n1}-\mu U_{n2})/R_2+(U_{n1}-U_{n2})/R_3=0,
\]
\[
(U_{n2}-U_{n1})/R_3+U_{n2}/R_4+\beta(U_{n1}-\mu U_{n2})/R_2=0.
\]
Thus
\[
\boxed{(1/R_S+1/R_2+1/R_3)U_{n1}-(\mu/R_2+1/R_3)U_{n2}=U_S/R_S},
\]
\[
\boxed{(-1/R_3+\beta/R_2)U_{n1}+(1/R_3+1/R_4-\beta\mu/R_2)U_{n2}=0}.
\]

---

## Page 32 — Equations with a dependent voltage source

### Exact task
“Write the equations.”

### Drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Label the top-left corner a, top-right corner b, and bottom line c. Put node 0, marked reference, halfway down the middle vertical line. Put a dot at every junction.
- Top line between the left and middle vertical lines: ideal wire; between middle and right vertical lines: a small box on the line, write R3 beside it. Thus the top-middle junction is a.
- Left vertical line, upper half: a small box on the line, write R1 beside it; lower half: a small circle on the line, + on the top side and − on the bottom side, write US beside it.
- Middle vertical line, upper half: a small box on the line, write R2 beside it; lower half: a small box on the line, write R4 beside it. Mark U1 = Va−V0, + at a and − at 0.
- Right vertical line: a small circle with an arrow inside pointing up, write IS beside it. Add a horizontal line between 0 and the right vertical line above the current source, bending upward at the right to meet b; on this added line draw a small diamond, + on the right side and − on the left side, write 5U1 beside it. Its only end connections are 0 and b.

### Verified solution
\[
\boxed{U_1=U_a},\qquad \boxed{U_b=5U_a}.
\]
\[
\boxed{(1/R_1+1/R_2+1/R_3)U_a-U_b/R_3-U_c/R_1=U_S/R_1},
\]
\[
\boxed{-U_a/R_1+(1/R_1+1/R_4)U_c=-I_S-U_S/R_1}.
\]
Eliminating Ub:
\[
\boxed{(1/R_1+1/R_2-4/R_3)U_a-U_c/R_1=U_S/R_1}.
\]

---

## Page 33 — Current i

### Exact task
“i = ___ A.” Options A: 1.67; B: 4; C: 1.4; D: 2.6.

### Drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Label the top-middle junction A and the bottom line ground. Put a dot at every junction. On the left vertical line draw a small circle on the line, + on the top side and − on the bottom side, write 10 V beside it; on the top line between the left and middle vertical lines draw a small box on the line, write 6 Ω beside it; on the middle vertical line draw a small box on the line, write 4 Ω beside it; on the right vertical line draw a small circle with an arrow inside pointing down, write 4 A beside it. Draw i rightward through 6 Ω.

### Verified solution
\[
(V_A-10)/6+V_A/4+4=0,
\]
\[
2V_A-20+3V_A+48=0\Rightarrow V_A=-5.6\ \mathrm V.
\]
\[
i=(10+5.6)/6=\boxed{2.6\ \mathrm A}.
\]
**Answer D.**

---

## Pages 34 and 41, problem 2 — Superposition with an unknown resistor

### Task
IS = 5 A, US = 5 V. When the voltage source acts alone, the upward current through R is 1 A. Find the upward current I with both sources acting. Options (a) −2 A; (b) −3 A; (c) 4 A.

### Drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Label the top line A and bottom line 0, with a dot at every junction.
- Left vertical line: a small circle with an arrow inside pointing up, write 5 A beside it. Middle vertical line: a small box on the line, write R beside it, current I upward.
- Right vertical line, upper half: a small box on the line, write 3 Ω beside it; lower half: a small circle on the line, + on the bottom side and − on the top side, write 5 V beside it.

### Verified solution
Open the current source for the voltage-source contribution:
\[
1=5/(R+3)\Rightarrow\boxed{R=2\ \Omega}.
\]
Short the voltage source for the current-source contribution:
\[
I_{R,\downarrow}=5\frac3{2+3}=3\ \mathrm A.
\]
Relative to the upward reference:
\[
\boxed{I=1-3=-2\ \mathrm A}.
\]
**Answer (a).**

---

## Page 35 — Affine response of a linear active network

### Task
For linear network NS, the output ammeter reads 1 A at US = 0 V and 2 A at US = 5 V. Find its reading at US = −5 V. Options (a) −2 A; (b) −1 A; (c) 0 A.

### Drawing
Draw a rectangle, about twice as wide as tall, write NS inside, and add two short port leads on each vertical side, one near the top and one near the bottom. Outside the left side, join its two leads with a rectangular loop; on the loop's outer vertical line draw a small circle on the line, + on the top side and − on the bottom side, write US beside it. Outside the right side, join its two leads with another rectangular loop. On its top line put a small circle labelled ammeter; on its right vertical line put a small box on the line, write R beside it. Retain the same current reference for every operating point; the reference text does not specify its direction.

### Verified solution
\[
i=kU_S+i_0,\quad i_0=1\ \mathrm A,\quad k=(2-1)/(5-0)=0.2\ \mathrm{A/V}.
\]
\[
i(-5)=0.2(-5)+1=\boxed{0\ \mathrm A}.
\]
**Answer (c).**

---

## Page 36 — Equivalent resistance with a dependent source

### Exact task
“Find equivalent R0.”

### Drawing
Draw a rectangle, about twice as wide as tall. Add a middle vertical line. Leave a gap in the right vertical line, write a and b at the upper and lower ends. Label the top-left corner x; put a dot at each junction.
- Top line between the middle junction and a: a small box on the line, write 4 Ω beside it. Draw test current i leftward, a→x, and mark u = Va−Vb.
- Left vertical line: a small box on the line, write 8 Ω beside it, i1 upward.
- Middle vertical line, upper half: a small box on the line, write 4 Ω beside it; lower half: a small diamond, + on the bottom side and − on the top side, write 2i1 beside it, i2 upward. The bottom line is an ideal wire to b.

### Verified solution
\[
V_x=-8i_1=-2i_1-4i_2,
\]
\[
8i_1=2i_1+4i_2\Rightarrow i_2=1.5i_1.
\]
\[
i+i_1+i_2=0\Rightarrow i=-2.5i_1.
\]
\[
u=4i-8i_1=4i+(8/2.5)i=7.2i.
\]
\[
\boxed{R_0=u/i=7.2\ \Omega}.
\]

---

## Pages 37–39 — Superposition with a dependent voltage source

### Exact task
“Use superposition theorem to find Us.” Page 38 asks for Us′, the 10 V source contribution: A 4 V; B −4 V; C 14 V; D −6 V.

### Drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Label the top-middle junction A, top-right B, and bottom line ground. Put a dot at every junction.
- Left vertical line: a small circle on the line, + on the top side and − on the bottom side, write 10 V beside it; top line, left half: a small box on the line, write 6 Ω beside it, I1 rightward.
- Middle vertical line: a small box on the line, write 4 Ω beside it; top line, right half: a small diamond, + on the left side and − on the right side, write 10I1 beside it.
- Right vertical line: a small circle with an arrow inside pointing up, write 4 A beside it. Mark Us = VB, + above and − at ground.

### Verified solution
10 V alone: open the independent current source, retain the dependent source.
\[
I_1'=10/(6+4)=1\ \mathrm A,\quad V_A'=4\ \mathrm V,
\]
\[
\boxed{U_s'=V_A'-10I_1'=4-10=-6\ \mathrm V}.
\]
**Page 38 answer D.**

4 A alone: short the independent voltage source.
\[
V_A''=4(6\parallel4)=4(24/10)=9.6\ \mathrm V,
\]
\[
I_1''=(0-9.6)/6=-1.6\ \mathrm A,
\]
\[
\boxed{U_s''=9.6-10(-1.6)=25.6\ \mathrm V}.
\]
\[
\boxed{U_s=-6+25.6=19.6\ \mathrm V}.
\]
Independent check:
\[
(V_A-10)/6+V_A/4=4\Rightarrow V_A=13.6\ \mathrm V,
\]
\[
I_1=-0.6\ \mathrm A,\quad U_s=13.6-10(-0.6)=19.6\ \mathrm V.
\]

---

## Page 40 — Reversing independent sources

### Task
Reversing iS1 and uS2, keeping uS3 unchanged, gives 0.5uab. Reversing iS1 and uS3, keeping uS2 unchanged, gives 0.3uab. Find the multiple of the original output when only iS1 is reversed.

### Drawing
Draw a rectangle, about twice as wide as tall, write NR inside. Add the source ports on its left, top, and bottom sides, and two open output leads on the right, a above b. Across the left port draw an outer rectangular loop; on its outer vertical line draw a small circle with an arrow inside pointing up, write iS1 beside it. Across the upper source port draw a rectangular loop whose outer horizontal line contains a small circle on the line, + on the left side and − on the right side, write uS2 beside it. Across the lower source port draw a rectangular loop whose outer horizontal line contains a small circle on the line, + on the right side and − on the left side, write uS3 beside it. Keep distinct port wires unjoined. Mark uab = Va−Vb, + at a and − at b.

### Verified solution
Let original source contributions be A, B, C and original output U:
\[
U=A+B+C,\quad -A-B+C=0.5U,\quad -A+B-C=0.3U.
\]
\[
-2A=0.8U\Rightarrow A=-0.4U,
\]
\[
C=(U+0.5U)/2=0.75U,\quad B=(U+0.3U)/2=0.65U.
\]
\[
\boxed{U_{\mathrm{new}}=-A+B+C=1.8U}.
\]

---

## Page 41, problem 1 — Proportionality in a source-free network

### Task
“N is a net without sources.” IS = 3 A gives U = 1 V. Find IS for U = −2 V. Options (a) unknown; (b) 6 A; (c) −6 A; (d) −3 A.

### Drawing
Draw a rectangle, about twice as wide as tall, write N inside, and add two short leads on each vertical side, one near the top and one near the bottom. Join the left lead pair by an outer rectangular loop; on its outer vertical line draw a small circle with an arrow inside pointing up, write IS beside it. Join the right lead pair by another outer rectangular loop; on its outer vertical line draw a small box on the line, write R beside it. Mark U across R, + above and − below.

### Verified solution under the intended linear-network assumption
\[
U=kI_S,\quad k=1/3\ \mathrm{V/A},\quad
\boxed{I_S=-2/(1/3)=-6\ \mathrm A}.
\]
**Answer (c), for a linear network.**

---

## Pages 42–43 — Thévenin equivalent

### Exact task
“Please find Thevenin equivalent circuit.”

### Drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Label the top-middle junction x, top-right a, and common bottom line b, marked ground. Put a dot at every junction.
- Left vertical line: a small circle with an arrow inside pointing up, write 3 A beside it; middle vertical line: a small box on the line, write 5 Ω beside it.
- Top line, right half: a small box on the line, write 2 Ω beside it.
- Right vertical line, upper half: a small box on the line, write 3 Ω beside it; lower half: a small circle on the line, + on the top side and − on the bottom side, write 10 V beside it. Define uoc = Va−Vb, + at a and − at b; draw i upward through 3 Ω.

### Verified solution
\[
(3+2)i+5(i+3)=10\Rightarrow10i+15=10\Rightarrow i=-0.5\ \mathrm A.
\]
\[
\boxed{U_{\mathrm{Th}}=10-3i=11.5\ \mathrm V}.
\]
Open the 3 A source and short the 10 V source:
\[
\boxed{R_{\mathrm{Th}}=3\parallel(2+5)=21/10=2.1\ \Omega}.
\]
Equivalent drawing: Draw a straight vertical line with open terminals a at the top and b at the bottom. On its upper half draw a small box on the line, write 2.1 Ω beside it; on its lower half draw a small circle on the line, + on the top side and − on the bottom side, write 11.5 V beside it.

---

## Pages 44–47 — Bridge circuit and load current

### Task
For Rx = 1.2 Ω and 5.2 Ω find I, directed a→b. Page 45 asks Uoc: A 10; B −10; C −2; D 2 V. Page 46 asks R0: A 4.8; B 10; C 2.4; D 5 Ω.

### Drawing
Draw a diamond, about twice as wide as tall. Put a dot at each corner: a at the top, L at the left, H at the right, b at the bottom.
- Upper-left side: a small box on the line, write 4 Ω beside it; upper-right side: a small box on the line, write 6 Ω beside it; lower-left side: a small box on the line, write 6 Ω beside it; lower-right side: a small box on the line, write 4 Ω beside it.
- Add a vertical line between a and b; at its centre draw a small box on the line, write Rx beside it, with I downward.
- Add a horizontal line between L and H; at its centre draw a small circle on the line, + on the left side and − on the right side, write 10 V beside it. At the crossing of the horizontal and vertical lines use a small wire hump and no dot: these two lines are not connected.

### Verified solution
Remove Rx and set VH = 0, VL = 10 V:
\[
V_a=10\frac6{4+6}=6\ \mathrm V,\quad V_b=10\frac4{6+4}=4\ \mathrm V.
\]
\[
\boxed{U_{oc}=V_a-V_b=2\ \mathrm V}.
\]
Short the voltage source:
\[
\boxed{R_0=(4\parallel6)+(6\parallel4)=2.4+2.4=4.8\ \Omega}.
\]
\[
I=2/(4.8+R_x),
\]
\[
\boxed{I(1.2\ \Omega)=1/3\ \mathrm A\approx0.3333\ \mathrm A},\quad
\boxed{I(5.2\ \Omega)=0.2\ \mathrm A}.
\]
**Page 45 answer D; page 46 answer A.** Equivalent drawing: Draw a rectangle, about twice as wide as tall. Label the top line a and bottom line b, with a dot on each. On the left vertical line, upper half, draw a small box on the line, write 4.8 Ω beside it; lower half, draw a small circle on the line, + on the top side and − on the bottom side, write 2 V beside it. On the right vertical line, at its centre, draw a small box on the line, write Rx beside it.

---

## Pages 48–49 — Load current and required load resistance

### Exact task
“(1) R = 10 Ω, i = ? (2) if i = 1 A, R = ?”

### Drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 3 internal vertical lines between the top and bottom lines, giving 5 parallel branches. Label the first internal top junction x, and the next top junction a; mark the bottom line ground. Put a dot at every junction.
- Left vertical line: a small circle on the line, + on the top side and − on the bottom side, write 6 V beside it. Top line, first section: a small box on the line, write 3 Ω beside it; second section: a small box on the line, write 8 Ω beside it; remaining top sections are ideal wires.
- First internal vertical line: a small box on the line, write 6 Ω beside it. Second internal vertical line: a small box on the line, write R beside it, i downward.
- Third internal vertical line: a small circle with an arrow inside pointing up, write 2 A beside it; right vertical line: a small box on the line, write 10 Ω beside it.

### Verified solution
Remove R:
\[
(V_x-6)/3+V_x/6+(V_x-V_a)/8=0,
\]
\[
(V_a-V_x)/8+V_a/10=2.
\]
\[
15V_x-3V_a=48,\qquad -5V_x+9V_a=80.
\]
\[
V_x=5.6\ \mathrm V,\quad \boxed{U_{oc}=V_a=12\ \mathrm V}.
\]
Short the voltage source and open the current source:
\[
\boxed{R_0=[(3\parallel6)+8]\parallel10=(2+8)\parallel10=5\ \Omega}.
\]
\[
i=12/(5+R).
\]
\[
\boxed{i(10\ \Omega)=12/15=0.8\ \mathrm A}.
\]
\[
1=12/(5+R)\Rightarrow\boxed{R=7\ \Omega}.
\]

---

## Pages 50–51 — Maximum load power

### Exact task
“When can we get maximum power, and how much is it?” Determine load R and its maximum power.

### Drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 3 internal vertical lines between the top and bottom lines, giving 5 parallel branches. Label the second vertical line's top x, third y, fourth a; mark the bottom line ground. Put a dot at every junction.
- First and second vertical lines, upper halves: a small box on the line, write 20 Ω beside it on each; lower halves: respectively a small circle on the line, + on the top side and − on the bottom side, write 15 V beside it and a small circle on the line, + on the top side and − on the bottom side, write 5 V beside it. Their tops share x by an ideal wire.
- Top line, x-to-y section and y-to-a section: a small box on the line, write 10 Ω beside it on each.
- Third vertical line: a small circle with an arrow inside pointing up, write 2 A beside it. Fourth vertical line, upper half: a small box on the line, write 5 Ω beside it; lower half: a small circle on the line, + on the top side and − on the bottom side, write 85 V beside it.
- Right vertical line: a small box on the line, write variable R beside it. Its top joins a by an ideal wire.

### Verified solution
The two left branches combine to
\[
R_L=20\parallel20=10\ \Omega,
\]
\[
U_L=\frac{15/20+5/20}{1/20+1/20}=10\ \mathrm V.
\]
Looking left from y:
\[
R_y=10+10=20\ \Omega,\quad U_y=10+2(20)=50\ \mathrm V.
\]
Including the next 10 Ω, the left network seen from a is 50 V in series with 30 Ω:
\[
(U_{oc}-50)/30+(U_{oc}-85)/5=0,
\]
\[
7U_{oc}-560=0\Rightarrow\boxed{U_{oc}=80\ \mathrm V}.
\]
\[
\boxed{R_0=30\parallel5=30/7\ \Omega}.
\]
\[
P_R=\frac{U_{oc}^2R}{(R_0+R)^2},\qquad
\frac{dP_R}{dR}=\frac{U_{oc}^2(R_0-R)}{(R_0+R)^3}.
\]
For positive resistive R, maximum occurs at
\[
\boxed{R=R_0=30/7\ \Omega\approx4.28571\ \Omega}.
\]
\[
\boxed{P_{\max}=\frac{80^2}{4(30/7)}=1120/3\ \mathrm W\approx373.333\ \mathrm W}.
\]
At maximum power, VR = 40 V and IR = 40/(30/7) = 28/3 A.

Equivalent drawing: Draw a rectangle, about twice as wide as tall. Label the top line a and bottom line ground, with a dot on each. On the left vertical line, upper half, draw a small box on the line, write 30/7 Ω beside it; lower half, draw a small circle on the line, + on the top side and − on the bottom side, write 80 V beside it. On the right vertical line, at its centre, draw a small box on the line, write R beside it.

---

## Page 52 — Changed load with a dependent current source

### Exact task
“When R = 8 Ω, I = 1 A. When I = 0.5 A, find R.”

### Drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Add a small rectangle above the top line between the middle and right vertical lines. Label its left end x, right end a, and the common bottom line ground. Put a dot at every junction.
- Left vertical line: a small circle with an arrow inside pointing down, write IS beside it; middle vertical line: a small box on the line, write 6 Ω beside it, I1 downward.
- Small rectangle, lower horizontal side, left half: a small box on the line, write 4 Ω beside it; right half: a small circle on the line, + on the right side and − on the left side, write US beside it. Upper horizontal side: a small diamond with an arrow inside pointing right, write 3I1 beside it.
- Right vertical line: a small box on the line, write R beside it, I downward.

### Verified solution
Open independent IS and short independent US; retain the dependent source. Apply test current it entering a with voltage ut. The only ground branch gives
\[
I_1=i_t,\qquad V_x=6i_t.
\]
KCL at x:
\[
I_1+3I_1+(V_x-u_t)/4=0.
\]
\[
u_t=V_x+16I_1=22i_t\Rightarrow\boxed{R_0=22\ \Omega}.
\]
From the initial operating point:
\[
\boxed{U_{oc}=1(22+8)=30\ \mathrm V}.
\]
\[
0.5=30/(22+R)\Rightarrow\boxed{R=38\ \Omega}.
\]
Equivalent drawing: Draw a rectangle, about twice as wide as tall. Label the top line a and bottom line ground, with a dot on each. On the left vertical line, upper half, draw a small box on the line, write 22 Ω beside it; lower half, draw a small circle on the line, + on the top side and − on the bottom side, write 30 V beside it. On the right vertical line, at its centre, draw a small box on the line, write R beside it.

---

## Page 53 — Thévenin equivalent and maximum power with a dependent source

### Exact task
“(1) Find the Thévenin equivalent circuit of the active two-terminal network with terminals a and b as the port. (2) Determine the value of R for which maximum power is delivered to it, and calculate this maximum power.” (10 marks.)

### Drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 2 internal vertical lines between the top and bottom lines, giving 4 parallel branches. Label the top-left corner L, first internal top junction x, second internal top junction a, and bottom line b, marked reference. Put a dot at every junction.
- Left vertical line: a small circle on the line, + on the top side and − on the bottom side, write 4 V beside it. Top line, first section: a small box on the line, write 8 Ω beside it, u1 = VL−Vx, + left and − right. Top line, second section: a small box on the line, write 5 Ω beside it; last section is ideal wire.
- First internal vertical line, upper half: a small box on the line, write 2 Ω beside it; lower half: a small diamond, + on the bottom side and − on the top side, write 0.25u1 beside it.
- Second internal vertical line: a small circle with an arrow inside pointing up, write 3 A beside it. Right vertical line: a small box on the line, write load R beside it, current downward.

### Verified solution: open-circuit voltage
Remove R. The 3 A source drives 3 A from a toward x through 5 Ω:
\[
V_a-V_x=3(5)=15.
\]
\[
V_L=4,\quad V_x=4-u_1,\quad V_d=-0.25u_1.
\]
KCL at x:
\[
-u_1/8+(4-u_1+0.25u_1)/2-3=0.
\]
\[
-u_1/8+(4-0.75u_1)/2-3=0
\Rightarrow -u_1-2=0.
\]
\[
\boxed{u_1=-2\ \mathrm V},\quad V_x=6\ \mathrm V,
\quad\boxed{U_{\mathrm{Th}}=V_a=6+15=21\ \mathrm V}.
\]

### Verified solution: Thévenin resistance
Short 4 V and open 3 A; retain the dependent source. Apply test current it entering a:
\[
u_1=-V_x,\quad V_d=-0.25u_1=0.25V_x.
\]
\[
i_t=V_x/8+(V_x-0.25V_x)/2
=V_x/8+3V_x/8=V_x/2.
\]
\[
V_x=2i_t,\quad u_t=V_x+5i_t=7i_t,
\quad\boxed{R_{\mathrm{Th}}=7\ \Omega}.
\]

### Verified solution: maximum power
\[
\boxed{R=R_{\mathrm{Th}}=7\ \Omega},
\qquad
\boxed{P_{\max}=21^2/[4(7)]=15.75\ \mathrm W}.
\]
\[
I_R=21/(7+7)=1.5\ \mathrm A,\quad V_R=10.5\ \mathrm V.
\]
Equivalent drawing: Draw a rectangle, about twice as wide as tall. Label the top line a and bottom line b, with a dot on each. On the left vertical line, upper half, draw a small box on the line, write 7 Ω beside it; lower half, draw a small circle on the line, + on the top side and − on the bottom side, write 21 V beside it. On the right vertical line, at its centre, draw a small box on the line, write R beside it.

---

## page 54 — Polar-to-rectangular conversion

**Task:** “Write the rectangular form.”
\[
A_1=10\angle150^\circ,\quad A_2=10\angle-180^\circ,\quad A_3=1\angle90^\circ.
\]

### Solution
\[
A_1=10\cos150^\circ+j10\sin150^\circ
=\boxed{-5\sqrt3+j5\approx-8.6603+j5}.
\]
\[
A_2=10\cos(-180^\circ)+j10\sin(-180^\circ)=\boxed{-10}.
\]
\[
A_3=\cos90^\circ+j\sin90^\circ=\boxed{j}.
\]

---

## page 55 — Multiple choice: \(1\angle-90^\circ\)

**Task:** Determine \(A_4=1\angle-90^\circ\).

| Choice | Value |
|---|---:|
| A | \(j\) |
| B | \(-j\) |
| C | \(1\) |
| D | \(-1\) |

\[
A_4=\cos(-90^\circ)+j\sin(-90^\circ)=\boxed{-j}.
\]
\[
\boxed{\text{B}}
\]

---

## pages 56 and 59 — Current phasors and their diagram

**Tasks:** Page 56: “Please write the phasor.” Page 59: draw the corresponding phasor diagram.
\[
i_1=3\cos\omega t,\qquad i_2=4\cos(\omega t-150^\circ),\qquad
 i_3=-5\cos(\omega t-60^\circ).
\]

### Solution
\[
\boxed{\dot I_{1m}=3\angle0^\circ=3\ \mathrm A}.
\]
\[
\boxed{\dot I_{2m}=4\angle-150^\circ=-2\sqrt3-j2\ \mathrm A}.
\]
\[
i_3=5\cos(\omega t-60^\circ+180^\circ)=5\cos(\omega t+120^\circ),
\]
\[
\boxed{\dot I_{3m}=5\angle120^\circ=-\frac52+j\frac{5\sqrt3}{2}\ \mathrm A}.
\]

### Phasor-drawing directions
Use \(1\) length unit per peak ampere. From a common origin \(O\), draw:

- \(\dot I_{1m}\): length \(3\), angle \(0^\circ\), endpoint \((3,0)\).
- \(\dot I_{2m}\): length \(4\), angle \(-150^\circ\), endpoint \((-2\sqrt3,-2)\).
- \(\dot I_{3m}\): length \(5\), angle \(120^\circ\), endpoint \((-5/2,5\sqrt3/2)\).

---

## page 57 — Multiple choice: sine-to-phasor conversion

**Task:** Find the peak phasor for
\[
i_4=6\sin(\omega t+30^\circ).
\]

| Choice | Phasor |
|---|---|
| A | \(6\angle60^\circ\ \mathrm A\) |
| B | \(4.24\angle-60^\circ\ \mathrm A\) |
| C | \(6\angle-60^\circ\ \mathrm A\) |
| D | \(6\angle30^\circ\ \mathrm A\) |

\[
i_4=6\cos(\omega t+30^\circ-90^\circ)=6\cos(\omega t-60^\circ).
\]
\[
\boxed{\dot I_{4m}=6\angle-60^\circ\ \mathrm A;\qquad \text{C}}.
\]

---

## page 58 — Phasor-to-sinusoid conversion

**Task:** Given
\[
\dot U_{1m}=3-j4\ \mathrm V,\qquad \dot U_{2m}=-3+j4\ \mathrm V,\qquad
\dot U_3=j4\ \mathrm V,
\]
write the sinusoidal functions; \(\omega\) is known.

### Solution
\[
|\dot U_{1m}|=\sqrt{3^2+(-4)^2}=5,\qquad
\phi_1=\operatorname{atan2}(-4,3)=-53.1301^\circ.
\]
\[
\boxed{u_1(t)=5\cos(\omega t-53.1301^\circ)\ \mathrm V}.
\]
\[
|\dot U_{2m}|=5,\qquad \phi_2=\operatorname{atan2}(4,-3)=126.8699^\circ.
\]
\[
\boxed{u_2(t)=5\cos(\omega t+126.8699^\circ)\ \mathrm V}.
\]
\[
\dot U_3=4\angle90^\circ\ \mathrm V\quad\text{(RMS)},
\]
\[
\boxed{u_3(t)=4\sqrt2\cos(\omega t+90^\circ)\ \mathrm V}.
\]

---

## page 60 — Sinusoidal KCL

**Task:** For the illustrated node, find \(i_3\), given
\[
i_1=10\cos(\omega t+30^\circ)\ \mathrm A,\qquad
 i_2=5\cos(\omega t-45^\circ)\ \mathrm A.
\]

### Current-arrow directions
Draw an upside-down Y. Put a dot at the meeting point. On the lower-left line draw \(i_2\) toward the dot, diagonally upward and rightward. On the upper vertical line draw \(i_1\) upward away from the dot. On the lower-right line draw \(i_3\) diagonally downward and rightward away from the dot.

### Solution
\[
i_2=i_1+i_3\quad\Longrightarrow\quad \dot I_{3m}=\dot I_{2m}-\dot I_{1m}.
\]
\[
\dot I_{3m}=5\angle-45^\circ-10\angle30^\circ
\]
\[
=\left(\frac5{\sqrt2}-5\sqrt3\right)-j\left(\frac5{\sqrt2}+5\right)
=-5.124720-j8.535534\ \mathrm A.
\]
\[
|\dot I_{3m}|=9.955807\ \mathrm A,\qquad \arg\dot I_{3m}=-120.980534^\circ.
\]
\[
\boxed{i_3(t)=9.95581\cos(\omega t-120.98053^\circ)\ \mathrm A}.
\]

---

## page 61 — Phasor construction for \(L\) in series with \(R\parallel C\)

**Task shown:** Construct the phasor diagram with \(\dot U_R\) as reference.

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Label the top-middle junction \(a\); put a dot at every junction. The bottom line is the common return.
- Left vertical line: a small circle on the line, + on the top side and − on the bottom side, write the source beside it.
- Top line, left half: a row of small bumps, write \(L\) beside it. Top line, right half: ideal wire.
- Middle vertical line: two short parallel lines across the line, write \(C\) beside them; right vertical line: a small box on the line, write \(R\) beside it.
- Draw \(I_L\) rightward through \(L\), and \(I_C,I_R\) downward through their respective branches. Mark \(U_L\) \(+\) left and \(-\) right, and \(U_C,U_R\) \(+\) top and \(-\) bottom.

### Solution
Let
\[
\dot U_R=\dot U_C=V\angle0^\circ,\qquad V>0.
\]
Then
\[
\dot I_R=\frac VR,\qquad \dot I_C=j\omega CV,
\]
\[
\boxed{\dot I_L=\dot I_R+\dot I_C=\frac VR+j\omega CV}.
\]
\[
\theta=\arg\dot I_L=\tan^{-1}(\omega CR),\qquad
|\dot I_L|=V\sqrt{\frac1{R^2}+\omega^2C^2}.
\]
\[
\dot U_L=j\omega L\dot I_L=-\omega^2LCV+j\frac{\omega LV}{R}.
\]
\[
\boxed{\dot U=\dot U_R+\dot U_L=V(1-\omega^2LC)+j\frac{\omega LV}{R}}.
\]

### Phasor-drawing directions
1. Draw \(\dot U_R=\dot U_C\) along \(+x\), length proportional to \(V\).
2. On the current scale, draw \(\dot I_R\) along \(+x\), length \(V/R\); beginning at its endpoint, draw \(\dot I_C\) vertically upward, length \(\omega CV\).
3. Draw \(\dot I_L\) from the current origin to the resulting tip, angle \(\theta\).
4. From the voltage tip \((V,0)\), draw \(\dot U_L\), length \(\omega L|\dot I_L|\), angle \(\theta+90^\circ\).
5. Draw \(\dot U\) from the voltage origin to the final voltage tip.

---

## page 62 — Phasor graph for \(R_1+L+(R_2\parallel C)\)

**Task:** “Draw the phasor graph.”

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Leave a gap in the left vertical line, write upper input and lower input at the two ends. Label the top-middle junction \(a\); put a dot at every junction.
- Top line, left half, at two spaced positions in left-to-right order: a small box on the line, write \(R_1\) beside it; a row of small bumps, write \(L\) beside it. Top line, right half: ideal wire.
- Middle vertical line: two short parallel lines across the line, write \(C\) beside them; right vertical line: a small box on the line, write \(R_2\) beside it.
- Draw \(I\) rightward through \(R_1,L\), and \(I_C,I_{R2}\) downward through their respective branches. Mark \(U_{R1},U_L\) \(+\) left and \(-\) right, \(U_2\) \(+\) at \(a\) and \(-\) at the lower return, and \(U_S\) \(+\) upper input and \(-\) lower input.

### Solution
Choose
\[
\dot U_2=V\angle0^\circ.
\]
Then
\[
\dot I_{R2}=\frac V{R_2},\qquad \dot I_C=j\omega CV,
\]
\[
\boxed{\dot I=\frac V{R_2}+j\omega CV},\qquad \theta=\tan^{-1}(\omega CR_2).
\]
\[
\dot U_{R1}=R_1\dot I,\qquad \dot U_L=j\omega L\dot I.
\]
\[
\boxed{\dot U_S=\dot U_2+\dot U_L+\dot U_{R1}}
\]
\[
\boxed{\dot U_S=V\left(1+\frac{R_1}{R_2}-\omega^2LC\right)
+jV\left(\omega CR_1+\frac{\omega L}{R_2}\right)}.
\]

### Phasor-drawing directions
- Draw \(\dot U_2\) along \(+x\).
- On the current scale, construct the right triangle with horizontal side \(V/R_2\), upward side \(\omega CV\), and resultant \(\dot I\) at angle \(\theta\).
- For the voltage polygon, draw successively:
  \[
  \dot U_2:\ 0^\circ,\ V;\qquad
  \dot U_L:\ \theta+90^\circ,\ \omega L|\dot I|;\qquad
  \dot U_{R1}:\ \theta,\ R_1|\dot I|.
  \]
- Draw \(\dot U_S\) from the initial tail to the final tip.
- Mark \(\dot U_L\perp\dot I\) and \(\dot U_{R1}\parallel\dot I\).

---

## page 63 — Equivalent complex impedance

**Task:** Find \(Z_{ab}\), where
\[
Z_1=10+j6.28,\quad Z_2=20-j31.9,\quad Z_3=15+j15.7\quad(\Omega).
\]

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Label the top-left corner \(c\) and the bottom line \(b\). Add a middle vertical line. Leave a gap in the right vertical line, write \(a\) and \(b\) at the upper and lower ends. On the top line, to the right of the middle vertical junction and before \(a\), draw a small box on the line, write \(Z_3\) beside it. On the left and middle vertical lines draw a small box on the line, write \(Z_1\) and \(Z_2\), respectively, beside it. Put a dot at each wire junction. The boxes represent impedances, not extra resistors.

### Solution
\[
Z_{ab}=Z_3+\frac{Z_1Z_2}{Z_1+Z_2}.
\]
\[
Z_1+Z_2=30-j25.62,
\]
\[
Z_1Z_2=(10+j6.28)(20-j31.9)=400.332-j193.4.
\]
\[
\frac{Z_1Z_2}{Z_1+Z_2}=\frac{400.332-j193.4}{30-j25.62}
=10.900179+j2.862086.
\]
\[
\boxed{Z_{ab}=25.900179+j18.562086\ \Omega}
\]
\[
\boxed{Z_{ab}=31.864875\angle35.628333^\circ\ \Omega}.
\]

---

## pages 64–65 — All currents in \((R_1\parallel C)+(R_2+L)\)

**Task:** Find all currents for
\[
R_1=1000\ \Omega,\quad R_2=10\ \Omega,\quad L=500\ \mathrm{mH},\quad C=10\ \mu\mathrm F,
\]
\[
U=100\ \mathrm V,\qquad \omega=314\ \mathrm{rad/s}.
\]

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Add a small rectangle above the left half of the top line, with its left junction \(a\) at the top-left corner and right junction \(b\) halfway along the top line. Put a dot at every junction.
- Left vertical line: a small circle on the line, + on the top side and − on the bottom side, write \(U=100\ \mathrm V\) beside it.
- Small rectangle, lower horizontal side: a small box on the line, write \(R_1=1000\ \Omega\) beside it; upper horizontal side: two short parallel lines across the line, write \(C=10\ \mu\mathrm F\) beside them.
- Top line, to the right of \(b\): a small box on the line, write \(R_2=10\ \Omega\) beside it; right vertical line: a row of small bumps, write \(L=500\ \mathrm{mH}\) beside it. Bottom line: ideal return wire.
- Draw \(I_1\) upward on the source's upper lead toward \(a\), \(I_2\) rightward through \(R_1\), and \(I_3\) rightward through \(C\). Mark \(I_1=I_2+I_3\); draw \(I_1\) rightward through \(R_2\) and downward through \(L\). Mark passive voltage polarities \(+\) where each indicated current enters and \(-\) where it leaves.

### Solution
Choose the RMS reference
\[
\dot U=100\angle0^\circ\ \mathrm V.
\]
\[
Z_C=\frac1{j\omega C}=-j\frac1{314(10\times10^{-6})}=-j318.471338\ \Omega.
\]
\[
Z_p=\frac{R_1Z_C}{R_1+Z_C}
=\frac{1000(-j318.471338)}{1000-j318.471338}
=92.084423-j289.145088\ \Omega.
\]
\[
Z_s=R_2+j\omega L=10+j157\ \Omega,
\]
\[
Z=Z_p+Z_s=102.084423-j132.145088
=166.983693\angle-52.313278^\circ\ \Omega.
\]
\[
\boxed{\dot I_1=\frac{100}{Z}=0.366110+j0.473918
=0.598861\angle52.313278^\circ\ \mathrm A}.
\]
\[
\dot U_p=\dot I_1Z_p=170.743976-j62.218415\ \mathrm V.
\]
\[
\boxed{\dot I_2=\frac{\dot U_p}{1000}=0.170744-j0.062218
=0.181727\angle-20.021536^\circ\ \mathrm A}.
\]
\[
\boxed{\dot I_3=\frac{\dot U_p}{-j318.471338}=0.195366+j0.536136
=0.570622\angle69.978464^\circ\ \mathrm A}.
\]
\[
\dot I_2+\dot I_3=0.366110+j0.473918=\dot I_1.
\]

### Instantaneous currents
\[
\boxed{i_1(t)=0.598861\sqrt2\cos(314t+52.313278^\circ)\ \mathrm A},
\]
\[
\boxed{i_2(t)=0.181727\sqrt2\cos(314t-20.021536^\circ)\ \mathrm A},
\]
\[
\boxed{i_3(t)=0.570622\sqrt2\cos(314t+69.978464^\circ)\ \mathrm A}.
\]

---

## pages 66–67 — Determine an unknown series impedance from voltage magnitudes

**Task:** Given
\[
Z_1=10\ \Omega,\quad U_1=20\ \mathrm V,\quad U_2=89.4\ \mathrm V,\quad U=100\ \mathrm V,
\]
find \(Z_2\). Determine whether both conjugate solutions are valid.

### Circuit-drawing directions
Draw a straight horizontal line with an open input terminal at each end. At one third of the length draw a small box on the line, write \(Z_1\) beside it; at two thirds draw a small box on the line, write \(Z_2\) beside it. These boxes represent impedances. Draw \(I\) rightward. Mark \(U_1,U_2\) \(+\) at each box's left terminal and \(-\) at its right terminal. Mark total \(U\) \(+\) at the left input and \(-\) at the right input.

### Solution
Choose
\[
\dot I=I\angle0^\circ.
\]
Since \(Z_1=10\ \Omega\),
\[
I=\frac{U_1}{Z_1}=\frac{20}{10}=2\ \mathrm A,\qquad \dot U_1=20.
\]
Write
\[
\dot U=x+jy,\qquad \dot U_2=x-20+jy.
\]
Then
\[
x^2+y^2=100^2,
\]
\[
(x-20)^2+y^2=89.4^2.
\]
Subtracting,
\[
40x-400=10000-7992.36,
\]
\[
x=60.191,\qquad y=\pm\sqrt{10000-60.191^2}=\pm79.856393.
\]
\[
\dot U_2=40.191\pm j79.856393\ \mathrm V,
\]
\[
\boxed{Z_2=\frac{\dot U_2}{2}=20.0955\pm j39.928197\ \Omega}.
\]
\[
\boxed{Z_2=44.7\angle(\pm63.284301^\circ)\ \Omega}.
\]
\[
\boxed{\arg\dot U=\pm52.993186^\circ}.
\]
With \(89.4\ \mathrm V\) interpreted as a rounded value:
\[
\boxed{Z_2\approx20+j40\ \Omega\quad\text{or}\quad20-j40\ \Omega}.
\]

### Phasor-drawing directions
Use \(\dot I\) and \(\dot U_1\) along \(+x\).

- Draw \(\dot U_1\) from \(O\) to \((20,0)\).
- Draw either \(\dot U_2\) from \((20,0)\) to \((60.191,+79.856393)\), or its reflected vector to \((60.191,-79.856393)\).
- Each \(\dot U_2\) has length \(89.4\).
- Draw \(\dot U\) from \(O\) to the chosen final tip; length \(100\), angle \(\pm52.993186^\circ\).

---

## pages 68–69 — Unity input power factor with equal branch currents

**Task:** Given
\[
I_1=I_2=10\ \mathrm A,\qquad U=100\ \mathrm V,
\]
with \(U\) and \(I\) in phase, find \(I,R,X_C,X_L\).

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Leave a gap in the left vertical line, write upper input and lower input at the two ends. Label the top-middle junction \(a\); put a dot at every junction.
- Top line, left half: a row of small bumps, write \(jX_L\) beside it. Top line, right half: ideal wire.
- Middle vertical line: two short parallel lines across the line, write \(-jX_C\) beside them; right vertical line: a small box on the line, write \(R\) beside it.
- Draw \(I\) rightward through \(jX_L\), \(I_1\) downward through \(-jX_C\), and \(I_2\) downward through \(R\). Mark \(U_1\) \(+\) left and \(-\) right across the inductor, \(U_2\) \(+\) at \(a\) and \(-\) at the return, and \(U\) \(+\) upper input and \(-\) lower input.

### Solution
Choose
\[
\dot I_2=10\angle0^\circ\ \mathrm A.
\]
Then
\[
\dot U_2=R\dot I_2=10R,
\]
\[
\dot I_1=\frac{\dot U_2}{-jX_C}=j\frac{10R}{X_C}.
\]
Thus
\[
|\dot I_1|=10\Longrightarrow \boxed{X_C=R},\qquad \dot I_1=j10.
\]
\[
\dot I=10+j10=10\sqrt2\angle45^\circ\ \mathrm A,
\]
\[
\boxed{I=10\sqrt2=14.142136\ \mathrm A}.
\]
Since \(U\) and \(I\) are in phase,
\[
\dot U=100\angle45^\circ\ \mathrm V,
\]
\[
Z=\frac{\dot U}{\dot I}=\frac{100}{10\sqrt2}=5\sqrt2\ \Omega.
\]
\[
Z=jX_L+\frac{R(-jX_C)}{R-jX_C}
=jX_L+\frac{R(-jR)}{R-jR}
\]
\[
=\frac R2+j\left(X_L-\frac R2\right).
\]
Equating real and imaginary parts:
\[
\frac R2=5\sqrt2,\qquad X_L-\frac R2=0.
\]
\[
\boxed{R=X_C=10\sqrt2=14.142136\ \Omega},
\]
\[
\boxed{X_L=5\sqrt2=7.071068\ \Omega}.
\]

### Phasor-drawing directions
- Current scale: draw \(I_2=10\) rightward and \(I_1=10\) upward; their resultant \(I\) has length \(10\sqrt2\), angle \(45^\circ\).
- Voltage scale:
  \[
  \dot U_2=100\sqrt2,\qquad \dot U_1=jX_L\dot I=-50\sqrt2+j50\sqrt2.
  \]
- Draw \(U_2\) from \(O\) to \((100\sqrt2,0)\).
- Beginning at that endpoint, draw \(U_1\), length \(100\), angle \(135^\circ\), ending at \((50\sqrt2,50\sqrt2)\).
- Draw \(U\) from \(O\) to this final tip: length \(100\), angle \(45^\circ\).

---

## page 70 — Nodal equations

**Task:** “Write the nodal equations.”

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 2 internal vertical lines between the top and bottom lines, giving 4 parallel branches. Label the top-left part \(1\), top-right part \(2\), and common bottom line ground. Put a dot at every junction. Admittances are represented by small boxes, not extra series components.
- Top line between the two internal vertical lines: a small box on the line, write \(Y_3\) beside it.
- Left vertical line, upper half: a small box on the line, write \(Y_1\) beside it; lower half: a small circle with an arrow inside pointing up, write \(\dot I_{S1}\) beside it.
- First internal vertical line: a small box on the line, write \(Y_2\) beside it.
- Second internal vertical line, upper half: a small box on the line, write \(Y_4\) beside it; lower half: a small circle on the line, + on the top side and − on the bottom side, write \(\dot U_{S4}\) beside it.
- Right vertical line, upper half: a small box on the line, write \(Y_5\) beside it; lower half: a small circle on the line, + on the top side and − on the bottom side, write \(\dot U_{S5}\) beside it.
- Define \(\dot U_1,\dot U_2\) relative to ground, \(+\) at their top nodes and \(-\) at ground.

### Solution
Node \(1\):
\[
Y_2\dot U_1+Y_3(\dot U_1-\dot U_2)=\dot I_{S1}.
\]
Node \(2\):
\[
Y_3(\dot U_2-\dot U_1)+Y_4(\dot U_2-\dot U_{S4})+Y_5(\dot U_2-\dot U_{S5})=0.
\]
\[
\boxed{\begin{aligned}
(Y_2+Y_3)\dot U_1-Y_3\dot U_2&=\dot I_{S1},\\
-Y_3\dot U_1+(Y_3+Y_4+Y_5)\dot U_2&=Y_4\dot U_{S4}+Y_5\dot U_{S5}.
\end{aligned}}
\]

\(Y_1\) does not enter these equations because its branch current is fixed by the ideal series current source.

---

## page 71, question 1 — Multiple choice: parallel capacitive branch currents

**Task:** Given
\[
\omega L<\frac1{\omega C_2},\qquad I_1=4\ \mathrm A,\quad I_2=3\ \mathrm A,
\]
find RMS input current \(I\).

**Choices:** (a) \(7\ \mathrm A\); (b) \(1\ \mathrm A\); (c) \(-1\ \mathrm A\).

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Put a dot on the top line and bottom line, with open input leads extending leftward from them. Mark the input \(+\) top and \(-\) bottom.
1. Left vertical line, at its centre: two short parallel lines across the line, write \(C_1\) beside them, current \(I_1\) downward.
2. Right vertical line, upper half: a row of small bumps, write \(L\) beside it; lower half: two short parallel lines across the line, write \(C_2\) beside them, current \(I_2\) downward.

Draw \(I\) rightward along the upper input lead into the upper junction.

### Solution
Choose \(\dot U=U\angle0^\circ\). Then
\[
Z_1=-j\frac1{\omega C_1},
\]
\[
Z_2=j\left(\omega L-\frac1{\omega C_2}\right)
=-j\left(\frac1{\omega C_2}-\omega L\right).
\]
Both branches are capacitive:
\[
\dot I_1=j4,\qquad \dot I_2=j3.
\]
\[
\dot I=\dot I_1+\dot I_2=j7.
\]
\[
\boxed{I=7\ \mathrm A;\qquad \text{(a)}}.
\]

**Phasor drawing:** \(U\) rightward; \(I_1,I_2,I\) upward, with lengths \(4,3,7\) on one current scale.

---

## page 71, question 4 — Multiple choice: unchanged ammeter reading after switching

**Task:** Moving switch \(S\) from A to B leaves the ammeter reading unchanged. Determine the relationship between \(L\) and \(C\).

\[
\begin{array}{ll}
\text{(a)}&1/(\omega C)=\omega L,\\
\text{(b)}&1/(\omega C)=2\omega L,\\
\text{(c)}&2/(\omega C)=\omega L.
\end{array}
\]

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Erase the left vertical line, leaving the source's upper and lower terminals at the top-left and bottom-left corners; the bottom line is the common return. On the top line, near the left end, draw a small circle labelled ideal ammeter; near the right end draw a row of small bumps, write \(L\) beside it. Put the switch common terminal at the top-right corner. Add an internal vertical line near the right side, with its upper end stopping just below the top line; label that end A. Leave the right vertical line's upper end just below the top-right corner, label it B; on its lower half draw two short parallel lines across the line, write \(C\) beside them. The A line joins the bottom return directly. For switch \(S\), draw a gap bridged by a slanted short line from the common terminal to A in the first position and to B in the second: A closed/B open initially, A open/B closed after moving. No \(t=0\) switching time is specified.

### Solution
Let
\[
X_L=\omega L>0,\qquad X_C=\frac1{\omega C}>0.
\]
At A:
\[
I_A=\frac U{X_L}.
\]
At B:
\[
I_B=\frac U{|X_L-X_C|}.
\]
\[
I_A=I_B\Longrightarrow |X_L-X_C|=X_L.
\]
\[
X_L-X_C=\pm X_L\Longrightarrow X_C=0\quad\text{or}\quad X_C=2X_L.
\]
For finite positive \(C,\omega\), \(X_C>0\):
\[
\boxed{\frac1{\omega C}=2\omega L;\qquad \text{(b)}}.
\]
\[
\dot I_A=-j\frac U{X_L},\qquad \dot I_B=+j\frac U{X_L}.
\]

**Phasor drawing:** \(U\) rightward; \(I_A\) downward and \(I_B\) upward with equal lengths.

---

## page 72 — Input voltmeter and ammeter readings

**Task:** Given
\[
R=\omega L=5\ \Omega,\qquad \frac1{\omega C_1}=10\ \Omega,
\]
\[
V_2=100\ \mathrm V,\qquad A_2=10\ \mathrm A,
\]
find \(V_1\) and \(A_1\).

### Circuit-drawing directions
Draw a rectangle, about twice as wide as tall. Label the top-left corner \(c\) and top-right corner \(b\). Add a horizontal lead leftward at \(c\), ending at open terminal \(a\). Put a dot at every junction.
- Input lead, left half: a small circle labelled \(A_1\); right half: two short parallel lines across the line, write \(C_1\) beside them.
- Top line, left half: two short parallel lines across the line, write \(C_2\) beside them; right half: a small circle labelled \(A_2\).
- Bottom line, left half: a small box on the line, write \(R\) beside it; right half: a row of small bumps, write \(L\) beside it. The two outer vertical lines are ideal wires, making the bottom path another \(c\)-to-\(b\) path.
- Above the rectangle add a separate horizontal path joining \(c,b\), with a small circle labelled \(V_2\). Below the rectangle add an outer path joining only \(a,b\), with a small circle labelled \(V_1\). At any wire crossing without a connection use a wire hump and no dot.
- Draw \(I\) rightward on the input lead, \(I_2\) rightward through \(C_2\), and \(I_R\) rightward through \(R,L\). Define \(\dot U_2=V_c-V_b\), \(\dot U=V_a-V_b\), and \(U_{C1}\) \(+\) toward \(a\), \(-\) toward \(c\).

Assume ideal meters.

### Solution
Choose
\[
\dot I_2=10\angle0^\circ\ \mathrm A.
\]
For capacitor \(C_2\),
\[
X_{C2}=\frac{U_2}{I_2}=\frac{100}{10}=10\ \Omega,
\]
\[
\dot U_2=(-j10)(10)=-j100=100\angle-90^\circ\ \mathrm V.
\]
\[
\dot I_R=\frac{\dot U_2}{R+j\omega L}=\frac{-j100}{5+j5}
=-10-j10=10\sqrt2\angle-135^\circ\ \mathrm A.
\]
\[
\dot I=\dot I_2+\dot I_R=10-10-j10=-j10\ \mathrm A.
\]
\[
\boxed{A_1=|\dot I|=10\ \mathrm A}.
\]
\[
\dot U_{C1}=(-j10)\dot I=(-j10)(-j10)=-100\ \mathrm V.
\]
\[
\dot U=\dot U_{C1}+\dot U_2=-100-j100\ \mathrm V.
\]
\[
\boxed{V_1=|\dot U|=100\sqrt2=141.421356\ \mathrm V}.
\]

### Phasor-drawing directions
- Current scale: draw \(I_2\) rightward, length \(10\). Beginning at its endpoint, draw \(I_R\), length \(10\sqrt2\), angle \(-135^\circ\), ending directly \(10\) units below the origin. Draw \(I\) downward, length \(10\).
- Voltage scale: draw \(U_{C1}\) leftward, length \(100\); beginning at its endpoint, draw \(U_2\) downward, length \(100\). Draw total \(U\) from the origin to \((-100,-100)\), length \(100\sqrt2\), angle \(-135^\circ\).

---

## Pages 73 and 77 — AC branch currents

### Exact task
Given U̇S = 100∠0° V, R1 = 50 Ω, R2 = 40 Ω, XL = 60 Ω, XC = 30 Ω:
- Page 73: “Find all the currents.”
- Page 77: “Please calculate I, I1, I2.”

### Circuit drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Label the top-middle junction A and bottom line 0; put a dot at every junction.
- Left vertical line: a small circle on the line, + on the top side and − on the bottom side, write the source value U̇S = 100∠0° V beside it.
- Top line, left half: a small box on the line, write R1 = 50 Ω beside it; right half: a small box on the line, write R2 = 40 Ω beside it.
- Middle vertical line: two short parallel lines across the line, write −j30 Ω beside them; right vertical line: a row of small bumps, write j60 Ω beside it.
- Draw supply current rightward through R1, capacitor current downward from A, and RL current rightward through R2 and downward through L. Use the original-page current labels in the table below.

### Independently verified solution
\[
Z_p=\frac{(-j30)(40+j60)}{40+j60-j30}
=\frac{1800-j1200}{40+j30}=14.4-j40.8\ \Omega.
\]
\[
Z=50+Z_p=64.4-j40.8=76.2365\angle-32.3559^\circ\ \Omega.
\]
\[
\dot I_S=\frac{100}{64.4-j40.8}=1.108052+j0.701996
=\boxed{1.311708\angle32.3559^\circ\ \mathrm A}.
\]
\[
\dot I_{RL}=\frac{-j30}{40+j30}\dot I_S
=-0.061941-j0.784584
=\boxed{0.787025\angle-94.5140^\circ\ \mathrm A}.
\]
\[
\dot I_C=\frac{40+j60}{40+j30}\dot I_S
=1.169993+j1.486579
=\boxed{1.891772\angle51.7959^\circ\ \mathrm A}.
\]
\[
\dot I_{RL}+\dot I_C=1.108052+j0.701996=\dot I_S.
\]

| Original page | Supply current | Capacitor current | RL current |
|---|---|---|---|
| 73 | İ1 = İS | İ3 = İC | İ2 = İRL |
| 77 | İ = İS | İ1 = İC | İ2 = İRL |

---

## Page 74 — R and XL from voltmeter readings

### Exact task
U1 = 81.65 V, U2 = 111.54 V, XC = 50 Ω, U = 100 V; R = ?, XL = ?.

### Circuit drawing
Draw a rectangle, about twice as wide as tall. Leave a gap in the left vertical line, write A and 0 at the upper and lower ends. Label the top-right corner B. On the top line draw two short parallel lines across the line, write XC = 50 Ω beside them; on the right vertical line, upper half, draw a small box on the line, write R beside it; lower half, draw a row of small bumps, write jXL beside it. The bottom line is an ideal return wire. Add an outer rectangular path above the top side joining A–B, with a small circle labelled V1 on its upper horizontal line. Add another outer rectangular path beside the right side joining B–0, with a small circle labelled V2 on its outer vertical line. Put a dot at each junction. Draw I entering A rightward toward the capacitor. Take U̇ = VA − V0.

### Independently verified solution
\[
I=\frac{U_1}{X_C}=\frac{81.65}{50}=1.633\ \mathrm A.
\]
\[
R^2+X_L^2=\left(\frac{111.54}{1.633}\right)^2,
\qquad R^2+(X_L-50)^2=\left(\frac{100}{1.633}\right)^2.
\]
\[
100X_L-2500=\frac{111.54^2-100^2}{1.633^2},
\qquad \boxed{X_L=34.1543\ \Omega}.
\]
\[
R=\sqrt{\left(\frac{111.54}{1.633}\right)^2-34.1543^2}
=\boxed{59.1514\ \Omega}.
\]

---

## Page 75 — Series RL load measured by ideal instruments

### Exact task
“If f = 50 Hz, the ideal effective voltage value is U = 50 V, and the ideal effective current value is I = 1 A, the value of wattmeter is P = 30 W. Please find R and L.”

### Circuit drawing
Draw a rectangle, about twice as wide as tall. Leave a gap in the left vertical line, write A and 0 at the upper and lower ends; mark U + at A and − at 0. On the top line, left half, draw a small circle labelled ammeter; right half, draw the wattmeter current coil. On the right vertical line, upper half, draw a small box on the line, write R beside it; lower half, draw a row of small bumps, write L beside it. Add a separate vertical meter branch across A–0 with a small circle labelled voltmeter. Add a separate vertical wattmeter voltage-coil branch between the load-side upper line and 0. Put a dot at every junction. Put the starred voltage terminal on the upper line and the starred current terminal on the supply side. Draw I rightward from A toward the load.

### Independently verified solution
\[
R=\frac P{I^2}=\frac{30}{1^2}=\boxed{30\ \Omega},
\qquad |Z|=\frac UI=\frac{50}{1}=50\ \Omega.
\]
\[
X_L=\sqrt{50^2-30^2}=40\ \Omega,
\qquad L=\frac{40}{2\pi(50)}=\boxed{0.127324\ \mathrm H}.
\]

---

## Page 76 — Two series RL sections

### Exact task
Given U = 220 V, I = 2 A, W1 = 400 W, W2 = 100 W, U2 = 64 V: “Find R1, XL1, R2, XL2.”

### Circuit drawing
Draw a rectangle, about twice as wide as tall. Leave a gap in the left vertical line, write A and 0 at the upper and lower ends. On the top line, left to right at three spaced positions, draw the W1 current coil, a small box on the line, write R1 beside it, and a row of small bumps, write jXL1 beside it; label the top-right corner B. On the right vertical line, top to bottom at three spaced positions, draw the W2 current coil, a small box on the line, write R2 beside it, and a row of small bumps, write jXL2 beside it. On the bottom line draw a small circle labelled ammeter. Add separate meter branches across A–0 for V1 and the W1 voltage coil, and across B–0 for V2 and the W2 voltage coil. Use a small circle for each voltmeter, labelled V1 or V2. Put a dot at every junction and a wire hump without a dot at unconnected crossings. Starred current-coil terminals face the supply; starred voltage-coil terminals connect to the upper nodes.

### Independently verified solution
\[
R_2=\frac{100}{2^2}=\boxed{25\ \Omega},
\qquad R_1+R_2=\frac{400}{2^2}=100\ \Omega,
\qquad \boxed{R_1=75\ \Omega}.
\]
\[
|Z_2|=\frac{64}{2}=32\ \Omega,
\qquad X_{L2}=\sqrt{32^2-25^2}=\sqrt{399}
=\boxed{19.97498\ \Omega}.
\]
\[
|Z_{\rm total}|=\frac{220}{2}=110\ \Omega,
\qquad X_{L1}+X_{L2}=\sqrt{110^2-100^2}=45.82576\ \Omega.
\]
\[
\boxed{X_{L1}=45.82576-19.97498=25.85077\ \Omega}.
\]

---

## Pages 78–79 — Initial capacitor current

### Exact task
“Find the initial value iC(0+).”

Page 79 choices: A 0.2 mA; B 0.25 mA; C −0.25 mA; D −0.2 mA.

### Circuit drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Label the top-middle junction A and bottom line 0, marked ground. Put a dot at every junction.
- Left vertical line: a small circle on the line, + on the top side and − on the bottom side, write 10 V beside it; top line, left half: a small box on the line, write 10 kΩ beside it. Top line, right half: ideal wire.
- Middle vertical line: two short parallel lines across the line, write the capacitor beside them, uC + above at A and − below at 0, iC downward.
- Right vertical line, upper half: a small box on the line, write 40 kΩ beside it; lower half: a gap bridged by a slanted short line, note S closed before t = 0, opens at t = 0.

### Independently verified solution
\[
u_C(0^-)=10\frac{40}{10+40}=8\ \mathrm V,
\qquad i_C(0^-)=0,
\qquad u_C(0^+)=8\ \mathrm V.
\]
\[
10^4i_C(0^+)+8=10,
\qquad \boxed{i_C(0^+)=0.2\ \mathrm{mA}}.
\]
\[
\boxed{\text{Page 79: A}}.
\]

---

## Pages 80–81 — Initial values in an RLC circuit

### Exact task
“When t < 0, the circuit is steady; t = 0 the switch is on. Find iL(0+), uC(0+), u1(0+), uL(0+) and iC(0+).”

### Circuit drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 2 internal vertical lines between the top and bottom lines, giving 4 parallel branches. Label the first internal top junction A, second internal top junction B, and bottom line 0, marked ground. Put a dot at every junction.
- Left vertical line: a small circle on the line, + on the top side and − on the bottom side, write 12 V beside it. Top line, first section: a small box on the line, write 4 Ω beside it; second section: a row of small bumps, write L beside it; last section: ideal wire.
- First internal vertical line, upper half: a gap bridged by a slanted short line, note S open before t = 0, closes at t = 0; lower half: a small box on the line, write 2 Ω beside it.
- Second internal vertical line: a small box on the line, write 6 Ω beside it; right vertical line: two short parallel lines across the line, write C beside them.
- Mark u1 + at the top of 2 Ω and − at 0; uC + at B and − at 0; uL + at A and − at B. Draw iL rightward A to B, i2 downward through 6 Ω, and iC downward from B into C.

### Independently verified solution
Before switching, L is a DC short and C a DC open:
\[
i_L(0^-)=\frac{12}{4+6}=1.2\ \mathrm A,
\qquad u_C(0^-)=6(1.2)=7.2\ \mathrm V.
\]
\[
\boxed{i_L(0^+)=1.2\ \mathrm A},
\qquad \boxed{u_C(0^+)=7.2\ \mathrm V}.
\]
\[
\frac{12-u_1(0^+)}4=\frac{u_1(0^+)}2+1.2,
\qquad 3u_1(0^+)=7.2,
\qquad \boxed{u_1(0^+)=2.4\ \mathrm V}.
\]
\[
\boxed{u_L(0^+)=2.4-7.2=-4.8\ \mathrm V}.
\]
\[
i_2(0^+)=\frac{7.2}{6}=1.2\ \mathrm A,
\qquad \boxed{i_C(0^+)=1.2-1.2=0\ \mathrm A}.
\]

---

## Pages 82–84 — Switched RC response; output location changes

### Exact tasks
- Pages 82–83: “Find uR(t),” across the left 2 Ω resistor.
- Page 84: Find uR(∞), across the right 1 Ω resistor.

Page 84 choices: A 0 V; B 0.5 V; C 1 V; D 2 V.

### Circuit drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 2 internal vertical lines between the top and bottom lines, giving 4 parallel branches. Label the first internal top junction A, second internal top junction B, and bottom line 0, marked ground. Put a dot at every junction.
- Left vertical line: a small circle with an arrow inside pointing up, write 1 A beside it; first internal vertical line: a small box on the line, write 2 Ω beside it. Their tops share A by an ideal wire.
- Top line, between A and B: a small box on the line, write 1 Ω beside it; between B and the right corner: a gap bridged by a slanted short line, note S open before t = 0, closes at t = 0.
- Second internal vertical line: two short parallel lines across the line, write C = 4 F beside them; right vertical line: a small box on the line, write right 1 Ω beside it.
- Mark uC + at B and − at 0. For pages 82–83, mark uR = VA, + above and − below the left 2 Ω. For page 84, mark uR + above and − below the right 1 Ω.

### Independently verified solution
\[
u_C(0^-)=1(2)=2\ \mathrm V,
\qquad u_C(0^+)=2\ \mathrm V.
\]
\[
\frac{V_A-2}{1}+\frac{V_A}{2}=1
\quad\Rightarrow\quad V_A(0^+)=2\ \mathrm V.
\]
\[
R_{\rm load}=2\parallel(1+1)=1\ \Omega,
\qquad V_A(\infty)=1\ \mathrm V.
\]
With the independent current source opened:
\[
R_{\rm seen}=1\parallel(1+2)=\frac34\ \Omega,
\qquad \tau=\frac34(4)=3\ \mathrm s.
\]
For pages 82–83:
\[
\boxed{u_R(t)=1+e^{-t/3}\ \mathrm V,\quad t\ge0}.
\]
For page 84:
\[
u_R(\infty)=V_A(\infty)\frac{1}{1+1}
=\boxed{0.5\ \mathrm V},
\qquad \boxed{\text{Answer B}}.
\]

---

## Pages 85–86 — Capacitor voltage and resistor current after closing

### Exact task
“When t < 0, the circuit is steady as fig. (a) shows. When t = 0, the switch closed. What is uC and i when t > 0?”

### Circuit drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 2 internal vertical lines between the top and bottom lines, giving 4 parallel branches. Label the first internal top junction A, second internal top junction B, top-right corner D, and bottom line 0, marked ground. Put a dot at every junction.
- Left vertical line: a small circle with an arrow inside pointing up, write 2 A beside it; first internal vertical line: a small box on the line, write 30 Ω beside it. Their tops share A by an ideal wire.
- Top line, between A and B: a gap bridged by a slanted short line, note S open before t = 0, closes at t = 0; between B and D: a small box on the line, write 60 Ω beside it, i rightward.
- Second internal vertical line: two short parallel lines across the line, write 0.5 F beside them, uC + at B and − at 0.
- Right vertical line: a small circle on the line, + on the top side and − on the bottom side, write 30 V beside it.

### Independently verified solution
\[
u_C(0^-)=30\ \mathrm V,
\qquad u_C(0^+)=30\ \mathrm V.
\]
\[
\frac{u_C(\infty)}{30}+\frac{u_C(\infty)-30}{60}=2,
\qquad 3u_C(\infty)-30=120,
\qquad u_C(\infty)=50\ \mathrm V.
\]
\[
R_{\rm seen}=30\parallel60=20\ \Omega,
\qquad \tau=20(0.5)=10\ \mathrm s.
\]
\[
\boxed{u_C(t)=50-20e^{-t/10}\ \mathrm V,\quad t\ge0}.
\]
\[
i(t)=\frac{u_C(t)-30}{60}
=\boxed{\frac13(1-e^{-t/10})\ \mathrm A,\quad t\ge0}.
\]

---

## Pages 87–88 — RL response with two voltage sources

### Exact task
“When t < 0, the circuit is steady. US1 = 38 V, US2 = 12 V, R1 = 20 Ω, R2 = 5 Ω, R3 = 6 Ω, L = 0.2 H. Find the current i (t ≥ 0).”

### Circuit drawing consistent with page 87 and the worked equations
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Label the top-middle junction A, bottom-left corner 0, marked ground, and bottom-right corner D. Put a dot at every junction.
- Left vertical line: a small circle on the line, + on the top side and − on the bottom side, write US1 = 38 V beside it. Top line, left half: a small box on the line, write R1 = 20 Ω beside it; right half: a small box on the line, write R3 = 6 Ω beside it.
- Right vertical line: a row of small bumps, write L = 0.2 H beside it, iL downward.
- Middle vertical line, upper half: a small box on the line, write R2 = 5 Ω beside it; lower half: a gap bridged by a slanted short line, note S open before t = 0, closes at t = 0.
- Bottom line between the middle junction and D: a small circle on the line, + on the right side and − on the left side, write US2 = 12 V beside it. The rest of the bottom line is an ideal wire to 0.

### Independently verified solution
\[
i_L(0^-)=\frac{38-12}{20+6}=1\ \mathrm A,
\qquad i_L(0^+)=1\ \mathrm A.
\]
With the R3–L branch removed:
\[
V_{\rm Th}=38\frac{5}{20+5}=7.6\ \mathrm V.
\]
\[
R_{\rm seen}=6+(20\parallel5)=6+4=10\ \Omega.
\]
\[
i_L(\infty)=\frac{7.6-12}{10}=-0.44\ \mathrm A,
\qquad \tau=\frac{0.2}{10}=0.02\ \mathrm s.
\]
\[
\boxed{i_L(t)=-0.44+1.44e^{-50t}\ \mathrm A,\quad t\ge0}.
\]

### Page 88 — reversed source polarity


\[
i_L(0^-)=\frac{38+12}{26}=\frac{25}{13}\ \mathrm A,
\qquad i_L(\infty)=\frac{7.6+12}{10}=1.96\ \mathrm A,
\]
\[
\boxed{i_L(t)=1.96-\frac{12}{325}e^{-50t}\ \mathrm A}.
\]

---

## Pages 89–90 — Natural RL response with a dependent source

### Exact task
“i(0−) = 10 A, L = (1/6) H. When t ≥ 0, find i.”

### Circuit drawing
Draw a rectangle, about twice as wide as tall. Use the two outer vertical lines and 1 internal vertical line between the top and bottom lines, giving 3 parallel branches. Label the top-left corner A, top-middle junction B, top-right corner D, and bottom line 0, marked ground. Put a dot at every junction.
- Left vertical line: a row of small bumps, write L = (1/6) H beside it, i downward.
- Top line, left half: a small box on the line, write 3 Ω beside it, u + at A and − at B; right half: a small box on the line, write 1 Ω beside it.
- Middle vertical line: a small box on the line, write 5 Ω beside it; right vertical line: a small diamond, + on the top side and − on the bottom side, write 2u beside it.

### Independently verified solution
Replace L on the left vertical line by a small circle on the line, + on the top side and − on the bottom side, write U0 = VA beside it. Draw I0 rightward on the top line through 3 Ω:
\[
u=3I_0,\qquad V_B=U_0-u.
\]
\[
\frac{V_B}{5}+(V_B-2u)=I_0,
\]
\[
\frac{U_0-u}{5}+U_0-3u=I_0,
\qquad 6U_0-16u=5I_0.
\]
\[
u=3I_0\ \Rightarrow\ 6U_0=53I_0,
\qquad R_{\rm seen}=\frac{U_0}{I_0}=\frac{53}{6}\ \Omega.
\]
\[
\tau=\frac{1/6}{53/6}=\frac1{53}\ \mathrm s,
\qquad i(0^+)=10\ \mathrm A,\qquad i(\infty)=0.
\]
\[
\boxed{i(t)=10e^{-53t}\ \mathrm A,\quad t\ge0}.
\]

---

## Page 91, Question 3 — Voltage-source/current-source equivalence

### Exact task
“Fig. 3.2 is the equivalent circuit of Fig. 3.1. The parameters are…”

- (a) IS = 2 A, R = 3 Ω.
- (b) IS = −2 A, R = 3 Ω.
- (c) IS = 18 A, R = 3 Ω.

### Circuit and independently verified solution
Original: Draw a straight vertical line with open terminals a at the top and b at the bottom. On its upper half draw a small circle on the line, + on the top side and − on the bottom side, write −6 V beside it; on its lower half draw a small box on the line, write 3 Ω beside it.
\[
U_{ab,\rm oc}=-6\ \mathrm V,\qquad R_N=3\ \Omega.
\]
For an upward Norton reference:
\[
I_{N,\uparrow}=\frac{-6}{3}=-2\ \mathrm A.
\]
The printed IS reference arrow points downward:
\[
I_S=-I_{N,\uparrow}=\boxed{2\ \mathrm A}.
\]
\[
\boxed{\text{Answer (a): }I_S=2\ \mathrm A,\ R=3\ \Omega}.
\]

**Equivalent drawing:** Draw a rectangle, about twice as wide as tall. Label the top line a and bottom line b, with a dot on each. On the left vertical line draw a small box on the line, write 3 Ω beside it; on the right vertical line draw a small circle with an arrow inside pointing down, write 2 A beside it.

---

## Page 91, Question 4 — Norton equivalent with a shunted ideal source

### Exact task
“In Fig. 1 US = 2 V, if we use Fig. 2 to describe it, the equivalent source will be…”

- (a) IS = 1 A, R = 2 Ω.
- (b) IS = 1 A, R = 1 Ω.
- (c) IS = 2 A, R = 1 Ω.

### Circuit and independently verified solution
Draw a rectangle, about twice as wide as tall. Add a middle vertical line. Leave a gap in the right vertical line, write A and B at the upper and lower ends. Label the top-left corner X. On the top line, between X and A, draw a small box on the line, write 1 Ω beside it. On the left vertical line draw a small circle on the line, + on the top side and − on the bottom side, write 2 V beside it; on the middle vertical line draw a small box on the line, write 1 Ω beside it. The bottom line is an ideal wire to B. Put a dot at every junction.
\[
U_{\rm oc}=2\ \mathrm V.
\]
With the ideal voltage source shorted:
\[
R_N=1+(1\parallel0)=1\ \Omega,
\qquad I_N=\frac21=2\ \mathrm A.
\]
\[
\boxed{\text{Answer (c): }I_S=2\ \mathrm A,\ R=1\ \Omega}.
\]

**Equivalent drawing:** Draw a rectangle, about twice as wide as tall. Label the top line A and bottom line B, with a dot on each. On the left vertical line draw a small box on the line, write 1 Ω beside it; on the right vertical line draw a small circle with an arrow inside pointing up, write 2 A beside it.

---

## Page 92 — Six equivalent-circuit problems

### Exact task
“Find all the equivalent circuit.”

### Equivalent-drawing convention
Take v = Va − Vb. For Thevenin drawings, draw a straight vertical line with open terminals a at the top and b at the bottom. On the upper half draw a small box on the line, write RTh beside it; on the lower half draw a small circle on the line, + on the top side and − on the bottom side, write ETh beside it. For positive ETh mark the source + above and − below; for negative ETh reverse its physical polarity. For Norton drawings, draw a rectangle, about twice as wide as tall. Label the top line a and bottom line b, with a dot on each. On the left vertical line draw a small box on the line, write RN beside it; on the right vertical line draw a small circle with an arrow inside pointing up, write IN beside it. Positive IN points up, b → a; for negative IN reverse the arrow to point down, a → b.


### (a) Ideal voltage source parallel with a current source
The 10 V source has + at a and − at b:
\[
v=10\ \mathrm V,
\qquad \boxed{E_{\rm Th}=10\ \mathrm V,\ R_{\rm Th}=0}.
\]
**Equivalent drawing:** Draw a straight vertical line with open terminals a at the top and b at the bottom. At its centre draw a small circle on the line, + on the top side and − on the bottom side, write 10 V beside it. No finite Norton equivalent.



---

## Page 92 — Six equivalent-circuit problems

### Exact task
“Find all the equivalent circuit.”

### Equivalent-drawing convention
Take v = Va − Vb. For Thevenin drawings, draw a straight vertical line with open terminals a at the top and b at the bottom. On the upper half draw a small box on the line, write RTh beside it; on the lower half draw a small circle on the line, + on the top side and − on the bottom side, write ETh beside it. For positive ETh mark the source + above and − below; for negative ETh reverse its physical polarity. For Norton drawings, draw a rectangle, about twice as wide as tall. Label the top line a and bottom line b, with a dot on each. On the left vertical line draw a small box on the line, write RN beside it; on the right vertical line draw a small circle with an arrow inside pointing up, write IN beside it. Positive IN points up, b → a; for negative IN reverse the arrow to point down, a → b.


### (b) Ideal voltage source series with a current source
The 5 A source arrow points from a toward b:
\[
\boxed{\text{Equivalent: ideal 5 A current source from a to b}}.
\]
\[
R_N=\infty,\qquad I_N=-5\ \mathrm A
\quad\text{(b → a reference)}.
\]
No finite Thevenin equivalent.



---

## Page 92 — Six equivalent-circuit problems

### Exact task
“Find all the equivalent circuit.”

### Equivalent-drawing convention
Take v = Va − Vb. For Thevenin drawings, draw a straight vertical line with open terminals a at the top and b at the bottom. On the upper half draw a small box on the line, write RTh beside it; on the lower half draw a small circle on the line, + on the top side and − on the bottom side, write ETh beside it. For positive ETh mark the source + above and − below; for negative ETh reverse its physical polarity. For Norton drawings, draw a rectangle, about twice as wide as tall. Label the top line a and bottom line b, with a dot on each. On the left vertical line draw a small box on the line, write RN beside it; on the right vertical line draw a small circle with an arrow inside pointing up, write IN beside it. Positive IN points up, b → a; for negative IN reverse the arrow to point down, a → b.


### (c) Two parallel branches
Draw a rectangle, about twice as wide as tall. Put open leads at the midpoint of the left and right vertical lines, labelled a and b. On the top line, left half, draw a small box on the line, write 2 Ω beside it; right half, draw a small circle with an arrow inside pointing right, write 2 A beside it. On the bottom line, left half, draw a small box on the line, write 4 Ω beside it; right half, draw a small circle on the line, + on the left side and − on the right side, write 4 V beside it. Put a dot at each lead junction.

At open circuit:
\[
2+\frac{v-4}{4}=0\ \Rightarrow\ v=-4\ \mathrm V.
\]
With sources suppressed:
\[
R_{\rm Th}=4\ \Omega,
\qquad \boxed{E_{\rm Th}=-4\ \mathrm V,\ R_{\rm Th}=4\ \Omega},
\qquad I_N=\frac{-4}{4}=-1\ \mathrm A.
\]
**Equivalent drawings:** Draw a straight vertical line with open terminals a at the top and b at the bottom. On its upper half draw a small box on the line, write 4 Ω beside it; on its lower half draw a small circle on the line, + on the bottom side and − on the top side, write 4 V beside it. Alternatively: Draw a rectangle, about twice as wide as tall. Label the top line a and bottom line b, with a dot on each. On the left vertical line draw a small box on the line, write 4 Ω beside it; on the right vertical line draw a small circle with an arrow inside pointing down, write 1 A beside it.



---

## Page 92 — Six equivalent-circuit problems

### Exact task
“Find all the equivalent circuit.”

### Equivalent-drawing convention
Take v = Va − Vb. For Thevenin drawings, draw a straight vertical line with open terminals a at the top and b at the bottom. On the upper half draw a small box on the line, write RTh beside it; on the lower half draw a small circle on the line, + on the top side and − on the bottom side, write ETh beside it. For positive ETh mark the source + above and − below; for negative ETh reverse its physical polarity. For Norton drawings, draw a rectangle, about twice as wide as tall. Label the top line a and bottom line b, with a dot on each. On the left vertical line draw a small box on the line, write RN beside it; on the right vertical line draw a small circle with an arrow inside pointing up, write IN beside it. Positive IN points up, b → a; for negative IN reverse the arrow to point down, a → b.


### (d) Voltage source shunting 2 Ω
Draw a rectangle, about twice as wide as tall. Add a horizontal line halfway down, making two rectangles stacked vertically. Label the top line a, middle line X, and bottom line b, with a dot at every junction. On the upper-left vertical segment draw a small circle on the line, + on the top side and − on the bottom side, write 5 V beside it; on the upper-right segment draw a small box on the line, write 2 Ω beside it. On the lower-left segment draw a small box on the line, write 5 Ω beside it; on the lower-right segment draw a small circle with an arrow inside pointing down, write 2 A beside it. The 5 V source fixes Va − VX = 5. Between X and b, 5 Ω is parallel with a 2 A source pointing X → b:
\[
\frac{V_X-V_b}{5}+2=0\ \Rightarrow\ V_X-V_b=-10\ \mathrm V.
\]
\[
E_{\rm Th}=5-10=-5\ \mathrm V,
\qquad R_{\rm Th}=(2\parallel0)+5=5\ \Omega.
\]
\[
\boxed{E_{\rm Th}=-5\ \mathrm V,\ R_{\rm Th}=5\ \Omega,\ I_N=-1\ \mathrm A}.
\]
**Equivalent drawings:** Draw a straight vertical line with open terminals a at the top and b at the bottom. On its upper half draw a small box on the line, write 5 Ω beside it; on its lower half draw a small circle on the line, + on the bottom side and − on the top side, write 5 V beside it. Alternatively: Draw a rectangle, about twice as wide as tall. Label the top line a and bottom line b, with a dot on each. On the left vertical line draw a small box on the line, write 5 Ω beside it; on the right vertical line draw a small circle with an arrow inside pointing down, write 1 A beside it.



---

## Page 92 — Six equivalent-circuit problems

### Exact task
“Find all the equivalent circuit.”

### Equivalent-drawing convention
Take v = Va − Vb. For Thevenin drawings, draw a straight vertical line with open terminals a at the top and b at the bottom. On the upper half draw a small box on the line, write RTh beside it; on the lower half draw a small circle on the line, + on the top side and − on the bottom side, write ETh beside it. For positive ETh mark the source + above and − below; for negative ETh reverse its physical polarity. For Norton drawings, draw a rectangle, about twice as wide as tall. Label the top line a and bottom line b, with a dot on each. On the left vertical line draw a small box on the line, write RN beside it; on the right vertical line draw a small circle with an arrow inside pointing up, write IN beside it. Positive IN points up, b → a; for negative IN reverse the arrow to point down, a → b.


### (e) Three resistors and three sources
Set Vb = 0. For the node-label layout, sketch a vertical guide, not a circuit wire. Mark T at its upper end, C at its centre, and D at its lower end, then erase the guide. On the bottom source line between D and b draw a small circle on the line, + on the right side and − on the left side, write 5 V beside it, with D on the left and b on the right. The bottom 5 V source has + at b:
\[
V_D=-5\ \mathrm V.
\]
At open circuit no current flows through the input 5 Ω, so Va = VT. At T:
\[
\frac{V_T-V_C}{10}=5\ \Rightarrow\ V_T-V_C=50\ \mathrm V.
\]
At C:
\[
\frac{V_C-V_T}{10}+5+10+\frac{V_C-V_D}{5}=0.
\]
\[
-5+5+10+\frac{V_C+5}{5}=0\ \Rightarrow\ V_C=-55\ \mathrm V.
\]
\[
V_T=-55+50=-5\ \mathrm V.
\]
With current sources opened and the voltage source shorted:
\[
R_{\rm Th}=5+10+5=20\ \Omega.
\]
\[
\boxed{E_{\rm Th}=-5\ \mathrm V,\ R_{\rm Th}=20\ \Omega,\ I_N=-0.25\ \mathrm A}.
\]
**Equivalent drawings:** Draw a straight vertical line with open terminals a at the top and b at the bottom. On its upper half draw a small box on the line, write 20 Ω beside it; on its lower half draw a small circle on the line, + on the bottom side and − on the top side, write 5 V beside it. Alternatively: Draw a rectangle, about twice as wide as tall. Label the top line a and bottom line b, with a dot on each. On the left vertical line draw a small box on the line, write 20 Ω beside it; on the right vertical line draw a small circle with an arrow inside pointing down, write 0.25 A beside it.



---

## Page 92 — Six equivalent-circuit problems

### Exact task
“Find all the equivalent circuit.”

### Equivalent-drawing convention
Take v = Va − Vb. For Thevenin drawings, draw a straight vertical line with open terminals a at the top and b at the bottom. On the upper half draw a small box on the line, write RTh beside it; on the lower half draw a small circle on the line, + on the top side and − on the bottom side, write ETh beside it. For positive ETh mark the source + above and − below; for negative ETh reverse its physical polarity. For Norton drawings, draw a rectangle, about twice as wide as tall. Label the top line a and bottom line b, with a dot on each. On the left vertical line draw a small box on the line, write RN beside it; on the right vertical line draw a small circle with an arrow inside pointing up, write IN beside it. Positive IN points up, b → a; for negative IN reverse the arrow to point down, a → b.


### (f) Current-source/resistor input section feeding two voltage-source branches
For the node-label layout, sketch a rectangle as a guide, not a circuit wire; put X at its upper-left corner and b at its lower-left corner, then erase the guide. Set Vb = 0. The branch-source upper nodes are +2 V and −4 V. At open a:
\[
\frac{V_a-V_X}{2}=5\ \Rightarrow\ V_a-V_X=10\ \mathrm V.
\]
The input section contributes zero net current at X:
\[
\frac{V_X-2}{2}+\frac{V_X+4}{2}=0,
\qquad V_X=-1\ \mathrm V,\qquad V_a=9\ \mathrm V.
\]
\[
R_{\rm Th}=2+(2\parallel2)=3\ \Omega.
\]
\[
\boxed{E_{\rm Th}=9\ \mathrm V,\ R_{\rm Th}=3\ \Omega,\ I_N=3\ \mathrm A}.
\]
**Equivalent drawings:** Draw a straight vertical line with open terminals a at the top and b at the bottom. On its upper half draw a small box on the line, write 3 Ω beside it; on its lower half draw a small circle on the line, + on the top side and − on the bottom side, write 9 V beside it. Alternatively: Draw a rectangle, about twice as wide as tall. Label the top line a and bottom line b, with a dot on each. On the left vertical line draw a small box on the line, write 3 Ω beside it; on the right vertical line draw a small circle with an arrow inside pointing up, write 3 A beside it.

---

## Page 93, Question 4 — Thevenin parameters from terminal characteristic

### Exact task
Determine the Thevenin parameters from the line joining (i, u) = (0, 8 V) and (2 A, 0).

Choices: (a) 8 V, 2 Ω; (b) 4 V, 4 Ω; (c) 8 V, 4 Ω.

### Independently verified solution
The pictured current arrow points out of the network at its positive terminal:
\[
u=U_{\rm oc}-R_0i.
\]
\[
U_{\rm oc}=8\ \mathrm V,
\qquad R_0=-\frac{0-8}{2-0}=4\ \Omega.
\]
\[
\boxed{\text{Answer (c): }U_{\rm oc}=8\ \mathrm V,\ R_0=4\ \Omega}.
\]

**Equivalent drawing:** Draw a straight vertical line with open terminals a at the top and b at the bottom. On its upper half draw a small box on the line, write 4 Ω beside it; on its lower half draw a small circle on the line, + on the top side and − on the bottom side, write 8 V beside it. Mark u + at a and − at b; draw output current i upward out of terminal a.

---

## Page 93, Question 5 — Determine the original current source

### Exact task
“Figure 2 is the equivalent circuit of the circuit shown in Figure 1. US = 8 V. … The value of the current source IS in Figure 1 should be…”

Choices: (a) 3 A; (b) 2 A; (c) 1 A.

### Circuit drawing
Draw a rectangle, about twice as wide as tall. Label the top-left corner X, top-right corner Y, and bottom line B. Add a middle vertical line near the right side. Leave a gap in the right vertical line, write A and B at the upper and lower ends. On the left vertical line draw a small circle with an arrow inside pointing up, write IS beside it; on the top line between X and Y draw a small box on the line, write 4 Ω beside it; on the middle vertical line draw a small box on the line, write 4 Ω beside it; on the top line between Y and open terminal A draw a small box on the line, write 1 Ω beside it. Put a dot at every junction.

### Independently verified solution
\[
I_{1\Omega}=0,
\qquad U_{\rm oc}=V_A-V_B=4I_S.
\]
\[
4I_S=8\ \Rightarrow\ \boxed{I_S=2\ \mathrm A},
\qquad \boxed{\text{Answer (b)}}.
\]
Opening the current source disconnects the left-hand 4 Ω branch:
\[
R_{\rm Th}=1+4=\boxed{5\ \Omega}.
\]

**Equivalent drawing:** Draw a straight vertical line with open terminals A at the top and B at the bottom. On its upper half draw a small box on the line, write 5 Ω beside it; on its lower half draw a small circle on the line, + on the top side and − on the bottom side, write 8 V beside it.
