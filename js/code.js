/* Run the code: one Python program per field for every chapter, shown after "Applications by field".
   Each chapter has one program template (T.chN) and seven sets of field details (BOOK.code.chN.f).
   A field entry holds: s = the story, the pieces the template drops into the program,
   see = what the output and graph should show, p = the "Check yourself" problem,
   own = the one number each student changes to a value they pick (v = its name in the program,
   was = its value here, lo to hi = values that keep the graph sensible, m = what it means).
   Models are simplified teaching models with made-up but realistic numbers. */
(function () {
  const R = String.raw, E = Math.exp, ln = Math.log;
  const n = (q, a, sol, unit, tol) => ({ q, type: "num", a, sol, unit, tol });
  const HEAD = "import numpy as np\nimport matplotlib.pyplot as plt\n";

  const T = {
    /* model, target, algebra, graph */
    ch1: (d) => R`${HEAD}
# 1. the model: ${d.what}
f = lambda ${d.v}: ${d.f}

# 2. the target, and the algebra that solves for ${d.v}
target = ${d.target}
answer = ${d.solve}
print('Answer: %.2f ${d.u}' % answer)

# 3. a table, to see that the answer makes sense
print('${d.u} \t ${d.yu}')
for ${d.v} in [${d.tab}]:
    print('%.2f \t %.2f' % (${d.v}, f(${d.v})))

# 4. the graph
${d.v} = np.linspace(${d.x0}, ${d.x1}, 200)
plt.plot(${d.v}, f(${d.v}), 'b-', label='${d.lab}')
plt.axhline(target, color='red', linestyle='--', label='${d.tlab}')
plt.plot(answer, target, 'ro', markersize=9)
plt.xlabel('${d.xl}')
plt.ylabel('${d.yl}')
plt.title('${d.title}')
plt.legend()
plt.grid(True)
plt.show()`,

    /* secants closing in on the tangent */
    ch2: (d) => R`${HEAD}
# 1. the model: ${d.what}
f = lambda t: ${d.f}

# 2. the instant we care about
a = ${d.a}

# 3. average rate of change from a to a+h, as h shrinks
print('h \t average rate of change')
for h in [${d.hs}]:
    arc = (f(a + h) - f(a))/h
    print('%.3f \t %.4f' % (h, arc))
slope = arc    # the last one, from the smallest h
print('At t = %.2f the rate is about %.2f ${d.ru}' % (a, slope))

# 4. the graph: the curve, two secant lines and the tangent line
t = np.linspace(${d.x0}, ${d.x1}, 200)
plt.plot(t, f(t), 'b-', linewidth=3, label='${d.lab}')
for h, style in [(${d.h1}, 'r--'), (${d.h2}, 'm:')]:
    arc = (f(a + h) - f(a))/h
    plt.plot(t, f(a) + arc*(t - a), style, label='secant, h = ' + str(h))
    plt.plot(a + h, f(a + h), 'ro')
plt.plot(t, f(a) + slope*(t - a), 'g-', label='tangent')
plt.plot(a, f(a), 'ko', markersize=9)
plt.ylim(${d.y0}, ${d.y1})
plt.xlabel('${d.xl}')
plt.ylabel('${d.yl}')
plt.title('${d.title}')
plt.legend()
plt.grid(True)
plt.show()`,

    /* f above f prime, and a check of the derivative rule */
    ch3: (d) => R`${HEAD}
# 1. the model: ${d.what}
f = lambda ${d.v}: ${d.f}

# 2. its derivative, found by hand with the ${d.rule}
fprime = lambda ${d.v}: ${d.fp}

# 3. check the rule: compare it with a difference quotient (tiny h)
h = 0.0001
print('${d.v} \t rule \t check')
for ${d.v} in [${d.tab}]:
    check = (f(${d.v} + h) - f(${d.v}))/h
    print('%.2f \t %.3f \t %.3f' % (${d.v}, fprime(${d.v}), check))

# 4. the point we care about
a = ${d.a}
print('f(a) = %.2f ${d.yu}' % f(a))
print('slope at a = %.2f ${d.ru}' % fprime(a))

# 5. two graphs: the model with its tangent line, then the derivative
${d.v} = np.linspace(${d.x0}, ${d.x1}, 300)
near = np.linspace(a - ${d.w}, a + ${d.w}, 2)
plt.figure(figsize=(7, 8))

plt.subplot(2, 1, 1)
plt.plot(${d.v}, f(${d.v}), 'b-', label='${d.lab}')
plt.plot(near, f(a) + fprime(a)*(near - a), 'r--', label='tangent line')
plt.plot(a, f(a), 'ro', markersize=9)
plt.ylabel('${d.yl}')
plt.title('${d.title}')
plt.legend()
plt.grid(True)

plt.subplot(2, 1, 2)
plt.plot(${d.v}, fprime(${d.v}), 'g-', label='derivative')
plt.plot(a, fprime(a), 'ro', markersize=9)
plt.axhline(0, color='black', linewidth=1)
plt.xlabel('${d.xl}')
plt.ylabel('${d.rl}')
plt.legend()
plt.grid(True)
plt.show()`,

    /* search for the maximum, compare with the critical point (or the inflection point) */
    ch4: (d) => R`${HEAD}
# 1. the model: ${d.what}
${d.par}
f = lambda ${d.v}: ${d.f}

# 2. its derivative, found by hand
fprime = lambda ${d.v}: ${d.fp}

# 3. by hand: ${d.log ? "growth is fastest at the inflection point" : "set the derivative equal to 0 and solve"}
best = ${d.best}
print('By hand: ${d.v} = %.2f, f = %.2f' % (best, f(best)))

# 4. let Python search 1001 values for the largest ${d.log ? "growth rate" : "f"}
xf = ${d.xf}
${d.v} = np.linspace(0, xf, 1001)
i = np.argmax(${d.log ? "fprime" : "f"}(${d.v}))
print('Search:  ${d.v} = %.2f, f = %.2f' % (${d.v}[i], f(${d.v}[i])))
print('Derivative there = %.2f' % fprime(${d.v}[i]))

# 5. two graphs: the model, then its derivative
plt.figure(figsize=(7, 8))
plt.subplot(2, 1, 1)
plt.plot(${d.v}, f(${d.v}), 'b-')
plt.plot(${d.v}[i], f(${d.v}[i]), 'ro', markersize=9, label='${d.mark}')
plt.ylabel('${d.yl}')
plt.title('${d.title}')
plt.legend()
plt.grid(True)

plt.subplot(2, 1, 2)
plt.plot(${d.v}, fprime(${d.v}), 'g-')
plt.plot(${d.v}[i], fprime(${d.v}[i]), 'ro', markersize=9)
plt.axhline(0, color='black', linewidth=1)
plt.xlabel('${d.xl}')
plt.ylabel('${d.rl}')
plt.grid(True)
plt.show()`,

    /* left and right rectangles from data */
    ch5: (d) => R`import matplotlib.pyplot as plt

# 1. the data: ${d.what}
rate = [${d.rate}]
dt = ${d.dt}    # ${d.dtc}

# 2. the time of each measurement
n = len(rate) - 1    # number of rectangles
t = [i*dt for i in range(n + 1)]

# 3. add up rate * dt
left = sum(rate[:-1])*dt     # every rate except the last
right = sum(rate[1:])*dt     # every rate except the first
print('Left estimate:  %.2f ${d.u}' % left)
print('Right estimate: %.2f ${d.u}' % right)
print('Gap between them: %.2f ${d.u}' % abs(right - left))
print('Average of the two: %.2f ${d.u}' % ((left + right)/2))

# 4. two graphs, side by side
plt.figure(figsize=(10, 4.5))
plt.subplot(1, 2, 1)
plt.bar(t[:-1], rate[:-1], width=dt, align='edge', color='gold', edgecolor='black')
plt.plot(t, rate, 'bo-')
plt.xlabel('${d.xl}')
plt.ylabel('${d.yl}')
plt.title('Left: %.2f ${d.u}' % left)

plt.subplot(1, 2, 2)
plt.bar(t[:-1], rate[1:], width=dt, align='edge', color='pink', edgecolor='black')
plt.plot(t, rate, 'bo-')
plt.xlabel('${d.xl}')
plt.title('Right: %.2f ${d.u}' % right)
plt.show()`,

    /* a family of antiderivatives, and the one through the known point */
    ch6: (d) => R`${HEAD}
# 1. the rate we know: ${d.rate}
#    its antiderivative, found by hand (without the + C)
F = lambda t: ${d.F}

# 2. the one value we know
t0 = ${d.t0}
y0 = ${d.y0}    # ${d.y0c}

# 3. solve for C: y0 = F(t0) + C
C = y0 - F(t0)
print('C = %.2f' % C)

# 4. use the formula
t_end = ${d.te}
print('${d.v} \t ${d.yu}')
for t in np.arange(t0, t_end + ${d.st}, ${d.st}):
    print('%.1f \t %.2f' % (t, F(t) + C))

# 5. the graph: same shape, different C
t = np.linspace(t0, t_end, 200)
for shift in [${d.sh}]:
    plt.plot(t, F(t) + C + shift, color='gray', linestyle='--')
plt.plot(t, F(t) + C, 'b-', linewidth=3, label='${d.lab}')
plt.plot(t0, y0, 'ro', markersize=9, label='the value we know')
plt.xlabel('${d.xl}')
plt.ylabel('${d.yl}')
plt.title('${d.title}')
plt.legend()
plt.grid(True)
plt.show()`,

    /* Riemann sums vs. the Fundamental Theorem */
    ch7: (d) => R`${HEAD}
# 1. the rate: ${d.what}
f = lambda t: ${d.f}
# 2. its antiderivative, found by hand
F = lambda t: ${d.F}

# 3. from t = a to t = b
a = 0
b = ${d.b}

# 4. left sums with more and more rectangles
for n in [4, 10, 100, 1000]:
    dt = (b - a)/n
    total = 0
    for i in range(n):
        total = total + f(a + i*dt)*dt
    print('%.0f rectangles: %.3f' % (n, total))

# 5. the Fundamental Theorem: F(b) - F(a)
exact = F(b) - F(a)
print('Exact: %.3f ${d.u}' % exact)

# 6. two graphs: area under the rate, then the total so far
t = np.linspace(a, b, 300)
plt.figure(figsize=(7, 8))
plt.subplot(2, 1, 1)
plt.plot(t, f(t), 'b-')
plt.fill_between(t, f(t), color='gold', alpha=0.6, label='area = %.2f ${d.u}' % exact)
plt.ylim(bottom=0)
plt.ylabel('${d.rl}')
plt.title('${d.title}')
plt.legend()
plt.grid(True)

plt.subplot(2, 1, 2)
plt.plot(t, F(t) - F(a), 'r-')
plt.plot(b, exact, 'ro', markersize=9)
plt.xlabel('${d.xl}')
plt.ylabel('${d.yl}')
plt.grid(True)
plt.show()`,

    /* Euler's method from three starting values */
    ch8: (d) => R`import math
import matplotlib.pyplot as plt

# 1. the differential equation: ${d.what}
${d.par}
dy = lambda y: ${d.dy}

# 2. three different starting values
starts = [${d.starts}]

# 3. time: run to tf with a small step h
tf = ${d.tf}
h = 0.1
n = round(tf/h)

# 4. Euler's method, once for each starting value
for y0 in starts:
    y = y0
    t_plot = [0]
    y_plot = [y]
    for i in range(1, n + 1):
        y = y + dy(y)*h          # new = old + rate * step
        t_plot.append(i*h)
        y_plot.append(y)
    exact = A + (y0 - A)*math.exp(-k*tf)
    print('Start %.1f: Euler ends at %.2f, exact %.2f' % (y0, y, exact))
    plt.plot(t_plot, y_plot, label='start at ' + str(y0))

# 5. the equilibrium, where the rate is 0
print('Equilibrium = %.2f ${d.u}' % A)
plt.axhline(A, color='black', linestyle='--', label='equilibrium')
plt.xlabel('${d.xl}')
plt.ylabel('${d.yl}')
plt.title('${d.title}')
plt.legend()
plt.grid(True)
plt.show()`
  };

  BOOK.code = {
    ch1: {
      idea: R`Every program here does the same three things: it writes a model as a function, uses algebra to find when the model hits a target, and draws the graph so you can see that the answer is right.`,
      steps: [
        R`<b>The model.</b> <code>lambda</code> is Python's short way to write a function. In Python, <code>*</code> is multiply, <code>**</code> is a power, <code>np.exp(x)</code> is $e^x$ and <code>np.log(x)</code> is $\ln x$.`,
        R`<b>The target.</b> <code>answer</code> is the formula you get when you set the model equal to the target and solve by hand.`,
        R`<b>The table.</b> The target value should fall between two rows, and so should your answer.`,
        R`<b>The graph.</b> The red dot is where the model crosses the dashed target line.`
      ],
      f: {
        bio: { name: "When does the culture reach 2,000 cells?", own: { v: "target", was: "2000", lo: 600, hi: 2700, m: "the number of cells the experiment needs" },
          s: R`A culture starts with 500 cells and grows 12% per hour, so $P=500(1.12)^t$. An experiment needs 2,000 cells. How long should you wait?`,
          what: "500 cells growing 12% per hour", v: "t", f: "500*1.12**t", target: "2000", solve: "np.log(target/500)/np.log(1.12)", u: "hours", yu: "cells", tab: "0, 3, 6, 9, 12, 15", x0: 0, x1: 16, lab: "cells", tlab: "cells needed", xl: "hours", yl: "number of cells", title: "Bacterial growth",
          see: R`The answer is <b>12.23 hours</b>. The curve gets steeper as it rises: 12% of a big population is more new cells than 12% of a small one. Since $2000$ is $500$ doubled twice, 12.23 hours is exactly two doubling times.`,
          p: n(R`The experiment now needs 4,000 cells. Change <code>target</code> to 4000 and run it again. How many hours is the wait?`, ln(8) / ln(1.12), R`$4000=500(1.12)^t\Rightarrow t=\dfrac{\ln8}{\ln1.12}\approx18.35$ hours. Twice as many cells costs only one more doubling time (6.12 hours). To see the new dot on the graph, also change 16 to 24 in <code>np.linspace</code>.`, "hours", 0.02) },
        env: { name: "When does CO₂ reach 450 ppm?", own: { v: "target", was: "450", lo: 380, hi: 465, m: "the CO₂ level to reach, in ppm" },
          s: R`Atmospheric CO₂ is modeled by the line $C=2t+370$ ppm, with $t$ in years since 2000. If the trend continues, when does it reach 450 ppm?`,
          what: "370 ppm in 2000, rising 2 ppm per year", v: "t", f: "2*t + 370", target: "450", solve: "(target - 370)/2", u: "years", yu: "ppm", tab: "0, 10, 20, 30, 40, 50", x0: 0, x1: 50, lab: "CO2 level", tlab: "target level", xl: "years since 2000", yl: "CO2 (ppm)", title: "Atmospheric CO2",
          see: R`The answer is <b>40.00 years</b>, which is the year 2040. The graph is a straight line because the model adds the same 2 ppm every year. Real CO₂ is rising a little faster each year, so the true date is likely to be sooner.`,
          p: n(R`Change <code>target</code> to 460. How many years after 2000 does CO₂ reach 460 ppm?`, 45, R`$460=2t+370\Rightarrow t=\dfrac{90}{2}=45$ years, the year 2045.`, "years") },
        opt: { name: "Which lens lets you focus at 25 cm?", own: { v: "target", was: "4", lo: 1, hi: 9, m: "the lens power, in diopters" },
          s: R`A lens with focal length $f$ meters has power $P=\dfrac1f=f^{-1}$ diopters. Which focal length gives a power of 4 diopters?`,
          what: "power is 1 over focal length", v: "x", f: "x**(-1)", target: "4", solve: "1/target", u: "meters", yu: "diopters", tab: "0.1, 0.2, 0.25, 0.5, 1, 2", x0: 0.1, x1: 2, lab: "lens power", tlab: "power needed", xl: "focal length (meters)", yl: "power (diopters)", title: "Lens power and focal length",
          see: R`The answer is <b>0.25 meters</b>, or 25 cm, a common reading distance. The curve drops quickly and then flattens: for short focal lengths, a tiny change in $f$ changes the power a lot.`,
          p: n(R`A patient needs a 2.5 diopter lens. Change <code>target</code> and run it again. What is the focal length?`, 0.4, R`$2.5=\dfrac1f\Rightarrow f=\dfrac1{2.5}=0.4$ m, or 40 cm.`, "m", 0.002) },
        vet: { name: "How big a dog needs 1,000 kcal a day?", own: { v: "target", was: "1000", lo: 100, hi: 1300, m: "the food the dog gets, in kcal per day" },
          s: R`A resting animal needs about $E=70m^{0.75}$ kcal per day, with mass $m$ in kg. A dog in the clinic is being fed 1,000 kcal per day. What size dog is that right for?`,
          what: "daily energy need from body mass", v: "m", f: "70*m**0.75", target: "1000", solve: "(target/70)**(1/0.75)", u: "kg", yu: "kcal per day", tab: "1, 5, 16, 30, 35, 50", x0: 0.5, x1: 60, lab: "energy need", tlab: "food given per day", xl: "body mass (kg)", yl: "energy need (kcal per day)", title: "Resting energy need",
          see: R`The answer is about <b>34.66 kg</b>. The curve bends over because the power 0.75 is less than 1: a dog twice as heavy needs less than twice the food.`,
          p: n(R`A cat is being fed 200 kcal per day. Change <code>target</code> to 200. What body mass is that right for?`, (200 / 70) ** (4 / 3), R`$200=70m^{0.75}\Rightarrow m=\left(\dfrac{200}{70}\right)^{1/0.75}\approx4.05$ kg, a typical cat.`, "kg", 0.02) },
        dent: { name: "How long does a fluoride varnish last?", own: { v: "target", was: "5", lo: 3, hi: 18, m: "the fluoride level to wait for" },
          s: R`Fluoride from a varnish decreases 10% per hour: $C=20(0.9)^t$. When is it down to 5, one quarter of where it began?`,
          what: "starts at 20, loses 10% per hour", v: "t", f: "20*0.9**t", target: "5", solve: "np.log(target/20)/np.log(0.9)", u: "hours", yu: "fluoride", tab: "0, 4, 8, 12, 16, 20", x0: 0, x1: 24, lab: "fluoride level", tlab: "target level", xl: "hours after the varnish", yl: "fluoride level", title: "Fluoride after a varnish",
          see: R`The answer is <b>13.16 hours</b>. One quarter is two half-lives, and the half-life is about 6.58 hours. The curve falls fastest at the start, when there is the most fluoride to lose.`,
          p: n(R`Change <code>target</code> to 2.5, half as much. When is the fluoride down to 2.5?`, ln(1 / 8) / ln(0.9), R`$2.5=20(0.9)^t\Rightarrow t=\dfrac{\ln(1/8)}{\ln0.9}\approx19.74$ hours. Cutting the target in half adds just one more half-life.`, "hours", 0.02) },
        med: { name: "When is the next dose due?", own: { v: "target", was: "50", lo: 15, hi: 180, m: "the lowest amount of drug that works, in mg" },
          s: R`After an injection, $Q=200e^{-0.3t}$ mg of a drug remains after $t$ hours. The drug stops working below 50 mg. When should the next dose be given?`,
          what: "200 mg, leaving at 30% per hour (continuous)", v: "t", f: "200*np.exp(-0.3*t)", target: "50", solve: "np.log(target/200)/(-0.3)", u: "hours", yu: "mg", tab: "0, 2, 4, 6, 8, 10", x0: 0, x1: 12, lab: "drug in the body", tlab: "lowest amount that works", xl: "hours after the injection", yl: "drug (mg)", title: "When is the next dose due?",
          see: R`The answer is <b>4.62 hours</b>. To the left of the red dot the drug is working, and to the right there is too little of it. The next dose should be given by then.`,
          p: n(R`Another drug keeps working down to 25 mg. Change <code>target</code> to 25. When is the next dose due?`, ln(1 / 8) / -0.3, R`$25=200e^{-0.3t}\Rightarrow t=\dfrac{\ln(1/8)}{-0.3}\approx6.93$ hours. Half the target does not double the time. It adds only one half-life, 2.31 hours.`, "hours", 0.02) },
        neuro: { name: "How strong a stimulus gives 40 Hz?", own: { v: "target", was: "40", lo: 10, hi: 50, m: "the firing rate to reach, in Hz" },
          s: R`A neuron's firing rate rises in a straight line with the stimulus: $f=5s+4$ Hz at strength $s$. What strength makes it fire at 40 Hz?`,
          what: "4 Hz at rest, plus 5 Hz per unit of stimulus", v: "s", f: "5*s + 4", target: "40", solve: "(target - 4)/5", u: "units", yu: "Hz", tab: "0, 2, 4, 6, 8, 10", x0: 0, x1: 10, lab: "firing rate", tlab: "target rate", xl: "stimulus strength", yl: "firing rate (Hz)", title: "Stimulus and firing rate",
          see: R`The answer is <b>7.20 units</b>. The line starts at 4 Hz, the rate with no stimulus at all, and climbs 5 Hz for each extra unit.`,
          p: n(R`Change <code>target</code> to 24. What strength makes the neuron fire at 24 Hz?`, 4, R`$24=5s+4\Rightarrow s=\dfrac{20}{5}=4$ units.`, "units") }
      }
    },

    ch2: {
      idea: R`Each program finds average rates of change over shorter and shorter intervals, then draws the secant lines turning into the tangent line. You are watching the limit happen.`,
      steps: [
        R`<b>The model.</b> <code>f</code> is the amount at time $t$. In Python, <code>**</code> is a power and <code>np.exp(x)</code> is $e^x$.`,
        R`<b>The instant.</b> <code>a</code> is the time where we want the exact speed of change.`,
        R`<b>The loop.</b> For each <code>h</code>, Python finds $\dfrac{f(a+h)-f(a)}{h}$. Watch the second column settle down to one number.`,
        R`<b>The graph.</b> The dashed and dotted secant lines use the two largest gaps. The green line uses $h=0.001$, so it is the tangent line for all practical purposes.`
      ],
      f: {
        bio: { name: "How fast is the population growing in year 4?", own: { v: "a", was: "4", lo: 1, hi: 6, m: "the year where you want the growth rate" },
          s: R`A population is $N(t)=1000(1.05)^t$ organisms after $t$ years. How fast is it growing at exactly $t=4$?`,
          what: "1000 organisms growing 5% per year", f: "1000*1.05**t", a: "4", hs: "10, 5, 1, 0.1, 0.001", h1: 10, h2: 5, ru: "organisms per year", x0: 0, x1: 16, y0: 900, y1: 2300, lab: "population", xl: "years", yl: "organisms", title: "Population growth: secants to tangent",
          see: R`The rates fall from 76.44 to <b>59.31 organisms per year</b>. The secant lines are steeper than the tangent because the population grows faster later on, and a long interval includes those later years.`,
          p: n(R`Change <code>a</code> to 10. How fast is the population growing in year 10?`, 1000 * 1.05 ** 10 * ln(1.05), R`About $79.48$ organisms per year. The percent growth is still 5%, but there are more organisms to reproduce.`, "per yr", 0.1) },
        env: { name: "How fast was CO₂ rising in 2015?", own: { v: "a", was: "15", lo: 1, hi: 20, m: "the time where you want the rate, in years since 2000" },
          s: R`The curve $C(t)=370+1.8t+0.02t^2$ ppm, with $t$ in years since 2000, follows measured CO₂ levels closely. How fast was CO₂ rising in 2015?`,
          what: "CO2 in ppm, t years since 2000", f: "370 + 1.8*t + 0.02*t**2", a: "15", hs: "10, 5, 1, 0.1, 0.001", h1: 10, h2: 5, ru: "ppm per year", x0: 0, x1: 30, y0: 365, y1: 445, lab: "CO2 level", xl: "years since 2000", yl: "CO2 (ppm)", title: "Atmospheric CO2: secants to tangent",
          see: R`The rates settle at <b>2.40 ppm per year</b>, close to the 2.43 you get from the data in Applications by field. The curve bends upward, so CO₂ is not just rising, it is rising faster over time. The lines are close together because the bend is slight.`,
          p: n(R`Change <code>a</code> to 25. How fast does the model say CO₂ is rising in 2025?`, 2.8, R`About $2.80$ ppm per year, up from $2.40$ in 2015.`, "ppm/yr", 0.01) },
        opt: { name: "How fast is the pupil closing at half a second?", own: { v: "a", was: "0.5", lo: 0.1, hi: 1.5, m: "the time where you want the rate, in seconds after the light" },
          s: R`After a bright light, a pupil's diameter is $d(t)=3+4e^{-2t}$ mm after $t$ seconds. How fast is it closing at exactly $t=0.5$ seconds?`,
          what: "pupil starts at 7 mm and closes to 3 mm", f: "3 + 4*np.exp(-2*t)", a: "0.5", hs: "1, 0.5, 0.1, 0.01, 0.001", h1: 1, h2: 0.5, ru: "mm per second", x0: 0, x1: 2.5, y0: 2, y1: 7.5, lab: "pupil diameter", xl: "seconds after the light", yl: "pupil diameter (mm)", title: "Pupil reflex: secants to tangent",
          see: R`The rates go from $-1.27$ to <b>$-2.94$ mm per second</b>. Negative means the pupil is shrinking. The long secant looks too flat because it includes the time after the pupil has nearly finished closing.`,
          p: n(R`Change <code>a</code> to 1.5. How fast is the diameter changing then? Include the sign.`, -8 * E(-3), R`About $-0.40$ mm per second. The pupil is still closing, but much more slowly.`, "mm/sec", 0.01) },
        vet: { name: "How fast is the puppy growing at 12 weeks?", own: { v: "a", was: "12", lo: 8, hi: 12, m: "the age where you want the growth rate, in weeks" },
          s: R`A puppy weighed 4.1 kg at 8 weeks, 6.0 kg at 12 weeks and 7.6 kg at 16 weeks. The curve $W(t)=-0.6+0.6625t-0.009375t^2$ passes through all three points. How fast is the puppy growing at 12 weeks?`,
          what: "puppy weight in kg, t in weeks (8 to 16)", f: "-0.6 + 0.6625*t - 0.009375*t**2", a: "12", hs: "4, 2, 1, 0.1, 0.001", h1: 4, h2: 2, ru: "kg per week", x0: 8, x1: 16, y0: 3.5, y1: 8.5, lab: "weight", xl: "age (weeks)", yl: "weight (kg)", title: "Puppy growth: secants to tangent",
          see: R`The rates rise from 0.40 to <b>0.44 kg per week</b> (0.4375 before rounding). That matches the estimate you get by averaging the left and right rates from the table. The curve bends down a little, so growth is slowing as the puppy gets older.`,
          p: n(R`Change <code>a</code> to 9. How fast was the puppy growing at 9 weeks? Use the $h=0.001$ line of the table.`, 0.49375, R`About $0.494$ kg per week, faster than at 12 weeks.`, "kg/wk", 0.005) },
        dent: { name: "How fast does plaque turn acidic?", own: { v: "a", was: "2", lo: 0.5, hi: 5, m: "the time where you want the rate, in minutes after the drink" },
          s: R`After a sugary drink, the pH of plaque is modeled by $p(t)=5.2+1.8e^{-0.36t}$, with $t$ in minutes. It falls from 7.0 to about 5.5 in 5 minutes, and below 5.5 enamel starts to dissolve. How fast is pH falling at 2 minutes?`,
          what: "plaque pH after a sugary drink", f: "5.2 + 1.8*np.exp(-0.36*t)", a: "2", hs: "5, 3, 1, 0.1, 0.001", h1: 5, h2: 3, ru: "pH units per minute", x0: 0, x1: 10, y0: 4.8, y1: 7.2, lab: "plaque pH", xl: "minutes after the drink", yl: "pH", title: "Plaque pH: secants to tangent",
          see: R`The rates settle at <b>$-0.32$ pH units per minute</b> ($-0.3154$ in the table). The steepest part of the curve is right at the start, so it makes sense to rinse with water right away.`,
          p: n(R`Change <code>a</code> to 0. How fast is the pH falling right after the drink? Include the sign.`, -0.648, R`About $-0.65$ pH units per minute, twice as fast as at 2 minutes.`, "per min", 0.005) },
        med: { name: "How fast is blood glucose rising 10 minutes after a meal?", own: { v: "a", was: "10", lo: 1, hi: 80, m: "the time where you want the rate, in minutes after the meal" },
          s: R`Blood glucose after a meal is modeled by $g(t)=90+5.56te^{-0.04t}$ mg/dL after $t$ minutes. It is about 140 at 30 minutes and 120 at 60 minutes. How fast is it rising at 10 minutes?`,
          what: "blood glucose after a meal", f: "90 + 5.56*t*np.exp(-0.04*t)", a: "10", hs: "40, 15, 1, 0.1, 0.001", h1: 40, h2: 15, ru: "mg/dL per minute", x0: 0, x1: 120, y0: 80, y1: 160, lab: "blood glucose", xl: "minutes after the meal", yl: "glucose (mg/dL)", title: "Blood glucose: secants to tangent",
          see: R`The rates climb to <b>2.24 mg/dL per minute</b>. The $h=40$ secant is nearly flat because glucose goes up and comes back down inside that interval. An average can hide a lot, which is why the instantaneous rate matters.`,
          p: n(R`Change <code>a</code> to 40. What is the rate then? Include the sign.`, 5.56 * E(-1.6) * -0.6, R`About $-0.67$ mg/dL per minute. The rate is negative: insulin is bringing glucose back down.`, "mg/dL/min", 0.01) },
        neuro: { name: "How fast does the membrane potential jump?", own: { v: "a", was: "0", lo: 0, hi: 3, m: "the time where you want the rate, in milliseconds" },
          s: R`When a channel opens, a membrane's potential is $V(t)=-70+30(1-e^{-t})$ mV after $t$ milliseconds. How fast is it changing the instant the channel opens, at $t=0$?`,
          what: "membrane potential rising from -70 mV", f: "-70 + 30*(1 - np.exp(-t))", a: "0", hs: "2, 1, 0.1, 0.01, 0.001", h1: 2, h2: 1, ru: "mV per ms", x0: 0, x1: 5, y0: -75, y1: -35, lab: "membrane potential", xl: "milliseconds", yl: "potential (mV)", title: "Membrane potential: secants to tangent",
          see: R`The rates climb from 12.97 to 29.99, so the limit is <b>30 mV per ms</b>. The tangent line shows where the potential would go if it kept its starting speed. The real curve levels off at $-40$ mV.`,
          p: n(R`Change <code>a</code> to 1. How fast is the potential changing 1 ms after the channel opens?`, 30 * E(-1), R`About $11.03$ mV per ms, already less than half the starting rate.`, "mV/ms", 0.03) }
      }
    },

    ch3: {
      idea: R`Each program takes a derivative you can find with this chapter's rules, checks it against a difference quotient, and graphs the model right above its derivative.`,
      steps: [
        R`<b>The model</b>, written as a Python function.`,
        R`<b>The derivative.</b> Python did not find this. You type in what you found by hand.`,
        R`<b>The check.</b> The "rule" and "check" columns should agree to two or three digits. If they don't, there is a mistake in the derivative. You can use this on any homework problem.`,
        R`<b>The point.</b> <code>a</code> is the input where we want the slope.`,
        R`<b>The graphs.</b> The height of the red dot on the bottom graph is the slope of the red tangent line on the top graph.`
      ],
      f: {
        bio: { name: "Does an extra kilogram cost a big animal less?", own: { v: "a", was: "16", lo: 13, hi: 48, m: "the body mass of the animal, in kg" },
          s: R`Metabolic rate is about $M=70m^{0.75}$ kcal per day for an animal of mass $m$ kg. How much more energy does one extra kilogram cost a 16 kg animal? Is it the same for every animal?`,
          what: "metabolic rate from body mass", v: "m", f: "70*m**0.75", rule: "power rule", fp: "52.5*m**(-0.25)", tab: "1, 5, 16, 30, 60", a: "16", w: 12, yu: "kcal per day", ru: "kcal per day per kg", x0: 1, x1: 60, lab: "metabolic rate", yl: "kcal per day", rl: "kcal per day, per kg", xl: "body mass (kg)", title: "Metabolic rate and its derivative",
          see: R`At 16 kg the animal uses 560 kcal per day, and the slope is <b>26.25 kcal per day per kg</b>. The bottom graph is positive but falling: every kilogram costs energy, but each new kilogram costs less than the one before.`,
          p: n(R`Change <code>a</code> to 40. What is the slope for a 40 kg animal?`, 52.5 * 40 ** -0.25, R`$M'(40)=52.5(40)^{-0.25}\approx20.88$ kcal per day per kg, less than the 26.25 for a 16 kg animal.`, "kcal/day/kg", 0.02) },
        env: { name: "How quickly does a spill clear?", own: { v: "a", was: "2", lo: 1.5, hi: 8, m: "the day after the spill" },
          s: R`After a chemical spill, the concentration in a stream is $C(t)=\dfrac{12}{1+t}$ ppm after $t$ days. How fast is it falling on day 2?`,
          what: "spill concentration", v: "t", f: "12/(1 + t)", rule: "chain rule (or quotient rule)", fp: "-12/(1 + t)**2", tab: "0, 1, 2, 5, 10", a: "2", w: 1.5, yu: "ppm", ru: "ppm per day", x0: 0, x1: 10, lab: "concentration", yl: "ppm", rl: "ppm per day", xl: "days after the spill", title: "Spill concentration and its derivative",
          see: R`On day 2 the concentration is 4 ppm and the slope is <b>$-1.33$ ppm per day</b>. The bottom graph is always below zero, so the stream is always getting cleaner. It rises toward zero because the cleanup keeps slowing down.`,
          p: n(R`Change <code>a</code> to 5. How fast is the concentration changing on day 5? Include the sign.`, -12 / 36, R`$C'(5)=-\dfrac{12}{36}\approx-0.33$ ppm per day, four times slower than on day 2.`, "ppm/day") },
        opt: { name: "When does the eye drop stop lowering pressure?", own: { v: "a", was: "1", lo: 1, hi: 11, m: "the time since the eye drop, in hours" },
          s: R`After a glaucoma eye drop, eye pressure is $P(t)=22-6te^{-0.5t}$ mmHg after $t$ hours. How fast is pressure changing after 1 hour, and when does it start to rise again?`,
          what: "eye pressure after a drop", v: "t", f: "22 - 6*t*np.exp(-0.5*t)", rule: "product rule", fp: "-6*np.exp(-0.5*t)*(1 - 0.5*t)", tab: "0, 1, 2, 4, 8", a: "1", w: 0.9, yu: "mmHg", ru: "mmHg per hour", x0: 0, x1: 12, lab: "eye pressure", yl: "mmHg", rl: "mmHg per hour", xl: "hours after the drop", title: "Eye pressure and its derivative",
          see: R`After 1 hour the pressure is 18.36 mmHg and changing at <b>$-1.82$ mmHg per hour</b>. The derivative crosses zero at 2 hours. That is exactly where the top graph hits its lowest pressure, and after it the drop is wearing off.`,
          p: n(R`Change <code>a</code> to 4. What is the rate of change after 4 hours? Include the sign.`, 6 * E(-2), R`$P'(4)=-6e^{-2}(1-2)=6e^{-2}\approx0.81$ mmHg per hour. It is positive, so pressure is climbing back up.`, "mmHg/hr") },
        vet: { name: "How fast does the drug leave the horse?", own: { v: "a", was: "3", lo: 3, hi: 17, m: "the time since the dose, in hours" },
          s: R`A horse's drug level is $f(t)=40e^{-0.2t}$ mg/L after $t$ hours. How fast is the level dropping at 3 hours?`,
          what: "drug level in a horse", v: "t", f: "40*np.exp(-0.2*t)", rule: "exponential rule", fp: "-8*np.exp(-0.2*t)", tab: "0, 1, 3, 6, 12", a: "3", w: 2.5, yu: "mg/L", ru: "mg/L per hour", x0: 0, x1: 20, lab: "drug level", yl: "mg/L", rl: "mg/L per hour", xl: "hours", title: "Drug level in a horse and its derivative",
          see: R`At 3 hours the level is 21.95 mg/L and changing at <b>$-4.39$ mg/L per hour</b>. The two graphs have the same shape, one upside down. The rate is always $-0.2$ times the amount: the horse clears 20% per hour of whatever is there.`,
          p: n(R`Change <code>a</code> to 0. How fast is the level changing right after the dose? Include the sign.`, -8, R`$f'(0)=-8e^0=-8$ mg/L per hour, the fastest it ever drops.`, "mg/L/hr") },
        dent: { name: "Is the fluoride still rising after 15 minutes?", own: { v: "a", was: "0.25", lo: 0.2, hi: 5.5, m: "the time since the tablet, in hours" },
          s: R`After a fluoride tablet, the level in saliva is modeled by $C(t)=5te^{-t}$ after $t$ hours. Is it still rising after a quarter of an hour, and how fast?`,
          what: "fluoride in saliva", v: "t", f: "5*t*np.exp(-t)", rule: "product rule", fp: "5*np.exp(-t)*(1 - t)", tab: "0, 0.25, 0.5, 1, 2, 4", a: "0.25", w: 0.2, yu: "units", ru: "units per hour", x0: 0, x1: 6, lab: "fluoride level", yl: "fluoride level", rl: "units per hour", xl: "hours after the tablet", title: "Fluoride in saliva and its derivative",
          see: R`The slope at 0.25 hours is <b>2.92 units per hour</b>. It is positive, so fluoride is still rising. The derivative crosses zero at 1 hour, right under the peak of the top graph.`,
          p: n(R`Change <code>a</code> to 2. How fast is the level changing at 2 hours? Include the sign.`, -5 * E(-2), R`$C'(2)=5e^{-2}(1-2)\approx-0.68$ units per hour. The level is now falling.`, "per hour") },
        med: { name: "Is a bigger dose still worth it?", own: { v: "a", was: "3", lo: 3, hi: 17, m: "the dose, in mg" },
          s: R`A patient's response to a dose of $D$ mg is $R(D)=\dfrac{50D}{2+D}$. How much more response does one extra mg buy at a dose of 3 mg?`,
          what: "response to a dose D", v: "D", f: "50*D/(2 + D)", rule: "quotient rule", fp: "100/(2 + D)**2", tab: "0, 1, 3, 8, 18", a: "3", w: 2.5, yu: "units", ru: "units per mg", x0: 0, x1: 20, lab: "response", yl: "response", rl: "response per mg", xl: "dose (mg)", title: "Dose response and its derivative",
          see: R`At 3 mg the response is 30 and the slope is <b>4 units per mg</b>. The bottom graph drops quickly toward zero: the first milligrams do most of the work, and very large doses add risk with little extra benefit.`,
          p: n(R`Change <code>a</code> to 8. How much response does one extra mg buy at a dose of 8 mg?`, 1, R`$R'(8)=\dfrac{100}{10^2}=1$ unit per mg, only a quarter of its value at 3 mg.`, "per mg") },
        neuro: { name: "How fast does a synapse open?", own: { v: "a", was: "0.25", lo: 0.2, hi: 2.8, m: "the time since the signal, in milliseconds" },
          s: R`After a signal arrives, the conductance of a synapse is $g(t)=8te^{-2t}$ after $t$ ms. How fast is it rising at 0.25 ms?`,
          what: "synaptic conductance", v: "t", f: "8*t*np.exp(-2*t)", rule: "product rule", fp: "8*np.exp(-2*t)*(1 - 2*t)", tab: "0, 0.25, 0.5, 1, 2", a: "0.25", w: 0.2, yu: "units", ru: "units per ms", x0: 0, x1: 3, lab: "conductance", yl: "conductance", rl: "conductance per ms", xl: "milliseconds", title: "Synaptic conductance and its derivative",
          see: R`The slope at 0.25 ms is <b>2.43 units per ms</b>. The derivative crosses zero at 0.5 ms, where the conductance peaks. The synapse opens quickly (large positive rate) and closes slowly (small negative rate).`,
          p: n(R`Change <code>a</code> to 1. How fast is the conductance changing at 1 ms? Include the sign.`, -8 * E(-2), R`$g'(1)=8e^{-2}(1-2)\approx-1.08$ units per ms. The channels are closing.`, "per ms") }
      }
    },

    ch4: {
      idea: R`Each program finds a "best" or "fastest" point two ways: by hand with a derivative, and by having Python search 1,001 values. Then it draws the model above its derivative so you can see why the calculus works.`,
      steps: [
        R`<b>The model.</b> The constants have names, so you can change one number and the whole program follows.`,
        R`<b>The derivative</b>, found by hand.`,
        R`<b>By hand.</b> <code>best</code> is the formula you get from the calculus: a critical point for a peak, or the inflection point for the fastest growth.`,
        R`<b>The search.</b> <code>np.argmax</code> finds which of the 1,001 values is largest. It should agree with your work by hand, up to a little rounding, because it can only try those values.`,
        R`<b>The graphs.</b> At a peak of $f$, the derivative crosses zero. Where $f$ grows fastest, the derivative is at <i>its</i> peak.`
      ],
      f: {
        bio: { log: 1, name: "When is the fish population growing fastest?", own: { v: "k", was: "0.4", lo: 0.2, hi: 0.9, m: "how quickly the fish population grows" },
          s: R`A lake's fish population is $P=\dfrac{5000}{1+24e^{-0.4t}}$ after $t$ years. When is it growing fastest, and how many fish are there then? Managers often try to keep a fishery near this size.`,
          what: "logistic growth", par: "L = 5000    # carrying capacity\nA = 24\nk = 0.4     # growth constant", v: "t", f: "L/(1 + A*np.exp(-k*t))", fp: "L*A*k*np.exp(-k*t)/(1 + A*np.exp(-k*t))**2", best: "np.log(A)/k", xf: "25", mark: "fastest growth", yl: "fish", rl: "fish per year", xl: "years", title: "Logistic growth of a fish population",
          see: R`Growth is fastest at <b>7.95 years</b>, when there are <b>2,500 fish</b>, half the carrying capacity. The growth rate there is 500 fish per year. (The search says about 2,502 fish because it only tries times 0.025 years apart.) Before that point the graph is concave up, and after it concave down.`,
          p: n(R`Change <code>k</code> to 0.8. When is growth fastest now?`, ln(24) / 0.8, R`$t=\dfrac{\ln24}{0.8}\approx3.97$ years, half the time. The population at that moment is still 2,500, because half the carrying capacity does not depend on $k$.`, "years", 0.02) },
        env: { name: "When is the river most polluted?", own: { v: "b", was: "0.25", lo: 0.1, hi: 0.9, m: "how quickly the river clears the pollutant" },
          s: R`After a storm, runoff gives a river a pollutant level of $C=12te^{-0.25t}$ mg/L after $t$ hours. When is the pollution at its worst, and how high does it get?`,
          what: "surge function A*t*e^(-bt)", par: "A = 12\nb = 0.25", v: "t", f: "A*t*np.exp(-b*t)", fp: "A*np.exp(-b*t)*(1 - b*t)", best: "1/b", xf: "20", mark: "worst pollution", yl: "pollutant (mg/L)", rl: "mg/L per hour", xl: "hours after the storm", title: "River pollution after a storm",
          see: R`The peak is <b>17.66 mg/L at 4 hours</b>, and the derivative there is 0. The level shoots up and then fades slowly, so a water sample taken 4 hours after a storm catches the worst of it.`,
          p: n(R`A faster river has <code>b = 0.5</code>. Change it. What is the peak concentration now?`, 24 / Math.E, R`The peak is at $t=\dfrac1{0.5}=2$ hours, with $C(2)=24e^{-1}\approx8.83$ mg/L. It comes sooner and is half as high.`, "mg/L", 0.02) },
        opt: { name: "Which stripes does the eye see best?", own: { v: "b", was: "0.25", lo: 0.1, hi: 0.9, m: "how quickly the eye loses fine detail" },
          s: R`The eye's contrast sensitivity to stripes is modeled by $S=100xe^{-0.25x}$, where $x$ is how fine the stripes are in cycles per degree. Which stripes are easiest to see?`,
          what: "surge function A*x*e^(-bx)", par: "A = 100\nb = 0.25", v: "x", f: "A*x*np.exp(-b*x)", fp: "A*np.exp(-b*x)*(1 - b*x)", best: "1/b", xf: "24", mark: "best seen", yl: "contrast sensitivity", rl: "change in sensitivity", xl: "stripes (cycles per degree)", title: "Contrast sensitivity of the eye",
          see: R`Sensitivity peaks at <b>4 cycles per degree</b>, with a value of <b>147.15</b>. Very wide stripes (left) and very fine stripes (right) are both harder to see than medium ones.`,
          p: n(R`With a cataract, fine detail is lost sooner. Model this with <code>b = 0.4</code>. Which stripes are easiest to see now?`, 2.5, R`$x=\dfrac1{0.4}=2.5$ cycles per degree. The peak moves left, to wider stripes, and is also lower (about 92).`, "cyc/deg") },
        vet: { name: "What shape gives horses the most room?", own: { v: "L", was: "200", lo: 100, hi: 500, m: "the length of fence you have, in meters" },
          s: R`You have 200 m of fence for a rectangular paddock against a barn, so only three sides need fence. With width $x$, the area is $A=x(200-2x)$. What width gives the largest area?`,
          what: "area of a three-sided paddock", par: "L = 200    # meters of fence", v: "x", f: "x*(L - 2*x)", fp: "L - 4*x", best: "L/4", xf: "L/2", mark: "largest area", yl: "area (square meters)", rl: "change in area per meter", xl: "width x (meters)", title: "Largest paddock against a barn",
          see: R`The best width is <b>50 m, for 5,000 square meters</b>. The side along the barn is then $200-2(50)=100$ m. The derivative is a straight line crossing zero at 50. Too narrow or too wide both waste fence.`,
          p: n(R`Change <code>L</code> to 300 m of fence. What is the largest area now?`, 11250, R`$x=\dfrac{300}{4}=75$ m and $A=75(150)=11{,}250$ m². Fence went up by half, and the area more than doubled.`, "m²") },
        dent: { name: "When is plaque acid at its worst?", own: { v: "s", was: "1", lo: 0.5, hi: 3, m: "how sugary the snack is: 2 means twice the acid from the snack in the story" },
          s: R`After a snack, acid made by plaque is modeled by $A(t)=t^3-12t^2+36t+10$ for $0\le t\le7$, with $t$ in units of 10 minutes. When is acid highest?`,
          what: "acid made by plaque after a snack", par: "s = 1    # how sugary the snack is (1 = the snack in the story)", v: "t", f: "s*(t**3 - 12*t**2 + 36*t) + 10", fp: "s*(3*t**2 - 24*t + 36)", best: "2", xf: "7", mark: "most acid", yl: "acid level", rl: "change in acid", xl: "time (tens of minutes)", title: "Plaque acid after a snack",
          see: R`Acid peaks at <b>$t=2$ (20 minutes) with level 42</b>. The derivative $3(t-2)(t-6)$ crosses zero twice: going down at 2, a local maximum, and going up at 6, a local minimum where saliva has returned the acid to its starting level.`,
          p: n(R`Suppose the model held until $t=10$. Change <code>xf</code> to 10. At what $t$ does Python's search now find the most acid?`, 10, R`$A(10)=170$, much more than $A(2)=42$. The global maximum has moved to an <b>endpoint</b>, where the derivative is not 0. This is why you must always check the endpoints, and why a model should not be used past the times it was built for.`, "") },
        med: { name: "Why does your windpipe squeeze when you cough?", own: { v: "R", was: "1.5", lo: 0.5, hi: 2.5, m: "the resting radius of the windpipe, in cm" },
          s: R`When you cough, your windpipe narrows from resting radius $R$ to $r$. Air speed is $v=k(R-r)r^2$. What radius gives the fastest air when $R=1.5$ cm?`,
          what: "air speed in the windpipe during a cough", par: "R = 1.5    # resting radius (cm)\nk = 1      # a constant; it does not change the best r", v: "r", f: "k*(R - r)*r**2", fp: "k*(2*R*r - 3*r**2)", best: "2*R/3", xf: "R", mark: "fastest air", yl: "air speed (relative)", rl: "change in air speed", xl: "radius r during the cough (cm)", title: "Air speed during a cough",
          see: R`Air moves fastest at <b>$r=1$ cm</b>, two-thirds of the resting radius. Squeeze less and there is little pressure pushing the air. Squeeze more and too little air gets through. X-rays show that windpipes really do narrow by about a third.`,
          p: n(R`A smaller patient's windpipe has a resting radius of 0.9 cm. Change <code>R</code>. What radius gives the fastest air?`, 0.6, R`$r=\frac23(0.9)=0.6$ cm. It is two-thirds of the resting radius for everyone.`, "cm", 0.005) },
        neuro: { log: 1, name: "When are you learning fastest?", own: { v: "k", was: "0.5", lo: 0.25, hi: 1.5, m: "how quickly the person learns" },
          s: R`The percent of a skill you have mastered after $t$ days of practice is $P=\dfrac{100}{1+9e^{-0.5t}}$. On which day are you learning fastest?`,
          what: "logistic learning curve", par: "L = 100    # percent, complete mastery\nA = 9\nk = 0.5    # learning constant", v: "t", f: "L/(1 + A*np.exp(-k*t))", fp: "L*A*k*np.exp(-k*t)/(1 + A*np.exp(-k*t))**2", best: "np.log(A)/k", xf: "12", mark: "fastest learning", yl: "percent mastered", rl: "percent per day", xl: "days of practice", title: "A learning curve",
          see: R`Learning is fastest at <b>4.39 days, at 50% mastery</b>, when you gain 12.5 percentage points per day. After that you keep improving, but each day adds less. A slowdown after the halfway point is what the model predicts, not a sign of failure.`,
          p: n(R`A better study method raises <code>k</code> to 0.8. When is learning fastest now?`, ln(9) / 0.8, R`$t=\dfrac{\ln9}{0.8}\approx2.75$ days. It still happens at 50% mastery.`, "days", 0.02) }
      }
    },

    ch5: {
      idea: R`Each program takes a list of measured rates, adds up rate × time with left and right rectangles, and draws both sets. The true total is trapped between the two estimates.`,
      steps: [
        R`<b>The data.</b> <code>rate</code> is a list of measurements, and <code>dt</code> is the gap $\Delta t$ between them.`,
        R`<b>The times.</b> There is one fewer rectangle than there are measurements.`,
        R`<b>The sums.</b> <code>rate[:-1]</code> means "all but the last" (left sum) and <code>rate[1:]</code> means "all but the first" (right sum).`,
        R`<b>The graphs.</b> Gold rectangles use the rate at the left end of each interval, and pink ones use the right end. See which set sticks out above the blue data and which leaves gaps below it.`
      ],
      f: {
        bio: { name: "How much did the tree grow?", own: { v: "dt", was: "2", lo: 0.5, hi: 5, m: "the number of years between measurements" },
          s: R`A young tree's growth rate is measured every 2 years for 6 years: 10, 14, 17 and 19 cm per year. About how much taller did it get?`,
          what: "growth rate in cm per year", rate: "10, 14, 17, 19", dt: "2", dtc: "years between measurements", u: "cm", xl: "years", yl: "growth rate (cm per year)",
          see: R`Left gives <b>82 cm</b> and right gives <b>100 cm</b>, so the tree grew between 82 and 100 cm. The rate is increasing, so the left rectangles fit under the data (lower estimate) and the right ones stick out above it (upper estimate).`,
          p: n(R`At year 8 the rate is 20 cm per year. Add it to the end of the list: <code>rate = [10, 14, 17, 19, 20]</code>. What is the upper estimate for all 8 years?`, 140, R`$2(14+17+19+20)=140$ cm, the right sum.`, "cm") },
        env: { name: "How much did the factory emit?", own: { v: "dt", was: "1", lo: 0.5, hi: 4, m: "the number of years between measurements" },
          s: R`A factory is cutting its emissions. The rate is 50, 42, 35 and 30 tons per year at years 0, 1, 2 and 3. About how much did it emit in total?`,
          what: "emissions rate in tons per year", rate: "50, 42, 35, 30", dt: "1", dtc: "years between measurements", u: "tons", xl: "years", yl: "emissions (tons per year)",
          see: R`Left gives <b>127 tons</b> and right gives <b>107 tons</b>. The rate is decreasing, so this time <b>left</b> is the upper estimate. The emissions rate is falling, but the total emitted keeps growing.`,
          p: n(R`At year 4 the rate is 28 tons per year. Add 28 to the end of the list. What is the lower estimate for all 4 years?`, 135, R`Decreasing, so right is lower: $1(42+35+30+28)=135$ tons.`, "tons") },
        opt: { name: "How many tears does an eye make?", own: { v: "dt", was: "2", lo: 0.5, hi: 5, m: "the number of minutes between measurements" },
          s: R`An eye irritated by dust makes tears at 1.2, 1.0, 0.9, 0.85 and 0.8 μL per minute, measured every 2 minutes. About how much tear fluid is made in 8 minutes?`,
          what: "tear production in microliters per minute", rate: "1.2, 1.0, 0.9, 0.85, 0.8", dt: "2", dtc: "minutes between measurements", u: "microliters", xl: "minutes", yl: "tears (microliters per minute)",
          see: R`Left gives <b>7.90 μL</b> and right gives <b>7.10 μL</b>. Tear production is slowing down, so left is the upper estimate. The two are only 0.8 μL apart because the rate does not change much.`,
          p: n(R`At 10 minutes the rate is 0.78. Add 0.78 to the end of the list. What is the lower estimate for all 10 minutes?`, 8.66, R`Decreasing, so right is lower: $2(1.0+0.9+0.85+0.8+0.78)=8.66$ μL.`, "μL") },
        vet: { name: "How much IV fluid did the dog get?", own: { v: "dt", was: "1", lo: 0.25, hi: 3, m: "the number of hours between readings" },
          s: R`A dehydrated dog's IV is slowly turned down: 100, 90, 80 and 70 mL per hour at hours 0, 1, 2 and 3. About how much fluid did the dog get?`,
          what: "IV flow in mL per hour", rate: "100, 90, 80, 70", dt: "1", dtc: "hours between readings", u: "mL", xl: "hours", yl: "flow (mL per hour)",
          see: R`Left gives <b>270 mL</b> and right gives <b>240 mL</b>. The flow is decreasing, so left is the upper estimate. The blue dots lie on a straight line, so the average, 255 mL, would be exact if the flow dropped steadily.`,
          p: n(R`Suppose the same four readings were taken every half hour. Change <code>dt</code> to 0.5. What is the gap between the two estimates now?`, 15, R`Left is $135$ and right is $120$, so the gap is $15$ mL, half of the old gap of $30$. Readings that are closer together trap the true total more tightly.`, "mL") },
        dent: { name: "How much saliva does chewing gum make?", own: { v: "dt", was: "5", lo: 1, hi: 10, m: "the number of minutes between measurements" },
          s: R`Chewing sugar-free gum raises saliva flow: 0.3, 0.5, 0.8 and 1.0 mL per minute, measured every 5 minutes. About how much saliva is made in 15 minutes?`,
          what: "saliva flow in mL per minute", rate: "0.3, 0.5, 0.8, 1.0", dt: "5", dtc: "minutes between measurements", u: "mL", xl: "minutes of chewing", yl: "saliva flow (mL per minute)",
          see: R`Left gives <b>8.00 mL</b> and right gives <b>11.50 mL</b>. The flow is increasing, so left is the lower estimate. Without gum, at a steady 0.3 mL per minute, it would be only 4.5 mL. The extra saliva helps wash away acid.`,
          p: n(R`Suppose the same measurements were taken every 2.5 minutes. Change <code>dt</code> to 2.5. What is the gap between the two estimates now?`, 1.75, R`Left is $4$ and right is $5.75$, so the gap is $1.75$ mL, half of the old gap of $3.5$ mL. Measurements that are closer together trap the true total more tightly.`, "mL") },
        med: { name: "How much insulin did the drip give?", own: { v: "dt", was: "1", lo: 0.25, hi: 3, m: "the number of hours between readings" },
          s: R`A patient's insulin drip is turned up over 4 hours: 2, 3, 4, 4.5 and 5 units per hour, recorded every hour. About how much insulin did the patient get?`,
          what: "insulin drip in units per hour", rate: "2, 3, 4, 4.5, 5", dt: "1", dtc: "hours between readings", u: "units", xl: "hours", yl: "insulin (units per hour)",
          see: R`Left gives <b>13.50 units</b> and right gives <b>16.50 units</b>. The rate is increasing, so left is the lower estimate. The gap of 3 units tells the nurse how uncertain the total is.`,
          p: n(R`The drip is at 6 units per hour at hour 5. Add 6 to the end of the list. What is the upper estimate for all 5 hours?`, 22.5, R`Increasing, so right is upper: $1(3+4+4.5+5+6)=22.5$ units.`, "units") },
        neuro: { name: "How many times did the neuron fire?", own: { v: "dt", was: "0.5", lo: 0.1, hi: 2, m: "the number of seconds between measurements" },
          s: R`A neuron responds to a sound by firing at 20, 35, 45, 50 and 52 spikes per second, measured every half second. About how many spikes is that in 2 seconds?`,
          what: "firing rate in spikes per second", rate: "20, 35, 45, 50, 52", dt: "0.5", dtc: "seconds between measurements", u: "spikes", xl: "seconds", yl: "firing rate (spikes per second)",
          see: R`Left gives <b>75 spikes</b> and right gives <b>91 spikes</b>. The rate is increasing, so left is the lower estimate. The steps get smaller toward the right because the neuron is approaching its top speed.`,
          p: n(R`Suppose the same measurements were taken every quarter second. Change <code>dt</code> to 0.25. What is the gap between the two estimates now?`, 8, R`Left is $37.5$ and right is $45.5$, so the gap is $8$ spikes, half of the old gap of $16$.`, "spikes") }
      }
    },

    ch6: {
      idea: R`A rate alone gives a whole family of curves, one for each $C$. Each program uses one known value to find $C$, then draws your curve in blue among its gray relatives.`,
      steps: [
        R`<b>The antiderivative.</b> <code>F</code> is what you get by hand, without the $+\,C$.`,
        R`<b>The known value.</b> At time <code>t0</code> the amount is <code>y0</code>. This is the initial condition.`,
        R`<b>Solve for C.</b> This is the algebra step $C=y_0-F(t_0)$.`,
        R`<b>Use the formula.</b> The table lists $F(t)+C$. <code>np.arange</code> makes the list of times.`,
        R`<b>The graph.</b> Every curve has the same slope at the same time. Only the blue one goes through the red dot.`
      ],
      f: {
        bio: { name: "How big is the population after 2 hours?", own: { v: "y0", was: "10", lo: 1, hi: 50, m: "the starting population, in thousands of cells" },
          s: R`A population of cells, in thousands, grows at $P'(t)=3t^2+2$ thousand per hour. It starts at 10 thousand. How big is it after 2 hours?`,
          rate: "P' = 3t^2 + 2 (thousand cells per hour)", F: "t**3 + 2*t", t0: "0", y0: "10", y0c: "thousand cells at the start", te: "2", st: "0.5", v: "hours", yu: "thousand cells", sh: "-6, -3, 3, 6", lab: "our population", xl: "hours", yl: "cells (thousands)", title: "One growth rate, many starting populations",
          see: R`$C=10$ and the population after 2 hours is <b>22 thousand cells</b>. Every gray curve grows by the same 12 thousand. The rate tells you the change, and the starting value tells you where the change begins.`,
          p: n(R`Suppose the culture starts with 25 thousand cells. Change <code>y0</code>. How many thousand cells are there after 2 hours?`, 37, R`$C=25$, so $P(2)=8+4+25=37$ thousand.`, "thousand") },
        env: { name: "How deep is the sediment after 10 years?", own: { v: "y0", was: "0", lo: 0, hi: 20, m: "the sediment already there at the start, in cm" },
          s: R`Sediment builds up behind a dam at $D'(t)=0.2+0.01t$ cm per year, starting from bare rock. How deep is it after 10 years?`,
          rate: "D' = 0.2 + 0.01t (cm per year)", F: "0.2*t + 0.005*t**2", t0: "0", y0: "0", y0c: "cm of sediment at the start", te: "10", st: "2", v: "years", yu: "cm", sh: "1, 2, 3", lab: "our dam", xl: "years", yl: "sediment depth (cm)", title: "Sediment behind a dam",
          see: R`$C=0$ and the depth after 10 years is <b>2.50 cm</b>. The gray curves are dams that already had 1, 2 or 3 cm. All of them curve up slightly because the buildup is speeding up.`,
          p: n(R`Change <code>t_end</code> to 50. How deep is the sediment after 50 years?`, 22.5, R`$D(50)=0.2(50)+0.005(50)^2=10+12.5=22.5$ cm. Five times as long gives nine times as much.`, "cm") },
        opt: { name: "How long is a child's eye at age 9?", own: { v: "y0", was: "22", lo: 20, hi: 24, m: "the length of the eye at age 1, in mm" },
          s: R`A child's eye grows in length at $L'(t)=\dfrac{0.3}{t}$ mm per year for ages $t\ge1$. At age 1 it is 22 mm long. How long is it at age 9?`,
          rate: "L' = 0.3/t (mm per year)", F: "0.3*np.log(t)", t0: "1", y0: "22", y0c: "mm long at age 1", te: "9", st: "2", v: "age", yu: "mm", sh: "-0.4, -0.2, 0.2, 0.4", lab: "this child", xl: "age (years)", yl: "eye length (mm)", title: "Growth of the eye",
          see: R`$C=22$, because $\ln1=0$, and the length at age 9 is <b>22.66 mm</b>. The curve rises fast and then flattens, since most eye growth happens early. A longer eye is more likely to be nearsighted.`,
          p: n(R`Another child's eye is 22.5 mm long at age 1. Change <code>y0</code>. How long is it at age 9?`, 22.5 + 0.3 * ln(9), R`$L(9)=0.3\ln9+22.5\approx23.16$ mm`, "mm", 0.01) },
        vet: { name: "How heavy is the calf at 30 days?", own: { v: "y0", was: "40", lo: 25, hi: 55, m: "the weight of the calf at birth, in kg" },
          s: R`A calf gains weight at $W'(t)=1.2+0.02t$ kg per day. It weighed 40 kg at birth. How heavy is it at 30 days?`,
          rate: "W' = 1.2 + 0.02t (kg per day)", F: "1.2*t + 0.01*t**2", t0: "0", y0: "40", y0c: "kg at birth", te: "30", st: "5", v: "days", yu: "kg", sh: "-10, -5, 5, 10", lab: "our calf", xl: "age (days)", yl: "weight (kg)", title: "One growth rate, many calves",
          see: R`$C=40$ and the weight at 30 days is <b>85 kg</b>. The gray curves are calves with other birth weights. If they all gain at the same rate, the 5 kg between neighbors at birth is still 5 kg a month later.`,
          p: n(R`A calf weighs 34 kg at birth and gains at the same rate. Change <code>y0</code>. What does it weigh at 30 days?`, 79, R`$W(30)=1.2(30)+0.01(30)^2+34=36+9+34=79$ kg`, "kg") },
        dent: { name: "How much mineral has the enamel lost?", own: { v: "y0", was: "0", lo: 0, hi: 3, m: "the mineral already lost at the start, in units" },
          s: R`Under a poorly fitting retainer, enamel loses mineral at $M'(t)=0.6t^{-1/2}$ units per week. It starts with no loss. How much is lost after 4 weeks?`,
          rate: "M' = 0.6 t^(-1/2) (units per week)", F: "1.2*t**0.5", t0: "0", y0: "0", y0c: "units lost at the start", te: "4", st: "1", v: "weeks", yu: "units lost", sh: "0.5, 1, 1.5", lab: "our tooth", xl: "weeks", yl: "mineral lost (units)", title: "Mineral loss from enamel",
          see: R`$C=0$ and the loss after 4 weeks is <b>2.40 units</b>. Half of that, 1.20 units, is already gone after the first week, so finding the problem early matters. The gray curves are teeth that had already lost some mineral.`,
          p: n(R`Change <code>t_end</code> to 9. How much mineral is lost after 9 weeks?`, 3.6, R`$M(9)=1.2\sqrt9=3.6$ units`, "units") },
        med: { name: "How big is the tumor after 10 months?", own: { v: "y0", was: "0.5", lo: 0.1, hi: 3, m: "the size of the tumor on today's scan, in cubic cm" },
          s: R`A tumor grows at $V'(t)=0.06e^{0.12t}$ cm³ per month. A scan today shows 0.5 cm³. How big will it be in 10 months?`,
          rate: "V' = 0.06 e^(0.12t) (cubic cm per month)", F: "0.5*np.exp(0.12*t)", t0: "0", y0: "0.5", y0c: "cubic cm on today's scan", te: "10", st: "2", v: "months", yu: "cubic cm", sh: "-0.2, 0.2, 0.4", lab: "our patient", xl: "months from now", yl: "tumor volume (cubic cm)", title: "Predicted tumor growth",
          see: R`The volume in 10 months is <b>1.66 cm³</b>, more than three times today's. Here $C=0$ even though the tumor starts at 0.5, because $F(0)=0.5e^0$ is already 0.5. So $C$ is not always the starting value.`,
          p: n(R`Another patient has the same growth rate, but today's scan shows 0.8 cm³. Change <code>y0</code>. What volume does the model predict in 10 months?`, 0.5 * E(1.2) + 0.3, R`$C=0.8-0.5=0.3$, so $V(10)=0.5e^{1.2}+0.3\approx1.96$ cm³`, "cm³", 0.01) },
        neuro: { name: "How much charge builds up on the membrane?", own: { v: "y0", was: "0", lo: 0, hi: 2, m: "the charge on the membrane at the start" },
          s: R`A current $I(t)=2e^{-t}$ flows onto a cell membrane that starts with no charge. How much charge is there at $t=3$ ms?`,
          rate: "Q' = 2 e^(-t) (units of charge per ms)", F: "-2*np.exp(-t)", t0: "0", y0: "0", y0c: "charge at the start", te: "3", st: "0.5", v: "ms", yu: "charge", sh: "-1, -0.5, 0.5, 1", lab: "our membrane", xl: "milliseconds", yl: "charge", title: "Charge building up on a membrane",
          see: R`The charge at 3 ms is <b>1.90</b>. Notice $C=2$ even though the charge starts at 0, because $F(0)=-2$. The curve levels off near 2 as the current fades away.`,
          p: n(R`The membrane starts with a charge of 0.5 instead. Change <code>y0</code>. What value of $C$ does Python print?`, 2.5, R`$0.5=-2e^0+C\Rightarrow C=2.5$`, "") }
      }
    },

    ch7: {
      idea: R`Each program adds up rectangles, more and more of them, and compares the result with the exact answer $F(b)-F(a)$. The second graph shows the total building up as time goes by.`,
      steps: [
        R`<b>The rate</b> you are integrating.`,
        R`<b>The antiderivative</b> you found by hand. No $+\,C$ is needed, because it cancels in $F(b)-F(a)$.`,
        R`<b>The limits</b> of integration, $a$ and $b$.`,
        R`<b>The left sums.</b> The inner loop adds one rectangle, rate × $\Delta t$, at a time.`,
        R`<b>The Fundamental Theorem.</b> One subtraction gives what 1,000 rectangles can only approach.`,
        R`<b>The graphs.</b> The gold area on top equals the height of the red dot at the bottom.`
      ],
      f: {
        bio: { name: "How many bacteria grow in 4 hours?", own: { v: "b", was: "4", lo: 1, hi: 8, m: "the number of hours the bacteria grow" },
          s: R`Bacteria grow at a rate of $4e^{0.5t}$ thousand per hour. How many are added in the first 4 hours? That is $\int_0^4 4e^{0.5t}\,dt$.`,
          what: "thousand bacteria per hour", f: "4*np.exp(0.5*t)", F: "8*np.exp(0.5*t)", b: "4", u: "thousand", rl: "thousand per hour", yl: "thousand added so far", xl: "hours", title: "Bacterial growth rate",
          see: R`The exact total is <b>51.112 thousand</b>. The left sums start too low, at 39.4 with 4 rectangles, and climb toward it, because the rate is increasing. Both graphs bend upward: the faster they grow, the faster the total piles up.`,
          p: n(R`Change <code>b</code> to 6. How many thousand bacteria are added in the first 6 hours?`, 8 * (E(3) - 1), R`$8e^3-8\approx152.68$ thousand. Two more hours tripled the total.`, "thousand", 0.1) },
        env: { name: "How much oil leaks in 10 hours?", own: { v: "b", was: "10", lo: 2, hi: 30, m: "the number of hours the oil leaks" },
          s: R`Oil leaks from a damaged tank at $100e^{-0.2t}$ gallons per hour as the tank empties. How much leaks in the first 10 hours? That is $\int_0^{10}100e^{-0.2t}\,dt$.`,
          what: "gallons of oil per hour", f: "100*np.exp(-0.2*t)", F: "-500*np.exp(-0.2*t)", b: "10", u: "gallons", rl: "leak rate (gallons per hour)", yl: "gallons leaked so far", xl: "hours", title: "Oil leaking from a tank",
          see: R`The exact total is <b>432.332 gallons</b>. The left sums start too high because the leak is slowing down. The bottom graph rises quickly and then flattens, so most of the damage is done early and a fast repair matters.`,
          p: n(R`Change <code>b</code> to 20. How much leaks in the first 20 hours?`, 500 * (1 - E(-4)), R`$-500e^{-0.2t}\Big|_0^{20}=500(1-e^{-4})\approx490.84$ gallons. The second 10 hours add only about 58.5 gallons.`, "gal", 0.1) },
        opt: { name: "How many tears in 10 minutes?", own: { v: "b", was: "10", lo: 2, hi: 30, m: "the number of minutes the eye makes tears" },
          s: R`An irritated eye makes tears at $1.2-0.04t$ μL per minute as it recovers. How much does it make in 10 minutes? That is $\int_0^{10}(1.2-0.04t)\,dt$.`,
          what: "microliters of tears per minute", f: "1.2 - 0.04*t", F: "1.2*t - 0.02*t**2", b: "10", u: "microliters", rl: "tears (microliters per minute)", yl: "microliters so far", xl: "minutes", title: "Tear production",
          see: R`The exact total is <b>10.000 μL</b>. The left sums come down to it from 10.5, because the rate is decreasing. The gold area is a trapezoid, so you can check it with geometry: average height 1.0 times width 10.`,
          p: n(R`Tear production reaches 0 at 30 minutes. Change <code>b</code> to 30. How many μL are made in all?`, 18, R`$(1.2t-0.02t^2)\Big|_0^{30}=36-18=18$ μL`, "μL") },
        vet: { name: "How much drug does the dog absorb?", own: { v: "b", was: "6", lo: 1, hi: 16, m: "the number of hours since the pill" },
          s: R`After a pill, a dog absorbs a drug at $5e^{-0.5t}$ mg per hour. How much has been absorbed after 6 hours? That is $\int_0^6 5e^{-0.5t}\,dt$.`,
          what: "mg absorbed per hour", f: "5*np.exp(-0.5*t)", F: "-10*np.exp(-0.5*t)", b: "6", u: "mg", rl: "absorption (mg per hour)", yl: "mg absorbed so far", xl: "hours", title: "Drug absorption in a dog",
          see: R`The exact total is <b>9.502 mg</b>. The bottom graph is leveling off near 10 mg, the whole pill, so about 95% has been absorbed by 6 hours.`,
          p: n(R`How much is absorbed in just the first 2 hours? Change <code>b</code> to 2.`, 10 * (1 - E(-1)), R`$10(1-e^{-1})\approx6.32$ mg. Nearly two-thirds of the pill is absorbed in the first 2 hours.`, "mg", 0.02) },
        dent: { name: "How much acid does plaque make in 20 minutes?", own: { v: "b", was: "20", lo: 5, hi: 40, m: "the number of minutes until you brush" },
          s: R`Plaque makes acid at a rate of $2+0.1t$ units per minute after a sugary snack. How much is made in 20 minutes? That is $\int_0^{20}(2+0.1t)\,dt$.`,
          what: "units of acid per minute", f: "2 + 0.1*t", F: "2*t + 0.05*t**2", b: "20", u: "units", rl: "acid (units per minute)", yl: "units of acid so far", xl: "minutes", title: "Acid made by plaque",
          see: R`The exact total is <b>60.000 units</b>. The left sums start at 55 and rise toward it, because the rate is increasing. The gold area is a trapezoid with average height 3 and width 20, which confirms the 60.`,
          p: n(R`You brush after 10 minutes, and acid production stops. Change <code>b</code> to 10. How many units were made?`, 25, R`$(2t+0.05t^2)\Big|_0^{10}=20+5=25$ units, less than half of the 20-minute total.`, "units") },
        med: { name: "How much of the drug gets into the blood?", own: { v: "b", was: "8", lo: 2, hi: 24, m: "the number of hours the patch stays on" },
          s: R`A skin patch releases a drug into the blood at $20e^{-0.25t}$ mg per hour. How much is delivered in 8 hours? That is $\int_0^8 20e^{-0.25t}\,dt$.`,
          what: "mg entering the blood per hour", f: "20*np.exp(-0.25*t)", F: "-80*np.exp(-0.25*t)", b: "8", u: "mg", rl: "rate (mg per hour)", yl: "mg delivered so far", xl: "hours", title: "Drug delivered by a patch",
          see: R`The exact total is <b>69.173 mg</b>. The left sums start at 87.9 and come down to it, because the rate is decreasing. The bottom graph is flattening out, so the patch is nearly used up.`,
          p: n(R`Leave the patch on for a full day: change <code>b</code> to 24. How many mg are delivered?`, 80 * (1 - E(-6)), R`$80(1-e^{-6})\approx79.80$ mg. Sixteen more hours add only about 10.6 mg, so it makes sense to change the patch sooner.`, "mg", 0.05) },
        neuro: { name: "How many spikes in 4 seconds?", own: { v: "b", was: "4", lo: 1, hi: 12, m: "the number of seconds you count spikes" },
          s: R`As a light gets brighter, a neuron fires at $10+5t$ spikes per second. How many spikes is that in 4 seconds? That is $\int_0^4(10+5t)\,dt$.`,
          what: "spikes per second", f: "10 + 5*t", F: "10*t + 2.5*t**2", b: "4", u: "spikes", rl: "firing rate (spikes per second)", yl: "spikes so far", xl: "seconds", title: "A neuron responding to light",
          see: R`The exact total is <b>80.000 spikes</b>. The left sums climb from 70, because the firing rate is increasing. The bottom graph gets steeper as the neuron fires faster.`,
          p: n(R`Change <code>b</code> to 8. How many spikes happen in the first 8 seconds?`, 240, R`$(10t+2.5t^2)\Big|_0^8=80+160=240$ spikes. Twice the time gives three times the spikes.`, "spikes") }
      }
    },

    ch8: {
      idea: R`You have run Euler's method from one starting value. Each program here runs it from three, so you can see the most important fact about "rate in, rate out" models: with $k>0$ in these programs, every solution heads to the same equilibrium.`,
      steps: [
        R`<b>The differential equation.</b> <code>A</code> is the equilibrium, where the rate is 0. <code>k</code> is how quickly the solution gets there.`,
        R`<b>The starting values.</b> One is above the equilibrium, and the others are below it (or the other way around).`,
        R`<b>Time.</b> <code>h</code> is the step $\Delta t$.`,
        R`<b>Euler's method.</b> The outer loop picks a starting value. The inner loop takes the steps, Want = Know + Rate × Gap. The exact answer $A+(y_0-A)e^{-kt}$ is printed for comparison.`,
        R`<b>The equilibrium</b> is the dashed line that every curve approaches and none of them cross.`
      ],
      f: {
        bio: { name: "How many frogs will the pond hold?", own: { v: "rate_in", was: "80", lo: 20, hi: 140, m: "the number of frogs that arrive each year" },
          s: R`Each year 80 new frogs arrive at a pond, and 25% of the frogs there die or leave: $\frac{dP}{dt}=80-0.25P$. Does the number of frogs you start with matter in the long run?`,
          what: "frogs arrive at a steady rate, 25% are lost per year", par: "rate_in = 80\nk = 0.25\nA = rate_in/k", dy: "rate_in - k*y", starts: "0, 150, 600", tf: "20", u: "frogs", xl: "years", yl: "frogs", title: "Frogs in a pond",
          see: R`All three ponds end close to <b>320 frogs</b>. The empty pond fills, the crowded pond shrinks, and by year 20 they are within about 4 frogs of each other. Stocking extra frogs has no lasting effect.`,
          p: n(R`Drought cuts arrivals to 50 per year. Change <code>rate_in</code>. What is the new equilibrium?`, 200, R`$0=50-0.25P\Rightarrow P=200$ frogs`, "frogs") },
        env: { name: "Can a polluted lake recover?", own: { v: "rate_in", was: "6", lo: 1, hi: 11, m: "the tons of pollutant that enter each year" },
          s: R`A factory adds 6 tons of pollutant to a lake each year, and the river flushes out 20% of it: $\frac{dQ}{dt}=6-0.2Q$. Compare a clean lake, a lightly polluted one and a badly polluted one.`,
          what: "tons enter at a steady rate, 20% is flushed out per year", par: "rate_in = 6\nk = 0.2\nA = rate_in/k", dy: "rate_in - k*y", starts: "0, 15, 60", tf: "25", u: "tons", xl: "years", yl: "pollutant (tons)", title: "Pollutant in a lake",
          see: R`All three lakes approach <b>30 tons</b>. The badly polluted lake does get cleaner, but only down to 30, and the clean lake gets dirtier. As long as the factory adds 6 tons a year, no lake stays clean.`,
          p: n(R`A new law cuts the factory's pollution in half. Change <code>rate_in</code> to 3. How many tons will be in the lake in the long run?`, 15, R`$0=3-0.2Q\Rightarrow Q=15$ tons. Half the pollution coming in means half the equilibrium.`, "tons") },
        opt: { name: "What level does a medicated eye insert hold?", own: { v: "rate_in", was: "2.1", lo: 0.5, hi: 4, m: "the micrograms of medicine released each hour" },
          s: R`A tiny insert under the eyelid releases 2.1 μg of medicine per hour, and tears wash away 35% per hour: $\frac{dC}{dt}=2.1-0.35C$. What level does the eye settle at, with or without a starting drop?`,
          what: "medicine enters at a steady rate, 35% is washed out per hour", par: "rate_in = 2.1\nk = 0.35\nA = rate_in/k", dy: "rate_in - k*y", starts: "0, 3, 12", tf: "15", u: "micrograms", xl: "hours", yl: "medicine in the eye (micrograms)", title: "Medicated eye insert",
          see: R`All three curves approach <b>6 μg</b>. Regular drops make the level jump and then fade, but an insert holds it steady. A starting drop of 3 μg gets the eye near 6 μg a little sooner.`,
          p: n(R`An eye that waters a lot washes away 70% per hour. Change <code>k</code> to 0.7. What is the new equilibrium?`, 3, R`$0=2.1-0.7C\Rightarrow C=3$ μg. Double the washing out, and the level is cut in half.`, "μg") },
        vet: { name: "What drug level does the horse's IV reach?", own: { v: "rate_in", was: "20", lo: 5, hi: 28, m: "the IV rate, in mg per hour" },
          s: R`A horse gets a drug by IV at 20 mg per hour, and its body clears 10% per hour: $\frac{dQ}{dt}=20-0.1Q$. Compare starting with no drug, a 100 mg dose and a 300 mg dose.`,
          what: "drug enters at a steady rate, 10% is cleared per hour", par: "rate_in = 20\nk = 0.1\nA = rate_in/k", dy: "rate_in - k*y", starts: "0, 100, 300", tf: "50", u: "mg", xl: "hours", yl: "drug in the horse (mg)", title: "IV drug in a horse",
          see: R`All three approach <b>200 mg</b>, but slowly: with no starting dose it takes more than a day to get close. That is why vets often give a "loading dose" first. A 200 mg loading dose would start right on the dashed line and stay there.`,
          p: n(R`The vet needs a steady level of 300 mg. Try new values of <code>rate_in</code>. What IV rate gives an equilibrium of 300?`, 30, R`$0=\text{rate}-0.1(300)\Rightarrow$ rate $=30$ mg per hour`, "mg/hr") },
        dent: { name: "How acidic does plaque get while you sip soda?", own: { v: "rate_in", was: "3", lo: 0.5, hi: 4.5, m: "the units of acid added each minute" },
          s: R`While you sip soda, bacteria add 3 units of acid per minute to your plaque, and saliva clears 25% per minute: $\frac{dQ}{dt}=3-0.25Q$. Where does the acid level settle?`,
          what: "acid enters at a steady rate, 25% is cleared per minute", par: "rate_in = 3\nk = 0.25\nA = rate_in/k", dy: "rate_in - k*y", starts: "0, 5, 20", tf: "20", u: "units", xl: "minutes", yl: "acid in plaque (units)", title: "Plaque acid while sipping soda",
          see: R`All three approach <b>12 units</b>. As long as you keep sipping, acid keeps coming in and the level holds at 12 instead of dropping to 0. That is why sipping one soda all afternoon is harder on teeth than drinking it quickly.`,
          p: n(R`Dry mouth lowers saliva flow, so only 15% is cleared per minute. Change <code>k</code> to 0.15. What is the new equilibrium?`, 20, R`$0=3-0.15Q\Rightarrow Q=20$ units. Less saliva means more acid, so dry mouth raises the risk of cavities.`, "units") },
        med: { name: "How does body temperature return to normal?", own: { v: "k", was: "0.2", lo: 0.1, hi: 0.9, m: "how quickly the temperature returns to normal" },
          s: R`Once a fever breaks, body temperature follows $\frac{dT}{dt}=-0.2(T-98.6)$, with $t$ in hours. Compare a high fever (103 °F), a mild fever (100 °F) and a patient who is too cold (95 °F).`,
          what: "temperature returns to 98.6 F", par: "A = 98.6    # normal temperature\nk = 0.2", dy: "-k*(y - A)", starts: "103, 100, 95", tf: "24", u: "degrees F", xl: "hours", yl: "temperature (F)", title: "Body temperature returning to normal",
          see: R`All three patients approach <b>98.6 °F</b>. Above normal the rate is negative (cooling), and below normal it is positive (warming). This is Newton's law of cooling from Section 8.3 with a healthy body's set point as $A$.`,
          p: n(R`Medicine brings the temperature back faster. Change <code>k</code> to 0.5. What equilibrium does Python print now?`, 98.6, R`Still $98.6$ °F. Changing $k$ changes how <i>fast</i> the curves get there, not where they end up.`, "°F") },
        neuro: { name: "How does a neuron return to rest?", own: { v: "k", was: "0.5", lo: 0.3, hi: 2, m: "how quickly the membrane returns to rest" },
          s: R`After a small disturbance, a neuron's membrane potential follows $\frac{dV}{dt}=-0.5(V+70)$, with $t$ in ms. Start it at $-50$, $-60$ and $-90$ mV. Where does it end up?`,
          what: "membrane returns to its resting potential", par: "A = -70    # resting potential (mV)\nk = 0.5", dy: "-k*(y - A)", starts: "-50, -60, -90", tf: "10", u: "mV", xl: "milliseconds", yl: "membrane potential (mV)", title: "Membrane returning to rest",
          see: R`All three approach <b>$-70$ mV</b>, the resting potential, within about 10 ms. The farther the membrane is from rest, the steeper its curve, because the rate is proportional to the distance from $-70$.`,
          p: n(R`Another neuron rests at $-65$ mV. Change <code>A</code>. Using the printed output, where does Euler's method end for the start at $-50$ mV?`, -65 + 15 * 0.95 ** 100, R`Euler ends at about $-64.91$ mV (the exact value is $-64.90$), very close to the new resting potential of $-65$ mV.`, "mV", 0.02) }
      }
    }
  };

  /* the finished program for one chapter and field, with a comment above the one number students change.
     The Python page reads this comment ("it was ...") to check that the number was changed, so keep its wording. */
  BOOK.program = (ch, field) => {
    const d = BOOK.code[ch].f[field], o = d.own;
    return T[ch](d).replace(new RegExp(`^${o.v} = `, "m"), `# CHANGE THIS NUMBER: pick your own value from ${o.lo} to ${o.hi} (it was ${o.was})\n$&`);
  };
})();
