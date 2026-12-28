/* Applications by field: two problems per field for every chapter, plus two S-I-R problems per field in chapter 8.
   Models are simplified teaching models with made-up but realistic numbers. */
(function () {
  const R = String.raw, E = Math.exp, ln = Math.log;
  BOOK.fieldNames = [
    ["bio", "Biology"], ["env", "Environmental Science"], ["opt", "Optometry"], ["vet", "Veterinary"],
    ["dent", "Dental"], ["med", "Pre-Med"], ["neuro", "Neuroscience"]
  ];
  const n = (q, a, sol, unit, tol) => ({ q, type: "num", a, sol, unit, tol });
  const x = (q, a, v, sol, type) => ({ q, type: type || "expr", a, v, sol });

  BOOK.fields = {
    ch1: {
      bio: [
        n(R`A bacterial culture starts with 500 cells and grows 12% per hour, so $P=500(1.12)^t$. How many cells are there after 6 hours?`, 500 * 1.12 ** 6, R`$500(1.12)^6\approx986.9$ cells`, "cells", 1),
        n(R`How long does it take this culture to double?`, ln(2) / ln(1.12), R`$2=1.12^t\Rightarrow t=\dfrac{\ln2}{\ln1.12}\approx6.12$ hours`, "hours")
      ],
      env: [
        n(R`Atmospheric CO₂ was about 370 ppm in 2000 and 410 ppm in 2020. Assuming a straight line, what is the slope?`, 2, R`$\dfrac{410-370}{2020-2000}=2$ ppm per year`, "ppm/yr"),
        n(R`Using that line, $C(t)=2t+370$ with $t$ years since 2000, predict the CO₂ level in 2030.`, 430, R`$C(30)=60+370=430$ ppm`, "ppm")
      ],
      opt: [
        n(R`A lens's power in diopters is $P=\dfrac1f=f^{-1}$, with focal length $f$ in meters. Find the power of a lens with $f=0.4$ m.`, 2.5, R`$P=\dfrac{1}{0.4}=2.5$ diopters`, "D"),
        n(R`A child's average refractive error drifts in a straight line from $-0.5$ D at age 8 to $-2.0$ D at age 14. Find the slope.`, -0.25, R`$\dfrac{-2.0-(-0.5)}{14-8}=\dfrac{-1.5}{6}=-0.25$ diopters per year (becoming more nearsighted)`, "D/yr")
      ],
      vet: [
        n(R`An animal's resting energy need is about $E=70m^{0.75}$ kcal/day, with mass $m$ in kg. Find $E$ for a 16 kg dog. (Hint: $16^{0.75}=\left(16^{1/4}\right)^3$.)`, 560, R`$16^{1/4}=2$, so $16^{0.75}=2^3=8$ and $E=70(8)=560$ kcal/day`, "kcal/day"),
        n(R`An antibiotic in a cat decreases 15% each hour from a 50 mg dose: $Q=50(0.85)^t$. How much remains after 4 hours?`, 50 * 0.85 ** 4, R`$50(0.85)^4\approx26.10$ mg`, "mg")
      ],
      dent: [
        n(R`Fluoride from a varnish decreases 10% per hour: $C=20(0.9)^t$. Find its half-life.`, ln(0.5) / ln(0.9), R`$0.5=0.9^t\Rightarrow t=\dfrac{\ln0.5}{\ln0.9}\approx6.58$ hours`, "hours"),
        n(R`Without brushing, a plaque index rises in a straight line from 0.8 to 2.0 over 6 days. Find the slope.`, 0.2, R`$\dfrac{2.0-0.8}{6}=0.2$ per day`, "per day")
      ],
      med: [
        n(R`A drug level is $Q=200e^{-0.3t}$ mg, $t$ in hours. How much is left after 5 hours?`, 200 * E(-1.5), R`$200e^{-1.5}\approx44.63$ mg`, "mg"),
        n(R`When does that drug level reach 50 mg?`, ln(0.25) / -0.3, R`$50=200e^{-0.3t}\Rightarrow e^{-0.3t}=0.25\Rightarrow t=\dfrac{\ln0.25}{-0.3}\approx4.62$ hours`, "hours")
      ],
      neuro: [
        n(R`A neuron fires 14 Hz at stimulus strength 2 and 44 Hz at strength 8, in a straight line. Find the slope.`, 5, R`$\dfrac{44-14}{8-2}=5$ Hz per unit of stimulus`, "Hz/unit"),
        n(R`Write the line as $f=5s+b$ and predict the firing rate at strength 5.`, 29, R`$14=5(2)+b\Rightarrow b=4$. $f(5)=25+4=29$ Hz`, "Hz")
      ]
    },
    ch2: {
      bio: [
        n(R`A population is $N(t)=1000(1.05)^t$. Find the average rate of change over the first 4 years.`, (1000 * 1.05 ** 4 - 1000) / 4, R`$\dfrac{1000(1.05)^4-1000}{4}\approx53.88$ organisms per year`, "per yr"),
        n(R`Estimate $N'(4)$ using $h=0.001$.`, 1000 * 1.05 ** 4 * ln(1.05), R`$\dfrac{1000(1.05)^{4.001}-1000(1.05)^4}{0.001}\approx59.30$ organisms per year`, "per yr", 0.05)
      ],
      env: [
        n(R`Approximate CO₂ levels: 389.9 ppm (2010), 400.8 ppm (2015), 414.2 ppm (2020). Find the ARC from 2010 to 2020.`, 2.43, R`$\dfrac{414.2-389.9}{10}=2.43$ ppm per year`, "ppm/yr"),
        n(R`Estimate the instantaneous rate in 2015 by averaging the two neighboring ARCs.`, ((400.8 - 389.9) / 5 + (414.2 - 400.8) / 5) / 2, R`$\dfrac{10.9}{5}=2.18$ and $\dfrac{13.4}{5}=2.68$, average $2.43$ ppm per year`, "ppm/yr")
      ],
      opt: [
        n(R`After a bright light, pupil diameter is $d(t)=3+4e^{-2t}$ mm, $t$ in seconds. Find the ARC over $[0,1]$.`, 4 * (E(-2) - 1), R`$\dfrac{d(1)-d(0)}{1}=(3+4e^{-2})-7\approx-3.46$ mm/sec`, "mm/sec"),
        n(R`Estimate $d'(0.5)$ with $h=0.001$.`, -8 * E(-1), R`$\dfrac{d(0.501)-d(0.5)}{0.001}\approx-2.94$ mm/sec: the pupil is still shrinking, more slowly`, "mm/sec", 0.01)
      ],
      vet: [
        n(R`A puppy weighs 4.1 kg at 8 weeks, 6.0 kg at 12 weeks and 7.6 kg at 16 weeks. Find the ARC from 8 to 16 weeks.`, 0.4375, R`$\dfrac{7.6-4.1}{8}=0.4375$ kg per week`, "kg/wk"),
        n(R`Estimate the growth rate at exactly 12 weeks.`, 0.4375, R`Left $\dfrac{6.0-4.1}{4}=0.475$, right $\dfrac{7.6-6.0}{4}=0.4$, average $0.4375$ kg per week`, "kg/wk")
      ],
      dent: [
        n(R`After a sugary drink, plaque pH falls from 7.0 to 5.5 over 5 minutes. Find the ARC.`, -0.3, R`$\dfrac{5.5-7.0}{5}=-0.3$ pH units per minute`, "per min"),
        x(R`An aligner moves a tooth $d(t)=0.5t^2$ mm after $t$ weeks. Simplify $\dfrac{d(2+h)-d(2)}{h}$ (answer in terms of $h$).`, "2+0.5h", "h", R`$\dfrac{0.5(4+4h+h^2)-2}{h}=\dfrac{2h+0.5h^2}{h}=2+0.5h$, so $d'(2)=2$ mm/week`)
      ],
      med: [
        n(R`Blood glucose is 90 mg/dL before a meal and 140 mg/dL 30 minutes later. Find the ARC.`, 5 / 3, R`$\dfrac{140-90}{30}\approx1.67$ mg/dL per minute`, "mg/dL/min"),
        n(R`At 60 minutes glucose is 120 mg/dL. Find the ARC from 30 to 60 minutes.`, -2 / 3, R`$\dfrac{120-140}{30}\approx-0.67$ mg/dL per minute: insulin is bringing it down`, "mg/dL/min")
      ],
      neuro: [
        n(R`A membrane potential rises as $V(t)=-70+30(1-e^{-t})$ mV, $t$ in ms. Find the ARC over $[0,2]$.`, (30 * (1 - E(-2))) / 2, R`$\dfrac{V(2)-V(0)}{2}=\dfrac{30(1-e^{-2})}{2}\approx12.97$ mV/ms`, "mV/ms"),
        n(R`Estimate $V'(0)$ with $h=0.001$.`, 30, R`$\dfrac{30(1-e^{-0.001})}{0.001}\approx29.99\approx30$ mV/ms`, "mV/ms", 0.05)
      ]
    },
    ch3: {
      bio: [
        n(R`A population is $P=2000e^{0.03t}$. Find $P'(10)$.`, 60 * E(0.3), R`$P'(t)=60e^{0.03t}$, $P'(10)=60e^{0.3}\approx80.99$ per year`, "per yr"),
        n(R`Metabolic rate is $M=70m^{0.75}$. Find $M'(16)$.`, 52.5 * 16 ** -0.25, R`$M'(m)=52.5m^{-0.25}$; $M'(16)=52.5(0.5)=26.25$ kcal/day per kg`, "kcal/day/kg")
      ],
      env: [
        n(R`A spill's concentration is $C(t)=\dfrac{12}{1+t}$ ppm. Find $C'(2)$.`, -12 / 9, R`$C=12(1+t)^{-1}$, $C'=-12(1+t)^{-2}$, $C'(2)=-\dfrac{12}{9}\approx-1.33$ ppm per day`, "ppm/day"),
        n(R`A fish stock grows as $F(t)=500\ln(t+1)$. Find $F'(4)$.`, 100, R`$F'(t)=\dfrac{500}{t+1}$, $F'(4)=100$ fish per year`, "fish/yr")
      ],
      opt: [
        x(R`After an eye drop, eye pressure is $P(t)=22-6te^{-0.5t}$ mmHg. Find $P'(t)$.`, "-6e^(-0.5t)+3te^(-0.5t)", "t", R`Product rule on $6te^{-0.5t}$: $P'(t)=-\left[6e^{-0.5t}+6t(-0.5)e^{-0.5t}\right]=-6e^{-0.5t}(1-0.5t)$`),
        n(R`Find $P'(1)$ for that model.`, -6 * E(-0.5) * 0.5, R`$-6e^{-0.5}(0.5)\approx-1.82$ mmHg per hour`, "mmHg/hr")
      ],
      vet: [
        n(R`A horse's drug level is $f(t)=40e^{-0.2t}$ mg/L. Find $f'(3)$.`, -8 * E(-0.6), R`$f'(t)=-8e^{-0.2t}$, $f'(3)\approx-4.39$ mg/L per hour`, "mg/L/hr"),
        n(R`A calf's weight is $W=40(1.02)^t$ kg, $t$ in days. Find $W'(10)$.`, 40 * 1.02 ** 10 * ln(1.02), R`$W'=40(1.02)^t\ln1.02$, $W'(10)\approx0.966$ kg per day`, "kg/day", 0.003)
      ],
      dent: [
        n(R`Fluoride in saliva is $C(t)=5te^{-t}$. Find $C'(0.5)$.`, 5 * E(-0.5) * 0.5, R`$C'=5e^{-t}(1-t)$, $C'(0.5)=2.5e^{-0.5}\approx1.52$`, ""),
        x(R`Differentiate $y=\ln(1+4t)$.`, "4/(1+4t)", "t", R`Chain rule: $\dfrac{4}{1+4t}$`)
      ],
      med: [
        n(R`A tumor's volume is $V=0.5e^{0.12t}$ cm³, $t$ in months. Find $V'(5)$.`, 0.06 * E(0.6), R`$V'=0.06e^{0.12t}$, $V'(5)\approx0.109$ cm³ per month`, "cm³/month", 0.001),
        n(R`A drug response is $R(D)=\dfrac{50D}{2+D}$. Find $R'(3)$.`, 4, R`Quotient rule: $R'=\dfrac{50(2+D)-50D}{(2+D)^2}=\dfrac{100}{(2+D)^2}$, $R'(3)=4$`, "")
      ],
      neuro: [
        n(R`A receptor's response is $R=\dfrac{10c}{5+c}$. Find $R'(5)$.`, 0.5, R`$R'=\dfrac{50}{(5+c)^2}$, $R'(5)=\dfrac{50}{100}=0.5$`, ""),
        x(R`Synaptic conductance is $g=8te^{-2t}$. Find $g'(t)$.`, "8e^(-2t)-16te^(-2t)", "t", R`$g'=8e^{-2t}+8t(-2e^{-2t})=8e^{-2t}(1-2t)$`)
      ]
    },
    ch4: {
      bio: [
        n(R`A fish population is $P=\dfrac{5000}{1+24e^{-0.4t}}$. At what population is it growing fastest?`, 2500, R`Half the carrying capacity: $2500$ fish`, "fish"),
        n(R`When does that happen?`, ln(24) / 0.4, R`$t=\dfrac{\ln24}{0.4}\approx7.95$ years`, "years")
      ],
      env: [
        n(R`After a storm, a river pollutant follows $C=12te^{-0.25t}$ mg/L, $t$ in hours. When does it peak?`, 4, R`Surge function, $b=0.25$: $t=\dfrac1{0.25}=4$ hours`, "hours"),
        n(R`What is the peak concentration?`, 48 / Math.E, R`$C(4)=48e^{-1}\approx17.66$ mg/L`, "mg/L")
      ],
      opt: [
        n(R`A contrast-sensitivity model is $S(f)=100fe^{-0.25f}$, $f$ in cycles per degree. At what $f$ is sensitivity highest?`, 4, R`Surge function, peak at $f=\dfrac1{0.25}=4$ cycles/degree`, "cyc/deg"),
        n(R`What is the peak sensitivity?`, 400 / Math.E, R`$S(4)=400e^{-1}\approx147.15$`, "")
      ],
      vet: [
        n(R`A rectangular paddock against a barn uses 200 m of fence on three sides. With width $x$, the area is $A=x(200-2x)$. What is the largest area?`, 5000, R`$A'=200-4x=0\Rightarrow x=50$; $A(50)=50(100)=5000$ m²`, "m²"),
        n(R`A drug in a dog is $C=30te^{-0.5t}$ mg/L. When is the peak?`, 2, R`$t=\dfrac1{0.5}=2$ hours`, "hours")
      ],
      dent: [
        n(R`Acid produced by plaque is modeled by $A(t)=t^3-12t^2+36t+10$ for $0\le t\le8$. At what $t$ is the local maximum?`, 2, R`$A'=3t^2-24t+36=3(t-2)(t-6)$. $A'$ goes $+$ to $-$ at $t=2$: local max.`, ""),
        n(R`What is the global minimum value of $A$ on $[0,8]$?`, 10, R`$A(0)=10$, $A(2)=42$, $A(6)=10$, $A(8)=42$. Minimum $10$.`, "")
      ],
      med: [
        n(R`During a cough, air speed in the windpipe is $v=k(R-r)r^2$ for resting radius $R$. Speed is greatest at $r=\frac23R$. Show it with $v'=0$, then find $r$ when $R=1.5$ cm.`, 1, R`$v=k(Rr^2-r^3)$, $v'=k(2Rr-3r^2)=kr(2R-3r)=0\Rightarrow r=\frac{2R}{3}=1$ cm`, "cm"),
        n(R`Find the inflection point of $f(x)=x^3-9x^2+15x$.`, 3, R`$f''=6x-18=0\Rightarrow x=3$`, "")
      ],
      neuro: [
        n(R`A synaptic response is $40te^{-5t}$, $t$ in ms. When does it peak?`, 0.2, R`$t=\dfrac15=0.2$ ms`, "ms"),
        n(R`A learning curve is $P=\dfrac{100}{1+9e^{-0.5t}}$ (percent mastered, $t$ in days). When is learning fastest?`, ln(9) / 0.5, R`At $P=50$: $t=\dfrac{\ln9}{0.5}\approx4.39$ days`, "days")
      ]
    },
    ch5: {
      bio: [
        n(R`A tree grows at 10, 14, 17 and 19 cm/yr at years 0, 2, 4 and 6. Find the lower estimate of its growth over 6 years.`, 82, R`Increasing, so left is lower: $2(10+14+17)=82$ cm`, "cm"),
        n(R`Find the upper estimate.`, 100, R`$2(14+17+19)=100$ cm`, "cm")
      ],
      env: [
        n(R`A factory's emissions rate is 50, 42, 35 and 30 tons/yr at years 0, 1, 2, 3. Find the upper estimate of total emissions.`, 127, R`Decreasing, so left is upper: $1(50+42+35)=127$ tons`, "tons"),
        n(R`Find the lower estimate.`, 107, R`$1(42+35+30)=107$ tons`, "tons")
      ],
      opt: [
        n(R`Tear production is 1.2, 1.0, 0.9, 0.85 and 0.8 μL/min at $t=0,2,4,6,8$ minutes. Find the upper estimate of tears produced.`, 7.9, R`Decreasing, left is upper: $2(1.2+1.0+0.9+0.85)=7.9$ μL`, "μL"),
        n(R`Find the lower estimate.`, 7.1, R`$2(1.0+0.9+0.85+0.8)=7.1$ μL`, "μL")
      ],
      vet: [
        n(R`IV fluids run into a dog at 100, 90, 80 and 70 mL/hr at hours 0, 1, 2, 3. Find the upper estimate of fluid given.`, 270, R`Decreasing, left is upper: $1(100+90+80)=270$ mL`, "mL"),
        n(R`Find the lower estimate.`, 240, R`$1(90+80+70)=240$ mL`, "mL")
      ],
      dent: [
        n(R`Stimulated saliva flow is 0.3, 0.5, 0.8 and 1.0 mL/min at 0, 5, 10, 15 minutes. Find the lower estimate of saliva produced.`, 8, R`Increasing, left is lower: $5(0.3+0.5+0.8)=8$ mL`, "mL"),
        n(R`Find the upper estimate.`, 11.5, R`$5(0.5+0.8+1.0)=11.5$ mL`, "mL")
      ],
      med: [
        n(R`An insulin drip runs at 2, 3, 4, 4.5 and 5 units/hr at hours 0 to 4. Find the lower estimate of insulin given.`, 13.5, R`$1(2+3+4+4.5)=13.5$ units`, "units"),
        n(R`Find the upper estimate.`, 16.5, R`$1(3+4+4.5+5)=16.5$ units`, "units")
      ],
      neuro: [
        n(R`A neuron fires at 20, 35, 45, 50 and 52 spikes/sec at $t=0,0.5,1,1.5,2$ s. Find the lower estimate of total spikes.`, 75, R`$0.5(20+35+45+50)=75$ spikes`, "spikes"),
        n(R`Find the upper estimate.`, 91, R`$0.5(35+45+50+52)=91$ spikes`, "spikes")
      ]
    },
    ch6: {
      bio: [
        n(R`A population grows at $P'(t)=3t^2+2$ with $P(0)=10$. Find $P(2)$.`, 22, R`$P=t^3+2t+10$, $P(2)=8+4+10=22$`, ""),
        x(R`Find $\int50e^{0.1t}\,dt$.`, "500e^(0.1t)", "t", R`$\dfrac{50}{0.1}e^{0.1t}=500e^{0.1t}+C$`, "anti")
      ],
      env: [
        n(R`Sediment builds up at $0.2+0.01t$ cm/yr starting from 0. How deep is it after 10 years?`, 2.5, R`$D=0.2t+0.005t^2$, $D(10)=2+0.5=2.5$ cm`, "cm"),
        x(R`Find $\int\dfrac4t\,dt$.`, "4ln(t)", "t", R`$4\ln|t|+C$`, "anti")
      ],
      opt: [
        n(R`An eye's length grows at $L'(t)=\dfrac{0.3}{t}$ mm/yr for $t\ge1$, with $L(1)=22$ mm. Find $L(9)$.`, 22 + 0.3 * ln(9), R`$L=0.3\ln t+22$, $L(9)\approx22.66$ mm`, "mm"),
        x(R`Find $\int6\sqrt t\,dt$.`, "4t^(3/2)", "t", R`$6\cdot\dfrac{t^{3/2}}{3/2}=4t^{3/2}+C$`, "anti")
      ],
      vet: [
        n(R`A calf gains $W'(t)=1.2+0.02t$ kg/day with $W(0)=40$ kg. Find $W(30)$.`, 85, R`$W=1.2t+0.01t^2+40$, $W(30)=36+9+40=85$ kg`, "kg"),
        x(R`Find $\int10e^{-0.5t}\,dt$.`, "-20e^(-0.5t)", "t", R`$\dfrac{10}{-0.5}e^{-0.5t}=-20e^{-0.5t}+C$`, "anti")
      ],
      dent: [
        n(R`Enamel loses mineral at $M'(t)=0.6t^{-1/2}$ units per week with $M(0)=0$. Find $M(4)$.`, 2.4, R`$M=1.2t^{1/2}$, $M(4)=1.2(2)=2.4$`, "units"),
        x(R`Find $\int(3t^2-4t)\,dt$.`, "t^3-2t^2", "t", R`$t^3-2t^2+C$`, "anti")
      ],
      med: [
        n(R`A tumor grows at $V'(t)=0.06e^{0.12t}$ cm³/month with $V(0)=0.5$. Find $V(10)$.`, 0.5 * E(1.2), R`$V=0.5e^{0.12t}+K$ and $V(0)=0.5$ gives $K=0$. $V(10)=0.5e^{1.2}\approx1.66$ cm³`, "cm³", 0.005),
        x(R`Find $\int\dfrac5{t^2}\,dt$.`, "-5/t", "t", R`$\int5t^{-2}dt=-5t^{-1}=-\dfrac5t+C$`, "anti")
      ],
      neuro: [
        n(R`A current $I(t)=2e^{-t}$ charges a membrane, starting from charge 0. Find the charge at $t=3$.`, 2 - 2 * E(-3), R`$Q=-2e^{-t}+K$, $Q(0)=0\Rightarrow K=2$. $Q(3)=2-2e^{-3}\approx1.90$`, ""),
        x(R`Find $\int\dfrac{1}{2\sqrt t}\,dt$.`, "sqrt(t)", "t", R`$\int\frac12t^{-1/2}dt=t^{1/2}+C=\sqrt t+C$`, "anti")
      ]
    },
    ch7: {
      bio: [
        n(R`Bacteria grow at $4e^{0.5t}$ thousand per hour. Find the total growth over the first 4 hours.`, 8 * (E(2) - 1), R`$8e^{0.5t}\Big|_0^4=8e^2-8\approx51.11$ thousand`, "thousand"),
        n(R`Evaluate $\int_1^3(2t+1)\,dt$.`, 10, R`$(t^2+t)\Big|_1^3=12-2=10$`, "")
      ],
      env: [
        n(R`Oil leaks at $100e^{-0.2t}$ gallons per hour. How much leaks in 10 hours?`, 500 * (1 - E(-2)), R`$-500e^{-0.2t}\Big|_0^{10}=500(1-e^{-2})\approx432.33$ gallons`, "gal"),
        n(R`Emissions run at $30+2t$ tons/yr. Find the total over 5 years.`, 175, R`$(30t+t^2)\Big|_0^5=175$ tons`, "tons")
      ],
      opt: [
        n(R`Tears are produced at $1.2-0.04t$ μL/min. Find the total over 10 minutes.`, 10, R`$(1.2t-0.02t^2)\Big|_0^{10}=12-2=10$ μL`, "μL"),
        n(R`Evaluate $\int_1^43\sqrt t\,dt$.`, 14, R`$2t^{3/2}\Big|_1^4=16-2=14$`, "")
      ],
      vet: [
        n(R`A dog absorbs a drug at $5e^{-0.5t}$ mg/hr. How much is absorbed in 6 hours?`, 10 * (1 - E(-3)), R`$-10e^{-0.5t}\Big|_0^6=10(1-e^{-3})\approx9.50$ mg`, "mg"),
        n(R`A cow produces milk at $30-0.5t$ L/day. Find the total over 20 days.`, 500, R`$(30t-0.25t^2)\Big|_0^{20}=600-100=500$ L`, "L")
      ],
      dent: [
        n(R`Plaque acid is produced at $2+0.1t$ units per minute. Find the total over 20 minutes.`, 60, R`$(2t+0.05t^2)\Big|_0^{20}=40+20=60$ units`, "units"),
        n(R`Evaluate $\int_1^5\dfrac2t\,dt$.`, 2 * ln(5), R`$2\ln t\Big|_1^5=2\ln5\approx3.219$`, "")
      ],
      med: [
        n(R`A drug enters the blood at $20e^{-0.25t}$ mg/hr. Find the total over 8 hours.`, 80 * (1 - E(-2)), R`$-80e^{-0.25t}\Big|_0^8=80(1-e^{-2})\approx69.17$ mg`, "mg"),
        n(R`Evaluate $\int_0^4(3t^2+1)\,dt$.`, 68, R`$(t^3+t)\Big|_0^4=68$`, "")
      ],
      neuro: [
        n(R`Current into a neuron is $6e^{-3t}$ nA. Find the total charge over $0\le t\le2$.`, 2 * (1 - E(-6)), R`$-2e^{-3t}\Big|_0^2=2(1-e^{-6})\approx1.995$`, ""),
        n(R`A neuron fires at $10+5t$ spikes/sec. How many spikes in 4 seconds?`, 80, R`$(10t+2.5t^2)\Big|_0^4=40+40=80$ spikes`, "spikes")
      ]
    },
    ch8: {
      bio: [
        n(R`$\frac{dP}{dt}=0.08P$ with $P(0)=200$. Find $P(10)$.`, 200 * E(0.8), R`$P=200e^{0.08t}$, $P(10)=200e^{0.8}\approx445.1$`, "", 0.5),
        n(R`What is the doubling time?`, ln(2) / 0.08, R`$2=e^{0.08t}\Rightarrow t=\dfrac{\ln2}{0.08}\approx8.66$`, ""),
        n(R`Sylvatic plague spreads through a town of 400 susceptible prairie dogs with $a=0.002$ and $b=0.3$ ($t$ in days). When $S=400$ and $I=5$, find $\frac{dI}{dt}$.`, 0.002 * 400 * 5 - 0.3 * 5, R`$\frac{dI}{dt}=aSI-bI=0.002(400)(5)-0.3(5)=4-1.5=2.5$ per day, so the outbreak is growing.`, "per day"),
        n(R`Biologists can hide a plague vaccine in bait. How many of the 400 prairie dogs must be vaccinated to prevent an epidemic?`, 250, R`Threshold: $\dfrac ba=\dfrac{0.3}{0.002}=150$. We need $S_0\le150$, so $400-150=250$.`, "animals")
      ],
      env: [
        n(R`A lake pollutant decays by $\frac{dC}{dt}=-0.15C$, $t$ in years. Find its half-life.`, ln(2) / 0.15, R`$t=\dfrac{\ln0.5}{-0.15}\approx4.62$ years`, "years"),
        n(R`Pollutant enters at 6 tons/yr and is removed at $0.2Q$: $\frac{dQ}{dt}=6-0.2Q$. Find the equilibrium.`, 30, R`$0=6-0.2Q\Rightarrow Q=30$ tons`, "tons"),
        n(R`Rabies spreads among 600 susceptible raccoons with $a=0.0004$ and $b=0.1$ ($t$ in days; "removed" raccoons have died). What is $S$ when the number of infected raccoons peaks?`, 250, R`The peak is where $\frac{dI}{dt}=I(aS-b)=0$: $S=\dfrac ba=\dfrac{0.1}{0.0004}=250$`, "raccoons"),
        n(R`Wildlife agencies drop vaccine baits from planes. How many of the 600 raccoons must be vaccinated so that $S_0$ is at the threshold?`, 350, R`$S_0\le250$, so vaccinate $600-250=350$ raccoons. The starting point moves left from $S=600$ to $S=250$.`, "raccoons")
      ],
      opt: [
        n(R`Eye-drop medicine has a half-life of 2 hours. What percent remains after 5 hours?`, 100 * 0.5 ** 2.5, R`$k=\dfrac{\ln0.5}{2}$; $e^{5k}=0.5^{2.5}\approx0.1768$, so about 17.68%`, "%"),
        n(R`$\frac{dC}{dt}=-0.35C$, $C(0)=10$. Use Euler with $\Delta t=1$ to estimate $C(2)$.`, 10 * 0.65 ** 2, R`$C(1)=10-3.5=6.5$; $C(2)=6.5-0.35(6.5)=4.225$`, ""),
        n(R`Viral pink eye spreads in a dorm with $a=0.002$ and $b=0.1$ ($t$ in days). Today $S=200$ and $I=4$. Use Euler with $\Delta t=1$ to estimate $I$ tomorrow.`, 5.2, R`$\frac{dI}{dt}=0.002(200)(4)-0.1(4)=1.6-0.4=1.2$; $I\approx4+1.2(1)=5.2$`, "people"),
        n(R`Measles can scar the cornea. In a school of 900 susceptible students, $a=0.002$ and $b=0.125$. At least how many students must be vaccinated to prevent an epidemic?`, 838, R`$\dfrac ba=\dfrac{0.125}{0.002}=62.5$ and $900-62.5=837.5$. Round up: $838$ students, about 93%. Measles is very contagious, so it takes a lot of vaccine.`, "students", 0.4)
      ],
      vet: [
        n(R`A horse on an IV drip: $\frac{dQ}{dt}=20-0.1Q$ mg/hr. Find the equilibrium.`, 200, R`$0=20-0.1Q\Rightarrow Q=200$ mg`, "mg"),
        n(R`With $Q(0)=0$ the solution is $Q=200(1-e^{-0.1t})$. Find $Q(5)$.`, 200 * (1 - E(-0.5)), R`$200(1-e^{-0.5})\approx78.69$ mg`, "mg"),
        n(R`Canine flu enters a shelter with 120 susceptible dogs. Here $a=0.005$ and $b=0.2$ ($t$ in days). When $S=120$ and $I=2$, find $\frac{dI}{dt}$.`, 0.8, R`$0.005(120)(2)-0.2(2)=1.2-0.4=0.8$ dogs per day, so the flu is spreading.`, "dogs per day"),
        n(R`How many of the 120 dogs should be vaccinated to prevent an epidemic?`, 80, R`Threshold: $\dfrac ba=\dfrac{0.2}{0.005}=40$ dogs. $120-40=80$ dogs.`, "dogs")
      ],
      dent: [
        n(R`Fluoride from a varnish obeys $\frac{dF}{dt}=-0.25F$ with $F(0)=40$. Find $F(4)$.`, 40 * E(-1), R`$F=40e^{-0.25t}$, $F(4)=40e^{-1}\approx14.72$`, ""),
        n(R`Use Euler with $\Delta t=1$ to estimate $F(2)$.`, 22.5, R`$F(1)=40-10=30$; $F(2)=30-7.5=22.5$`, ""),
        n(R`Mumps swells the salivary glands, so dentists may notice it early. On a campus, $a=0.0004$ and $b=0.1$ ($t$ in days). Find the threshold value of $S$.`, 250, R`$\dfrac ba=\dfrac{0.1}{0.0004}=250$ students`, "students"),
        n(R`The campus has 2,000 students. If everyone starts out susceptible, what percent must be vaccinated to prevent a mumps epidemic?`, 87.5, R`$2000-250=1750$ students, and $\dfrac{1750}{2000}=87.5\%$`, "%")
      ],
      med: [
        n(R`A feverish patient cools by $\frac{dT}{dt}=-0.2(T-98.6)$ from $T(0)=103$ °F. Find $T(3)$.`, 98.6 + 4.4 * E(-0.6), R`$T=98.6+4.4e^{-0.2t}$, $T(3)\approx101.01$ °F`, "°F"),
        n(R`A drug's half-life is 8 hours. How long until 10% remains?`, ln(0.1) / (ln(0.5) / 8), R`$k=\dfrac{\ln0.5}{8}$, $t=\dfrac{\ln0.1}{k}\approx26.58$ hours`, "hours"),
        n(R`Flu spreads among hospital staff with $a=0.0005$ and $b=0.25$ ($t$ in days). There are 800 susceptible staff and 10 infected. Use Euler with $\Delta t=1$ to estimate $I$ after 1 day.`, 11.5, R`$\frac{dI}{dt}=0.0005(800)(10)-0.25(10)=4-2.5=1.5$; $I\approx10+1.5(1)=11.5$`, "people"),
        n(R`How many of the 800 susceptible staff need a flu shot to bring $S_0$ down to the threshold?`, 300, R`$\dfrac ba=\dfrac{0.25}{0.0005}=500$, so $800-500=300$ flu shots.`, "people")
      ],
      neuro: [
        n(R`A membrane relaxes by $\frac{dV}{dt}=-0.5(V+70)$ from $V(0)=-50$ mV. Find $V(2)$.`, -70 + 20 * E(-1), R`$V=-70+20e^{-0.5t}$, $V(2)=-70+20e^{-1}\approx-62.64$ mV`, "mV"),
        n(R`What is the resting (equilibrium) potential?`, -70, R`$0=-0.5(V+70)\Rightarrow V=-70$ mV`, "mV"),
        n(R`Polio can destroy motor neurons. In a town, $a=0.0001$ and $b=0.05$ ($t$ in days). About how many days is a person infectious, on average?`, 20, R`$\dfrac1b=\dfrac1{0.05}=20$ days`, "days"),
        n(R`The town has 3,000 susceptible people. How many must be vaccinated to prevent a polio epidemic?`, 2500, R`Threshold: $\dfrac ba=\dfrac{0.05}{0.0001}=500$. $3000-500=2500$ people, about 83%.`, "people")
      ]
    }
  };
})();
