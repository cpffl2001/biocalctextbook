(function () {
  const R = String.raw, CELL = BOOK.cell;
  BOOK.chapters.push({
    n: 4, id: "ch4", short: "Applications", title: "Derivative Applications",
    topics: "Critical points, increasing and decreasing, concavity and inflection points, global max and min, optimization, surge and logistic models",
    intro: "Where is a population growing fastest? When does a drug peak? What dose gives the biggest effect? Setting a derivative equal to zero answers all of these.",
    src: "Homework 6 (Derivative Applications), with the factoring review from Homework 2.",
    sections: [
      {
        id: "critical", t: "Critical points and where f rises or falls",
        html: R`
<div class="key"><h4>Critical points</h4>A <b>critical point</b> is an $x$ where $f'(x)=0$ (or $f'$ is undefined). These are the only places a smooth function can turn around.</div>
<div class="key"><h4>Sign chart steps</h4><ol><li>Find $f'(x)$.</li><li>Set $f'(x)=0$ and solve (factor!).</li><li>Draw a number line with the critical points.</li><li>Plug a test value from each piece into $f'$. Positive means increasing, negative means decreasing.</li></ol></div>
<details class="ex" open><summary><h4>Example 4.1</h4><span class="q">Find where $f(x)=-3x^3+81x+14$ is increasing and decreasing.</span></summary><div class="work">
$$f'(x)=-9x^2+81=0\;\Rightarrow\;x^2=9\;\Rightarrow\;x=\pm3$$
Test values: $f'(-4)=-63<0$, $\;f'(0)=81>0$, $\;f'(4)=-63<0$.<br>
Decreasing on $(-\infty,-3)$, increasing on $(-3,3)$, decreasing on $(3,\infty)$.</div></details>
<h3>First derivative test</h3>
<p>If $f'$ changes from $+$ to $-$, the graph goes up then down: a <b>local maximum</b>. From $-$ to $+$: a <b>local minimum</b>. No sign change: neither. In Example 4.1, $x=-3$ is a local min and $x=3$ is a local max.</p>
<details class="ex"><summary><h4>Example 4.2: Critical points from a table</h4><span class="q">The table gives values of $f'(x)$. Estimate and classify the critical points of $f$.
<div class="scroll"><table><tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr><tr><th>f′(x)</th><td>1</td><td>−1</td><td>−3</td><td>−4</td><td>−1</td><td>1</td><td>−1</td><td>−3</td><td>−4</td><td>−6</td><td>−8</td></tr></table></div></span></summary><div class="work">
Look for <b>sign changes</b> in $f'$. $+$ to $-$ between 0 and 1: local max near $x=0.5$. $-$ to $+$ between 4 and 5: local min near $x=4.5$. $+$ to $-$ between 5 and 6: local max near $x=5.5$.<br>
Answer: $(0.5,\text{MAX}),\;(4.5,\text{MIN}),\;(5.5,\text{MAX})$.<br>
If the table were $f(x)$ instead, look for where the values turn around instead of where they change sign.</div></details>`,
        probs: [
          { q: R`Find the critical points of $f(x)=x^3-12x+5$. Type the positive one.`, type: "num", a: 2, sol: R`$f'(x)=3x^2-12=3(x-2)(x+2)=0$, so $x=\pm2$.` },
          { q: R`For $f(x)=x^3-12x+5$, is $x=2$ a local max or a local min?`, type: "mc", choices: ["Local max", "Local min", "Neither"], a: 1, sol: R`$f'(0)=-12<0$ and $f'(3)=15>0$: down then up, a local min.` }
        ]
      },
      {
        id: "concavity", t: "Concavity and inflection points",
        html: R`
<p>The <b>second derivative</b> $f''$ is the derivative of $f'$. It tells us how the slope is changing, which we see as the bend of the graph.</p>
<div class="grid2">
<div class="key"><h4>Concavity</h4>$f''>0$: concave up $\cup$ (slopes increasing)<br>$f''<0$: concave down $\cap$ (slopes decreasing)</div>
<div class="key"><h4>Second derivative test</h4>At a critical point $c$:<br>$f''(c)>0$ ⇒ local <b>min</b> ($\cup$)<br>$f''(c)<0$ ⇒ local <b>max</b> ($\cap$)</div></div>
<div class="key"><h4>Inflection point</h4>Where $f''$ changes sign: the graph switches between $\cup$ and $\cap$. Find them by setting $f''(x)=0$.</div>
<details class="ex" open><summary><h4>Example 4.3</h4><span class="q">Find the inflection points of $f(x)=0.5x^4+2x^3-9x^2+14$.</span></summary><div class="work">
$$f'(x)=2x^3+6x^2-18x\qquad f''(x)=6x^2+12x-18$$
$$6x^2+12x-18=0\;\Rightarrow\;6(x^2+2x-3)=0\;\Rightarrow\;6(x+3)(x-1)=0$$
Inflection points at <span class="ans">$x=-3$ and $x=1$</span> ($f''$ changes sign at each).</div></details>
<details class="ex"><summary><h4>Example 4.4: Second derivative test</h4><span class="q">Use $f''$ to classify the critical points of $f(x)=-3x^3+81x+14$.</span></summary><div class="work">
$f''(x)=-18x$. $\;f''(-3)=54>0$: concave up, a <b>min</b>. $\;f''(3)=-54<0$: concave down, a <b>max</b>.</div></details>
<div data-widget="analyze"></div>`,
        probs: [
          { q: R`Find the inflection point of $f(x)=x^3-6x^2+4$.`, type: "num", a: 2, sol: R`$f''(x)=6x-12=0\Rightarrow x=2$. $f''$ changes from $-$ to $+$ there.` },
          { q: R`$f'(5)=0$ and $f''(5)=-3$. At $x=5$, $f$ has a…`, type: "mc", choices: ["Local max", "Local min", "Inflection point", "Not enough information"], a: 0, sol: "Flat and concave down: a peak, local max." }
        ]
      },
      {
        id: "global", t: "Global maximum and minimum",
        html: R`
<p>A <b>global</b> (absolute) max or min is the highest or lowest value on the whole domain, not just nearby.</p>
<div class="key"><h4>On a closed interval $[a,b]$</h4><ol><li>Find the critical points inside $(a,b)$.</li><li>Evaluate $f$ at each critical point <b>and at both endpoints</b>.</li><li>The biggest value is the global max, the smallest is the global min.</li></ol></div>
<details class="ex" open><summary><h4>Example 4.5</h4><span class="q">Find the global max and min of $f(t)=\dfrac{4t}{5+t^2}$ on $[0,8]$.</span></summary><div class="work">
Quotient rule: $f'(t)=\dfrac{4(5+t^2)-4t(2t)}{(5+t^2)^2}=\dfrac{20-4t^2}{(5+t^2)^2}$. Set the numerator to zero:
$$20-4t^2=0\Rightarrow t^2=5\Rightarrow t=\sqrt5\approx2.236$$ (only the positive one is in $[0,8]$).
$f(0)=0$, $\;f(\sqrt5)=\dfrac{4\sqrt5}{10}\approx0.894$, $\;f(8)=\dfrac{32}{69}\approx0.464$.<br>
Global max <span class="ans">$0.894$ at $t=\sqrt5$</span>, global min <span class="ans">$0$ at $t=0$</span>.</div></details>
<details class="ex"><summary><h4>Example 4.6: The whole real line</h4><span class="q">Find the global max and min of $g(x)=8x-x^2-9$ on $(-\infty,\infty)$.</span></summary><div class="work">
$g'(x)=8-2x=0\Rightarrow x=4$. $\;g''(x)=-2<0$ everywhere, so the graph is an upside-down parabola: $x=4$ is the global max, $g(4)=7$. It falls forever on both sides, so there is <b>no</b> global min.</div></details>`,
        probs: [
          { q: R`Find the global maximum value of $g(x)=8x-x^2-9$.`, type: "num", a: 7, sol: R`At $x=4$: $32-16-9=7$.` },
          { q: R`Find the global minimum value of $f(x)=x^2-4x+1$ on $[0,5]$.`, type: "num", a: -3, sol: R`$f'(x)=2x-4=0\Rightarrow x=2$. $f(0)=1$, $f(2)=-3$, $f(5)=6$. Min is $-3$.` }
        ]
      },
      {
        id: "optimize", t: "Optimization in biology",
        html: R`
<p>Optimization is the same recipe with a story: write the quantity as a function, take the derivative, set it to zero, and check it is a max or min.</p>
<details class="ex" open><summary><h4>Example 4.7: Best dose</h4><span class="q">For a positive constant $C$, a patient's temperature change $T$ from a dose $D$ of a drug is $T=\left(\dfrac C2-\dfrac D3\right)D^2$. What dose maximizes the temperature change? The <b>sensitivity</b> of the body to the drug is $\frac{dT}{dD}$. What dose maximizes sensitivity?</span></summary><div class="work">
Distribute first: $T=\dfrac{CD^2}{2}-\dfrac{D^3}{3}$.
$$\frac{dT}{dD}=CD-D^2=D(C-D)=0\;\Rightarrow\;D=0\text{ or }D=C$$
$\frac{d^2T}{dD^2}=C-2D$ is $-C<0$ at $D=C$, so <span class="ans">$D=C$</span> maximizes the temperature change.<br>
Sensitivity $S=CD-D^2$. Maximize it: $\frac{dS}{dD}=C-2D=0\Rightarrow$ <span class="ans">$D=\frac C2$</span>.</div></details>`,
        probs: [
          { q: R`If $C=10$ in the dose example, what dose maximizes sensitivity?`, type: "num", a: 5, sol: R`$D=\frac C2=5$.` }
        ]
      },
      {
        id: "surge", t: "Surge functions",
        html: R`
<p>A drug injected into muscle rises quickly in the blood, peaks, then slowly wears off. That shape is a <b>surge function</b>.</p>
<div class="key"><h4>Surge function</h4>$$y=a\,t\,e^{-bt}\qquad a,b>0$$
Its maximum is at $t=\dfrac1b$.</div>
<details class="ex" open><summary><h4>Why the peak is at $1/b$</h4><span class="q">Use the product rule on $y=ate^{-bt}$.</span></summary><div class="work">
$$y'=a e^{-bt}+at(-be^{-bt})=ae^{-bt}(1-bt)$$
$e^{-bt}$ is never zero, so $1-bt=0\Rightarrow t=\frac1b$. Before that $y'>0$, after it $y'<0$: a max.</div></details>
<div class="bio">${CELL}<div><h4>Drug concentration</h4>$C(t)=19te^{-0.05t}$ ng/ml, $t$ in minutes. Peak at $t=\frac1{0.05}=20$ minutes, with $C(20)=19(20)e^{-1}\approx139.79$ ng/ml. At 25 minutes it has dropped to $C(25)\approx136.09$ ng/ml.</div></div>`,
        probs: [
          { q: R`$g(t)=8te^{-8t}$ for $t>0$. At what $t$ is the global maximum?`, type: "num", a: 0.125, tol: 0.001, sol: R`Surge function with $b=8$: $t=\frac18=0.125$. There is no global min on $t>0$.` },
          { q: R`For $C(t)=19te^{-0.05t}$, what is the peak concentration (nearest whole number)?`, type: "num", a: 140, tol: 0.6, unit: "ng/ml", sol: R`$C(20)=380e^{-1}\approx139.79\approx140$ ng/ml` }
        ]
      },
      {
        id: "logistic", t: "Logistic growth",
        html: R`
${BOOK.fig("ecoli")}
<p>Real populations cannot grow exponentially forever. Food and space run out, and growth levels off at a <b>carrying capacity</b>. That S-shaped curve is <b>logistic growth</b>.</p>
<div class="key"><h4>Logistic model</h4>$$P(t)=\frac{L}{1+Ae^{-kt}}$$
$L$ = carrying capacity (where $P$ levels off). $\;P(0)=\dfrac{L}{1+A}$.<br>
Fastest growth happens at the <b>inflection point</b>, when $P=\dfrac L2$.</div>
<details class="ex" open><summary><h4>Example 4.8: US population</h4><span class="q">With $t$ in years since 1790 and $P$ in millions, $P(t)=\dfrac{194}{1+48e^{-0.0350909t}}$ models the US population from 1790 to 1930. What is the carrying capacity? What is the population when it grows fastest, and when is that?</span></summary><div class="work">
Carrying capacity $L=194$ million. Fastest growth at $\frac{194}{2}=97$ million. Solve:
$$97=\frac{194}{1+48e^{-0.0350909t}}\Rightarrow1+48e^{-0.0350909t}=2\Rightarrow e^{-0.0350909t}=\frac1{48}$$
$$t=\frac{\ln(1/48)}{-0.0350909}\approx110.3\qquad1790+110.3\approx\text{ the year }1900$$</div></details>
<details class="ex"><summary><h4>Example 4.9: A rumor</h4><span class="q">$N(t)=\dfrac{400}{1+49e^{-0.65t}}$ people have heard a rumor after $t$ days. How many started it? How many after 5 days? What does $N$ approach?</span></summary><div class="work">
$N(0)=\dfrac{400}{50}=8$ people. $\;N(5)\approx138$ people. As $t\to\infty$, $e^{-0.65t}\to0$, so $N\to400$: the most people the rumor can reach.</div></details>
<div data-widget="models"></div>`,
        probs: [
          { q: R`$P(t)=\dfrac{1200}{1+7e^{-0.75t}}$. What is the initial population?`, type: "num", a: 150, sol: R`$P(0)=\dfrac{1200}{8}=150$` },
          { q: R`For the same model, when does the population reach 900?`, type: "num", a: 4.06, tol: 0.03, sol: R`$1+7e^{-0.75t}=\frac{1200}{900}\Rightarrow e^{-0.75t}=\dfrac{1/3}{7}\Rightarrow t=\dfrac{\ln(1/21)}{-0.75}\approx4.06$` },
          { q: R`For the same model, at what population is it growing fastest?`, type: "num", a: 600, sol: R`Half the carrying capacity: $\frac{1200}{2}=600$.` }
        ]
      }
    ]
  });
})();
