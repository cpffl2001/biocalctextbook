(function () {
  const R = String.raw, CELL = BOOK.cell;
  BOOK.chapters.push({
    n: 3, id: "ch3", short: "Derivatives", title: "Derivatives",
    topics: "The derivative function, notation and units, graphs of f and f', tangent line approximation, shortcut rules, product, quotient and chain rules",
    intro: "The derivative is a function that gives the slope, the instantaneous rate of change, at every input. This chapter builds it from the limit, then gives you the shortcut rules that make it fast.",
    src: "Lecture Notes 3 and 4, Groupwork 4, and Homework 3, 4 and 5.",
    sections: [
      {
        id: "function", t: "The derivative function",
        html: R`
<p>In Chapter 2 we found the slope at <b>one</b> point. If we leave $x$ as a letter, the same limit gives a formula for the slope at <b>any</b> point.</p>
<div class="grid2">
<div class="key"><h4>At one point (a number)</h4>$$m=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$$</div>
<div class="key"><h4>At any point (a function)</h4>$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$$</div></div>
<details class="ex" open><summary><h4>Example 3.1: Height of a ball</h4><span class="q">A ball's height is $y=-16x^2+20x+7$ feet. Find $f'(x)$ for any $x$, then test it at $x=0.1$ seconds.</span></summary><div class="work">
$$f'(x)=\lim_{h\to0}\frac{[-16(x+h)^2+20(x+h)+7]-[-16x^2+20x+7]}{h}$$
$$=\lim_{h\to0}\frac{-16x^2-32xh-16h^2+20x+20h+7+16x^2-20x-7}{h}=\lim_{h\to0}\frac{h(-32x-16h+20)}{h}=-32x+20$$
$f'(0.1)=-32(0.1)+20=$ <span class="ans">16.8 ft/sec</span>, the same answer as working at the single point.</div></details>
<h3>Notation and units</h3>
<div class="grid2"><div class="key"><h4>Prime notation</h4>$$y',\quad f'(x),\quad f'$$</div><div class="key"><h4>Leibniz notation</h4>$$\frac{dy}{dx},\quad\frac{df}{dx},\quad\frac{d}{dx}(y)$$</div></div>
<p>Leibniz notation shows the units: $\frac{dC}{dW}$ is (units of $C$) per (unit of $W$). If the cost $C$ of a steak in dollars depends on its weight $W$ in pounds, $\frac{dC}{dW}$ is in dollars per pound. If $N$ gallons of gas are left after driving $D$ miles, $\frac{dN}{dD}$ is in gallons per mile, and it is negative.</p>
<div class="tip">$f(a)$ is a <b>value</b> (a $y$). $f'(a)$ is a <b>slope</b> (a rate). Always say which with units: "at 3 minutes there are 12.8 mg" vs "at 3 minutes the amount drops 2.86 mg per minute."</div>`,
        probs: [
          { q: R`Use the limit definition to find $f'(x)$ for $f(x)=9x-x^2$.`, type: "expr", v: "x", a: "9-2x", sol: R`$\dfrac{9(x+h)-(x+h)^2-9x+x^2}{h}=\dfrac{9h-2xh-h^2}{h}=9-2x-h\to9-2x$. So $f'(0)=9$, $f'(1)=7$, $f'(2)=5$.` },
          { q: R`$P$ is the population of a town (people) and $t$ is time (years). What are the units of $\frac{dP}{dt}$?`, type: "mc", choices: ["people", "years per person", "people per year", "people × years"], a: 2, sol: "Units of the top per units of the bottom: people per year." },
          { q: R`$f'(x)>0$ on an interval means…`, type: "mc", choices: ["$f$ is increasing there", "$f$ is positive there", "$f$ is decreasing there", "$f$ is constant there"], a: 0, sol: R`$f'$ is slope. Positive slope means the graph of $f$ rises.` }
        ]
      },
      {
        id: "graphs", t: "Graphs of f and f'",
        html: R`
<p>You can sketch $f'$ from a graph of $f$ just by watching slopes.</p>
<div class="key"><h4>Reading slopes</h4><ul>
<li>$f$ increasing $\Rightarrow$ $f'$ is <b>above</b> the $x$-axis (positive).</li>
<li>$f$ decreasing $\Rightarrow$ $f'$ is <b>below</b> the $x$-axis (negative).</li>
<li>$f$ flat (a peak or valley) $\Rightarrow$ $f'$ is <b>on</b> the $x$-axis (zero).</li>
<li>Steeper $f$ $\Rightarrow$ $f'$ farther from the axis.</li></ul></div>
<div data-widget="deriv"></div>
<p>For $f(x)=x^2$, estimating with $h=0.001$ gives $f'(1)\approx2$, $f'(2)\approx4$, $f'(3)\approx6$. The pattern suggests $f'(x)=2x$, and the limit confirms it.</p>`,
        probs: [
          { q: R`On an interval, $f'(x)=0$. What does that tell you about $f$?`, type: "mc", choices: ["$f$ is zero there", "$f$ is constant there", "$f$ is increasing there", "Nothing"], a: 1, sol: "Zero slope everywhere on the interval means the graph is a horizontal line: constant." }
        ]
      },
      {
        id: "tla", t: "Tangent line approximation",
        html: R`
<p>Near a known point, the tangent line is close to the curve. So we can predict a value we don't know from one we do.</p>
<div class="key"><h4>Want = Know + Rate of what you know × Gap</h4>$$f(t)\approx f(a)+f'(a)(t-a)$$</div>
<details class="ex" open><summary><h4>Example 3.2</h4><span class="q">At $0.4$ seconds a ball is $12.44$ ft high and rising at $7.2$ ft/sec. Predict its height at $0.5$ seconds.</span></summary><div class="work">
$$f(0.5)\approx f(0.4)+f'(0.4)(0.5-0.4)=12.44+7.2(0.1)=13.16\text{ ft}$$</div></details>
${BOOK.fig("salmon")}
<div class="bio">${CELL}<div><h4>Groupwork 4: What should a fish eat?</h4>The recommended daily percent of plant matter in a fish's diet is $P(w)=0.000235w^2-0.054w+7.1$, where $w$ is the weight in grams. $P(200)=5.7\%$ and $P'(w)=0.00047w-0.054$, so $P'(200)=0.04$: a 200 g fish needs 5.7% plant matter, and that rises 0.04 percentage points per extra gram. Predict: $P(250)\approx5.7+0.04(50)=7.7\%$. The actual model gives $8.287\%$. The farther the gap, the worse the prediction, and for very large or very small fish the model itself stops making sense (no negative percent).</div></div>
<div data-widget="tla"></div>`,
        probs: [
          { q: R`$f(2)=10$ and $f'(2)=-3$. Estimate $f(2.2)$.`, type: "num", a: 9.4, sol: R`$10+(-3)(0.2)=9.4$` },
          { q: R`For the fish model, use $P(200)$ and $P'(200)$ to estimate $P(220)$.`, type: "num", a: 6.5, unit: "%", sol: R`$5.7+0.04(20)=6.5\%$` }
        ]
      },
      {
        id: "rules", t: "Shortcut rules: constants and powers",
        html: R`
<p>Doing the limit every time is slow. These rules give the same answers in one line.</p>
<div class="grid2">
<div class="key"><h4>Constant rule</h4>$$\frac{d}{dx}(c)=0$$ e.g. $\frac{d}{dx}(3)=0$, $\frac{d}{dx}(\pi)=0$</div>
<div class="key"><h4>Power rule</h4>$$\frac{d}{dx}(x^n)=nx^{n-1}$$ bring the power down, subtract one</div>
<div class="key"><h4>Constant multiple</h4>$$\frac{d}{dx}\bigl(c\,f(x)\bigr)=c\,f'(x)$$</div>
<div class="key"><h4>Sum and difference</h4>$$\frac{d}{dx}(f\pm g)=f'\pm g'$$</div></div>
<details class="ex" open><summary><h4>Example 3.3</h4><span class="q">Differentiate $16t^2$, $\;4x^3+3x^2-7x+5$, and $\sqrt{x}$.</span></summary><div class="work">
$$\frac{d}{dt}16t^2=2(16)t^{2-1}=32t\qquad \frac{d}{dx}(4x^3+3x^2-7x+5)=12x^2+6x-7$$
For roots and fractions, rewrite as a power first:
$$\frac{d}{dx}\sqrt x=\frac{d}{dx}x^{1/2}=\frac12x^{-1/2}=\frac1{2\sqrt x}$$</div></details>
<details class="ex"><summary><h4>Example 3.4: Rewrite first</h4><span class="q">Differentiate $y=\dfrac1{x^3}$, $\;y=\dfrac{3}{4z}$, $\;y=\sqrt[3]{x^4}$, $\;y=15t^7-14\sqrt t+\dfrac2t$.</span></summary><div class="work">
$\dfrac1{x^3}=x^{-3}\Rightarrow y'=-3x^{-4}=-\dfrac{3}{x^4}$<br>
$\dfrac{3}{4z}=\dfrac34z^{-1}\Rightarrow y'=-\dfrac34z^{-2}=-\dfrac{3}{4z^2}$<br>
$\sqrt[3]{x^4}=x^{4/3}\Rightarrow y'=\dfrac43x^{1/3}$<br>
$15t^7-14t^{1/2}+2t^{-1}\Rightarrow y'=105t^6-7t^{-1/2}-2t^{-2}$</div></details>
<div class="bio">${CELL}<div><h4>Blood circulation time</h4>For a mammal of mass $m$ kg, blood takes about $C(m)=18m^{0.24}$ seconds to circulate and return to the heart. For a 20 kg mammal, $C(20)=18(20)^{0.24}\approx36.94$ seconds. The power rule gives $C'(m)=18(0.24)m^{-0.76}=4.32m^{-0.76}$, so $C'(20)\approx0.443$ seconds per kilogram: a slightly heavier animal takes slightly longer.</div></div>`,
        probs: [
          { q: R`Find $y'$ for $y=10x-11$.`, type: "expr", v: "x", a: "10", sol: "Power rule on $10x$, constant rule on $-11$: $y'=10$." },
          { q: R`Find $y'$ for $y=2x^{1.1}$.`, type: "expr", v: "x", a: "2.2x^0.1", sol: R`$y'=2(1.1)x^{0.1}=2.2x^{0.1}$` },
          { q: R`Find $y'$ for $y=x^{8/7}$.`, type: "expr", v: "x", a: "(8/7)x^(1/7)", sol: R`$y'=\frac87x^{1/7}$` },
          { q: R`Find $\frac{dy}{dz}$ for $y=z^{11}+\dfrac{1}{10z}$.`, type: "expr", v: "z", a: "11z^10-1/(10z^2)", sol: R`$\frac1{10z}=\frac1{10}z^{-1}$, so $y'=11z^{10}-\frac1{10}z^{-2}=11z^{10}-\dfrac1{10z^2}$` },
          { q: R`$T(x)=x^{-4}+x^{-2}$. Find $T'(2)$.`, type: "num", a: -0.375, tol: 0.001, sol: R`$T'(x)=-4x^{-5}-2x^{-3}$. $T'(2)=-\frac4{32}-\frac28=-0.375$` },
          { q: R`Circulation time for a different group is $C(m)=16m^{0.24}$. Find $C'(90)$.`, type: "num", a: 16 * 0.24 * 90 ** -0.76, tol: 0.001, unit: "sec/kg", sol: R`$C'(m)=3.84m^{-0.76}$, $C'(90)\approx0.1256$ seconds per kg.` }
        ]
      },
      {
        id: "explog", t: "Exponential and logarithm rules",
        html: R`
<div class="grid2">
<div class="key"><h4>Base $e$</h4>$$\frac{d}{dx}e^x=e^x\qquad\frac{d}{dt}e^{kt}=k\,e^{kt}$$</div>
<div class="key"><h4>Any base $a$</h4>$$\frac{d}{dx}a^x=a^x\ln a$$</div>
<div class="key"><h4>Natural log</h4>$$\frac{d}{dx}\ln x=\frac1x$$</div>
<div class="key"><h4>Examples</h4>$\frac{d}{dx}2e^x=2e^x$, $\frac{d}{dx}3^x=3^x\ln3$, $\frac{d}{dx}\frac{\ln x}{2}=\frac1{2x}$</div></div>
<details class="ex" open><summary><h4>Example 3.5: A drug wearing off</h4><span class="q">$t$ hours after it is given, the drug concentration is $f(t)=27e^{-0.14t}$ ng/ml. Find the concentration at 4 hours and how fast it is changing then.</span></summary><div class="work">
$$f(4)=27e^{-0.14(4)}\approx15.42\text{ ng/ml}$$
$$f'(t)=27(-0.14)e^{-0.14t}\quad\Rightarrow\quad f'(4)\approx-2.16\text{ ng/ml per hour}$$</div></details>
<details class="ex"><summary><h4>Example 3.6: Population of Nevada</h4><span class="q">Nevada's population is about $P=2.020(1.036)^t$ million, $t$ years since 2000. How fast was it growing at the start of 2009?</span></summary><div class="work">
$$P'(t)=2.020(1.036)^t\ln(1.036)\quad\Rightarrow\quad P'(9)\approx0.0982\text{ million people per year}$$
That is about 98,200 people per year.</div></details>`,
        probs: [
          { q: R`Find $y'$ for $y=10e^x-\ln x$.`, type: "expr", v: "x", a: "10e^x-1/x", sol: R`$y'=10e^x-\dfrac1x$` },
          { q: R`Find $y'$ for $y=e^{-2x}-2$.`, type: "expr", v: "x", a: "-2e^(-2x)", sol: R`$e^{kx}$ rule with $k=-2$: $y'=-2e^{-2x}$` },
          { q: R`Find $y'$ for $y=5\cdot2^x$.`, type: "expr", v: "x", a: "5*2^x*ln(2)", sol: R`$y'=5\cdot2^x\ln2$` },
          { q: R`Find $\frac{dy}{dx}$ for $y=\dfrac{5\ln x}{7}$.`, type: "expr", v: "x", a: "5/(7x)", sol: R`$\frac57\cdot\frac1x=\dfrac5{7x}$` },
          { q: R`World population is $P(t)=7.358(1.013)^t$ billion, $t$ years since 2015. How fast is it growing in 2039 (billion people per year)?`, type: "num", a: 7.358 * Math.log(1.013) * 1.013 ** 24, tol: 0.002, sol: R`$P'(t)=7.358\ln(1.013)(1.013)^t$; $P'(24)\approx0.130$ billion per year.` }
        ]
      },
      {
        id: "pq", t: "Product and quotient rules",
        html: R`
<p>The derivative of a product is <b>not</b> the product of the derivatives. Use these rules.</p>
<div class="grid2">
<div class="key"><h4>Product rule</h4>$$\frac{d}{dx}\bigl(f\cdot g\bigr)=f'g+fg'$$</div>
<div class="key"><h4>Quotient rule</h4>$$\frac{d}{dx}\left(\frac fg\right)=\frac{f'g-fg'}{g^2}$$</div></div>
<div class="tip">Quotient rule order matters: "<b>low d-high minus high d-low, over low squared</b>." Write $f, f', g, g'$ out first, then plug in.</div>
<details class="ex" open><summary><h4>Example 3.7</h4><span class="q">Differentiate $y=x\ln x$.</span></summary><div class="work">
$f=x,\;f'=1,\;g=\ln x,\;g'=\frac1x$:
$$y'=(1)\ln x+x\cdot\frac1x=\ln x+1$$</div></details>
<details class="ex"><summary><h4>Example 3.8</h4><span class="q">A reaction rate is $R(c)=\dfrac{1.4c}{0.3+c}$. Find $\frac{dR}{dc}$ at $c=2$.</span></summary><div class="work">
$$R'(c)=\frac{(1.4)(0.3+c)-(1.4c)(1)}{(0.3+c)^2}=\frac{0.42}{(0.3+c)^2}\qquad R'(2)=\frac{0.42}{2.3^2}\approx0.0794$$</div></details>
<details class="ex"><summary><h4>Example 3.9</h4><span class="q">$f(x)=\dfrac{e^{4x}}{x^2+8}$. Find $f'(2)$.</span></summary><div class="work">
$$f'(x)=\frac{(4e^{4x})(x^2+8)-(e^{4x})(2x)}{(x^2+8)^2}\qquad f'(2)=\frac{48e^8-4e^8}{144}\approx910.85$$</div></details>`,
        probs: [
          { q: R`Find $f'(t)$ for $f(t)=8te^{-8t}$.`, type: "expr", v: "t", a: "8e^(-8t)-64te^(-8t)", sol: R`$f'=8e^{-8t}+8t(-8e^{-8t})=8e^{-8t}(1-8t)$` },
          { q: R`Find $f'(t)$ for $f(t)=\dfrac{4t}{5+t^2}$.`, type: "expr", v: "t", a: "(20-4t^2)/(5+t^2)^2", sol: R`$\dfrac{4(5+t^2)-4t(2t)}{(5+t^2)^2}=\dfrac{20-4t^2}{(5+t^2)^2}$` },
          { q: R`Find $\frac{d}{dx}\bigl(x^2e^x\bigr)$.`, type: "expr", v: "x", a: "2xe^x+x^2e^x", sol: R`$2xe^x+x^2e^x$` }
        ]
      },
      {
        id: "chain", t: "The chain rule",
        html: R`
<p>For a function inside another function (Chapter 1's composition), differentiate the outside, leave the inside alone, then multiply by the derivative of the inside.</p>
<div class="key"><h4>Chain rule</h4>$$\frac{d}{dx}f(g(x))=f'(g(x))\cdot g'(x)$$
Shortcuts you will use most:
$$\frac{d}{dx}e^{u}=e^{u}\cdot u'\qquad\frac{d}{dx}\ln(u)=\frac1u\cdot u'\qquad\frac{d}{dx}\sqrt u=\frac1{2\sqrt u}\cdot u'\qquad \frac{d}{dx}u^n=nu^{n-1}u'$$</div>
<details class="ex" open><summary><h4>Example 3.10</h4><span class="q">Differentiate $y=(3x^2+10x+1)^2$.</span></summary><div class="work">
Outside $y=u^2$, inside $u=3x^2+10x+1$. So $y'=2u\cdot u'$:
$$y'=2(3x^2+10x+1)(6x+10)$$</div></details>
<details class="ex"><summary><h4>Example 3.11: Several in a row</h4><span class="q">Differentiate $\ln(3+10t)$, $\;4e^{-4t}$, $\;e^{3x^2+4x}$, $\;\sqrt{4+3x}$, $\;\ln(3t^2+6t+9)$.</span></summary><div class="work">
$\dfrac{d}{dt}\ln(3+10t)=\dfrac{1}{3+10t}\cdot10=\dfrac{10}{3+10t}$<br>
$\dfrac{d}{dt}4e^{-4t}=4e^{-4t}(-4)=-16e^{-4t}$<br>
$\dfrac{d}{dx}e^{3x^2+4x}=e^{3x^2+4x}(6x+4)$<br>
$\dfrac{d}{dx}\sqrt{4+3x}=\dfrac{1}{2\sqrt{4+3x}}\cdot3=\dfrac{3}{2\sqrt{4+3x}}$<br>
$\dfrac{d}{dt}\ln(3t^2+6t+9)=\dfrac{6t+6}{3t^2+6t+9}$</div></details>`,
        probs: [
          { q: R`Find $\frac{dy}{dx}$ for $y=11e^{2x}$.`, type: "expr", v: "x", a: "22e^(2x)", sol: R`$11e^{2x}\cdot2=22e^{2x}$` },
          { q: R`Find $\frac{dy}{dx}$ for $y=(x^2+1)^5$.`, type: "expr", v: "x", a: "10x(x^2+1)^4", sol: R`$5(x^2+1)^4\cdot2x=10x(x^2+1)^4$` },
          { q: R`Find $\frac{dy}{dt}$ for $y=\ln(5t^2+1)$.`, type: "expr", v: "t", a: "10t/(5t^2+1)", sol: R`$\dfrac{10t}{5t^2+1}$` },
          { q: R`Find $\frac{dy}{dx}$ for $y=\sqrt{2x+7}$.`, type: "expr", v: "x", a: "1/sqrt(2x+7)", sol: R`$\dfrac{1}{2\sqrt{2x+7}}\cdot2=\dfrac1{\sqrt{2x+7}}$` }
        ]
      }
    ]
  });
})();
