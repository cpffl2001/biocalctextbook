/* Interactive figures. Each widget builds its own controls inside a host div. */
(function () {
  "use strict";
  const W = BOOK.widgets, fmt = BOOK.fmt;

  function shell(host, title, controls, extra) {
    host.innerHTML = `<div class="wtitle">${title}</div><div class="wctl">${controls}</div><div class="fig"></div><div class="wout" aria-live="polite"></div>${extra || ""}`;
    BOOK.tex(host.querySelector(".wtitle")); BOOK.tex(host.querySelector(".wctl"));
    return { fig: host.querySelector(".fig"), out: host.querySelector(".wout"), q: (s) => host.querySelector(s) };
  }
  const slider = (id, label, min, max, step, val) =>
    `<label class="sl" for="${id}"><span>${label} <b data-for="${id}"></b></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
  const grp = "[^{}]*(?:\\{[^{}]*\\}[^{}]*)*";
  const FR = new RegExp("\\\\[dt]?frac\\{(" + grp + ")\\}\\{(" + grp + ")\\}", "g");
  const wrap = (a) => (/[+\-\s]/.test(a.replace(/^-/, "")) ? "(" + a + ")" : a);
  function plain(s) {
    return s.replace(/\$/g, "").replace(FR, (m, a, b) => wrap(a) + "/" + wrap(b))
      .replace(/\^\{([^{}]*)\}/g, "^($1)").replace(/\^2/g, "²").replace(/\^3/g, "³").replace(/\^4/g, "⁴")
      .replace(/\\ln/g, "ln").replace(/\\,/g, " ").replace(/\\/g, "").replace(/-/g, "−");
  }
  const select = (id, label, opts) =>
    `<label class="se" for="${id}"><span>${label}</span><select id="${id}">${opts.map((o, i) => `<option value="${i}">${plain(o)}</option>`).join("")}</select></label>`;
  function bindAll(host, fn) {
    host.querySelectorAll("input,select").forEach((el) => el.addEventListener("input", fn));
  }
  const val = (host, id) => +host.querySelector("#" + id).value;
  const show = (host, id, s) => { const b = host.querySelector(`[data-for="${id}"]`); if (b) b.textContent = s; const r = host.querySelector("#" + id); if (r) r.setAttribute("aria-valuetext", String(s)); };
  let uid = 0;
  const U = (p) => p + "-" + ++uid;

  /* 1. Line through two points */
  W.line = function (host) {
    const ids = ["x1", "y1", "x2", "y2"].map(U);
    const s = shell(host, "Drag the two points, or type their coordinates", `<div class="kbd">${["x₁", "y₁", "x₂", "y₂"].map((l, k) => `<label for="${ids[k]}">${l}<input id="${ids[k]}" type="number" step="0.5" min="${k % 2 ? -7 : -6}" max="${k % 2 ? 7 : 6}"></label>`).join("")}</div>`, "");
    let A = [-1, 3], B = [2, -5], which = 0;
    const boxes = ids.map((i) => host.querySelector("#" + i));
    boxes.forEach((b) => b.addEventListener("change", () => {
      const v = boxes.map((x) => +x.value);
      if (v.some((n) => !isFinite(n)) || (v[0] === v[2] && v[1] === v[3])) return;
      A = [Math.max(-6, Math.min(6, v[0])), Math.max(-7, Math.min(7, v[1]))]; B = [Math.max(-6, Math.min(6, v[2])), Math.max(-7, Math.min(7, v[3]))]; upd();
    }));
    const st = BOOK.plot(s.fig, () => ({ x: [-6, 6], y: [-7, 7] }), (P) => {
      const m = (B[1] - A[1]) / (B[0] - A[0]);
      let g = isFinite(m) ? P.line(m, A[0], A[1], "c1") : P.vline(A[0], "c1");
      g += P.seg(A[0], A[1], B[0], A[1], "run") + P.seg(B[0], A[1], B[0], B[1], "rise");
      g += P.dot(A[0], A[1], "pt big") + P.dot(B[0], B[1], "pt big pink");
      g += P.text(A[0], A[1], `(${A})`, "lb", 10, -10) + P.text(B[0], B[1], `(${B})`, "lb", 10, -10);
      return g;
    });
    BOOK.drag(st, (x, y, start) => {
      x = Math.round(x * 2) / 2; y = Math.round(y * 2) / 2;
      if (start) which = Math.hypot(x - A[0], y - A[1]) < Math.hypot(x - B[0], y - B[1]) ? 0 : 1;
      const p = which ? B : A, o = which ? A : B;
      if (x === o[0] && y === o[1]) return;
      p[0] = Math.max(-6, Math.min(6, x)); p[1] = Math.max(-7, Math.min(7, y));
      upd();
    });
    function upd() {
      st.draw();
      [A[0], A[1], B[0], B[1]].forEach((v, k) => { if (document.activeElement !== boxes[k]) boxes[k].value = v; });
      const dy = B[1] - A[1], dx = B[0] - A[0];
      if (dx === 0) { s.out.innerHTML = `Vertical line $x=${A[0]}$: the slope is undefined (you can't divide by a run of 0).`; BOOK.tex(s.out); return; }
      const m = dy / dx, b = A[1] - m * A[0];
      const sgn = (v) => (v < 0 ? "- " + fmt(-v, 3) : "+ " + fmt(v, 3));
      s.out.innerHTML = `<div>Slope $m=\\dfrac{y_2-y_1}{x_2-x_1}=\\dfrac{${B[1]}-(${A[1]})}{${B[0]}-(${A[0]})}=\\dfrac{${dy}}{${dx}}\\approx ${fmt(m, 3)}$</div>
        <div>Point-slope: $y ${sgn(-A[1])} = ${fmt(m, 3)}(x ${sgn(-A[0])})$ &nbsp; Slope-intercept: $y=${fmt(m, 3)}x ${sgn(b)}$</div>`;
      BOOK.tex(s.out);
    }
    upd();
  };

  /* 2. Exponential growth and decay */
  W.expo = function (host) {
    const a = U("a"), b = U("b");
    const s = shell(host, "Exponential model $P = P_0\\,b^t$", slider(a, "Starting amount $P_0$", 10, 200, 1, 100) + slider(b, "Growth factor $b$", 0.5, 1.5, 0.01, 1.04));
    const st = BOOK.plot(s.fig, () => {
      const P0 = val(host, a), B = val(host, b);
      return { x: [0, 30], y: [0, Math.max(P0 * 1.2, Math.min(P0 * B ** 30, 2000) * 1.05)], xl: "t (years)" };
    }, (P) => {
      const P0 = val(host, a), B = val(host, b);
      let g = P.curve((t) => P0 * B ** t, 0, 30, "c1 thick");
      g += P.dot(0, P0, "pt big");
      const d = Math.log(2) / Math.log(B), hl = Math.log(0.5) / Math.log(B);
      if (B > 1 && d <= 30) g += P.seg(d, 0, d, 2 * P0, "guide") + P.dot(d, 2 * P0, "pt pink") + P.text(d, 2 * P0, "doubled", "lb", 8, 18);
      if (B < 1 && hl <= 30) g += P.seg(hl, 0, hl, P0 / 2, "guide") + P.dot(hl, P0 / 2, "pt pink") + P.text(hl, P0 / 2, "halved", "lb", 8, -10);
      return g;
    });
    function upd() {
      const P0 = val(host, a), B = val(host, b);
      show(host, a, P0); show(host, b, B.toFixed(2));
      const r = (B - 1) * 100;
      let t = "";
      if (B > 1) t = `Growing ${fmt(r, 0)}% per year. Doubling time: solve $2=${B.toFixed(2)}^t$, so $t=\\dfrac{\\ln 2}{\\ln ${B.toFixed(2)}}\\approx ${fmt(Math.log(2) / Math.log(B), 2)}$ years.`;
      else if (B < 1) t = `Decaying ${fmt(-r, 0)}% per year. Half-life: $t=\\dfrac{\\ln 0.5}{\\ln ${B.toFixed(2)}}\\approx ${fmt(Math.log(0.5) / Math.log(B), 2)}$ years.`;
      else t = "A growth factor of 1 means no change at all.";
      s.out.innerHTML = `$P=${P0}(${B.toFixed(2)})^t$. ` + t;
      BOOK.tex(s.out); st.draw();
    }
    bindAll(host, upd); upd();
  };

  /* shared function library for derivative figures */
  const FNS = {
    ball: { name: "Height $y=16t^2$", f: (t) => 16 * t * t, d: (t) => 32 * t, x: [0, 2], y: [0, 64], a: 1, xl: "t (seconds)", u: "ft/sec" },
    drug: { name: "Drug $Q=25(0.8)^t$", f: (t) => 25 * 0.8 ** t, d: (t) => 25 * 0.8 ** t * Math.log(0.8), x: [0, 10], y: [0, 28], a: 3, xl: "t (minutes)", u: "mg/min" },
    sq: { name: "$f(x)=x^2$", f: (x) => x * x, d: (x) => 2 * x, x: [-3, 3], y: [-1, 9], a: 1, u: "" },
    cubic: { name: "$f(x)=-3x^3+81x+14$", f: (x) => -3 * x ** 3 + 81 * x + 14, d: (x) => -9 * x * x + 81, dd: (x) => -18 * x, x: [-6, 6], y: [-250, 300], a: 0, u: "" },
    ln: { name: "$f(x)=\\ln x$", f: Math.log, d: (x) => 1 / x, x: [0.05, 6], y: [-3, 2.2], a: 1, u: "" },
    pop: { name: "US pop. $P=\\dfrac{194}{1+48e^{-0.0351t}}$", f: (t) => 194 / (1 + 48 * Math.exp(-0.0350909 * t)), d: (t) => { const e = Math.exp(-0.0350909 * t); return (194 * 48 * 0.0350909 * e) / (1 + 48 * e) ** 2; }, x: [0, 200], y: [0, 210], a: 110, xl: "t (years since 1790)", u: "million/yr" }
  };

  /* 3. Secant to tangent */
  W.secant = function (host) {
    const keys = ["ball", "drug", "sq"];
    const fs = U("f"), ap = U("a"), hp = U("h");
    const s = shell(host, "Shrink $h$ and watch the secant become the tangent",
      select(fs, "Function", keys.map((k) => FNS[k].name)) + slider(ap, "Point $a$", 0, 1, 0.01, 0.5) + slider(hp, "Gap $h$", -3, 0, 0.01, 0));
    const F = () => FNS[keys[val(host, fs)]];
    const A = () => { const o = F(); return o.x[0] + (o.x[1] - o.x[0]) * val(host, ap); };
    const st = BOOK.plot(s.fig, () => ({ x: F().x, y: F().y, xl: F().xl }), (P) => {
      const o = F(), a = A(), h = 10 ** val(host, hp) * (o.x[1] - o.x[0]) * 0.4;
      const m = (o.f(a + h) - o.f(a)) / h;
      let g = P.curve(o.f, null, null, "c1 thick");
      g += P.line(o.d(a), a, o.f(a), "tg");
      g += P.line(m, a, o.f(a), "sc");
      g += P.dot(a + h, o.f(a + h), "pt pink") + P.dot(a, o.f(a), "pt big");
      return g;
    });
    function upd() {
      const o = F();
      if (this && this.id === fs) host.querySelector("#" + ap).value = (o.a - o.x[0]) / (o.x[1] - o.x[0]);
      const a = A(), h = 10 ** val(host, hp) * (o.x[1] - o.x[0]) * 0.4;
      const m = (o.f(a + h) - o.f(a)) / h;
      show(host, ap, fmt(a, 2)); show(host, hp, fmt(h, 4));
      const rows = [1, 0.1, 0.01, 0.001].map((H) => `<tr><td>${H}</td><td>${fmt((o.f(a + H) - o.f(a)) / H, 4)}</td></tr>`).join("");
      s.out.innerHTML = `<div class="two"><div>Secant slope (ARC) $=\\dfrac{f(a+h)-f(a)}{h}=\\dfrac{${fmt(o.f(a + h), 4)}-${fmt(o.f(a), 4)}}{${fmt(h, 4)}}\\approx$ <mark>${fmt(m, 4)}</mark><br>Tangent slope (IRC) at $a=${fmt(a, 2)}$: <mark class="pink">${fmt(o.d(a), 4)}</mark> ${o.u}<br><span class="muted">Blue curve: function. Pink line: secant. Dashed: tangent.</span></div>
        <div class="scroll"><table class="mini"><thead><tr><th>h</th><th>ARC on [a, a+h]</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
      BOOK.tex(s.out); st.draw();
    }
    bindAll(host, upd); host.querySelector("#" + fs).dispatchEvent(new Event("input"));
  };

  /* 4. Graph of f and f' together */
  W.deriv = function (host) {
    const keys = ["sq", "cubic", "drug", "ln", "pop"];
    const fs = U("f"), xp = U("x");
    host.innerHTML = `<div class="wtitle">Slide along $f$: the tangent's slope is the height of $f'$</div><div class="wctl">${select(fs, "Function", keys.map((k) => FNS[k].name))}${slider(xp, "$x$", 0, 1, 0.002, 0.6)}</div>
      <div class="fig short" data-k="f"></div><div class="fig short" data-k="d"></div><div class="wout" aria-live="polite"></div>`;
    BOOK.tex(host.querySelector(".wtitle")); BOOK.tex(host.querySelector(".wctl"));
    const F = () => FNS[keys[val(host, fs)]];
    const X = () => { const o = F(); return o.x[0] + (o.x[1] - o.x[0]) * val(host, xp); };
    const dr = () => { const o = F(); let lo = Infinity, hi = -Infinity; for (let i = 0; i <= 200; i++) { const v = o.d(o.x[0] + ((o.x[1] - o.x[0]) * i) / 200); if (isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); } } const pad = (hi - lo) * 0.1 || 1; return [Math.min(lo - pad, -pad), Math.max(hi + pad, pad)]; };
    const top = BOOK.plot(host.querySelector('[data-k="f"]'), () => ({ x: F().x, y: F().y }), (P) => {
      const o = F(), x = X();
      return P.curve(o.f, null, null, "c1 thick") + P.line(o.d(x), x, o.f(x), "tg") + P.dot(x, o.f(x), "pt big") + P.text(F().x[0], F().y[1], "f", "lb big", 10, 22);
    });
    const bot = BOOK.plot(host.querySelector('[data-k="d"]'), () => ({ x: F().x, y: dr(), xl: F().xl }), (P) => {
      const o = F(), x = X();
      let g = P.curve(o.d, null, null, "c2 thick");
      g += P.curve(o.d, o.x[0], x, "c2 ghost");
      g += P.seg(x, 0, x, o.d(x), "guide") + P.dot(x, o.d(x), "pt big pink") + P.text(F().x[0], dr()[1], "f ′", "lb big", 10, 22);
      return g;
    });
    BOOK.drag(top, (x) => { const o = F(); host.querySelector("#" + xp).value = Math.max(0, Math.min(1, (x - o.x[0]) / (o.x[1] - o.x[0]))); upd(); });
    function upd() {
      const o = F(), x = X(), m = o.d(x);
      show(host, xp, fmt(x, 2));
      s();
      function s() {
        const word = Math.abs(m) < 1e-2 * (Math.abs(o.d(o.x[1])) + 1) ? "flat: a possible max or min" : m > 0 ? "increasing, so $f'$ is above the axis" : "decreasing, so $f'$ is below the axis";
        host.querySelector(".wout").innerHTML = `At $x=${fmt(x, 2)}$: $f=${fmt(o.f(x), 3)}$, slope $f'=${fmt(m, 3)}$. Here $f$ is ${word}.`;
        BOOK.tex(host.querySelector(".wout"));
      }
      top.draw(); bot.draw();
    }
    bindAll(host, upd); upd();
  };

  /* 5. Tangent line approximation (fish diet) */
  W.tla = function (host) {
    const ap = U("a"), wp = U("w");
    const f = (w) => 0.000235 * w * w - 0.054 * w + 7.1, d = (w) => 0.00047 * w - 0.054;
    const s = shell(host, "Fish diet $P(w)=0.000235w^2-0.054w+7.1$: predict with the tangent line",
      slider(ap, "Known weight $a$", 100, 400, 10, 200) + slider(wp, "Want weight $w$", 100, 600, 5, 250));
    const st = BOOK.plot(s.fig, () => ({ x: [0, 600], y: [0, 22], xl: "w (grams)", yl: "% plant matter" }), (P) => {
      const a = val(host, ap), w = val(host, wp);
      let g = P.curve(f, 0, 600, "c1 thick") + P.line(d(a), a, f(a), "tg");
      g += P.seg(w, f(w), w, f(a) + d(a) * (w - a), "err");
      g += P.dot(a, f(a), "pt big") + P.dot(w, f(a) + d(a) * (w - a), "pt pink") + P.dot(w, f(w), "pt");
      return g;
    });
    function upd() {
      const a = val(host, ap), w = val(host, wp), pr = f(a) + d(a) * (w - a);
      show(host, ap, a + " g"); show(host, wp, w + " g");
      s.out.innerHTML = `Want = Know + Rate × Gap: $P(${w})\\approx P(${a})+P'(${a})(${w}-${a})=${fmt(f(a), 3)}+(${fmt(d(a), 4)})(${w - a})=$ <mark>${fmt(pr, 3)}%</mark>. The model gives $P(${w})=${fmt(f(w), 3)}$%, so the error is ${fmt(Math.abs(f(w) - pr), 3)} percentage points. ${Math.abs(w - a) > 150 ? "The farther the gap, the worse the tangent line predicts: get new data." : "Close to the known point, the tangent line hugs the curve."}`;
      BOOK.tex(s.out); st.draw();
    }
    bindAll(host, upd); upd();
  };

  /* 6. Critical points, concavity, inflection */
  const AN = [
    { name: "$f(x)=-3x^3+81x+14$", f: (x) => -3 * x ** 3 + 81 * x + 14, d: (x) => -9 * x * x + 81, dd: (x) => -18 * x, x: [-6, 6], y: [-250, 330] },
    { name: "$f(x)=0.5x^4+2x^3-9x^2+14$", f: (x) => 0.5 * x ** 4 + 2 * x ** 3 - 9 * x * x + 14, d: (x) => 2 * x ** 3 + 6 * x * x - 18 * x, dd: (x) => 6 * x * x + 12 * x - 18, x: [-6, 3.2], y: [-110, 60] },
    { name: "$g(x)=8x-x^2-9$", f: (x) => 8 * x - x * x - 9, d: (x) => 8 - 2 * x, dd: () => -2, x: [-1, 9], y: [-20, 12] },
    { name: "$f(t)=\\dfrac{4t}{5+t^2}$", f: (t) => (4 * t) / (5 + t * t), d: (t) => (20 - 4 * t * t) / (5 + t * t) ** 2, dd: (t) => (8 * t * (t * t - 15)) / (5 + t * t) ** 3, x: [-8, 8], y: [-1.1, 1.1] },
    { name: "Surge $C(t)=19te^{-0.05t}$", f: (t) => 19 * t * Math.exp(-0.05 * t), d: (t) => 19 * Math.exp(-0.05 * t) * (1 - 0.05 * t), dd: (t) => 19 * Math.exp(-0.05 * t) * (0.0025 * t - 0.1), x: [0, 100], y: [0, 160] }
  ];
  function roots(g, a, b) {
    const out = [], n = 600;
    let px = a, pv = g(a);
    for (let i = 1; i <= n; i++) {
      const x = a + ((b - a) * i) / n, v = g(x);
      if (pv === 0) out.push(px);
      else if (pv * v < 0) { let lo = px, hi = x; for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2; (g(lo) * g(mid) <= 0) ? (hi = mid) : (lo = mid); } out.push((lo + hi) / 2); }
      px = x; pv = v;
    }
    return out;
  }
  W.analyze = function (host) {
    const fs = U("f");
    const s = shell(host, "Find where $f$ rises, falls and bends", select(fs, "Function", AN.map((o) => o.name)), `<div class="signs"></div>`);
    const st = BOOK.plot(s.fig, () => ({ x: AN[val(host, fs)].x, y: AN[val(host, fs)].y }), (P) => {
      const o = AN[val(host, fs)];
      const cps = roots(o.d, o.x[0], o.x[1]), ips = roots(o.dd, o.x[0], o.x[1]);
      let g = "";
      const brk = [o.x[0], ...cps, o.x[1]];
      for (let i = 0; i < brk.length - 1; i++) { const mid = (brk[i] + brk[i + 1]) / 2; g += P.curve(o.f, brk[i], brk[i + 1], o.d(mid) > 0 ? "c1 thick" : "c2 thick", 120); }
      for (const c of ips) g += P.dot(c, o.f(c), "pt hollow", 6) + P.text(c, o.f(c), "inflection", "lb", 8, 18);
      for (const c of cps) { const t = o.dd(c) < 0 ? "max" : o.dd(c) > 0 ? "min" : ""; g += P.dot(c, o.f(c), "pt big") + P.text(c, o.f(c), `${t} (${fmt(c, 2)}, ${fmt(o.f(c), 2)})`, "lb", 0, t === "max" ? -12 : 22, "middle"); }
      return g;
    });
    function bar(g, a, b, label) {
      const z = [a, ...roots(g, a, b), b];
      let h = `<div class="sgrow"><span class="sgl">${label}</span><div class="sgbar">`;
      for (let i = 0; i < z.length - 1; i++) {
        const mid = (z[i] + z[i + 1]) / 2, pos = g(mid) > 0;
        h += `<span class="${pos ? "plus" : "minus"}" style="width:${((z[i + 1] - z[i]) / (b - a)) * 100}%">${pos ? "+" : "−"}</span>`;
      }
      return h + `</div></div>`;
    }
    function upd() {
      const o = AN[val(host, fs)];
      const cps = roots(o.d, o.x[0], o.x[1]), ips = roots(o.dd, o.x[0], o.x[1]);
      host.querySelector(".signs").innerHTML = bar(o.d, o.x[0], o.x[1], "$f'$ sign") + bar(o.dd, o.x[0], o.x[1], "$f''$ sign") +
        `<p class="muted">Blue: increasing ($f'>0$). Pink: decreasing ($f'<0$). Critical points where $f'=0$: ${cps.map((c) => fmt(c, 3)).join(", ") || "none"}. Inflection points where $f''$ changes sign: ${ips.map((c) => fmt(c, 3)).join(", ") || "none"}.</p>`;
      BOOK.tex(host.querySelector(".signs")); st.draw();
    }
    bindAll(host, upd); upd();
  };

  /* 7. Surge and logistic models */
  W.models = function (host) {
    const md = U("m"), p1 = U("p"), p2 = U("q"), p3 = U("r");
    host.innerHTML = `<div class="wtitle">Two shapes biologists use all the time</div>
      <div class="wctl">${select(md, "Model", ["Surge $y=ate^{-bt}$", "Logistic $P=\\dfrac{L}{1+Ae^{-kt}}$"])}<span class="ctls"></span></div><div class="fig"></div><div class="wout" aria-live="polite"></div>`;
    const ctls = host.querySelector(".ctls");
    let mode = -1;
    const st = BOOK.plot(host.querySelector(".fig"), () => {
      if (mode === 0) { const a = val(host, p1), b = val(host, p2); return { x: [0, Math.max(5 / b, 1)], y: [0, (a / (b * Math.E)) * 1.3], xl: "t" }; }
      const L = val(host, p1); return { x: [0, 30], y: [0, L * 1.15], xl: "t" };
    }, (P) => {
      if (mode === 0) {
        const a = val(host, p1), b = val(host, p2), f = (t) => a * t * Math.exp(-b * t), tm = 1 / b;
        return P.curve(f, null, null, "c1 thick") + P.seg(tm, 0, tm, f(tm), "guide") + P.dot(tm, f(tm), "pt big pink") + P.text(tm, f(tm), "peak at t = 1/b", "lb", 10, -10);
      }
      const L = val(host, p1), A = val(host, p2), k = val(host, p3), f = (t) => L / (1 + A * Math.exp(-k * t)), ti = Math.log(A) / k;
      let g = P.hline(L, "guide") + P.text(0, L, "carrying capacity L", "lb", 8, -8) + P.curve(f, null, null, "c1 thick");
      if (ti > 0 && ti < 30) g += P.dot(ti, L / 2, "pt big pink") + P.text(ti, L / 2, "fastest growth at L/2", "lb", 10, 18);
      return g + P.dot(0, f(0), "pt");
    });
    function build() {
      mode = val(host, md);
      ctls.innerHTML = mode === 0
        ? slider(p1, "$a$", 1, 40, 1, 19) + slider(p2, "$b$", 0.02, 1, 0.01, 0.05)
        : slider(p1, "$L$", 50, 1500, 10, 1200) + slider(p2, "$A$", 1, 60, 1, 7) + slider(p3, "$k$", 0.1, 1.5, 0.01, 0.75);
      BOOK.tex(ctls);
      ctls.querySelectorAll("input").forEach((el) => el.addEventListener("input", upd));
      upd();
    }
    function upd() {
      const out = host.querySelector(".wout");
      if (mode === 0) {
        const a = val(host, p1), b = val(host, p2);
        show(host, p1, a); show(host, p2, b);
        out.innerHTML = `$y=${a}te^{-${b}t}$. Product rule: $y'=${a}e^{-${b}t}(1-${b}t)=0$ when $t=\\dfrac1b=${fmt(1 / b, 2)}$. Peak value: $${a}\\left(\\tfrac1b\\right)e^{-1}\\approx ${fmt(a / (b * Math.E), 2)}$.`;
      } else {
        const L = val(host, p1), A = val(host, p2), k = val(host, p3);
        show(host, p1, L); show(host, p2, A); show(host, p3, k);
        out.innerHTML = `Start: $P(0)=\\dfrac{L}{1+A}=${fmt(L / (1 + A), 2)}$. Long run: $P\\to L=${L}$. Fastest growth when $P=\\dfrac L2=${fmt(L / 2, 1)}$, at $t=\\dfrac{\\ln A}{k}=${fmt(Math.log(A) / k, 2)}$.`;
      }
      BOOK.tex(out); st.draw();
    }
    host.querySelector("#" + md).addEventListener("input", build);
    BOOK.tex(host.querySelector(".wctl"));
    build();
  };

  /* 8. Riemann sums */
  const RS = [
    { name: "Velocity $v(t)=t^2+4$ m/s", f: (t) => t * t + 4, a: 0, b: 5, y: [0, 32], n: 5, xl: "t (seconds)", u: "meters" },
    { name: "Bacteria rate $f(t)=3+0.1t^2$", f: (t) => 3 + 0.1 * t * t, a: 0, b: 20, y: [0, 46], n: 5, xl: "t (hours)", u: "million bacteria" },
    { name: "Chicken bacteria $f(x)=12x^2+1$", f: (x) => 12 * x * x + 1, a: 0, b: 2, y: [0, 52], n: 4, xl: "x (hours)", u: "thousand bacteria" },
    { name: "Slowing runner $v(t)=15e^{-0.6t}$ mph", f: (t) => 15 * Math.exp(-0.6 * t), a: 0, b: 1.5, y: [0, 16], n: 6, xl: "t (hours)", u: "miles" }
  ];
  const simpson = (f, a, b) => { const n = 400, h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
  W.riemann = function (host) {
    const fs = U("f"), np = U("n"), sd = U("s");
    const s = shell(host, "Rectangles under a rate curve", select(fs, "Rate", RS.map((o) => o.name)) + select(sd, "Heights from", ["Left endpoints", "Right endpoints"]) + slider(np, "Rectangles $n$", 1, 40, 1, 5));
    const st = BOOK.plot(s.fig, () => { const o = RS[val(host, fs)]; return { x: [o.a, o.b], y: o.y, xl: o.xl }; }, (P) => {
      const o = RS[val(host, fs)], n = val(host, np), dt = (o.b - o.a) / n, right = val(host, sd) === 1;
      let g = "";
      for (let i = 0; i < n; i++) { const x = o.a + i * dt, h = o.f(right ? x + dt : x); g += P.rect(x, 0, x + dt, h, "rc"); }
      return g + P.curve(o.f, o.a, o.b, "c1 thick");
    });
    function upd() {
      const o = RS[val(host, fs)];
      if (this && this.id === fs) host.querySelector("#" + np).value = o.n;
      const n = val(host, np), dt = (o.b - o.a) / n;
      let L = 0, R = 0;
      for (let i = 0; i < n; i++) { L += o.f(o.a + i * dt) * dt; R += o.f(o.a + (i + 1) * dt) * dt; }
      show(host, np, n);
      const inc = o.f(o.b) > o.f(o.a);
      s.out.innerHTML = `$\\Delta t=\\dfrac{${o.b}-${o.a}}{${n}}=${fmt(dt, 4)}$. Left sum <mark>${fmt(L, 3)}</mark> (${inc ? "underestimate" : "overestimate"}), right sum <mark class="pink">${fmt(R, 3)}</mark> (${inc ? "overestimate" : "underestimate"}), average ${fmt((L + R) / 2, 3)} ${o.u}. <span class="muted">Exact area (Chapter 7): ${fmt(simpson(o.f, o.a, o.b), 3)}. Upper − lower $=|f(b)-f(a)|\\,\\Delta t=${fmt(Math.abs(R - L), 3)}$.</span>`;
      BOOK.tex(s.out); st.draw();
    }
    bindAll(host, upd); host.querySelector("#" + fs).dispatchEvent(new Event("input"));
  };

  /* 9. Family of antiderivatives */
  const FAM = [
    { name: "$f(x)=2x$", F: (x) => x * x, tex: "x^2", x: [-3, 3], y: [-6, 12] },
    { name: "$f(x)=3x^2-4$", F: (x) => x ** 3 - 4 * x, tex: "x^3-4x", x: [-3, 3], y: [-12, 12] },
    { name: "$f(x)=e^x$", F: Math.exp, tex: "e^x", x: [-3, 2.5], y: [-6, 14] },
    { name: "$f(x)=\\dfrac{1}{x}$", F: (x) => Math.log(x), tex: "\\ln x", x: [0.05, 6], y: [-6, 6] }
  ];
  W.family = function (host) {
    const fs = U("f"), cp = U("c");
    const s = shell(host, "Every antiderivative is the same curve shifted up or down", select(fs, "Derivative", FAM.map((o) => o.name)) + slider(cp, "Constant $C$", -5, 5, 0.5, 0));
    const st = BOOK.plot(s.fig, () => ({ x: FAM[val(host, fs)].x, y: FAM[val(host, fs)].y }), (P) => {
      const o = FAM[val(host, fs)], C = val(host, cp);
      let g = "";
      for (let k = -5; k <= 5; k++) g += P.curve((x) => o.F(x) + k, null, null, "c3");
      g += P.curve((x) => o.F(x) + C, null, null, "c1 thick");
      const x0 = (o.x[0] + o.x[1]) / 2 + 0.6;
      g += P.dot(x0, o.F(x0) + C, "pt big") + P.text(x0, o.F(x0) + C, "drag me", "lb", 10, 20);
      return g;
    });
    BOOK.drag(st, (x, y) => { const o = FAM[val(host, fs)], x0 = (o.x[0] + o.x[1]) / 2 + 0.6; host.querySelector("#" + cp).value = Math.round((y - o.F(x0)) * 2) / 2; upd(); });
    function upd() {
      const o = FAM[val(host, fs)], C = val(host, cp);
      show(host, cp, C);
      s.out.innerHTML = `Family: $F(x)=${o.tex}+C$. Highlighted: $F(x)=${o.tex}${C < 0 ? C : C > 0 ? "+" + C : ""}$. Every curve has the same slope at each $x$, so each one has derivative ${o.name.replace(/^\$f\(x\)=/, "$")}. One known point picks out one curve.`;
      BOOK.tex(s.out); st.draw();
    }
    bindAll(host, upd); upd();
  };

  /* 10. Fundamental Theorem of Calculus */
  const FT = [
    { name: "$f(x)=2x$", f: (x) => 2 * x, F: (x) => x * x, Ft: "x^2", x: [0, 4], y: [0, 9], a: 1, b: 3 },
    { name: "$f(x)=6x^2$", f: (x) => 6 * x * x, F: (x) => 2 * x ** 3, Ft: "2x^3", x: [0, 3], y: [0, 56], a: 0, b: 2 },
    { name: "$f(x)=12x^2+1$", f: (x) => 12 * x * x + 1, F: (x) => 4 * x ** 3 + x, Ft: "4x^3+x", x: [0, 3], y: [0, 112], a: 0, b: 2 },
    { name: "$f(t)=8e^{2t}$", f: (t) => 8 * Math.exp(2 * t), F: (t) => 4 * Math.exp(2 * t), Ft: "4e^{2t}", x: [0, 1.5], y: [0, 70], a: 0, b: 1 },
    { name: "$f(x)=\\dfrac{1}{x}$", f: (x) => 1 / x, F: Math.log, Ft: "\\ln x", x: [0.2, 6], y: [0, 3], a: 1, b: 4 },
    { name: "$v(t)=t^2-3t+2$", f: (t) => t * t - 3 * t + 2, F: (t) => t ** 3 / 3 - 1.5 * t * t + 2 * t, Ft: "\\tfrac{t^3}{3}-\\tfrac{3t^2}{2}+2t", x: [-3, 5], y: [-1, 21], a: -3, b: 5 }
  ];
  W.ftc = function (host) {
    const fs = U("f"), ap = U("a"), bp = U("b");
    const s = shell(host, "Area from the antiderivative: $\\int_a^b f(x)\\,dx=F(b)-F(a)$", select(fs, "Integrand", FT.map((o) => o.name)) + slider(ap, "$a$", 0, 1, 0.01, 0) + slider(bp, "$b$", 0, 1, 0.01, 1));
    const AB = () => { const o = FT[val(host, fs)], sp = o.x[1] - o.x[0]; let a = o.x[0] + sp * val(host, ap), b = o.x[0] + sp * val(host, bp); return [a, b]; };
    const st = BOOK.plot(s.fig, () => ({ x: FT[val(host, fs)].x, y: FT[val(host, fs)].y }), (P) => {
      const o = FT[val(host, fs)], [a, b] = AB();
      const lo = Math.min(a, b), hi = Math.max(a, b);
      return P.area((x) => Math.max(0, o.f(x)), lo, hi, "ar") + P.area((x) => Math.min(0, o.f(x)), lo, hi, "ar neg") + P.curve(o.f, null, null, "c1 thick") + P.vline(a, "guide") + P.vline(b, "guide") + P.text(a, o.y[0], "a", "lb", 4, -6) + P.text(b, o.y[0], "b", "lb", 4, -6);
    });
    function upd() {
      const o = FT[val(host, fs)];
      if (this && this.id === fs) { const sp = o.x[1] - o.x[0]; host.querySelector("#" + ap).value = (o.a - o.x[0]) / sp; host.querySelector("#" + bp).value = (o.b - o.x[0]) / sp; }
      const [a, b] = AB();
      show(host, ap, fmt(a, 2)); show(host, bp, fmt(b, 2));
      const v = o.F(b) - o.F(a);
      let R = 0; const n = 10, dt = (b - a) / n; for (let i = 1; i <= n; i++) R += o.f(a + i * dt) * dt;
      s.out.innerHTML = `$F(x)=${o.Ft}$, so $\\displaystyle\\int_{${fmt(a, 2)}}^{${fmt(b, 2)}} f\\,dx=F(${fmt(b, 2)})-F(${fmt(a, 2)})=${fmt(o.F(b), 4)}-(${fmt(o.F(a), 4)})=$ <mark>${fmt(v, 4)}</mark>. <span class="muted">Right sum with 10 rectangles: ${fmt(R, 4)}.${o.f(Math.min(a, b) + 1e-9) < 0 || o.f(Math.max(a, b)) < 0 || o.name.includes("v(t)") ? " Area below the axis counts as negative." : ""}</span>`;
      BOOK.tex(s.out); st.draw();
    }
    bindAll(host, upd); host.querySelector("#" + fs).dispatchEvent(new Event("input"));
  };

  /* 11. Euler's method */
  const EU = [
    { name: "Newton's cooling $\\frac{dT}{dt}=-0.06006(T-68)$", r: (t, y) => -0.06006 * (y - 68), y0: 95, end: 8, max: 24, ex: (t) => 68 + 27 * Math.exp(-0.06006 * t), y: [60, 100], xl: "t (hours)", yu: "°F", lines: [[86, "unconscious"], [77, "cardiac arrest"], [75, "fatal"]] },
    { name: "Fish $\\frac{dP}{dt}=0.20P-10$", r: (t, y) => 0.2 * y - 10, y0: 60, end: 8, max: 12, ex: (t) => 50 + 10 * Math.exp(0.2 * t), y: [50, 170], xl: "t (years)", yu: "million" },
    { name: "Growth $\\frac{dy}{dt}=0.6y$", r: (t, y) => 0.6 * y, y0: 6, end: 4, max: 6, ex: (t) => 6 * Math.exp(0.6 * t), y: [0, 230], xl: "t", yu: "" },
    { name: "Dead leaves $\\frac{dQ}{dt}=2-0.5Q$", r: (t, y) => 2 - 0.5 * y, y0: 0, end: 10, max: 16, ex: (t) => 4 - 4 * Math.exp(-0.5 * t), y: [0, 5], xl: "t (years)", yu: "g/cm²", lines: [[4, "equilibrium"]] },
    { name: "IV drug $\\frac{dQ}{dt}=43.2-0.082Q$", r: (t, y) => 43.2 - 0.082 * y, y0: 0, end: 24, max: 72, ex: (t) => (43.2 / 0.082) * (1 - Math.exp(-0.082 * t)), y: [0, 560], xl: "t (hours)", yu: "mg", lines: [[526.83, "equilibrium"]] }
  ];
  const STEPS = [2, 1, 0.5, 0.25, 0.1];
  W.euler = function (host) {
    const fs = U("f"), hp = U("h"), ep = U("e");
    const s = shell(host, "Euler's method: Want = Know + Rate × Gap", select(fs, "Differential equation", EU.map((o) => o.name)) + slider(hp, "Step $\\Delta t$", 0, 4, 1, 1) + slider(ep, "Run until $t=$", 1, 24, 1, 8), `<div class="scroll eutab"></div>`);
    const run = () => {
      const o = EU[val(host, fs)], h = STEPS[val(host, hp)], end = val(host, ep);
      const pts = [[0, o.y0]];
      let t = 0, y = o.y0;
      while (t < end - 1e-9) { const m = o.r(t, y); y = y + m * h; t = +(t + h).toFixed(10); pts.push([t, y, m]); }
      return { o, h, end, pts };
    };
    const st = BOOK.plot(s.fig, () => { const o = EU[val(host, fs)]; let hi = o.y[1]; if (o.name.startsWith("Fish") || o.name.startsWith("Growth")) hi = Math.max(o.ex(val(host, ep)), o.y0) * 1.1; return { x: [0, val(host, ep)], y: [o.y[0], hi], xl: o.xl }; }, (P) => {
      const { o, pts, end } = run();
      let g = "";
      for (const [v, l] of o.lines || []) g += P.hline(v, "guide") + P.text(0, v, l, "lb small", 6, v === 75 ? 15 : -5);
      g += P.curve(o.ex, 0, end, "c1 thick");
      for (let i = 1; i < pts.length; i++) g += P.seg(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], "c2");
      for (const p of pts) g += P.dot(p[0], p[1], "pt pink", 4);
      return g;
    });
    function upd() {
      const o = EU[val(host, fs)];
      if (this && this.id === fs) { const e = host.querySelector("#" + ep); e.max = o.max; e.value = o.end; }
      const { h, pts, end } = run();
      show(host, hp, h); show(host, ep, end);
      const last = pts[pts.length - 1], ex = o.ex(last[0]);
      s.out.innerHTML = `Euler estimate at $t=${fmt(last[0], 2)}$: <mark class="pink">${fmt(last[1], 4)}</mark> ${o.yu}. Exact solution: <mark>${fmt(ex, 4)}</mark> ${o.yu}. Difference ${fmt(Math.abs(ex - last[1]), 4)}. <span class="muted">Smaller steps follow the blue curve more closely.</span>`;
      const rows = pts.slice(1, 41).map((p, i) => `<tr><td>${fmt(p[0], 2)}</td><td>${fmt(pts[i][1], 4)} + (${fmt(p[2], 4)})(${h})</td><td><b>${fmt(p[1], 4)}</b></td><td>${fmt(o.ex(p[0]), 4)}</td></tr>`).join("");
      host.querySelector(".eutab").innerHTML = `<table class="mini"><thead><tr><th>t</th><th>Know + Rate × Gap</th><th>Euler</th><th>Exact</th></tr></thead><tbody><tr><td>0</td><td>start</td><td><b>${fmt(o.y0, 4)}</b></td><td>${fmt(o.y0, 4)}</td></tr>${rows}</tbody></table>`;
      BOOK.tex(s.out); st.draw();
    }
    bindAll(host, upd); host.querySelector("#" + fs).dispatchEvent(new Event("input"));
  };

  /* 12. S-I-R epidemic model */
  W.sir = function (host) {
    const vw = U("v"), ap = U("a"), bp = U("b"), vp = U("vac"), dp = U("d");
    const s = shell(host, "Run an epidemic in a school of 763 students",
      select(vw, "Graph", ["$S$, $I$ and $R$ over time", "$I$ against $S$"]) + slider(ap, "Spread $a$", 0.0005, 0.005, 0.0001, 0.0026) + slider(bp, "Recovery $b$", 0.1, 1, 0.05, 0.5) +
      slider(vp, "Vaccinated before it starts", 0, 740, 10, +host.dataset.vac || 0) + slider(dp, "Days shown", 7, 60, 1, 14));
    const N = 763, h = 0.02, END = 400;
    let run = null;
    /* midpoint steps of 0.02 day, run until fewer than 0.01 people are infected */
    function sim(a, b, V) {
      let S = N - 1 - V, I = 1, t = 0, pk = [0, I, S];
      const pts = [[0, S, I]];
      while (t < END && (I > 0.01 || t < 60)) {
        const Sm = S - (h / 2) * a * S * I, Im = I + (h / 2) * (a * S * I - b * I);
        S -= h * a * Sm * Im; I += h * (a * Sm * Im - b * Im); t += h;
        pts.push([t, S, I]);
        if (I > pk[1]) pk = [t, I, S];
      }
      return { a, b, V, pts, pk, S0: N - 1 - V, th: b / a, left: S, ended: I <= 0.01 };
    }
    let none = null; /* the same disease with nobody vaccinated */
    function solve() {
      const a = val(host, ap), b = val(host, bp), V = val(host, vp);
      run = sim(a, b, V);
      none = V ? sim(a, b, 0) : run;
    }
    const at = (t) => run.pts[Math.min(run.pts.length - 1, Math.round(t / h))];
    const base = () => run.a === 0.0026 && run.b === 0.5 && run.V === 0;
    const st = BOOK.plot(s.fig, () => (val(host, vw) === 0 ? { x: [0, val(host, dp)], y: [0, 900], xl: "t (days)", yl: "students" } : { x: [0, 800], y: [0, Math.max(none.pk[1] * 1.25, 10)], xl: "S (susceptible)", yl: "I (infected)" }), (P) => {
      const { pk, th, S0 } = run;
      if (val(host, vw) === 0) {
        const d = val(host, dp), spot = (f, k) => [d * k, f(d * k)];
        const fS = (t) => at(t)[1], fI = (t) => at(t)[2], fR = (t) => N - at(t)[1] - at(t)[2];
        let g = P.curve(fS, 0, d, "c1 thick") + P.curve(fR, 0, d, "c4 thick") + P.curve(fI, 0, d, "c2 thick");
        if (base()) for (const [x, y] of BOOK.sirData) if (x <= d) g += P.dot(x, y, "pt hollow", 4);
        const [xs, ys] = spot(fS, 0.04), [xr, yr] = spot(fR, 0.96);
        g += P.text(xs, ys, "S", "lb big", 0, ys > 700 ? 24 : -10) + P.text(xr, yr, "R", "lb big", 0, yr > 700 ? 24 : -10, "end");
        if (pk[0] <= d && pk[0] > 0) g += P.seg(pk[0], 0, pk[0], pk[1], "guide") + P.dot(pk[0], pk[1], "pt big pink") + P.text(pk[0], pk[1], `I peaks: ${fmt(pk[1], 0)}`, "lb", pk[0] > d * 0.7 ? -10 : 10, -10, pk[0] > d * 0.7 ? "end" : "start");
        return g;
      }
      const path = (r, cls) => {
        let d = "";
        r.pts.forEach((p, i) => { if (i % 5 === 0 || i === r.pts.length - 1) d += (d ? "L" : "M") + P.sx(p[1]).toFixed(1) + " " + P.sy(p[2]).toFixed(1); });
        return `<path class="${cls}" fill="none" d="${d}"/>`;
      };
      let g = "";
      if (th <= 800) g += P.vline(th, "guide") + P.text(th, P.o.y[1], `threshold S = b/a = ${fmt(th, 1)}`, "lb", th > 400 ? -6 : 6, 34, th > 400 ? "end" : "start");
      if (run.V) {
        const x0 = P.sx(none.S0), x1 = P.sx(S0), y = P.sy(1) - 14;
        g += path(none, "c2 faint") + P.dot(none.S0, 1, "pt hollow", 5);
        if (x0 - x1 > 14) g += `<path class="c1" fill="none" d="M${x0} ${y}H${x1 + 2}m8 -5l-8 5l8 5"/>` + P.text((S0 + none.S0) / 2, 1, x0 - x1 > 90 ? `${run.V} vaccinated` : "", "lb", 0, -22, "middle");
      }
      g += path(run, "c2 thick") + P.dot(S0, 1, "pt big") + (run.V ? "" : P.text(S0, 1, "start", "lb", 0, -28, "end"));
      if (pk[0] > 0) g += P.dot(pk[2], pk[1], "pt big pink") + P.text(pk[2], pk[1], `peak: ${fmt(pk[1], 0)}`, "lb", 0, -12, "middle");
      return g;
    });
    function upd() {
      solve();
      const { a, b, V, pk, th, S0, left, ended } = run, d = val(host, dp);
      show(host, ap, a.toFixed(4)); show(host, bp, b.toFixed(2)); show(host, vp, V); show(host, dp, d);
      const cmp = S0 > th ? `$S$ starts at ${S0}, <b>above</b> the threshold, so the disease spreads.` : `$S$ starts at ${S0}, <b>at or below</b> the threshold, so there is no epidemic: $I$ only falls.`;
      s.out.innerHTML = `<div>Threshold: $\\tfrac ba=\\tfrac{${b.toFixed(2)}}{${a.toFixed(4)}}\\approx$ <mark>${fmt(th, 1)}</mark>. ${cmp}</div>
        <div>${S0 > th ? `Peak: <mark class="pink">${fmt(pk[1], 0)} sick</mark> on day ${fmt(pk[0], 1)}${pk[0] > d ? " (past the edge of the graph; show more days)" : ""}, when $S\\approx ${fmt(pk[2], 0)}$. ` : ""}${ended ? `By the end, about ${fmt(S0 - left, 0)} of the ${S0} susceptible students catch it and ${fmt(left, 0)} never do.` : ""}</div>
        <span class="muted">${val(host, vw) === 0 ? "Blue: susceptible S. Pink: infected I. Green dashed: removed R (recovered or vaccinated)." + (base() ? " Open circles: boys in bed at the real school in 1978." : "") : "Read from right to left: S only goes down as time passes." + (V ? " Vaccination moves the starting point left. Faint curve: the same disease with no vaccine." : "")}</span>`;
      BOOK.tex(s.out); st.draw();
    }
    if (host.dataset.view) host.querySelector("#" + vw).value = host.dataset.view;
    bindAll(host, upd); upd();
  };
})();
