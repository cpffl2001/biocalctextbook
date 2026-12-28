(function () {
  const R = String.raw;
  BOOK.formulas = R`
<section class="sec"><h2><span class="sn">1</span>Algebra</h2>
<div class="grid2">
<div class="key"><h4>Lines</h4>$m=\dfrac{y_2-y_1}{x_2-x_1}$<br>$y=mx+b$<br>$y-y_1=m(x-x_1)$</div>
<div class="key"><h4>Exponents</h4>$x^ax^b=x^{a+b}$, $\;\dfrac{x^a}{x^b}=x^{a-b}$, $\;(x^a)^b=x^{ab}$<br>$x^{-n}=\dfrac1{x^n}$, $\;\sqrt[n]{x^m}=x^{m/n}$</div>
<div class="key"><h4>Exponential models</h4>$P=P_0b^t=P_0(1+r)^t$<br>$P=P_0e^{kt}$</div>
<div class="key"><h4>Logs</h4>$\ln(e^x)=x$, $\;e^{\ln x}=x$<br>$\ln(a^t)=t\ln a$, $\;\ln(ab)=\ln a+\ln b$</div></div></section>
<section class="sec"><h2><span class="sn">2</span>Rates of change</h2>
<div class="grid2">
<div class="key"><h4>Average rate (secant slope)</h4>$\dfrac{\Delta y}{\Delta t}=\dfrac{f(t_1)-f(t_0)}{t_1-t_0}$</div>
<div class="key"><h4>Instantaneous rate (tangent slope)</h4>$f'(x)=\displaystyle\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$</div></div></section>
<section class="sec"><h2><span class="sn">3</span>Derivative rules</h2>
<div class="scroll"><table class="mini"><thead><tr><th>Function</th><th>Derivative</th></tr></thead><tbody>
<tr><td>$c$</td><td>$0$</td></tr>
<tr><td>$x^n$</td><td>$nx^{n-1}$</td></tr>
<tr><td>$e^x$</td><td>$e^x$</td></tr>
<tr><td>$e^{kx}$</td><td>$ke^{kx}$</td></tr>
<tr><td>$a^x$</td><td>$a^x\ln a$</td></tr>
<tr><td>$\ln x$</td><td>$\dfrac1x$</td></tr>
<tr><td>$cf(x)$</td><td>$cf'(x)$</td></tr>
<tr><td>$f\cdot g$</td><td>$f'g+fg'$</td></tr>
<tr><td>$\dfrac fg$</td><td>$\dfrac{f'g-fg'}{g^2}$</td></tr>
<tr><td>$f(g(x))$</td><td>$f'(g(x))\,g'(x)$</td></tr></tbody></table></div>
<div class="key"><h4>Tangent line approximation</h4>Want = Know + Rate × Gap: $\;f(t)\approx f(a)+f'(a)(t-a)$</div></section>
<section class="sec"><h2><span class="sn">4</span>Using derivatives</h2>
<div class="grid2">
<div class="key"><h4>Critical points</h4>$f'(x)=0$ or undefined.<br>$f'$: $+\to-$ max, $-\to+$ min.</div>
<div class="key"><h4>Second derivative</h4>$f''>0$ concave up (min), $f''<0$ concave down (max).<br>Inflection: $f''$ changes sign.</div>
<div class="key"><h4>Global extrema on $[a,b]$</h4>Compare $f$ at critical points and both endpoints.</div>
<div class="key"><h4>Models</h4>Surge $y=ate^{-bt}$: max at $t=\frac1b$.<br>Logistic $P=\dfrac L{1+Ae^{-kt}}$: fastest at $P=\frac L2$.</div></div></section>
<section class="sec"><h2><span class="sn">5</span>Accumulation</h2>
<div class="key"><h4>Left and right sums</h4>$\Delta t=\dfrac{b-a}{n}$. Left $=\sum_{i=0}^{n-1}f(t_i)\Delta t$, Right $=\sum_{i=1}^{n}f(t_i)\Delta t$.<br>Increasing $f$: left under, right over. Decreasing: the reverse.<br>Upper − lower $=|f(b)-f(a)|\Delta t$.</div></section>
<section class="sec"><h2><span class="sn">6</span>Antiderivatives</h2>
<div class="scroll"><table class="mini"><thead><tr><th>Function</th><th>Antiderivative</th></tr></thead><tbody>
<tr><td>$k$</td><td>$kx+C$</td></tr>
<tr><td>$x^n\;(n\ne-1)$</td><td>$\dfrac{x^{n+1}}{n+1}+C$</td></tr>
<tr><td>$\dfrac1x$</td><td>$\ln|x|+C$</td></tr>
<tr><td>$e^x$</td><td>$e^x+C$</td></tr>
<tr><td>$e^{kx}$</td><td>$\dfrac1ke^{kx}+C$</td></tr>
<tr><td>$a^x$</td><td>$\dfrac{a^x}{\ln a}+C$</td></tr></tbody></table></div></section>
<section class="sec"><h2><span class="sn">7</span>Definite integrals</h2>
<div class="key"><h4>Fundamental Theorem of Calculus</h4>$\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$ where $F'=f$.<br>Integral of a rate = total change. Units: (units of $f$) × (units of $x$).</div></section>
<section class="sec"><h2><span class="sn">8</span>Differential equations</h2>
<div class="grid2">
<div class="key"><h4>Euler's method</h4>$y_{\text{new}}=y_{\text{old}}+\left.\frac{dy}{dt}\right|_{\text{old}}\Delta t$</div>
<div class="key"><h4>Growth and decay</h4>$\frac{dQ}{dt}=kQ\Rightarrow Q=Ce^{kt}$<br>Half-life $T$: $k=\dfrac{\ln0.5}{T}$</div>
<div class="key"><h4>Rate in and rate out</h4>$\frac{dy}{dt}=k(y-A)\Rightarrow y=A+Ce^{kt}$<br>Equilibrium: set $\frac{dy}{dt}=0$.</div>
<div class="key"><h4>Newton's law of cooling</h4>$\frac{dT}{dt}=k(T-T_{\text{room}})$<br>$T=T_{\text{room}}+Ce^{kt}$</div>
<div class="key"><h4>S-I-R disease model</h4>$\frac{dS}{dt}=-aSI$<br>$\frac{dI}{dt}=aSI-bI=I(aS-b)$<br>$\frac{dR}{dt}=bI$<br>$S+I+R$ stays constant. Average time sick: $\frac1b$.</div>
<div class="key"><h4>S-I-R: threshold and vaccination</h4>Threshold: $S=\frac ba$, where $I$ peaks.<br>$S>\frac ba$: $I$ rises. $\;S<\frac ba$: $I$ falls.<br>No epidemic if $S_0\le\frac ba$.<br>Number to vaccinate $=S_0-\frac ba$, rounded up.</div></div></section>`;
})();
