(function () {
  const R = String.raw, CELL = BOOK.cell;
  BOOK.chapters.push({
    n: 2, id: "ch2", short: "ARC vs IRC", title: "Average vs. Instantaneous Rate of Change",
    topics: "Secant lines, rates from data tables, the limit idea, the difference quotient, estimating the derivative",
    intro: "How fast is something changing? Over an interval we can answer with a slope (the average rate of change). At one instant we need a new idea, the limit, and that idea is the derivative.",
    src: "Lecture Notes 1 (secant lines), Lecture Notes 2 (ARC vs. IRC), Groupwork 2 and Homework 2.",
    sections: [
      {
        id: "arc", t: "Average rate of change",
        html: R`
${BOOK.fig("glucose")}
<p>The <b>average rate of change</b> (ARC) of $f$ between $t_0$ and $t_1$ is the slope of the line through the two points on the graph. That line is called a <b>secant line</b>.</p>
<div class="key"><h4>Average rate of change = slope of the secant line</h4>
$$\text{ARC}=\frac{\Delta y}{\Delta t}=\frac{f(t_1)-f(t_0)}{t_1-t_0}$$
Units: (units of $y$) per (unit of $t$).</div>
<p>Average rate of change and slope are the same thing. There is no difference.</p>
<details class="ex" open><summary><h4>Example 2.1: A falling object</h4><span class="q">Find the ARC of $y=16t^2$ (feet, $t$ in seconds) on $[1,\,1.1]$, and the equation of the secant line.</span></summary><div class="work">
$$\frac{\Delta y}{\Delta t}=\frac{16(1.1)^2-16(1)^2}{1.1-1}=\frac{19.36-16}{0.1}=33.6\text{ ft/sec}$$
The secant line passes through $(1,16)$ with slope $33.6$:
<span class="ans">$y-16=33.6(t-1)$</span></div></details>
<details class="ex"><summary><h4>Example 2.2: A ball thrown upward</h4><span class="q">A ball's height is $h(t)=-16t^2+80t$ feet. What is its average velocity over the first 2 seconds?</span></summary><div class="work">
"The first 2 seconds" means from $t=0$ to $t=2$.
$$\frac{h(2)-h(0)}{2-0}=\frac{(-16(4)+160)-0}{2}=\frac{96}{2}=48\text{ ft/sec}$$</div></details>
<details class="ex"><summary><h4>Example 2.3: A dropped apple</h4><span class="q">An apple's height is $f(x)=-10x^2+26x+21$ feet after $x$ seconds. Find the average velocity between $x=1.9$ and $x=4$.</span></summary><div class="work">
$$\frac{f(4)-f(1.9)}{4-1.9}=\frac{-35-34.3}{2.1}=-33\text{ ft/sec}$$
Negative: on average the apple is falling.</div></details>`,
        probs: [
          { q: R`Find the slope of the secant line of $f(x)=12x^2+10x+11$ between $x_1=13$ and $x_2=-12$.`, type: "num", a: 22, sol: R`$f(-12)=1619$, $f(13)=2169$. $\dfrac{1619-2169}{-12-13}=\dfrac{-550}{-25}=22$` },
          { q: R`A tumor has size $S(t)=3.5\cdot2^t$ mm³ after $t$ months. Find the average rate of change of its size over the first 6 months.`, type: "num", a: 36.75, unit: "mm³/month", sol: R`$\dfrac{S(6)-S(0)}{6-0}=\dfrac{224-3.5}{6}=36.75$ mm³ per month.` }
        ]
      },
      {
        id: "tables", t: "Rates from data",
        html: R`
<p>In biology you often have data instead of a formula. The ARC works the same way: two rows of the table, change over change.</p>
<div class="bio">${CELL}<div><h4>Groupwork 2: New diabetes cases</h4>New cases of diagnosed diabetes among U.S. adults (thousands), selected years from the groupwork data.
<div class="scroll"><table><thead><tr><th>Year</th><th>1990</th><th>1994</th><th>2002</th><th>2006</th><th>2010</th><th>2014</th><th>2018</th></tr></thead>
<tbody><tr><td>Cases (thousands)</td><td>493</td><td>611</td><td>682</td><td>799</td><td>1104</td><td>1403</td><td>1728</td></tr></tbody></table></div></div></div>
<details class="ex" open><summary><h4>Example 2.4: ARC from a table</h4><span class="q">Find the ARC of new cases from 1990 to 1994 and from 2014 to 2018. What is happening to the rate?</span></summary><div class="work">
$$\frac{611-493}{1994-1990}=29.5\qquad\frac{1728-1403}{2018-2014}=81.25$$
That is 29,500 cases per year early on and 81,250 cases per year recently. New cases are rising, and rising <b>faster</b> over time.</div></details>
<h3>Estimating an instantaneous rate from a table</h3>
<div class="tip">When you only have a table and need the rate at one point, use the ARC with the closest point. If two points are equally close, <b>average the two ARCs</b>.</div>
<details class="ex"><summary><h4>Example 2.5</h4><span class="q">Estimate the rate new cases were changing in exactly 2006.</span></summary><div class="work">
2002 and 2010 are equally close, so find both and average:
$$\frac{799-682}{2006-2002}=29.25\qquad \frac{1104-799}{2010-2006}=76.25\qquad\frac{29.25+76.25}{2}=52.75$$
About <span class="ans">52,750 cases per year</span> in 2006.</div></details>`,
        probs: [
          { q: R`A drug in the blood (mg) at time $t$ minutes: <div class="scroll"><table><tr><th>t</th><td>2.97</td><td>2.98</td><td>2.99</td><td>3</td><td>3.01</td><td>3.02</td><td>3.03</td></tr><tr><th>f(t)</th><td>12.886</td><td>12.857</td><td>12.829</td><td>12.8</td><td>12.771</td><td>12.743</td><td>12.715</td></tr></table></div>Estimate the rate of change at $t=3$ (two decimal places).`, type: "num", a: -2.9, tol: 0.006, unit: "mg/min", hint: "Find the slope just left of 3 and just right of 3, then average.", sol: R`Left: $\dfrac{12.8-12.829}{3-2.99}=-2.90$. Right: $\dfrac{12.771-12.8}{3.01-3}=-2.90$. Average: $-2.90$ mg/min.` },
          { q: R`Using the diabetes table, estimate the rate in 2018 (in thousands of cases per year).`, type: "num", a: 81.25, sol: R`Only one neighbor, 2014: $\dfrac{1728-1403}{4}=81.25$ thousand per year.` }
        ]
      },
      {
        id: "irc", t: "Instantaneous rate and the limit",
        html: R`
<p>Make the interval shorter and shorter. The secant line swings toward the <b>tangent line</b>, the line that just touches the curve at one point. Its slope is the <b>instantaneous rate of change</b> (IRC), also called the <b>derivative</b>.</p>
<div class="key"><h4>Instantaneous rate of change = slope of the tangent line</h4>
$$f'(t_0)=\lim_{h\to0}\frac{f(t_0+h)-f(t_0)}{h}$$
$h$ is the gap. "$\lim_{h\to0}$" means: what value does this approach as the gap shrinks to zero?</div>
<div data-widget="secant"></div>
<details class="ex" open><summary><h4>Example 2.6: Exact IRC with the limit</h4><span class="q">Find the IRC of $y=16t^2$ at exactly $t_0=1$ second, and the tangent line.</span></summary><div class="work">
$$f'(1)=\lim_{h\to0}\frac{16(1+h)^2-16(1)^2}{h}=\lim_{h\to0}\frac{16(1+2h+h^2)-16}{h}$$
$$=\lim_{h\to0}\frac{32h+16h^2}{h}=\lim_{h\to0}\frac{h(32+16h)}{h}=\lim_{h\to0}(32+16h)=32\text{ ft/sec}$$
Factor out the $h$ and cancel it. Only then let $h\to0$.<br>
Tangent line: <span class="ans">$y-16=32(t-1)$</span>. Compare with the ARC of 33.6 on $[1,1.1]$: close, but not exact.</div></details>`,
        probs: [
          { q: R`Using the limit definition, find the slope of the tangent to $f(x)=8x^2-12x+11$ at $x=6$.`, type: "num", a: 84, hint: "Expand $f(6+h)$, subtract $f(6)=227$, factor out $h$.", sol: R`$\dfrac{8(6+h)^2-12(6+h)+11-227}{h}=\dfrac{96h+8h^2-12h}{h}=84+8h\to84$. Tangent line $y-227=84(x-6)$.` },
          { q: R`Find the tangent line to $f(x)=8x^2-12x+11$ at $x=6$ in the form $y=mx+b$. Type the right side.`, type: "expr", v: "x", a: "84x-277", sol: R`$y-227=84(x-6)\Rightarrow y=84x-504+227=84x-277$` }
        ]
      },
      {
        id: "dq", t: "The difference quotient",
        html: R`
<p>The fraction $\dfrac{f(x+h)-f(x)}{h}$ is called the <b>difference quotient</b>. Simplifying it is pure algebra, the skill we practiced in Chapter 1.</p>
<div class="key"><h4>Three steps</h4><ol><li>Everywhere you see $x$ in the function, plug in $x+h$ (or $a+h$) for the first term and $x$ (or $a$) for the second.</li><li>Expand and combine like terms. Every term without an $h$ should cancel.</li><li>Factor $h$ out of the top and cancel it with the bottom.</li></ol></div>
<details class="ex" open><summary><h4>Example 2.7</h4><span class="q">For $f(x)=4x^2-5$, simplify $\dfrac{f(6+h)-f(6)}{h}$.</span></summary><div class="work">
$$\frac{[4(6+h)^2-5]-[4(6)^2-5]}{h}=\frac{[4(36+12h+h^2)-5]-139}{h}=\frac{144+48h+4h^2-5-139}{h}$$
$$=\frac{48h+4h^2}{h}=\frac{h(48+4h)}{h}=48+4h$$
Letting $h\to0$ would give $f'(6)=48$.</div></details>
<details class="ex"><summary><h4>Example 2.8: A fraction inside</h4><span class="q">For $f(x)=\dfrac1x$, simplify $\dfrac{f(4+h)-f(4)}{h}$.</span></summary><div class="work">
Combine the top over the common denominator $4(4+h)$:
$$\frac{\frac{1}{4+h}-\frac14}{h}=\frac{\frac{4-(4+h)}{4(4+h)}}{h}=\frac{-h}{4(4+h)}\cdot\frac1h=\frac{-1}{4(4+h)}=\frac{-1}{16+4h}$$</div></details>`,
        probs: [
          { q: R`For $f(x)=6x^2-1$, simplify $\dfrac{f(5+h)-f(5)}{h}$. Type your answer in terms of $h$.`, type: "expr", v: "h", a: "60+6h", sol: R`$\dfrac{6(25+10h+h^2)-1-149}{h}=\dfrac{60h+6h^2}{h}=60+6h$` },
          { q: R`Simplify $\dfrac{(x+h)^2-x^2}{h}$ and then let $h\to0$. Type the limit in terms of $x$.`, type: "expr", v: "x", a: "2x", sol: R`$\dfrac{x^2+2xh+h^2-x^2}{h}=2x+h\to2x$` }
        ]
      },
      {
        id: "estimate", t: "Estimating a derivative with a small h",
        html: R`
<p>When the algebra gets hard (exponentials, for example), plug in a tiny $h$ such as $0.001$ and compute the difference quotient on a calculator. Keep at least four decimals.</p>
<details class="ex" open><summary><h4>Example 2.9: How fast does a drug leave the body?</h4><span class="q">The drug in the blood is $Q(t)=25(0.8)^t$ mg after $t$ minutes. Find $Q(3)$ and estimate $Q'(3)$ with $h=0.001$. Then find the tangent line.</span></summary><div class="work">
$Q(3)=25(0.8)^3=12.8$: at 3 minutes there are 12.8 mg in the blood.
$$Q'(3)\approx\frac{25(0.8)^{3.001}-25(0.8)^3}{0.001}\approx-2.86\text{ mg/min}$$
At 3 minutes the amount is <b>decreasing</b> by about 2.86 mg per minute.<br>
Tangent line: $y-12.8=-2.86(x-3)$, or $y=-2.86x+21.38$.</div></details>
<details class="ex"><summary><h4>Example 2.10: Population</h4><span class="q">$P(t)=309.3(1.008)^t$ is the population in millions, $t$ years since 2010. Find the population in 2018 and estimate how fast it is growing then ($h=0.001$).</span></summary><div class="work">
$P(8)=309.3(1.008)^8\approx329.658$ million.
$$P'(8)\approx\frac{309.3(1.008)^{8.001}-309.3(1.008)^8}{0.001}\approx2.6268\text{ million people per year}$$</div></details>
<div class="tip">Same idea, any $t$: once we find $f'(t)$ as a <b>function</b>, we can plug in any time we like. That is Chapter 3.</div>`,
        probs: [
          { q: R`For $f(t)=16t^2$, the limit definition gives $f'(t)=$ ? (Work it for any $t$.)`, type: "expr", v: "t", a: "32t", sol: R`$\dfrac{16(t+h)^2-16t^2}{h}=\dfrac{32th+16h^2}{h}=32t+16h\to32t$` },
          { q: R`Estimate $Q'(3)$ for $Q(t)=25(0.8)^t$ using $h=0.001$. Round to two decimals.`, type: "num", a: -2.86, tol: 0.006, unit: "mg/min", sol: R`$\dfrac{25(0.8)^{3.001}-12.8}{0.001}\approx-2.86$ mg/min` }
        ]
      }
    ]
  });
})();
