/* MAT1193 interactive textbook: shared engine
   - Math expression parser (for checking typed answers)
   - SVG plotting helper used by every interactive figure
   - Practice-problem renderer and checker
*/
window.BOOK = window.BOOK || { chapters: [], widgets: {} };

(function () {
  "use strict";

  /* ---------- Expression parser ---------- */
  const FUNCS = {
    ln: Math.log, log: Math.log10, sqrt: Math.sqrt, exp: Math.exp, abs: Math.abs
  };
  const CONSTS = { e: Math.E, pi: Math.PI };
  const NAMES = ["sqrt", "exp", "abs", "log", "ln", "pi"];

  function tokenize(src) {
    let s = String(src)
      .replace(/[−–—]/g, "-")
      .replace(/[·•×⋅]/g, "*")
      .replace(/÷/g, "/")
      .replace(/√/g, "sqrt")
      .replace(/π/g, "pi")
      .replace(/\*\*/g, "^")
      .replace(/\s+/g, "")
      .replace(/[{\[]/g, "(")
      .replace(/[}\]]/g, ")");
    const out = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/[0-9.]/.test(c)) {
        let j = i;
        while (j < s.length && /[0-9.]/.test(s[j])) j++;
        const n = parseFloat(s.slice(i, j));
        if (isNaN(n)) throw new Error("bad number");
        out.push({ t: "num", v: n });
        i = j;
      } else if (/[a-zA-Z]/.test(c)) {
        const rest = s.slice(i).toLowerCase();
        const name = NAMES.find((n) => rest.startsWith(n));
        if (name) {
          out.push(name === "pi" ? { t: "const", v: "pi" } : { t: "func", v: name });
          i += name.length;
        } else {
          out.push(c === "e" ? { t: "const", v: "e" } : { t: "var", v: c });
          i++;
        }
      } else if ("+-*/^()".includes(c)) {
        out.push({ t: c });
        i++;
      } else {
        throw new Error("Unexpected symbol " + c);
      }
    }
    // implicit multiplication
    const res = [];
    for (let k = 0; k < out.length; k++) {
      const a = res[res.length - 1], b = out[k];
      const aEnds = a && (a.t === "num" || a.t === "var" || a.t === "const" || a.t === ")");
      const bStarts = b.t === "num" || b.t === "var" || b.t === "const" || b.t === "func" || b.t === "(";
      if (aEnds && bStarts) res.push({ t: "*" });
      res.push(b);
    }
    return res;
  }

  function parse(src) {
    const tk = tokenize(src);
    let p = 0;
    const peek = () => tk[p];
    const take = (t) => {
      if (!tk[p] || tk[p].t !== t) throw new Error("Expected " + t);
      return tk[p++];
    };
    function expr() {
      let n = term();
      while (peek() && (peek().t === "+" || peek().t === "-")) {
        const op = tk[p++].t, r = term(), l = n;
        n = op === "+" ? (v) => l(v) + r(v) : (v) => l(v) - r(v);
      }
      return n;
    }
    function term() {
      let n = unary();
      while (peek() && (peek().t === "*" || peek().t === "/")) {
        const op = tk[p++].t, r = unary(), l = n;
        n = op === "*" ? (v) => l(v) * r(v) : (v) => l(v) / r(v);
      }
      return n;
    }
    function unary() {
      if (peek() && peek().t === "-") { p++; const u = unary(); return (v) => -u(v); }
      if (peek() && peek().t === "+") { p++; return unary(); }
      return power();
    }
    function power() {
      const b = atom();
      if (peek() && peek().t === "^") { p++; const ex = unary(); return (v) => Math.pow(b(v), ex(v)); }
      return b;
    }
    function atom() {
      const t = peek();
      if (!t) throw new Error("Expression ended early");
      if (t.t === "num") { p++; return () => t.v; }
      if (t.t === "const") { p++; const c = CONSTS[t.v]; return () => c; }
      if (t.t === "var") { p++; return (v) => (t.v in v ? v[t.v] : NaN); }
      if (t.t === "func") {
        p++;
        const f = FUNCS[t.v];
        const arg = peek() && peek().t === "(" ? (p++, (() => { const e = expr(); take(")"); return e; })()) : power();
        return (v) => f(arg(v));
      }
      if (t.t === "(") { p++; const e = expr(); take(")"); return e; }
      throw new Error("Unexpected " + t.t);
    }
    const f = expr();
    if (p < tk.length) throw new Error("Could not read the end of your answer");
    return f;
  }

  function stripC(s) {
    return String(s).replace(/\+\s*[cC]\s*$/, "").replace(/^\s*[cC]\s*\+/, "");
  }

  /* compare two expressions numerically. mode 'anti' allows a constant difference */
  function sameExpr(user, ans, v, mode, pts) {
    let fu, fa;
    try { fu = parse(mode === "anti" ? stripC(user) : user); } catch (e) { return { ok: false, err: e.message }; }
    fa = parse(ans);
    const xs = pts || [0.37, 0.81, 1.3, 1.77, 2.45, 3.1, 4.2];
    let diffs = [], used = 0;
    for (const x of xs) {
      const a = fa({ [v]: x }), u = fu({ [v]: x });
      if (!isFinite(a)) continue;
      if (!isFinite(u)) return { ok: false };
      diffs.push(u - a);
      used++;
    }
    if (used < 3) return { ok: false };
    if (mode === "anti") {
      const d0 = diffs[0];
      return { ok: diffs.every((d, i) => Math.abs(d - d0) <= 1e-3 * (1 + Math.abs(fa({ [v]: xs[i] })))) };
    }
    return { ok: diffs.every((d, i) => Math.abs(d) <= 1e-3 * (1 + Math.abs(fa({ [v]: xs[i] })))) };
  }

  /* numeric answers may be typed as expressions too, e.g. 128/3 or ln(4) */
  function numVal(s) {
    const t = String(s).replace(/,/g, "").replace(/[a-zA-Z/^%°℉]+\s*$/, (m) => (/^(ln|sqrt|e|pi)/i.test(m) ? m : ""));
    const f = parse(t);
    return f({});
  }

  BOOK.cell = '<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" fill="none" stroke="currentColor" stroke-width="2.5" style="color:var(--pen)"/><circle cx="17" cy="19" r="6" fill="var(--pink)"/><circle cx="29" cy="28" r="3" fill="var(--pen)"/><circle cx="28" cy="14" r="2" fill="var(--pen)"/></svg>';
  BOOK.parse = parse;
  BOOK.sameExpr = sameExpr;
  BOOK.numVal = numVal;

  /* ---------- small helpers ---------- */
  BOOK.fmt = function (x, d) {
    if (!isFinite(x)) return "undefined";
    d = d == null ? 4 : d;
    const r = Math.round(x * 10 ** d) / 10 ** d;
    return (Object.is(r, -0) ? 0 : r).toLocaleString("en-US", { maximumFractionDigits: d });
  };
  BOOK.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  BOOK.tex = function (el) {
    if (window.renderMathInElement) {
      renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  };
  BOOK.store = {
    get(k, d) { try { const v = localStorage.getItem("mat1193:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("mat1193:" + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- SVG plot helper ----------
     BOOK.plot(box, opts, render)
     opts: {x:[min,max], y:[min,max], xl, yl, pad}
     render(P) returns svg markup; P has sx, sy, curve(), seg(), dot(), rect(), text(), area()
  */
  BOOK.plot = function (box, getOpts, render) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    box.appendChild(svg);
    const state = { P: null };
    function draw() {
      const W = box.clientWidth, H = box.clientHeight;
      if (!W || !H) return;
      const o = getOpts();
      const narrow = W < 520;
      const m = { l: narrow ? 40 : 52, r: 14, t: 14, b: o.xl ? 44 : 30 };
      const [x0, x1] = o.x, [y0, y1] = o.y;
      const sx = (x) => m.l + ((x - x0) / (x1 - x0)) * (W - m.l - m.r);
      const sy = (y) => H - m.b - ((y - y0) / (y1 - y0)) * (H - m.t - m.b);
      const ix = (px) => x0 + ((px - m.l) / (W - m.l - m.r)) * (x1 - x0);
      const iy = (py) => y0 + ((H - m.b - py) / (H - m.t - m.b)) * (y1 - y0);
      const tick = (a, b, n) => {
        const span = b - a, raw = span / n, mag = 10 ** Math.floor(Math.log10(raw));
        const st = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((k) => k >= raw);
        const out = [];
        for (let v = Math.ceil(a / st) * st; v <= b + 1e-9; v += st) out.push(+v.toFixed(10));
        return out;
      };
      const P = {
        W, H, m, sx, sy, ix, iy, narrow, o,
        curve(f, a, b, cls, n) {
          a = a == null ? x0 : a; b = b == null ? x1 : b; n = n || 240;
          let d = "", pen = false;
          for (let i = 0; i <= n; i++) {
            const x = a + ((b - a) * i) / n, y = f(x);
            if (!isFinite(y) || y > y1 + (y1 - y0) * 3 || y < y0 - (y1 - y0) * 3) { pen = false; continue; }
            d += (pen ? "L" : "M") + sx(x).toFixed(1) + " " + sy(y).toFixed(1);
            pen = true;
          }
          return `<path class="${cls || "c1"}" d="${d}" fill="none"/>`;
        },
        area(f, a, b, cls) {
          let d = `M${sx(a)} ${sy(0)}`;
          const n = 160;
          for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; d += `L${sx(x).toFixed(1)} ${sy(Math.max(y0, Math.min(y1, f(x)))).toFixed(1)}`; }
          d += `L${sx(b)} ${sy(0)}Z`;
          return `<path class="${cls || "ar"}" d="${d}"/>`;
        },
        seg(xa, ya, xb, yb, cls) { return `<line class="${cls || "sg"}" x1="${sx(xa)}" y1="${sy(ya)}" x2="${sx(xb)}" y2="${sy(yb)}"/>`; },
        line(m_, xa, ya, cls) { return P.seg(x0, ya + m_ * (x0 - xa), x1, ya + m_ * (x1 - xa), cls); },
        dot(x, y, cls, r) { return `<circle class="${cls || "pt"}" cx="${sx(x)}" cy="${sy(y)}" r="${r || 5}"/>`; },
        rect(xa, ya, xb, yb, cls) {
          const X = Math.min(sx(xa), sx(xb)), Y = Math.min(sy(ya), sy(yb));
          return `<rect class="${cls || "rc"}" x="${X}" y="${Y}" width="${Math.abs(sx(xb) - sx(xa))}" height="${Math.abs(sy(yb) - sy(ya))}"/>`;
        },
        text(x, y, s, cls, dx, dy, anchor) {
          return `<text class="${cls || "lb"}" x="${sx(x) + (dx || 0)}" y="${sy(y) + (dy || 0)}" text-anchor="${anchor || "start"}">${s}</text>`;
        },
        hline(y, cls) { return P.seg(x0, y, x1, y, cls); },
        vline(x, cls) { return P.seg(x, y0, x, y1, cls); }
      };
      let g = "";
      const xt = tick(x0, x1, narrow ? 5 : 9), yt = tick(y0, y1, narrow ? 5 : 7);
      for (const v of xt) g += `<line class="gd" x1="${sx(v)}" x2="${sx(v)}" y1="${m.t}" y2="${H - m.b}"/>`;
      for (const v of yt) g += `<line class="gd" y1="${sy(v)}" y2="${sy(v)}" x1="${m.l}" x2="${W - m.r}"/>`;
      if (y0 <= 0 && y1 >= 0) g += `<line class="ax" x1="${m.l}" x2="${W - m.r}" y1="${sy(0)}" y2="${sy(0)}"/>`;
      if (x0 <= 0 && x1 >= 0) g += `<line class="ax" y1="${m.t}" y2="${H - m.b}" x1="${sx(0)}" x2="${sx(0)}"/>`;
      g += `<line class="bx" x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}"/><line class="bx" x1="${m.l}" x2="${m.l}" y1="${m.t}" y2="${H - m.b}"/>`;
      const f = (v) => (Math.abs(v) >= 10000 ? (v / 1000).toLocaleString() + "k" : (+v.toPrecision(6)).toLocaleString());
      for (const v of xt) g += `<text class="tk" x="${sx(v)}" y="${H - m.b + 17}" text-anchor="middle">${f(v)}</text>`;
      for (const v of yt) g += `<text class="tk" x="${m.l - 6}" y="${sy(v) + 4}" text-anchor="end">${f(v)}</text>`;
      if (o.xl) g += `<text class="al" x="${(m.l + W - m.r) / 2}" y="${H - 6}" text-anchor="middle">${o.xl}</text>`;
      if (o.yl) g += `<text class="al" x="${m.l + 8}" y="${m.t + 14}">${o.yl}</text>`;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.innerHTML = g + render(P);
      state.P = P;
    }
    const ro = new ResizeObserver(draw);
    ro.observe(box);
    state.draw = draw;
    state.svg = svg;
    return state;
  };

  /* make an svg draggable: onDrag(xData, yData) */
  BOOK.drag = function (state, onDrag) {
    const svg = state.svg;
    let down = false;
    const pos = (ev) => {
      const r = svg.getBoundingClientRect();
      const P = state.P;
      return [P.ix(ev.clientX - r.left), P.iy(ev.clientY - r.top)];
    };
    svg.style.touchAction = "none";
    svg.addEventListener("pointerdown", (ev) => { down = true; svg.setPointerCapture(ev.pointerId); onDrag(...pos(ev), true); });
    svg.addEventListener("pointermove", (ev) => { if (down) onDrag(...pos(ev), false); });
    svg.addEventListener("pointerup", () => (down = false));
    svg.addEventListener("pointercancel", () => (down = false));
  };

  /* ---------- Practice problems ---------- */
  BOOK.renderProblems = function (host, chId, secId, list) {
    const solved = BOOK.store.get("solved", {});
    host.innerHTML = list.map((pr, i) => {
      const id = `${chId}-${secId}-${i + 1}`;
      const done = solved[id];
      let input;
      if (pr.type === "mc") {
        input = `<div class="mc" role="radiogroup" aria-labelledby="q-${id}">${pr.choices.map((c, k) => `<label class="opt"><input type="radio" name="${id}" value="${k}"><span>${c}</span></label>`).join("")}</div>`;
      } else {
        const ph = pr.type === "num" ? "Number" : pr.type === "anti" ? "Antiderivative, e.g. x^3/3" : "Expression, e.g. 3x^2 + e^(2x)";
        input = `<div class="row"><label class="sr" for="in-${id}">Your answer to problem ${i + 1}</label><input id="in-${id}" class="ans" type="text" aria-describedby="q-${id} fb-${id}" inputmode="${pr.type === "num" ? "decimal" : "text"}" autocomplete="off" spellcheck="false" placeholder="${ph}">${pr.unit ? `<span class="unit">${pr.unit}</span>` : ""}</div>`;
      }
      return `<div class="prob${done ? " done" : ""}" data-i="${i}" id="p-${id}">
        <div class="pq"><span class="pn" aria-hidden="true">${i + 1}</span><div id="q-${id}"><span class="sr">Problem ${i + 1}. </span>${pr.q}</div></div>
        ${input}
        <div class="pb"><button class="btn check">Check</button>${pr.hint ? `<button class="btn ghost hint" aria-expanded="false" aria-controls="h-${id}">Hint</button>` : ""}<button class="btn ghost show" aria-expanded="false" aria-controls="s-${id}">Show solution</button><span class="fb" id="fb-${id}" role="status"></span></div>
        ${pr.hint ? `<div class="hintbox" id="h-${id}" hidden>${pr.hint}</div>` : ""}
        <div class="sol" id="s-${id}" hidden>${pr.sol || ""}</div>
      </div>`;
    }).join("");
    BOOK.tex(host);
    host.querySelectorAll(".prob").forEach((el) => {
      const pr = list[+el.dataset.i];
      const id = el.id.slice(2);
      const fb = el.querySelector(".fb");
      const inp = el.querySelector(".ans");
      const check = () => {
        let ok = false, msg = "";
        try {
          if (pr.type === "mc") {
            const sel = el.querySelector("input[type=radio]:checked");
            if (!sel) { msg = "Pick an answer first."; }
            else ok = +sel.value === pr.a;
          } else {
            const v = inp.value.trim();
            if (!v) msg = "Type an answer first.";
            else if (pr.type === "num") {
              const u = numVal(v);
              const tol = pr.tol != null ? pr.tol : Math.max(0.01, Math.abs(pr.a) * 0.005);
              ok = Math.abs(u - pr.a) <= tol;
            } else {
              if (pr.needParen && !/\(/.test(v)) { msg = "Write it in factored form, with parentheses."; }
              else {
                const r = sameExpr(v, pr.a, pr.v || "x", pr.type, pr.pts);
                ok = r.ok;
                if (r.err) msg = "I couldn't read that: " + r.err + ". Use ^ for powers and * if unsure.";
              }
            }
          }
        } catch (e) { msg = "I couldn't read that. Use ^ for powers, sqrt( ) and ln( )."; }
        if (msg) { fb.textContent = msg; fb.className = "fb warn"; return; }
        fb.textContent = ok ? "Correct!" : "Not yet. Check your work or try the hint.";
        fb.className = "fb " + (ok ? "good" : "bad");
        if (inp) inp.setAttribute("aria-invalid", String(!ok));
        if (ok) {
          el.classList.add("done");
          const s = BOOK.store.get("solved", {});
          s[id] = 1;
          BOOK.store.set("solved", s);
          document.dispatchEvent(new CustomEvent("solved"));
        }
      };
      el.querySelector(".check").addEventListener("click", check);
      if (inp) inp.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
      const hb = el.querySelector(".hint");
      if (hb) hb.addEventListener("click", () => { const h = el.querySelector(".hintbox"); h.hidden = !h.hidden; hb.setAttribute("aria-expanded", String(!h.hidden)); });
      el.querySelector(".show").addEventListener("click", (e) => {
        const s = el.querySelector(".sol");
        s.hidden = !s.hidden;
        e.target.textContent = s.hidden ? "Show solution" : "Hide solution";
        e.target.setAttribute("aria-expanded", String(!s.hidden));
      });
    });
  };
})();
