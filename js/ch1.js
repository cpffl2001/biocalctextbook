(function () {
  const R = String.raw, CELL = BOOK.cell;
  BOOK.chapters.push({
    n: 1, id: "ch1", short: "Algebra review", title: "Algebra Review",
    topics: "Lines and slope, functions as models, exponent rules, factoring, exponentials and logarithms",
    intro: "Calculus is built on algebra. Most mistakes in this course are algebra mistakes, so this chapter tunes up the tools you will use every week: slope, functions, exponents, factoring and logarithms.",
    src: "Lecture Notes 1 (Review parts 1 and 2) and Homework 2.",
    sections: [
      {
        id: "lines", t: "Lines and slope",
        html: R`
<p>A line has the same <b>slope</b> everywhere. Slope is a rate: how much the output changes for each one-unit change in the input.</p>
<div class="grid2">
  <div class="key"><h4>Slope formula</h4>$$m=\frac{y_2-y_1}{x_2-x_1}=\frac{\text{change in }y}{\text{change in }x}=\frac{f(x_2)-f(x_1)}{x_2-x_1}$$</div>
  <div class="key"><h4>Two forms of a line</h4>$$\text{Slope-intercept: } y=mx+b$$ $$\text{Point-slope: } y-y_1=m(x-x_1)$$</div>
</div>
<p>Point-slope form is the one we use most in calculus, because we usually know a point and a slope (a rate) rather than a $y$-intercept.</p>
<div class="tip"><b>LITHA:</b> Leave It The Hell Alone. Once you have $y-y_1=m(x-x_1)$ you have the line. There is no need to solve for $y$ unless a problem asks for it.</div>
<details class="ex" open><summary><h4>Example 1.1</h4><span class="q">Find the slope through $(-1,3)$ and $(2,-5)$, then the equation of the line.</span></summary><div class="work">
$$m=\frac{-5-3}{2-(-1)}=\frac{-8}{3}$$
Use point-slope with the point $(-1,3)$:
$$y-3=-\frac{8}{3}\bigl(x-(-1)\bigr)$$
That's the line. <span class="ans">$y-3=-\tfrac83(x+1)$</span></div></details>
<details class="ex"><summary><h4>Example 1.2</h4><span class="q">Find the slope and $y$-intercept of the line $14x=7y+11$.</span></summary><div class="work">
Here we do need slope-intercept form, so solve for $y$:
$$14x-11=7y\quad\Rightarrow\quad y=\frac{14}{7}x-\frac{11}{7}=2x-\frac{11}{7}$$
Slope <span class="ans">$m=2$</span>, $y$-intercept <span class="ans">$(0,-\tfrac{11}{7})$</span>.</div></details>
<div data-widget="line"></div>`,
        probs: [
          { q: R`Find the slope of the line through $(0,4)$ and $(10,14)$.`, type: "num", a: 1, sol: R`$m=\dfrac{14-4}{10-0}=\dfrac{10}{10}=1$` },
          { q: R`Find the slope of the line through $(-3,4)$ and $(5,3)$.`, type: "num", a: -0.125, tol: 0.001, sol: R`$m=\dfrac{3-4}{5-(-3)}=\dfrac{-1}{8}$. Down 1 for every 8 to the right.` },
          { q: R`Find the linear function through $(-1,4)$ and $(3,1)$. Write it as $f(x)=mx+b$ and type the right side.`, type: "expr", v: "x", a: "-3/4x+13/4", hint: R`Slope first, then point-slope, then solve for $y$ because the question asks for $mx+b$.`, sol: R`$m=\dfrac{1-4}{3-(-1)}=-\dfrac34$. Point-slope: $y-4=-\frac34(x+1)$, so $y=-\frac34x-\frac34+4=-\frac34x+\frac{13}{4}$.` }
        ]
      },
      {
        id: "functions", t: "Functions as models",
        html: R`
<p>A <b>function</b> takes an input (often time $t$) and returns exactly one output. In biology the output is a population, a drug amount, a temperature, a concentration. Write the units on everything.</p>
<details class="ex" open><summary><h4>Example 1.3: A growing city</h4><span class="q">A city's population was 30,800 in the year 2000 and grows by 850 people per year. Find a formula $P(t)$ with $t$ in years since 2000, predict 2010, and find when the population reaches 45,000.</span></summary><div class="work">
A constant rate of change means a line: slope $850$ people per year, intercept $30{,}800$ people.
$$P(t)=850t+30{,}800$$
2010 is $t=10$: $P(10)=850(10)+30{,}800=$ <span class="ans">39,300 people</span>.<br>
Set $P(t)=45{,}000$: $\;45{,}000=850t+30{,}800 \Rightarrow 14{,}200=850t \Rightarrow t\approx$ <span class="ans">16.71 years</span>, during 2016.</div></details>
<h3>Reading graphs and interval notation</h3>
<p>A function is <b>increasing</b> on an interval if its graph rises left to right, and <b>decreasing</b> if it falls. We describe intervals in <b>interval notation</b>: $(a,b)$ leaves out the endpoints, $[a,b]$ includes them, and $\infty$ always gets a parenthesis. A parabola opening up with its lowest point at $x=-2$ is decreasing on $(-\infty,-2)$ and increasing on $(-2,\infty)$, with a local minimum at $x=-2$ and no local maximum.</p>
<h3>Composition</h3>
<p>$f(g(x))$ means "put $g(x)$ into $f$." Work from the inside out. Composition comes back in Chapter 3 as the chain rule.</p>
<details class="ex"><summary><h4>Example 1.4</h4><span class="q">Let $f(x)=5e^x$ and $g(x)=x^{10}$. Find $f(g(1))$, $g(f(1))$, $f(g(x))$, $g(f(x))$ and $f(x)g(x)$.</span></summary><div class="work">
$f(g(1))=f(1^{10})=f(1)=5e$<br>
$g(f(1))=g(5e)=(5e)^{10}$<br>
$f(g(x))=5e^{x^{10}}$<br>
$g(f(x))=(5e^x)^{10}$<br>
$f(x)g(x)=5x^{10}e^x$ (a product, not a composition)</div></details>`,
        probs: [
          { q: R`Using $P(t)=850t+30{,}800$, what is the population in 2020?`, type: "num", a: 47800, tol: 1, unit: "people", sol: R`$t=20$: $850(20)+30{,}800=47{,}800$ people.` },
          { q: R`A tumor has volume $S(t)=3.5\cdot 2^t$ cubic millimeters, $t$ months after it was found. What was the total change in size during the first 6 months?`, type: "num", a: 220.5, unit: "mm³", sol: R`$S(6)-S(0)=3.5(64)-3.5(1)=224-3.5=220.5$ mm³.` },
          { q: R`With $f(x)=5e^x$ and $g(x)=x^{10}$, find $f(g(x))$.`, type: "expr", v: "x", a: "5e^(x^10)", pts: [0.3, 0.5, 0.7, 0.9, 1.05], sol: R`Put $x^{10}$ in place of $x$ inside $f$: $5e^{x^{10}}$.` }
        ]
      },
      {
        id: "exponents", t: "Fractions and exponent rules",
        html: R`
<p>Before we can use the power rule for derivatives and integrals, every power of $x$ has to be written as $x^n$. That means turning fractions and roots into exponents.</p>
<div class="key"><h4>Exponent rules</h4>
$$x^a\cdot x^b=x^{a+b}\qquad \frac{x^a}{x^b}=x^{a-b}\qquad (x^a)^b=x^{ab}\qquad x^0=1$$
$$x^{-n}=\frac{1}{x^n}\qquad \sqrt[n]{x}=x^{1/n}\qquad \sqrt[n]{x^m}=x^{m/n}\qquad \left(\frac ab\right)^{-n}=\left(\frac ba\right)^{n}$$</div>
<details class="ex" open><summary><h4>Example 1.5: Rewrite with exponents</h4><span class="q">Rewrite $\dfrac{1}{x^2}$, $\dfrac{3}{4x^2}$, $\left(\dfrac12\right)^x$ and $\sqrt[3]{x^2}$ as powers.</span></summary><div class="work">
$$\frac1{x^2}=x^{-2}\qquad \frac{3}{4x^2}=\frac34x^{-2}\qquad \left(\frac12\right)^x=\frac{1^x}{2^x}=\frac1{2^x}=2^{-x}\qquad \sqrt[3]{x^2}=x^{2/3}$$
Notice that in $\frac{3}{4x^2}$ only the $x^2$ moves up. The $\frac34$ stays a coefficient.</div></details>
<details class="ex"><summary><h4>Example 1.6: Negative exponents on a fraction</h4><span class="q">Evaluate $\left(\dfrac98\right)^{-2}$ and $-\left(\dfrac37\right)^2$.</span></summary><div class="work">
$$\left(\frac98\right)^{-2}=\frac{1}{(9/8)^2}=\frac{1}{81/64}=1\cdot\frac{64}{81}=\frac{64}{81}$$
When dividing, flip the second fraction and multiply.
$$-\left(\frac37\right)^2=-\frac{9}{49}\qquad\text{but}\qquad\left(-\frac37\right)^2=+\frac{9}{49}$$
The parentheses decide whether the negative gets squared.</div></details>
<details class="ex"><summary><h4>Example 1.7: Fractions</h4><span class="q">Simplify $\dfrac{\frac43-\frac12}{\frac25+\frac13}$.</span></summary><div class="work">
Common denominators on top and bottom:
$$\frac{\frac86-\frac36}{\frac6{15}+\frac5{15}}=\frac{\frac56}{\frac{11}{15}}=\frac56\cdot\frac{15}{11}=\frac{75}{66}=\frac{25}{22}$$</div></details>`,
        probs: [
          { q: R`Write $\dfrac{1}{x^5}$ in the form $x^n$.`, type: "expr", v: "x", a: "x^(-5)", sol: R`$\dfrac1{x^5}=x^{-5}$` },
          { q: R`Write $\sqrt[3]{x^2}$ as a power of $x$.`, type: "expr", v: "x", a: "x^(2/3)", sol: R`The root is the denominator of the exponent: $x^{2/3}$.` },
          { q: R`Evaluate $\left(\dfrac98\right)^{-2}$.`, type: "num", a: 64 / 81, tol: 0.001, sol: R`$\left(\frac89\right)^2=\frac{64}{81}\approx0.7901$` },
          { q: R`Evaluate $-\left(-\dfrac37\right)^2$.`, type: "num", a: -9 / 49, tol: 0.001, sol: R`$\left(-\frac37\right)^2=\frac9{49}$, then the outside negative: $-\frac{9}{49}$.` }
        ]
      },
      {
        id: "factoring", t: "Factoring",
        html: R`
<p>Factoring is how we solve equations like $f'(x)=0$ in Chapter 4. If a product is zero, one of the factors must be zero.</p>
<div class="key"><h4>Factoring checklist</h4>
<ol><li>Pull out the greatest common factor first: $4z^2+8z-12=4(z^2+2z-3)$.</li>
<li>For $x^2+bx+c$, find two numbers that <b>multiply</b> to $c$ and <b>add</b> to $b$.</li>
<li>Difference of squares: $a^2-b^2=(a-b)(a+b)$.</li>
<li>Check by multiplying back out.</li></ol></div>
<details class="ex" open><summary><h4>Example 1.8</h4><span class="q">Factor $x^2+8x+15$, $n^2-n-56$ and $4z^2+8z-12$.</span></summary><div class="work">
$x^2+8x+15$: $5\cdot3=15$ and $5+3=8$, so $(x+5)(x+3)$.<br>
$n^2-n-56$: $-8\cdot7=-56$ and $-8+7=-1$, so $(n-8)(n+7)$.<br>
$4z^2+8z-12=4(z^2+2z-3)=4(z+3)(z-1)$.</div></details>
<details class="ex"><summary><h4>Example 1.9: Solve by factoring</h4><span class="q">Solve $6x^2+12x-18=0$.</span></summary><div class="work">
$$6(x^2+2x-3)=0\;\Rightarrow\;6(x+3)(x-1)=0\;\Rightarrow\;x=-3\text{ or }x=1$$
You will see this exact equation again when we find inflection points in Chapter 4.</div></details>`,
        probs: [
          { q: R`Factor $x^2+8x+15$.`, type: "expr", v: "x", a: "(x+5)(x+3)", needParen: true, sol: R`$(x+5)(x+3)$` },
          { q: R`Factor $n^2-n-56$.`, type: "expr", v: "n", a: "(n-8)(n+7)", needParen: true, sol: R`$(n-8)(n+7)$. Check: $n^2+7n-8n-56=n^2-n-56$.` },
          { q: R`Solve $x^2-9=0$. Type the positive solution.`, type: "num", a: 3, sol: R`$(x-3)(x+3)=0$, so $x=\pm3$.` }
        ]
      },
      {
        id: "explog", t: "Exponential functions and logarithms",
        html: R`
<p>Populations, drug levels and radioactive material change by a constant <b>percentage</b>, not a constant amount. That is exponential behavior.</p>
<div class="grid2">
  <div class="key"><h4>Exponential models</h4>$$P=P_0\,b^t=P_0(1+r)^t$$ growth if $b>1$, decay if $0<b<1$ $$P=P_0\,e^{kt}$$ growth if $k>0$, decay if $k<0$</div>
  <div class="key"><h4>Natural log rules</h4>$$\ln(e^x)=x\qquad e^{\ln x}=x$$ $$\ln(ab)=\ln a+\ln b\qquad \ln\frac ab=\ln a-\ln b$$ $$\ln(a^t)=t\ln a$$</div>
</div>
<p>The log rule $\ln(a^t)=t\ln a$ is what lets us get $t$ out of an exponent. We use it to find doubling times, half-lives and when a population reaches a target.</p>
${BOOK.fig("forest")}
<details class="ex" open><summary><h4>Example 1.10: Doubling time</h4><span class="q">A forest grows by 4% per year: $A(t)=114(1.04)^t$. When does it double?</span></summary><div class="work">
$$228=114(1.04)^t\;\Rightarrow\;2=1.04^t\;\Rightarrow\;\ln2=t\ln1.04\;\Rightarrow\;t=\frac{\ln2}{\ln1.04}\approx 17.67\text{ years}$$
Notice the starting amount cancelled. Doubling time depends only on the growth rate.</div></details>
<details class="ex"><summary><h4>Example 1.11: Solving with $e$</h4><span class="q">Solve $0.5=e^{-0.3t}$.</span></summary><div class="work">
$$\ln0.5=-0.3t\;\Rightarrow\;t=\frac{\ln 0.5}{-0.3}\approx 2.31$$</div></details>
<div data-widget="expo"></div>
<div class="bio">${CELL}<div><h4>Which grows faster?</h4>Forest A: $A(t)=114(1.04)^t$. Forest B: $B(t)=81(1.029)^t$. Forest A started bigger (114 vs 81 trees) and grows faster ($4\%$ vs $2.9\%$, compare the bases $1.04>1.029$). After 28 years $A(28)\approx 341.9$ and $B(28)\approx 180.3$, so A has about 162 more trees.</div></div>`,
        probs: [
          { q: R`Solve $2=1.04^t$ for $t$.`, type: "num", a: Math.log(2) / Math.log(1.04), tol: 0.02, sol: R`$t=\dfrac{\ln 2}{\ln1.04}\approx17.67$` },
          { q: R`A drug decays as $Q=25(0.8)^t$ mg, $t$ in minutes. By what percent does it decrease each minute?`, type: "num", a: 20, unit: "%", sol: R`$b=0.8=1-0.20$, so it loses $20\%$ per minute.` },
          { q: R`Solve $e^{-0.06t}=\dfrac{18}{27}$ for $t$.`, type: "num", a: Math.log(18 / 27) / -0.06, tol: 0.02, sol: R`$-0.06t=\ln\frac{18}{27}\Rightarrow t=\dfrac{\ln(2/3)}{-0.06}\approx6.76$` }
        ]
      }
    ]
  });
})();
