(function () {
  const R = String.raw, CELL = BOOK.cell;
  BOOK.chapters.push({
    n: 5, id: "ch5", short: "Accumulation", title: "Distance and Accumulated Change",
    topics: "Distance from velocity, area under a rate curve, upper and lower estimates, left and right sums, total change",
    intro: "Derivatives turn an amount into a rate. Now we go the other way: if we know how fast something is changing, how much has it changed in total? The answer is an area.",
    src: "Lecture Notes 7, Groupwork 8 and Homework 7.",
    sections: [
      {
        id: "distance", t: "Distance is the area under velocity",
        html: R`
<p>At a constant velocity, distance = velocity × time. On a graph of velocity against time, that product is the area of a rectangle. When velocity changes, distance is still the <b>area under the velocity curve</b>.</p>
<div class="key"><h4>Distance and area</h4>$$\text{distance}=\text{velocity}\times\text{time}=\text{area under the velocity graph}$$</div>
<details class="ex" open><summary><h4>Example 5.1</h4><span class="q">A bicycle's velocity is $v(t)=5t$ ft/sec. How far does it go in 3 seconds?</span></summary><div class="work">
The region under $v=5t$ from 0 to 3 is a triangle with base 3 and height $v(3)=15$.
$$\text{distance}=\tfrac12bh=\tfrac12(3)(15)=22.5\text{ ft}$$</div></details>
<details class="ex"><summary><h4>Example 5.2</h4><span class="q">A car's velocity is $v(t)=7t$ m/s for $0\le t\le10$. Find the exact distance.</span></summary><div class="work">
Triangle again: $\tfrac12(10)(70)=350$ m.</div></details>`,
        probs: [
          { q: R`An object moves at $v(t)=4t$ ft/sec. How far does it travel in the first 6 seconds?`, type: "num", a: 72, unit: "ft", sol: R`Triangle: $\tfrac12(6)(24)=72$ ft.` }
        ]
      },
      {
        id: "estimates", t: "Upper and lower estimates from data",
        html: R`
<p>With measurements every $\Delta t$, assume the velocity stays at one measured value for each time interval. Using the left end of each interval gives one estimate, using the right end gives another.</p>
<div class="key"><h4>Left and right sums</h4>
$$\text{Left sum}=\bigl[f(t_0)+f(t_1)+\cdots+f(t_{n-1})\bigr]\Delta t\qquad\text{Right sum}=\bigl[f(t_1)+f(t_2)+\cdots+f(t_n)\bigr]\Delta t$$
If $f$ is <b>increasing</b>: left = lower (under) estimate, right = upper (over) estimate.<br>If $f$ is <b>decreasing</b>: left = upper, right = lower.</div>
<details class="ex" open><summary><h4>Example 5.3: Speeding up</h4><span class="q">A car's velocity (ft/sec) is measured every 2 seconds. How far did it travel?
<div class="scroll"><table><tr><th>t (s)</th><td>0</td><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td></tr><tr><th>v (ft/s)</th><td>20</td><td>30</td><td>38</td><td>44</td><td>48</td><td>50</td></tr></table></div></span></summary><div class="work">
Velocity is increasing, so left is the lower estimate.
$$\text{Lower}=2(20+30+38+44+48)=2(180)=360\text{ ft}\qquad\text{Upper}=2(30+38+44+48+50)=2(210)=420\text{ ft}$$
The car went between 360 and 420 feet; the average, 390 ft, is a good single estimate.</div></details>
${BOOK.fig("runners")}
<details class="ex"><summary><h4>Example 5.4: Slowing down</h4><span class="q">Roger runs a marathon. His friend clocks his speed (mph) every 15 minutes until he stops at 1.5 hours.
<div class="scroll"><table><tr><th>Time (min)</th><td>0</td><td>15</td><td>30</td><td>45</td><td>60</td><td>75</td><td>90</td></tr><tr><th>Speed (mph)</th><td>15</td><td>12</td><td>8</td><td>8</td><td>5</td><td>4</td><td>0</td></tr></table></div>Give upper and lower estimates for the distance.</span></summary><div class="work">
Units first: speed is per <b>hour</b>, so $\Delta t=15$ min $=\frac{15}{60}$ hour. Speed is decreasing, so left is the upper estimate.
$$\text{Upper}=\tfrac{15}{60}(15+12+8+8+5+4)=13\text{ miles}\qquad\text{Lower}=\tfrac{15}{60}(12+8+8+5+4+0)=9.25\text{ miles}$$</div></details>
<div class="tip">Always match units: mph × <b>hours</b>. Convert minutes to hours before you multiply.</div>
<p><b>How good is the estimate?</b> The gap between the upper and lower estimates is $|f(b)-f(a)|\cdot\Delta t$. To get the two within a target, measure more often (smaller $\Delta t$).</p>`,
        probs: [
          { q: R`A car brakes to a stop. Velocities (ft/s): $t=0$: 100, $t=2$: 51, $t=4$: 18, $t=6$: 0. Give the lower estimate of the stopping distance.`, type: "num", a: 138, unit: "ft", sol: R`Decreasing, so right is lower: $2(51+18+0)=138$ ft. (Upper: $2(100+51+18)=338$ ft.)` },
          { q: R`Using that data, give the upper estimate.`, type: "num", a: 338, unit: "ft", sol: R`$2(100+51+18)=338$ ft` },
          { q: R`$f(x)$: 49, 48, 45, 39, 27, 3 at $x=0,2,4,6,8,10$. Estimate $\int_0^{10}f(x)\,dx$ by averaging the upper and lower estimates.`, type: "num", a: 370, sol: R`Lower $2(48+45+39+27+3)=324$, upper $2(49+48+45+39+27)=416$, average $370$.` }
        ]
      },
      {
        id: "formula", t: "Estimates from a formula",
        html: R`
<p>With a formula, we choose the measurement times ourselves: build a table, then add.</p>
<details class="ex" open><summary><h4>Example 5.5</h4><span class="q">Velocity $v(t)=t^2+4$ m/s. Overestimate the distance from $t=0$ to $t=5$ with data every second.</span></summary><div class="work">
<div class="scroll"><table><tr><th>t</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>v(t)</th><td>4</td><td>5</td><td>8</td><td>13</td><td>20</td><td>29</td></tr></table></div>
Increasing, so the right sum overestimates: $1(5+8+13+20+29)=$ <span class="ans">75 m</span>.</div></details>
<div class="bio">${CELL}<div><h4>Bacteria population</h4>Over a 20-hour period a population grows at $f(t)=3+0.1t^2$ million bacteria per hour. Underestimate the total change with $\Delta t=4$ hours: values $3,\,4.6,\,9.4,\,17.4,\,28.6,\,43$ at $t=0,4,\dots,20$. Increasing, so use the left sum: $4(3+4.6+9.4+17.4+28.6)=252$ million bacteria.</div></div>
<div data-widget="riemann"></div>`,
        probs: [
          { q: R`Using the bacteria rate $f(t)=3+0.1t^2$ with $\Delta t=4$, find the overestimate of the total change over 20 hours.`, type: "num", a: 412, unit: "million", sol: R`Right sum: $4(4.6+9.4+17.4+28.6+43)=4(103)=412$ million.` },
          { q: R`Chicken bacteria grow at $f(x)=12x^2+1$ thousand per hour. Find the left sum over the first 2 hours with samples every half hour.`, type: "num", a: 23, unit: "thousand", sol: R`$0.5[f(0)+f(0.5)+f(1)+f(1.5)]=0.5(1+4+13+28)=23$ thousand.` },
          { q: R`Same function: find the right sum.`, type: "num", a: 47, unit: "thousand", sol: R`$0.5(4+13+28+49)=47$ thousand. Average of left and right: 35 thousand.` }
        ]
      },
      {
        id: "total", t: "Total change from any rate",
        html: R`
<p>Nothing here is special to velocity. Whenever you have a <b>rate of change</b>, the area under its graph is the <b>total change</b> in the quantity.</p>
<div class="key"><h4>Accumulated change</h4>$$\text{total change in }F=\text{area under the graph of the rate }F'$$
Units: (rate units) × (time units). Bacteria per hour × hours = bacteria.</div>
<p>If a rate is negative for part of the time, that area counts as a decrease. The total (<b>net</b>) change adds increases and subtracts decreases.</p>
<details class="ex" open><summary><h4>Example 5.6: Pollution escaping</h4><span class="q">Pollutants escape from a gasworks at the rates below (tons per month). Over- and underestimate the total escaping in six months.
<div class="scroll"><table><tr><th>Month</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr><tr><th>Rate</th><td>8</td><td>12</td><td>17</td><td>23</td><td>32</td><td>43</td><td>57</td></tr></table></div></span></summary><div class="work">
Increasing rate. Over: $1(12+17+23+32+43+57)=184$ tons. Under: $1(8+12+17+23+32+43)=135$ tons.<br>
To get the two estimates within 1 ton of each other you would need $|57-8|\,\Delta t\le1$, so $\Delta t\le\frac1{49}$ month: measure 49 times a month.</div></details>`,
        probs: [
          { q: R`Using the pollution table, overestimate the pollutants that escaped in the first month only.`, type: "num", a: 12, unit: "tons", sol: R`One interval, right end: $12\times1=12$ tons.` }
        ]
      }
    ]
  });
})();
