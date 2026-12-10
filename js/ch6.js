(function () {
  const R = String.raw, CELL = BOOK.cell;
  BOOK.chapters.push({
    n: 6, id: "ch6", short: "Antiderivatives", title: "Antiderivatives",
    topics: "Undoing a derivative, the +C family, power rule in reverse, 1/x, e^(kx) and a^x, initial conditions",
    intro: "An antiderivative runs the derivative rules backwards: given a rate, find a function that has that rate. It is the key that turns the area problems of Chapter 5 into exact answers.",
    src: "Homework 8 (Antiderivatives), Groupwork 8 and Homework 10.",
    sections: [
      {
        id: "idea", t: "Undoing a derivative",
        html: R`
<div class="key"><h4>Antiderivative</h4>$F$ is an antiderivative of $f$ if $F'(x)=f(x)$. We write $$\int f(x)\,dx=F(x)+C$$ This is called an <b>indefinite integral</b>.</div>
<p>Why the $+C$? Constants have derivative zero, so $x^2$, $x^2+5$ and $x^2-17$ all have derivative $2x$. An antiderivative is really a whole <b>family</b> of curves, each a vertical shift of the others.</p>
<div data-widget="family"></div>
<div class="tip">You can <b>always check</b> an antiderivative: take its derivative. You should get back exactly what you started with.</div>
<details class="ex" open><summary><h4>Example 6.1</h4><span class="q">Find all functions $y$ with $y'=x$, $\;y'=x^2$, $\;y'=x^3$.</span></summary><div class="work">
Which function has derivative $x$? $\frac{x^2}{2}$ works, since $\frac{d}{dx}\frac{x^2}2=x$. So $y=\frac{x^2}{2}+C$. Likewise $y=\frac{x^3}{3}+C$ and $y=\frac{x^4}{4}+C$.</div></details>`,
        probs: [
          { q: R`Find all functions with $y'=x^5$.`, type: "anti", v: "x", a: "x^6/6", sol: R`$y=\dfrac{x^6}{6}+C$` },
          { q: R`Is $F(x)=x^3-4x+10$ an antiderivative of $f(x)=3x^2-4$?`, type: "mc", choices: ["Yes", "No"], a: 0, sol: R`$F'(x)=3x^2-4=f(x)$. Yes, and so is every $x^3-4x+C$.` }
        ]
      },
      {
        id: "power", t: "Power rule in reverse",
        html: R`
<div class="key"><h4>Power rule for antiderivatives</h4>$$\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\qquad(n\ne-1)$$ Add one to the power, divide by the new power.<br>
Constants come along: $\int k\,f(x)\,dx=k\int f(x)\,dx$, and sums split term by term. $\int k\,dx=kx+C$.</div>
<p>Exactly as with derivatives, rewrite roots and fractions as powers <b>first</b>.</p>
<details class="ex" open><summary><h4>Example 6.2</h4><span class="q">Find $\int(11t-6t^5+3)\,dt$.</span></summary><div class="work">
$$\frac{11t^2}{2}-\frac{6t^6}{6}+3t+C=\frac{11t^2}{2}-t^6+3t+C$$</div></details>
<details class="ex"><summary><h4>Example 6.3: Rewrite first</h4><span class="q">Find $\displaystyle\int\left(\frac1{u^{3/4}}+2.5\sqrt u\right)du$ and $\displaystyle\int\frac1{7x^3}\,dx$.</span></summary><div class="work">
$$\int\left(u^{-3/4}+2.5u^{1/2}\right)du=\frac{u^{1/4}}{1/4}+2.5\frac{u^{3/2}}{3/2}+C=4u^{1/4}+\frac53u^{3/2}+C$$
$$\int\frac17x^{-3}\,dx=\frac17\cdot\frac{x^{-2}}{-2}+C=-\frac{1}{14x^2}+C$$
Dividing by a fraction is multiplying by its flip: $\frac{u^{1/4}}{1/4}=4u^{1/4}$.</div></details>
<details class="ex"><summary><h4>Example 6.4: Negative exponents</h4><span class="q">Find all functions with $y'=\dfrac{-1}{x^2}$, $\;y'=1-\dfrac1{x^2}$, $\;y'=2+\dfrac1{x^2}$.</span></summary><div class="work">
Change to negative exponents: $\int -x^{-2}dx=\frac{-x^{-1}}{-1}=x^{-1}+C$. Then $x+x^{-1}+C$ and $2x-x^{-1}+C$.</div></details>`,
        probs: [
          { q: R`Find $\int(t^3-\tfrac{t^2}{5}-t)\,dt$.`, type: "anti", v: "t", a: "t^4/4-t^3/15-t^2/2", sol: R`$\dfrac{t^4}{4}-\dfrac{t^3}{15}-\dfrac{t^2}{2}+C$` },
          { q: R`Find an antiderivative of $f(x)=7x-\sqrt x$.`, type: "anti", v: "x", a: "7x^2/2-(2/3)x^(3/2)", sol: R`$\dfrac{7x^2}{2}-\dfrac{x^{3/2}}{3/2}=\dfrac{7x^2}{2}-\dfrac23x^{3/2}+C$` },
          { q: R`Find an antiderivative $G$ of $g(z)=\dfrac1{z^7}$.`, type: "anti", v: "z", a: "-1/(6z^6)", sol: R`$\int z^{-7}dz=\dfrac{z^{-6}}{-6}=-\dfrac1{6z^6}+C$` },
          { q: R`Find $\int(t^2+6t-1)\,dt$.`, type: "anti", v: "t", a: "t^3/3+3t^2-t", sol: R`$\dfrac{t^3}{3}+3t^2-t+C$` }
        ]
      },
      {
        id: "explog", t: "Logs and exponentials",
        html: R`
<div class="grid2">
<div class="key"><h4>The missing power</h4>$$\int\frac1x\,dx=\ln|x|+C$$ This covers $n=-1$, where the power rule would divide by zero.</div>
<div class="key"><h4>Exponentials</h4>$$\int e^x\,dx=e^x+C\qquad\int e^{kx}\,dx=\frac1k e^{kx}+C$$ $$\int a^x\,dx=\frac{a^x}{\ln a}+C$$</div></div>
<details class="ex" open><summary><h4>Example 6.5</h4><span class="q">Find $\int2e^z\,dz$, $\;\int8e^{2t}\,dt$ and $\int Ae^{-kt}\,dt$.</span></summary><div class="work">
$$\int2e^z\,dz=2e^z+C\qquad\int8e^{2t}\,dt=8\cdot\frac12e^{2t}=4e^{2t}+C\qquad\int Ae^{-kt}\,dt=-\frac Ak e^{-kt}+C$$
Check the middle one: $\frac{d}{dt}4e^{2t}=8e^{2t}$. ✓</div></details>`,
        probs: [
          { q: R`Find $\int\left(\dfrac3x+e^{x}\right)dx$.`, type: "anti", v: "x", a: "3ln(x)+e^x", sol: R`$3\ln|x|+e^x+C$` },
          { q: R`Find $\int20e^{-0.3t}\,dt$.`, type: "anti", v: "t", a: "-(20/0.3)e^(-0.3t)", sol: R`$\dfrac{20}{-0.3}e^{-0.3t}=-66.667e^{-0.3t}+C$` },
          { q: R`Find $\int 5^x\,dx$.`, type: "anti", v: "x", a: "5^x/ln(5)", sol: R`$\dfrac{5^x}{\ln5}+C$` }
        ]
      },
      {
        id: "initial", t: "Initial conditions: finding C",
        html: R`
<p>One known point picks one curve out of the family. Plug the point in and solve for $C$.</p>
<details class="ex" open><summary><h4>Example 6.6</h4><span class="q">$F'(x)=3x^2+2$ and $F(1)=10$. Find $F(x)$.</span></summary><div class="work">
$F(x)=x^3+2x+C$. Then $F(1)=1+2+C=10\Rightarrow C=7$. So $F(x)=x^3+2x+7$.</div></details>
${BOOK.fig("maunaloa")}
<div class="bio">${CELL}<div><h4>Carbon dioxide in the atmosphere</h4>Let $C(t)$ be the CO₂ level (ppm), $t$ years since 2000, with $C(0)=370$. Two possible models for the rate:<br>
<b>Model I:</b> $C'(t)=0.5+0.025t$. Then $C(t)=0.5t+0.0125t^2+K$, and $C(0)=370$ gives $K=370$. In 2050: $C(50)=25+31.25+370=426.25$ ppm.<br>
<b>Model II:</b> $C'(t)=0.5e^{0.02t}$. Then $C(t)=25e^{0.02t}+K$; $370=25+K$ gives $K=345$. In 2050: $C(50)=25e+345\approx412.96$ ppm.</div></div>
<div class="tip">Careful: in Model II, $C(0)$ is <b>not</b> just $K$, because $e^0=1$ leaves a 25 behind.</div>`,
        probs: [
          { q: R`$f'(t)=4t$ and $f(0)=7$. Find $f(3)$.`, type: "num", a: 25, sol: R`$f(t)=2t^2+C$, $C=7$, $f(3)=18+7=25$.` },
          { q: R`$C'(t)=0.5e^{0.02t}$ and $C(0)=370$. Find $C(10)$.`, type: "num", a: 25 * Math.exp(0.2) + 345, tol: 0.02, unit: "ppm", sol: R`$C(t)=25e^{0.02t}+345$; $C(10)=25e^{0.2}+345\approx375.54$ ppm.` }
        ]
      }
    ]
  });
})();
