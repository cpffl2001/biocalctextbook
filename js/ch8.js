(function () {
  const R = String.raw, CELL = BOOK.cell;
  // S-I-R boarding school: [day, boys in bed (read from the published graph), model I]
  const SIRDATA = BOOK.sirData = [[0,3,1],[1,8,4],[2,28,19],[3,75,72],[4,221,197],[5,291,300],[6,255,282],[7,235,211],[8,190,145],[9,125,95],[10,70,62],[11,28,39],[12,12,25],[13,5,16]];
  BOOK.chapters.push({
    n: 8, id: "ch8", short: "Diff. equations", title: "Differential Equations",
    topics: "What a differential equation says, checking solutions, Euler's method, Newton's law of cooling, growth and decay, half-life, rate in and rate out, equilibrium, the S-I-R model of disease",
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
Euler with $\Delta t=1$ hour: $93.3784$, $91.8542$, $90.4215$, $89.0748$, $87.8091$, $86.6194$, $85.5011$, $84.4500$ °F for hours 1 through 8.<br>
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
      },
      {
        id: "sir", t: "Modeling the spread of a disease: the S-I-R model",
        html: R`
<p>One sick student comes back to school after a break. Will the illness fizzle out or sweep through the building? How many people will be sick on the worst day? The <b>S-I-R model</b> answers these questions with the "rate in and rate out" idea from 8.5, applied to three groups at once.</p>
${BOOK.fig("influenza")}
<h3>Three groups</h3>
<p>Put every person in exactly one group. Each group's size is a function of time $t$ in days.</p>
<ul><li>$S$ = <b>susceptible</b>: healthy, but can catch the disease.</li>
<li>$I$ = <b>infected</b>: sick, and can pass it on.</li>
<li>$R$ = <b>removed</b> (or recovered): no longer sick, can't catch it again and can't spread it.</li></ul>
<p>People move in only one direction: $\;S\longrightarrow I\longrightarrow R$.</p>
<h3>Building the equations</h3>
<p><b>Getting sick.</b> New infections need a susceptible person to meet an infected person. Twice as many of either group means twice as many meetings, so the rate is proportional to the product $SI$.</p>
<p><b>Getting better.</b> Each day a fixed fraction $b$ of the infected people recover, so the rate is $bI$. This is the "only rate out" model from 8.4.</p>
<div class="key"><h4>The S-I-R model</h4>$$\frac{dS}{dt}=-aSI\qquad\frac{dI}{dt}=aSI-bI\qquad\frac{dR}{dt}=bI$$
$a$ measures how easily the disease spreads. $b$ is the fraction of infected people who recover each day, so a person is sick for about $\frac1b$ days on average.</div>
<p>Look at the middle equation: $aSI$ is the <b>rate in</b> (people leaving $S$) and $bI$ is the <b>rate out</b> (people entering $R$). Add all three rates and everything cancels to 0, so the total $S+I+R$ never changes.</p>
<details class="ex" open><summary><h4>Example 8.9: Flu at a boarding school</h4><span class="q">In 1978, flu broke out at an English boarding school with 763 boys. One boy started it. The model $a=0.0026$, $b=0.5$ fits this outbreak well. Write the equations and find each rate at the start, when $S=762$, $I=1$ and $R=0$.</span></summary><div class="work">
$$\frac{dS}{dt}=-0.0026SI\qquad\frac{dI}{dt}=0.0026SI-0.5I\qquad\frac{dR}{dt}=0.5I$$
$\frac{dS}{dt}=-0.0026(762)(1)\approx-1.98$ boys per day (leaving the healthy group)<br>
$\frac{dI}{dt}=0.0026(762)(1)-0.5(1)\approx1.98-0.5=1.48$ boys per day<br>
$\frac{dR}{dt}=0.5(1)=0.5$ boys per day<br>
Check: $-1.98+1.48+0.5=0$ ✓. Since $\frac{dI}{dt}>0$, the flu is <span class="ans">spreading</span>.</div></details>
<details class="ex"><summary><h4>Example 8.10: Euler's method with three equations</h4><span class="q">Use Euler's method with $\Delta t=1$ day to estimate $S$, $I$ and $R$ after 1 day and after 2 days.</span></summary><div class="work">
It is still Want = Know + Rate × Gap, done once for each group. Always use the <b>old</b> values to find all three rates before you update anything.<br>
<b>Day 1</b> (rates from Example 8.9):
$$S\approx762-1.98(1)=760.02\quad I\approx1+1.48(1)=2.48\quad R\approx0+0.5(1)=0.5$$
<b>Day 2.</b> New infections: $0.0026(760.02)(2.48)\approx4.90$. Recoveries: $0.5(2.48)=1.24$.
$$S\approx760.02-4.90=755.12\quad I\approx2.48+4.90-1.24=6.14\quad R\approx0.5+1.24=1.74$$
Check the total: $755.12+6.14+1.74=763$ ✓</div></details>
<h3>When does the epidemic peak?</h3>
<p>The number of sick people is highest when $\frac{dI}{dt}=0$, just like finding a maximum in Chapter 4. Factor out $I$:</p>
$$\frac{dI}{dt}=aSI-bI=I(aS-b)$$
<p>Since $I$ is positive, the sign depends only on $aS-b$.</p>
<div class="key"><h4>The threshold value: $S=\dfrac ba$</h4>
<ul><li>If $S>\frac ba$, then $\frac{dI}{dt}>0$ and the number of sick people is <b>rising</b>.</li>
<li>If $S<\frac ba$, then $\frac{dI}{dt}<0$ and the number of sick people is <b>falling</b>.</li>
<li>The peak happens at the moment $S=\frac ba$. If $S$ starts at or below $\frac ba$, there is no epidemic.</li></ul></div>
<details class="ex" open><summary><h4>Example 8.11: The threshold at the boarding school</h4><span class="q">Find the threshold for $a=0.0026$ and $b=0.5$. Will there be an epidemic?</span></summary><div class="work">
$$\frac ba=\frac{0.5}{0.0026}\approx192.3$$
The school started with $S_0=762$ susceptible boys, far above the threshold, so <span class="ans">yes, an epidemic</span>. The number of sick boys keeps growing until only about 192 boys are still susceptible.</div></details>
<div class="tip">An epidemic can end before everyone has been sick. It dies down once there are too few susceptible people left to keep it going.</div>
<div data-widget="sir"></div>
<p><b>Try these in the figure:</b></p>
<ol><li>Leave the settings at the boarding school values. On what day do the most boys have the flu? What is $S$ at that moment?</li>
<li>Lower $a$, as if students washed their hands and kept their distance. What happens to the height and the day of the peak? This is "flattening the curve."</li>
</ol>
<h3>The trajectory: $I$ against $S$</h3>
<p>There is a second way to picture an epidemic. Put $S$ on the horizontal axis and $I$ on the vertical axis, and follow the point $(S,I)$ as time passes. The path it traces is called a <b>trajectory</b>. It starts at $(S_0,I_0)=(762,1)$ on the far right. Because $S$ can only go down, the point always moves <b>left</b>. It climbs while $S$ is above the threshold, reaches its highest point at $S=\frac ba$, and then comes down.</p>
<details class="ex"><summary><h4>Example 8.12: The most boys sick at once</h4><span class="q">Use an antiderivative to find the largest value of $I$ for the boarding school.</span></summary><div class="work">
We can't write formulas for $S(t)$ and $I(t)$, but we can find $I$ in terms of $S$. By the chain rule $\frac{dI}{dt}=\frac{dI}{dS}\cdot\frac{dS}{dt}$, so divide the two rates:
$$\frac{dI}{dS}=\frac{aSI-bI}{-aSI}=-1+\frac ba\cdot\frac1S=-1+\frac{192.3}{S}$$
The right side has only $S$ in it, so take the antiderivative:
$$I=-S+192.3\ln S+C$$
At the start $S=762$ and $I=1$, so $C=1+762-192.3\ln762$. The peak is at $S=192.3$:
$$I=-192.3+192.3\ln(192.3)+763-192.3\ln(762)\approx\;$$ <span class="ans">306 boys</span> sick at the same time, about 40% of the school.</div></details>
<h3>How many people should be vaccinated?</h3>
<p>Vaccinating a healthy person takes them out of $S$ <b>without adding anyone to $I$</b>. On the graph of $I$ against $S$, that moves the starting point straight to the <b>left</b>, parallel to the $S$-axis. The disease itself is the same, so the threshold $\frac ba$ stays where it is.</p>
<div class="key"><h4>Avoiding an epidemic</h4>Vaccinate enough people that the starting value $S_0$ is at or below the threshold: $$S_0\le\frac ba$$
Number to vaccinate $=$ (susceptible people now) $-\;\frac ba$, rounded up.</div>
<details class="ex" open><summary><h4>Example 8.13: Vaccinating the boarding school</h4><span class="q">How many of the 762 healthy boys would need a vaccine to prevent the flu epidemic? What if only 400 were vaccinated?</span></summary><div class="work">
The threshold is $192.3$, so we need $S_0\le192.3$. Since $762-192.3=569.7$, vaccinate <span class="ans">570 boys</span>, which is $\frac{570}{762}\approx75\%$ of them.<br>
The starting point moves left from $(762,1)$ to $(192,1)$. Now $\frac{dI}{dt}\le0$ from the first day, so $I$ only falls. The unvaccinated 25% are protected too, because the flu can't find enough people to infect. This is called <b>herd immunity</b>.<br>
With only 400 vaccinated, $S_0=362$. That is still above 192.3, so the flu does spread, but the peak is only about <b>49 boys</b> instead of 306. Vaccinating some people helps even when it doesn't stop the epidemic.</div></details>
<div data-widget="sir" data-view="1" data-vac="400"></div>
<p><b>Try it:</b> slide "Vaccinated before it starts" and watch the starting point move left. The faint curve is the epidemic with no vaccine. What is the smallest number that keeps the trajectory from climbing? Then raise $a$ to make the disease more contagious. Does it take more vaccine or less?</p>
<h3>Does it match what really happened?</h3>
<p>The school counted the boys in bed each day. These counts were read from a published graph, so they are approximate. Day 0 is the first day of the count.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Boys sick each day, scrollable table"><table class="mini"><thead><tr><th scope="col">Day</th>${SIRDATA.map((r) => `<th scope="col">${r[0]}</th>`).join("")}</tr></thead><tbody>
<tr><th scope="row">In bed</th>${SIRDATA.map((r) => `<td>${r[1]}</td>`).join("")}</tr>
<tr><th scope="row">Model $I$</th>${SIRDATA.map((r) => `<td>${r[2]}</td>`).join("")}</tr></tbody></table></div>
<p>The model gets the timing and height of the peak right. It is not perfect: it predicts that about 747 boys would catch the flu, but the school reported 512 sick. The model assumes every boy is equally likely to meet every other boy and that everyone can catch it. A model is a simplification, so always ask what it leaves out.</p>
<p class="muted">Source of the outbreak: "Influenza in a boarding school," <i>British Medical Journal</i>, 1978, vol. 1, p. 587.</p>
<h3>Running the S-I-R model in Python</h3>
<p>By hand, two days took a while. Python can take 140 small steps instantly. This is the Euler code from <button class="linkbtn" data-go="s-cooling">8.3</button> with three equations instead of one. Copy it and run it on the <a href="https://cpffl2001.github.io/calculus/python.html" target="_blank" rel="noopener">course Python page</a>.</p>
<div class="codehead"><b>Python</b><button class="btn ghost" data-copy="pycode3">Copy code</button></div>
<pre id="pycode3" tabindex="0">import matplotlib.pyplot as plt

# 1. the disease
a = 0.0026     # how easily it spreads
b = 0.5        # fraction of sick people who recover each day

# 2. the starting values (763 boys)
S = 762; I = 1; R = 0

# 3. time: run for 14 days with a step of 0.1 day
t = 0; tf = 14; h = 0.1
n = round(tf/h)

# 4. lists that remember every step for the graph
t_plot = [t]; S_plot = [S]; I_plot = [I]; R_plot = [R]
peak = I; peak_day = t

print('day \t S \t I \t R')
print('%.0f \t %.1f \t %.1f \t %.1f' % (t, S, I, R))

# 5. Euler's method
for i in range(1, n+1):
    # the three rates, all found from the OLD values
    dS = -a*S*I
    dI = a*S*I - b*I
    dR = b*I
    # new = old + rate * step
    S = S + dS*h
    I = I + dI*h
    R = R + dR*h
    t = i*h
    # save this step
    t_plot.append(t); S_plot.append(S); I_plot.append(I); R_plot.append(R)
    # is this the most people sick so far?
    if I > peak:
        peak = I; peak_day = t
    # print once per day (every 10 steps)
    if i % 10 == 0:
        print('%.0f \t %.1f \t %.1f \t %.1f' % (t, S, I, R))

# 6. the answers
print('Peak: about %.0f sick on day %.1f' % (peak, peak_day))
print('Threshold b/a = %.1f' % (b/a))

# 7. the graph
plt.plot(t_plot, S_plot, 'b-')
plt.plot(t_plot, I_plot, 'r-')
plt.plot(t_plot, R_plot, 'g--')
plt.legend(['Susceptible', 'Infected', 'Removed'])
plt.xlabel('days'); plt.ylabel('number of boys')
plt.show()</pre>
<h3>What the code is doing</h3>
<ol><li><b>The disease.</b> <code>a</code> and <code>b</code> are the two numbers in the equations. Change them and you have a different disease.</li>
<li><b>The starting values.</b> One sick boy and 762 who can catch it. <code>S</code>, <code>I</code> and <code>R</code> always hold the <i>current</i> values, the "Know" part of Want = Know + Rate × Gap.</li>
<li><b>Time.</b> <code>h</code> is $\Delta t$. With 14 days and steps of 0.1 day, <code>n</code> is $14/0.1=140$ steps.</li>
<li><b>The lists.</b> Python forgets the old value each time <code>S</code> changes, so we save every value for the graph.</li>
<li><b>The loop.</b> This is Example 8.10, repeated 140 times. First come the three rates (<code>dS</code>, <code>dI</code>, <code>dR</code>), and only then the updates. If you changed <code>S</code> before finding <code>dI</code>, you would be mixing new and old values. The line <code>if i % 10 == 0</code> asks "is <code>i</code> a multiple of 10?" so it prints one line per day.</li>
<li><b>The answers.</b> The code kept track of the largest <code>I</code> it saw and the day it happened.</li>
<li><b>The graph.</b> Three curves on the same axes, one for each group.</li></ol>
<h3>What the output is telling you</h3>
<div class="scroll" tabindex="0" role="region" aria-label="Selected lines of the Python output"><table class="mini"><thead><tr><th scope="col">day</th><th scope="col">S</th><th scope="col">I</th><th scope="col">R</th><th scope="col" style="text-align:left">What is happening</th></tr></thead><tbody>
<tr><td>0</td><td>762.0</td><td>1.0</td><td>0.0</td><td style="text-align:left;white-space:normal;min-width:200px">One sick boy.</td></tr>
<tr><td>2</td><td>742.6</td><td>15.5</td><td>5.0</td><td style="text-align:left;white-space:normal;min-width:200px">Looks harmless, but $I$ is multiplying quickly.</td></tr>
<tr><td>4</td><td>529.7</td><td>164.1</td><td>69.1</td><td style="text-align:left;white-space:normal;min-width:200px">$S$ is still above 192, so $I$ keeps rising.</td></tr>
<tr><td>5</td><td>288.1</td><td>292.2</td><td>182.6</td><td style="text-align:left;white-space:normal;min-width:200px">Near the peak. $S$ is dropping toward 192.</td></tr>
<tr><td>6</td><td>125.3</td><td>301.4</td><td>336.3</td><td style="text-align:left;white-space:normal;min-width:200px">The peak (day 5.5) has passed. $S$ is below 192, so $I$ is falling.</td></tr>
<tr><td>10</td><td>20.2</td><td>65.0</td><td>677.8</td><td style="text-align:left;white-space:normal;min-width:200px">More boys recover each day than get sick.</td></tr>
<tr><td>14</td><td>14.7</td><td>10.0</td><td>738.2</td><td style="text-align:left;white-space:normal;min-width:200px">Almost over. A few boys never caught it.</td></tr></tbody></table></div>
<p>The last two lines should say <b>Peak: about 313 sick on day 5.5</b> and <b>Threshold b/a = 192.3</b>. Example 8.12 gave an exact peak of 306. Euler is a little off because each step follows a tangent line; try <code>h = 0.01</code> (and print every 100 steps) to get closer.</p>
<div class="no"><b>Watch the step size.</b> If you set <code>h = 1</code> (and change 10 to 1 in the print line), day 9 gives $S\approx-0.8$. A negative number of boys is impossible! The step was too long for a curve that changes this fast.</div>
<h3>Your turn: change the outbreak</h3>
<ol><li><b>Flatten the curve.</b> Sick boys are kept apart, so $a$ drops to 0.0013. Run 30 days (<code>tf = 30</code>). What are the new peak and threshold?</li>
<li><b>Vaccinate.</b> Put $a$ back to 0.0026. Suppose 600 boys were vaccinated before the outbreak. They move out of <code>S</code> and straight into <code>R</code>, never through <code>I</code>: use <code>S = 162; I = 1; R = 600</code>. What happens to $I$, and why?</li></ol>
<details class="ex"><summary><h4>Check your results</h4><span class="q">Run the code yourself first.</span></summary><div class="work">
<b>1.</b> The peak is about <b>117 boys on day 13.4</b>, and the threshold doubles to $\frac{0.5}{0.0013}\approx384.6$. The peak is much lower and comes later, which gives a school nurse or a hospital time to keep up. About 157 boys never get sick.<br>
<b>2.</b> $I$ falls from the very first step. The code reports a peak of about 1 on day 0.0, because $S=162$ is already below the threshold of 192.3. The sick boy recovers before the flu can spread: by day 14 only about 3 healthy boys have caught it.</div></details>`,
        probs: [
          { q: R`A disease has $a=0.001$ and $b=0.2$. Right now $S=500$ and $I=10$. Find $\frac{dI}{dt}$.`, type: "num", a: 3, unit: "people per day", hint: R`$\frac{dI}{dt}=aSI-bI$`, sol: R`$0.001(500)(10)-0.2(10)=5-2=3$ people per day, so it is spreading.` },
          { q: R`For the same disease ($a=0.001$, $b=0.2$), find the threshold value of $S$.`, type: "num", a: 200, unit: "people", hint: R`Set $aS-b=0$ and solve for $S$.`, sol: R`$S=\dfrac ba=\dfrac{0.2}{0.001}=200$ people` },
          { q: R`Later in the same outbreak, $S=150$. What is happening to the number of infected people?`, type: "mc", choices: ["It is increasing", "It is decreasing", "It is at its peak"], a: 1, sol: R`$150$ is below the threshold of $200$, so $aS-b=0.15-0.2<0$ and $\frac{dI}{dt}<0$.` },
          { q: R`Start again from $S=500$, $I=10$ with $a=0.001$, $b=0.2$. Use Euler's method with $\Delta t=1$ to estimate $I$ after <b>2</b> days.`, type: "num", a: 16.835, tol: 0.02, unit: "people", hint: R`Find $S$ and $I$ after 1 day first. You need both for the second step.`, sol: R`Day 1: $S=500-5=495$ and $I=10+3=13$.<br>Day 2: $I=13+0.001(495)(13)-0.2(13)=13+6.435-2.6=16.835$` },
          { q: R`A person with a certain illness is sick for about 4 days on average. What is $b$?`, type: "num", a: 0.25, tol: 0.001, hint: R`The average time sick is about $\frac1b$.`, sol: R`$\dfrac1b=4\Rightarrow b=0.25$ per day` },
          { q: R`A town has 1,000 susceptible people. A flu strain has $a=0.0005$ and $b=0.2$. At least how many people should be vaccinated to prevent an epidemic?`, type: "num", a: 600, tol: 1, unit: "people", hint: R`Find the threshold first. $S_0$ must be at or below it.`, sol: R`Threshold: $\dfrac ba=\dfrac{0.2}{0.0005}=400$. We need $S_0\le400$, so vaccinate $1000-400=600$ people.` },
          { q: R`On the graph of $I$ against $S$, what does vaccinating healthy people do to the starting point?`, type: "mc", choices: ["Moves it straight up", "Moves it to the left, parallel to the $S$-axis", "Moves the threshold to the right"], a: 1, sol: R`Vaccination lowers $S_0$ and leaves $I_0$ alone, so the point slides left. The threshold $\frac ba$ depends only on the disease.` },
          { q: R`Why is $\frac{dS}{dt}+\frac{dI}{dt}+\frac{dR}{dt}=0$?`, type: "mc", choices: ["Everyone eventually recovers", "The total number of people stays the same", "The epidemic is at its peak"], a: 1, sol: R`People move between groups, but nobody enters or leaves the population. A constant total has derivative 0.` }
        ]
      }
    ]
  });
})();
