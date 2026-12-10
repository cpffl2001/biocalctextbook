(function () {
  const R = String.raw, CELL = BOOK.cell;
  BOOK.chapters.push({
    n: 8, id: "ch8", short: "Diff. equations", title: "Differential Equations",
    topics: "What a differential equation says, checking solutions, Euler's method, Newton's law of cooling, growth and decay, half-life, rate in and rate out, equilibrium",
    intro: "Biology usually tells us how fast something changes, not what it equals. A differential equation is that rule written in symbols. We approximate its solutions with Euler's method and solve the most important ones exactly.",
    src: "Lecture Notes 14, Groupwork 13 and 14, and Homework 13 and 14.",
    sections: [
      {
        id: "what", t: "What is a differential equation?",
        html: R`
<p>A <b>differential equation</b> (DE) is an equation involving a derivative. It tells you the rate of change of a quantity in terms of the quantity itself (and maybe time).</p>
<div class="grid2">
<div class="key"><h4>"Only rate out" (or only rate in)</h4>$$\frac{dQ}{dt}=kQ$$ The rate is proportional to the amount.</div>
<div class="key"><h4>"Rate in and rate out"</h4>$$\frac{dQ}{dt}=(\text{rate in})-(\text{rate out})$$ e.g. $\frac{dQ}{dt}=2-0.5Q$</div></div>
<p>A <b>solution</b> is a function that makes the equation true. To check one, take its derivative and substitute both into the equation.</p>
<details class="ex" open><summary><h4>Example 8.1: Checking a solution</h4><span class="q">Show that $Q(t)=4-4e^{-0.5t}$ satisfies $\frac{dQ}{dt}=2-0.5Q$ with $Q(0)=0$.</span></summary><div class="work">
Left side: $\frac{dQ}{dt}=-4(-0.5)e^{-0.5t}=2e^{-0.5t}$.<br>
Right side: $2-0.5(4-4e^{-0.5t})=2-2+2e^{-0.5t}=2e^{-0.5t}$. Same. ✓ And $Q(0)=4-4=0$. ✓</div></details>`,
        probs: [
          { q: R`Dead leaves fall at 2 g/cm² per year and decompose at 50% per year. Write $\frac{dQ}{dt}$ in terms of $Q$.`, type: "expr", v: "Q", a: "2-0.5Q", sol: R`Rate in minus rate out: $\frac{dQ}{dt}=2-0.5Q$` },
          { q: R`Does $y=5e^{3t}$ satisfy $\frac{dy}{dt}=3y$?`, type: "mc", choices: ["Yes", "No"], a: 0, sol: R`$y'=15e^{3t}=3(5e^{3t})=3y$ ✓` }
        ]
      },
      {
        id: "euler", t: "Euler's method",
        html: R`
<p>Euler's method is tangent line approximation (Chapter 3) used over and over. The DE gives us the rate at every step.</p>
<div class="key"><h4>Want = Know + Rate known × Gap</h4>$$y_{\text{new}}=y_{\text{old}}+\left(\frac{dy}{dt}\text{ at the old point}\right)\Delta t$$</div>
<details class="ex" open><summary><h4>Example 8.2</h4><span class="q">$\frac{dy}{dt}=0.6y$ and $y(0)=6$. Fill in $y$ for $t=1,2$ with $\Delta t=1$.</span></summary><div class="work">
$$y(1)\approx y(0)+0.6\,y(0)(1)=6+0.6(6)(1)=9.6$$
$$y(2)\approx9.6+0.6(9.6)(1)=15.36$$</div></details>
<details class="ex"><summary><h4>Example 8.3: Fish population</h4><span class="q">$\frac{dP}{dt}=0.20P-10$ (millions, $t$ in years), $P(0)=60$. Continue the table, then compare with the exact solution $P=50+10e^{0.20t}$.</span></summary><div class="work">
$P(1)=60+(0.2(60)-10)(1)=62$, $\;P(2)=62+(12.4-10)=64.4$, $\;P(3)=67.28$, $\;P(4)\approx70.74$, $\;P(5)\approx74.88$, $\;P(6)\approx79.86$, $\;P(7)\approx85.83$, $\;P(8)\approx93.00$.<br>
Exact: $P(8)=50+10e^{1.6}\approx99.53$. Euler falls behind because the population is curving up faster than each tangent line.</div></details>
<div data-widget="euler"></div>`,
        probs: [
          { q: R`$\frac{dy}{dt}=0.6y$, $y(0)=6$, $\Delta t=1$. Find the Euler estimate of $y(3)$.`, type: "num", a: 24.576, tol: 0.001, sol: R`$15.36+0.6(15.36)=24.576$` },
          { q: R`$\frac{dQ}{dt}=2-0.5Q$, $Q(0)=0$, $\Delta t=1$. Find the Euler estimate of $Q(2)$.`, type: "num", a: 3, sol: R`$Q(1)=0+2(1)=2$; $Q(2)=2+(2-1)(1)=3$.` }
        ]
      },
      {
        id: "cooling", t: "Newton's law of cooling",
        html: R`
<p>An object cools at a rate proportional to the <b>difference</b> between its temperature and the room's.</p>
<div class="key"><h4>Newton's law of cooling</h4>$$\frac{dT}{dt}=k(T-T_{\text{room}})\qquad T(t)=T_{\text{room}}+Ce^{kt}$$</div>
${BOOK.fig("thermometer")}
<div class="bio">${CELL}<div><h4>Groupwork 13 and 14: Save Ms. Cindy!</h4>You find your calculus teacher collapsed in her (cold, 68 °F) office. Her temperature is 95 °F and falling. Below 86 °F she will be unconscious, at 77 °F cardiac arrest can occur, and most people cannot survive below 75 °F. Newton's law gives
$$\frac{dT}{dt}=-0.06006(T-68),\qquad T(0)=95$$
Euler with $\Delta t=1$ hour: $93.3784,\ 91.8542,\ 90.4215,\ 89.0748,\ 87.8091,\ 86.6194,\ 85.5011,\ 84.4500$ °F for hours 1 through 8.<br>
Exact solution: $T(t)=68+27e^{-0.06006t}$, so $T(8)\approx84.6991$ °F. Euler was off by only 0.2492 °F.<br>
She drops below 86 °F at $t=\frac{\ln(18/27)}{-0.06006}\approx6.75$ hours, so before morning classes she is unconscious. Call for help!</div></div>
<p>Try it in the Euler figure above: choose Newton's cooling and run it to 24 hours to see when she would reach 77 °F and 75 °F.</p>
<h3>Running Euler's method in Python</h3>
<p>The final project uses this code. Copy it and run it on the <a href="https://cpffl2001.github.io/calculus/python.html" target="_blank" rel="noopener">course Python page</a>. To use it for your own equation, change the rate in <code>dy</code>, the solution in <code>f</code>, the starting values and the step <code>h</code>.</p>
<div class="codehead"><b>Python</b><button class="btn ghost" data-copy="pycode">Copy code</button></div>
<pre id="pycode">import math
import matplotlib.pyplot as plt

# differential equation dy/dx = -0.06006(y - 68)
dy = lambda x, y: -0.06006*(y - 68)
# exact solution 68 + 27e^(-0.06006x)
f = lambda x: 68 + 27*math.exp(-0.06006*x)

# initialization
xi = 0; xf = 8; h = 1
n = int((xf - xi)/h)
x = 0; y = 95

print('x \t\t y'); print('%.0f \t %.4f' % (x, y))
x_plot = []; y_euler = []; y_analytical = []

# Euler's method
for i in range(1, n+1):
    x_plot.append(x); y_euler.append(y); y_analytical.append(f(x))
    y = y + dy(x, y)*h
    x = x + h
    print('%.0f \t %.4f' % (x, y))

x_plot.append(x); y_euler.append(y); y_analytical.append(f(x))
plt.plot(x_plot, y_euler, 'ro')
plt.plot(x_plot, y_analytical)
plt.legend(['Euler', 'Analytical'])
plt.xlabel('hours'); plt.ylabel('Fahrenheit')
plt.show()</pre>`,
        probs: [
          { q: R`Using $T(t)=68+27e^{-0.06006t}$, how many hours until her temperature reaches 77 °F?`, type: "num", a: Math.log(9 / 27) / -0.06006, tol: 0.03, unit: "hours", sol: R`$77=68+27e^{-0.06006t}\Rightarrow e^{-0.06006t}=\frac13\Rightarrow t=\dfrac{\ln(1/3)}{-0.06006}\approx18.29$ hours` }
        ]
      },
      {
        id: "growth", t: "Exponential growth and decay",
        html: R`
<div class="key"><h4>Only rate in or only rate out</h4>$$\frac{dQ}{dt}=kQ\quad\Longrightarrow\quad Q=Ce^{kt}$$ $C=Q(0)$ is the starting amount. $k>0$ growth, $k<0$ decay.</div>
<div class="key"><h4>Half-life</h4>The time for half the amount to remain. Set $\frac12C=Ce^{kT}$: $C$ cancels and $k=\dfrac{\ln0.5}{T}$.</div>
<details class="ex" open><summary><h4>Example 8.4: Warfarin</h4><span class="q">Warfarin leaves the body at a rate proportional to the amount present, with a half-life of 36 hours. Write the DE, and find how long until 15% of the dose remains.</span></summary><div class="work">
$\frac{dQ}{dt}=-kQ$ so $Q=Q_0e^{-kt}$. Half-life: $0.5=e^{-36k}\Rightarrow k=\dfrac{\ln0.5}{-36}\approx0.019254$. So $\frac{dQ}{dt}=-0.019254Q$.<br>
15% remaining: $0.15=e^{-0.019254t}\Rightarrow t=\dfrac{\ln0.15}{-0.019254}\approx$ <span class="ans">98.53 hours</span>.</div></details>
<details class="ex"><summary><h4>Example 8.5: An oil well</h4><span class="q">Oil is pumped from a well at a rate proportional to the amount left. Initially 1.1 million barrels; six years later 500,000 remain. How fast was the amount decreasing when 600,000 barrels remained?</span></summary><div class="work">
$Q=1{,}100{,}000e^{kt}$. At $t=6$: $500{,}000=1{,}100{,}000e^{6k}\Rightarrow k=\dfrac{\ln(5/11)}{6}\approx-0.13141$.<br>
The DE gives the rate directly from the amount: $\frac{dQ}{dt}=kQ=-0.13141(600{,}000)\approx-78{,}846$ barrels per year.</div></details>
<details class="ex"><summary><h4>Example 8.6: Carbon dating</h4><span class="q">Carbon-14 decays with a half-life of about 5,730 years. A sample retains 91% of its original carbon-14. How old is it?</span></summary><div class="work">
$k=\dfrac{\ln0.5}{5730}\approx-0.000121$. Then $0.91=e^{kt}\Rightarrow t=\dfrac{\ln0.91}{-0.000121}\approx780$ years.</div></details>`,
        probs: [
          { q: R`A drug has a half-life of 6 hours. Find $k$ in $Q=Q_0e^{kt}$ (it will be negative).`, type: "num", a: Math.log(0.5) / 6, tol: 0.0005, sol: R`$k=\dfrac{\ln0.5}{6}\approx-0.1155$` },
          { q: R`Using the oil well's $k\approx-0.13141$, how many barrels remain after 10 years (starting from 1.1 million)?`, type: "num", a: 1100000 * Math.exp((Math.log(5 / 11) / 6) * 10), tol: 600, unit: "barrels", sol: R`$1{,}100{,}000e^{-1.3141}\approx295{,}600$ barrels` }
        ]
      },
      {
        id: "inout", t: "Rate in and rate out: equilibrium",
        html: R`
<div class="key"><h4>Rate in and rate out</h4>$$\frac{dy}{dt}=k(y-A)\quad\Longrightarrow\quad y=A+Ce^{kt}$$
With $k<0$, $y$ approaches the <b>equilibrium</b> $A$, the value where $\frac{dy}{dt}=0$ (rate in = rate out).</div>
<div class="tip">To find an equilibrium, set the rate to zero and solve. You don't need the solution formula: $0=2-0.5Q\Rightarrow Q=4$.</div>
<details class="ex" open><summary><h4>Example 8.7: IV drug</h4><span class="q">A patient receives a drug intravenously at 43.2 mg/hour. It leaves at a rate proportional to the amount present, with constant $-0.082$. The body starts with none. Predict the amount after 1 hour.</span></summary><div class="work">
$$\frac{dQ}{dt}=43.2-0.082Q=-0.082\left(Q-\frac{43.2}{0.082}\right)=-0.082(Q-526.83)$$
So $A\approx526.83$ and $Q=526.83+Ce^{-0.082t}$. $Q(0)=0$ gives $C=-526.83$:
$$Q(t)=526.83\left(1-e^{-0.082t}\right)\qquad Q(1)\approx41.48\text{ mg}$$
In the long run the drug level approaches the equilibrium of about 526.83 mg.</div></details>
<details class="ex"><summary><h4>Example 8.8: Dead leaves</h4><span class="q">$\frac{dQ}{dt}=2-0.5Q$, $Q(0)=0$. Find the equilibrium. Does it depend on the starting amount?</span></summary><div class="work">
$0=2-0.5Q\Rightarrow Q_{eq}=4$ g/cm². Solution $Q=4-4e^{-0.5t}$. The equilibrium comes only from the rate equation, so <b>no</b>, it does not depend on the initial condition.</div></details>
<h3>Your turn: modify the Python code for the IV drug</h3>
<p>Go back to the <button class="linkbtn" data-go="s-cooling">Newton's cooling Python code in 8.3</button> and change it so it runs Euler's method for the IV drug in Example 8.7, $\frac{dQ}{dt}=43.2-0.082Q$ with $Q(0)=0$, for 24 hours with a step of 1 hour. Run it on the <a href="https://cpffl2001.github.io/calculus/python.html" target="_blank" rel="noopener">course Python page</a>.</p>
<ol><li>Which line holds the differential equation? Change it to the drug's rate. (Keep the letters: $x$ is hours and $y$ is mg of drug.)</li>
<li>Which line holds the exact solution? Replace it with $Q(t)=526.83\left(1-e^{-0.082t}\right)$.</li>
<li>Change the starting value, the end time and the axis labels.</li>
<li>Run it. Your last Euler value should be about <b>459.24 mg</b>, and the exact value at 24 hours about <b>453.21 mg</b>. Is Euler too high or too low, and why?</li></ol>
<details class="ex"><summary><h4>Check your code</h4><span class="q">Try it yourself first. Only the marked lines change.</span></summary><div class="work">
<div class="codehead"><b>Python</b><button class="btn ghost" data-copy="pycode2">Copy code</button></div>
<pre id="pycode2">import math
import matplotlib.pyplot as plt

# differential equation dy/dx = 43.2 - 0.082y          (changed)
dy = lambda x, y: 43.2 - 0.082*y
# exact solution 526.83(1 - e^(-0.082x))                (changed)
f = lambda x: 526.83*(1 - math.exp(-0.082*x))

# initialization                                        (xf and y changed)
xi = 0; xf = 24; h = 1
n = int((xf - xi)/h)
x = 0; y = 0

print('x \t\t y'); print('%.0f \t %.4f' % (x, y))
x_plot = []; y_euler = []; y_analytical = []

# Euler's method
for i in range(1, n+1):
    x_plot.append(x); y_euler.append(y); y_analytical.append(f(x))
    y = y + dy(x, y)*h
    x = x + h
    print('%.0f \t %.4f' % (x, y))

x_plot.append(x); y_euler.append(y); y_analytical.append(f(x))
plt.plot(x_plot, y_euler, 'ro')
plt.plot(x_plot, y_analytical)
plt.legend(['Euler', 'Analytical'])
plt.xlabel('hours'); plt.ylabel('mg of drug')          # (changed)
plt.show()</pre>
Euler runs a little <b>high</b>: the curve is concave down (leveling off toward 526.83 mg), so each tangent-line step overshoots. Check your numbers against the Euler figure in 8.2 by choosing the IV drug.</div></details>`,
        probs: [
          { q: R`Find the equilibrium of $\frac{dQ}{dt}=43.2-0.082Q$.`, type: "num", a: 43.2 / 0.082, tol: 0.05, unit: "mg", sol: R`$Q=\dfrac{43.2}{0.082}\approx526.83$ mg` },
          { q: R`Using $Q(t)=526.83(1-e^{-0.082t})$, how much drug is in the body after 12 hours?`, type: "num", a: (43.2 / 0.082) * (1 - Math.exp(-0.082 * 12)), tol: 0.1, unit: "mg", sol: R`$526.83(1-e^{-0.984})\approx329.9$ mg` },
          { q: R`A lake is stocked with 300 fish per year, and fish die at 20% per year: $\frac{dP}{dt}=300-0.2P$. What is the equilibrium population?`, type: "num", a: 1500, unit: "fish", sol: R`$0=300-0.2P\Rightarrow P=1500$ fish` }
        ]
      }
    ]
  });
})();
