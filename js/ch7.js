(function () {
  const R = String.raw, CELL = BOOK.cell;
  BOOK.chapters.push({
    n: 7, id: "ch7", short: "Integration", title: "Integration and Applications",
    topics: "The definite integral, the Fundamental Theorem of Calculus, units, net change, mass from density, Riemann sums vs. exact answers",
    intro: "The Fundamental Theorem of Calculus connects the two halves of the course. The exact area under a rate curve, the total change, comes straight from an antiderivative.",
    src: "Lecture Notes 9 (FTC Part 1), Groupwork 8 and 10, and Homework 9 and 10.",
    sections: [
      {
        id: "definite", t: "The definite integral",
        html: R`
<p>Make the rectangles of Chapter 5 thinner and thinner. Left and right sums squeeze together onto one number: the exact area. That number is the <b>definite integral</b>.</p>
<div class="key"><h4>Definite integral</h4>$$\int_a^b f(t)\,dt=\lim_{n\to\infty}\sum_{i=1}^{n}f(t_i)\,\Delta t\qquad\Delta t=\frac{b-a}{n}$$
$a$ and $b$ are the limits of integration, $f$ is the integrand, $dt$ is the "width" (it comes from $\Delta t$).</div>
<ul><li>If $f\ge0$, the integral is the area under the graph.</li><li>Area <b>below</b> the axis counts as <b>negative</b>, so the integral gives the <b>net</b> (signed) area.</li><li>Units: (units of $f$) × (units of $t$). Liters per minute × minutes = liters.</li></ul>
<details class="ex" open><summary><h4>Example 7.1: Units</h4><span class="q">Oil leaks from a tanker at $r=f(t)$ liters per minute. Write the total oil that leaks out in the first hour, with units.</span></summary><div class="work">
$t$ is in minutes, so the first hour is $t=0$ to $t=60$:
$$\int_0^{60}f(t)\,dt\quad\text{(liters/minute)}\times\text{(minutes)}=\text{liters}$$</div></details>`,
        probs: [
          { q: R`$r(x)$ is the rate of change of the volume of a live band in decibels per meter, and $x$ is the distance from the stage in meters. What are the units of $\int_0^{100}r(x)\,dx$?`, type: "mc", choices: ["decibels per meter", "decibels", "meters", "decibels × meters"], a: 1, sol: "(decibels/meter) × meters = decibels: the total change in volume." }
        ]
      },
      {
        id: "ftc", t: "The Fundamental Theorem of Calculus",
        html: R`
<div class="key"><h4>Fundamental Theorem of Calculus (FTC)</h4>If $F$ is any antiderivative of $f$ (so $F'=f$), then
$$\int_a^b f(x)\,dx=F(x)\Big|_a^b=F(b)-F(a)$$
No $+C$ needed: it would cancel in the subtraction.</div>
<div data-widget="ftc"></div>
<details class="ex" open><summary><h4>Example 7.2: From lecture</h4><span class="q">Evaluate $\int_1^3 1\,dx$ and $\int_1^3 2x\,dx$.</span></summary><div class="work">
$$\int_1^31\,dx=x\Big|_1^3=3-1=2\qquad\int_1^32x\,dx=x^2\Big|_1^3=9-1=8$$</div></details>
<details class="ex"><summary><h4>Example 7.3: Your turn from lecture</h4><span class="q">Evaluate $\int_0^26x^2\,dx$, $\;\int_0^2t^3\,dt$, $\;\int_1^2(8x+5)\,dx$, $\;\int_0^18e^{2t}\,dt$.</span></summary><div class="work">
$$\int_0^26x^2\,dx=2x^3\Big|_0^2=16\qquad\int_0^2t^3\,dt=\frac{t^4}{4}\Big|_0^2=4$$
$$\int_1^2(8x+5)\,dx=(4x^2+5x)\Big|_1^2=26-9=17$$
$$\int_0^18e^{2t}\,dt=4e^{2t}\Big|_0^1=4e^2-4\approx25.56$$</div></details>
<details class="ex"><summary><h4>Example 7.4: Rewrite first</h4><span class="q">Evaluate $\int_0^{16}\sqrt t\,dt$, $\;\int_4^9\frac1{\sqrt z}\,dz$, $\;\int_{27}^{125}\sqrt[3]x\,dx$.</span></summary><div class="work">
$$\int_0^{16}t^{1/2}dt=\frac23t^{3/2}\Big|_0^{16}=\frac23(64)=\frac{128}{3}\approx42.667$$
$$\int_4^9z^{-1/2}dz=2\sqrt z\Big|_4^9=6-4=2\qquad\int_{27}^{125}x^{1/3}dx=\frac34x^{4/3}\Big|_{27}^{125}=468.75-60.75=408$$</div></details>`,
        probs: [
          { q: R`Evaluate $\int_{-2}^{3}3e^x\,dx$.`, type: "num", a: 3 * Math.exp(3) - 3 * Math.exp(-2), tol: 0.01, sol: R`$3e^x\Big|_{-2}^3=3e^3-3e^{-2}\approx59.851$` },
          { q: R`Evaluate $\int_1^4\frac1x\,dx$.`, type: "num", a: Math.log(4), tol: 0.001, sol: R`$\ln x\Big|_1^4=\ln4-\ln1=\ln4\approx1.3863$` },
          { q: R`Evaluate $\int_1^7\frac1{x^2}\,dx$.`, type: "num", a: 6 / 7, tol: 0.001, sol: R`$-x^{-1}\Big|_1^7=-\frac17+1=\frac67\approx0.8571$` },
          { q: R`Evaluate $\int_3^9(x+1)^2\,dx$.`, type: "num", a: 312, hint: "Square it out first: $(x+1)^2=x^2+2x+1$.", sol: R`$\left(\frac{x^3}{3}+x^2+x\right)\Big|_3^9=333-21=312$` },
          { q: R`Evaluate $\int_0^328x^6\,dx$.`, type: "num", a: 8748, sol: R`$4x^7\Big|_0^3=4(2187)=8748$` },
          { q: R`Evaluate $\int_2^{17}3\sqrt x\,dx$.`, type: "num", a: 2 * 17 ** 1.5 - 2 * 2 ** 1.5, tol: 0.01, sol: R`$2x^{3/2}\Big|_2^{17}\approx134.53$` }
        ]
      },
      {
        id: "compare", t: "Riemann sums vs. the exact answer",
        html: R`
<div class="bio">${CELL}<div><h4>Groupwork 8: Bacteria on raw chicken</h4>At room temperature, bacteria grow on raw chicken at $f(x)=12x^2+1$ thousand per hour, $x$ hours after it is left out. With samples every half hour, the left sum is 23 and the right sum is 47 thousand; their average is 35. Every 10 minutes, the average is about 34.11. The FTC gives the exact answer:
$$\int_0^2(12x^2+1)\,dx=(4x^3+x)\Big|_0^2=34\text{ thousand bacteria}$$</div></div>
${BOOK.fig("telomere")}
<div class="bio">${CELL}<div><h4>Groupwork 10: Telomeres and aging</h4>Telomeres shorten at $R(t)=20e^{-0.3t}-\dfrac3{t^2}+\dfrac{t^2}{4}+5\sqrt t$ base pairs per year, with $t$ the decade of life. Right-endpoint sum, $n=6$ on $[1,7]$: about 130.95, or 1,310 base pairs after multiplying by 10 years per decade. Exact, with
$$F(t)=-\frac{20}{0.3}e^{-0.3t}+\frac3t+\frac{t^3}{12}+\frac{10}{3}t^{3/2}$$
$F(7)-F(1)\approx82.581-(-42.972)=125.553$, about 1,256 base pairs. The right sum overestimates because $R$ is increasing on $[1,7]$.</div></div>`,
        probs: [
          { q: R`Find the exact number of new bacteria on the chicken in the first hour: $\int_0^1(12x^2+1)\,dx$.`, type: "num", a: 5, unit: "thousand", sol: R`$(4x^3+x)\Big|_0^1=5$ thousand` }
        ]
      },
      {
        id: "apps", t: "Applications: net change, mass and displacement",
        html: R`
<div class="key"><h4>Total change theorem</h4>$$\int_a^bF'(t)\,dt=F(b)-F(a)$$ The integral of a rate of change is the total change.</div>
<details class="ex" open><summary><h4>Example 7.5: Cattle</h4><span class="q">A population of cattle grows at $100+90t$ per year. By how much does it grow between the 7th and 9th years?</span></summary><div class="work">
$$\int_7^9(100+90t)\,dt=(100t+45t^2)\Big|_7^9=(900+3645)-(700+2205)=1640\text{ cattle}$$</div></details>
<details class="ex"><summary><h4>Example 7.6: Mass from density</h4><span class="q">A strip of mineral deposit 6 cm long has density $s(x)=0.07x(6-x)$ g/cm. Find its total mass.</span></summary><div class="work">
Distribute first: $0.42x-0.07x^2$.
$$\int_0^6(0.42x-0.07x^2)\,dx=\left(0.21x^2-\frac{0.07x^3}{3}\right)\Big|_0^6=7.56-5.04=2.52\text{ g}$$
(g/cm) × cm = grams.</div></details>
<details class="ex"><summary><h4>Example 7.7: Mass of a rod</h4><span class="q">A 9 m rod has density $\rho(x)=4+15\sqrt x$ kg/m. Find its mass.</span></summary><div class="work">
$$\int_0^9(4+15x^{1/2})\,dx=\left(4x+10x^{3/2}\right)\Big|_0^9=36+270=306\text{ kg}$$</div></details>
<details class="ex"><summary><h4>Example 7.8: Displacement</h4><span class="q">A particle moves with velocity $v(t)=t^2-3t+2$. Find its displacement (net distance) on $[-3,5]$.</span></summary><div class="work">
$$\int_{-3}^5(t^2-3t+2)\,dt=\left(\frac{t^3}{3}-\frac{3t^2}{2}+2t\right)\Big|_{-3}^5=\frac{85}{6}-\left(-\frac{57}{2}\right)=\frac{128}{3}\approx42.66667$$</div></details>`,
        probs: [
          { q: R`A population grows at $100+90t$ per year. How much does it grow during the first 2 years?`, type: "num", a: 380, sol: R`$(100t+45t^2)\Big|_0^2=200+180=380$` },
          { q: R`A rod of length 4 m has density $\rho(x)=2+3x$ kg/m. Find its mass.`, type: "num", a: 32, unit: "kg", sol: R`$(2x+1.5x^2)\Big|_0^4=8+24=32$ kg` }
        ]
      }
    ]
  });
})();
