/* Router and page rendering for the textbook */
(function () {
  "use strict";
  const app = document.getElementById("app");
  const chips = document.getElementById("chips");
  const CH = () => BOOK.chapters.slice().sort((a, b) => a.n - b.n);

  const probCount = (c) => c.sections.reduce((s, x) => s + (x.probs ? x.probs.length : 0), 0) + (BOOK.fields && BOOK.fields[c.id] ? Object.values(BOOK.fields[c.id]).reduce((s, l) => s + l.length, 0) : 0) + (BOOK.code && BOOK.code[c.id] ? Object.keys(BOOK.code[c.id].f).length : 0);
  const solvedIn = (c) => { const s = BOOK.store.get("solved", {}); return Object.keys(s).filter((k) => k.startsWith(c.id + "-")).length; };

  function navChips(cur) {
    chips.innerHTML = CH().map((c) => `<a class="chip" href="#${c.id}" ${cur === c.id ? 'aria-current="page"' : ""}><b>${c.n}</b>${c.short}</a>`).join("") +
      `<a class="chip" href="#formulas" ${cur === "formulas" ? 'aria-current="page"' : ""}>Formula sheet</a>`;
    const a = chips.querySelector("[aria-current]");
    if (a) a.scrollIntoView({ block: "nearest", inline: "center" });
  }

  const HERO_ART = `<svg viewBox="0 0 560 360" role="img" aria-label="A growth curve on graph paper with a tangent line and rectangles underneath">
    <defs><pattern id="gp" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#dfe6f6" stroke-width="1"/></pattern>
    <pattern id="gp5" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M100 0H0V100" fill="none" stroke="#c4cff0" stroke-width="1.3"/></pattern></defs>
    <rect width="560" height="360" fill="#fff"/><rect width="560" height="360" fill="url(#gp)"/><rect width="560" height="360" fill="url(#gp5)"/>
    <g id="bars"></g>
    <line x1="40" y1="320" x2="540" y2="320" stroke="#16202c" stroke-width="2"/><line x1="40" y1="20" x2="40" y2="320" stroke="#16202c" stroke-width="2"/>
    <path id="curve" fill="none" stroke="#1f47d6" stroke-width="4.5" stroke-linecap="round"/>
    <line id="tan" stroke="#d81b72" stroke-width="3" stroke-linecap="round"/>
    <circle id="pt" r="8" fill="#d81b72" stroke="#fff" stroke-width="3"/>
    <text x="356" y="62" font-family="Kalam,cursive" font-size="22" fill="#1f47d6">carrying capacity</text>
    <line x1="40" y1="70" x2="540" y2="70" stroke="#1f47d6" stroke-width="1.5" stroke-dasharray="6 6"/>
    <text id="tl" font-family="Kalam,cursive" font-size="22" fill="#d81b72">fastest growth</text>
    <text x="60" y="300" font-family="Kalam,cursive" font-size="21" fill="#7a6400">area = total change</text>
  </svg>`;
  function drawHeroArt(root) {
    const L = 250, A = 30, k = 0.02;
    const f = (t) => L / (1 + A * Math.exp(-k * t));
    const X = (t) => 40 + t, Y = (p) => 320 - p;
    let d = "";
    for (let t = 0; t <= 500; t += 4) d += (t ? "L" : "M") + X(t) + " " + Y(f(t)).toFixed(1);
    root.querySelector("#curve").setAttribute("d", d);
    let bars = "";
    for (let t = 0; t < 160; t += 20) bars += `<rect x="${X(t)}" y="${Y(f(t + 20))}" width="20" height="${f(t + 20)}" fill="#ffe95c" stroke="#c9a800" stroke-width="1"/>`;
    root.querySelector("#bars").innerHTML = bars;
    const ti = Math.log(A) / k, m = (L * k) / 4, x0 = X(ti), y0 = Y(L / 2);
    const tan = root.querySelector("#tan");
    tan.setAttribute("x1", x0 - 110); tan.setAttribute("y1", y0 + 110 * m); tan.setAttribute("x2", x0 + 110); tan.setAttribute("y2", y0 - 110 * m);
    root.querySelector("#pt").setAttribute("cx", x0); root.querySelector("#pt").setAttribute("cy", y0);
    const tl = root.querySelector("#tl"); tl.setAttribute("x", x0 + 16); tl.setAttribute("y", y0 + 30);
  }

  const LAB = "https://cpffl2001.github.io/calculus/python.html";

  function home() {
    navChips("");
    document.title = "MAT 1193 Calculus Textbook";
    const rows = CH().map((c) => {
      const n = probCount(c), s = solvedIn(c);
      return `<a class="tocc" href="#${c.id}"><div class="num">${c.n}</div><div><h3>${c.title}</h3><p>${c.topics}</p>
        <div class="prog" aria-hidden="true"><i style="width:${n ? (s / n) * 100 : 0}%"></i></div><div class="progt">${s} of ${n} practice problems solved</div></div></a>`;
    }).join("");
    app.innerHTML = `<section class="hero"><div class="heroin"><div>
      <div class="lead">MAT 1193 · Calculus for the Biosciences</div>
      <h1>Calculus for the life sciences, one rate of change at a time</h1>
      <p class="by">By Cindy Roberts, Department of Mathematics, UTSA</p>
      <p>Eight chapters, each with worked examples, graphs you can move, and practice problems that check your answers.</p>
      <p><b>Run real Python code in every chapter.</b> Pick your field, from biology to neuroscience, and graph a problem from it. No coding experience needed.</p>
      <a class="cta" href="#ch1">Start with Chapter 1</a>
      </div><div class="art">${HERO_ART}</div></div></section>
      <div class="wrap"><div class="homegrid"><div><h2>Chapters</h2><div class="toc">${rows}</div></div>
      <aside class="side"><h3>How to use this book</h3>
        <ul><li>Read a section, then open each <b>worked example</b>. Try it on paper before you click "Show the work".</li>
        <li>Move the sliders and drag the points in every <b>Try it</b> graph.</li>
        <li>Finish the <b>practice</b> at the end of each section. Answers are checked instantly; progress is saved in this browser.</li>
        <li>Keep the <a href="#formulas">formula sheet</a> open while you do homework.</li></ul>
        <h3>Running Python code</h3>
        <p class="inputhelp">Every chapter ends with <b>Run the code</b>. Pick your field, copy the program and paste it into the <a href="${LAB}" target="_blank" rel="noopener">course Python page<span class="sr"> (opens in a new tab)</span></a>. It runs in your browser and draws the graph, with nothing to install. Then change one number to a value you pick yourself, explain what happened, and export your work as a PDF.</p>
        <h3>Typing answers</h3>
        <p class="inputhelp">Use <code>^</code> for powers, <code>sqrt( )</code>, <code>ln( )</code> and <code>e^(2x)</code>. Put exponents in parentheses: <code>e^(-0.14t)</code>. Fractions like <code>128/3</code> are fine for numbers. For antiderivatives, <code>+ C</code> is optional.</p>
        <h3>Accessibility</h3>
        <p class="inputhelp">Math is readable by screen readers. Every graph works with the keyboard (Tab to a slider, then use the arrow keys) and writes its results out as text below it. Answer feedback is announced. The pages follow your system's dark mode and reduced-motion settings and work when zoomed to 200%.</p>
        <h3>What this course covers</h3>
        <p class="inputhelp">Algebra, rates of change, derivatives and their uses, accumulation, antiderivatives, definite integrals and differential equations, all with biology applications.</p>
      </aside></div></div>`;
    drawHeroArt(app.querySelector(".art svg"));
    window.scrollTo(0, 0);
  }

  /* "Run the code": the fixed parts of the section; showCode fills in the chosen field */
  const codeSection = (d) => `<section class="sec" id="s-code"><h2>Run the code</h2><p>${d.idea} You don't need to know Python, and there is nothing to install.</p>
        <div class="fields" role="group" aria-label="Choose a field for the program">${BOOK.fieldNames.map(([k, l]) => `<button class="fbtn" data-field="${k}" aria-pressed="false">${l}</button>`).join("")}</div>
        <div class="codestory"><h3 id="codename"></h3><p id="codeq"></p></div>
        <h3>How to run it</h3>
        <ol><li>Press <b>Copy code</b> below.</li>
        <li>Open the <a href="${LAB}" target="_blank" rel="noopener">course Python page<span class="sr"> (opens in a new tab)</span></a>. Wait until its button says <b>Run</b>, which takes 10 to 20 seconds the first time.</li>
        <li>Press <b>Clear code</b> on that page, click in the empty box and paste (Ctrl+V, or ⌘V on a Mac).</li>
        <li>Press <b>Run</b>. The numbers appear under Output. Scroll down to see your graph.</li></ol>
        <div class="codehead"><b>Python</b><span class="codebtns"><button class="btn ghost" data-copy="runcode">Copy code</button><a class="btn" href="${LAB}" target="_blank" rel="noopener">Open the Python page<span class="sr"> (opens in a new tab)</span></a></span></div>
        <pre id="runcode" tabindex="0" role="region" aria-label="Python program"></pre>
        <details class="ex"><summary><h4>Check your output</h4><span class="q">Run the code first, then compare.</span></summary><div class="work" id="codesee"></div></details>
        <h3>What the code is doing</h3><ol>${d.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
        <h3>Check yourself: change one number</h3><p>Everyone gets the same answer here, so you can be sure you are changing the code correctly.</p>
        <div class="practice"><div class="plist" id="codeprobs"></div></div>
        <h3>Your turn: change the code</h3><div id="codeown"></div></section>`;
  /* where the student's one number is, and what to do with it */
  const ownSteps = (o) => { const num = (x) => Number(x).toLocaleString("en-US"); return `<p>Now make the program your own. You change <b>one number</b>. Pick your own value, not the one in the textbook, so your results are your own.</p>
        <ol><li>Copy the program above again and paste a fresh copy into the Python page, so any earlier change is gone. Find the comment that starts with <code>CHANGE THIS NUMBER</code>. The line right below it is the one to change:
        <pre class="ownline"># CHANGE THIS NUMBER: ...\n${o.v} = <mark>${o.was}</mark></pre></li>
        <li>Delete only the <code>${o.was}</code> and type your own value, <b>from ${num(o.lo)} to ${num(o.hi)}</b>. Decimals are fine. This number is ${o.m}. Leave everything else alone.</li>
        <li>Press <b>Run</b>. Compare the new output and graph with the ones you got before.</li>
        <li>Scroll down to <b>Explain and summarize</b>. Write which value you picked, explain what changed and why, and summarize what your results mean.</li>
        <li>Press <b>Export to PDF</b>. The PDF has your code, output, graph and writing in one file.</li></ol>`; };
  function showCode(id, k) {
    const d = BOOK.code[id].f[k], el = (i) => document.getElementById(i);
    el("codename").textContent = d.name;
    el("codeq").innerHTML = d.s;
    el("runcode").textContent = BOOK.program(id, k);
    el("codesee").innerHTML = `<p>${d.see}</p>`;
    BOOK.tex(el("codeq"));
    BOOK.tex(el("codesee"));
    BOOK.renderProblems(el("codeprobs"), id, "code-" + k, [d.p]);
    el("codeown").innerHTML = ownSteps(d.own);
  }

  function chapter(c) {
    navChips(c.id);
    document.title = `Ch ${c.n} ${c.short} · MAT 1193`;
    const list = CH(), i = list.indexOf(c), prev = list[i - 1], next = list[i + 1];
    app.innerHTML = `<header class="chead"><div class="cheadin"><div class="lead">Chapter ${c.n}</div><h1>${c.title}</h1><p>${c.intro}</p>
      <nav class="secnav" aria-label="Sections">${c.sections.map((s, k) => `<button data-go="s-${s.id}">${c.n}.${k + 1} ${s.t}</button>`).join("")}${BOOK.fields && BOOK.fields[c.id] ? `<button data-go="s-fields">Applications by field</button>` : ""}${BOOK.code && BOOK.code[c.id] ? `<button data-go="s-code">Run the code</button>` : ""}</nav></div></header>
      <main class="book">${c.sections.map((s, k) => `<section class="sec" id="s-${s.id}"><h2><span class="sn">${c.n}.${k + 1}</span>${s.t}</h2>${s.html}
        ${s.probs && s.probs.length ? `<div class="practice"><h3>Practice ${c.n}.${k + 1}</h3><div class="plist" data-sec="${s.id}"></div></div>` : ""}</section>`).join("")}
      ${BOOK.fields && BOOK.fields[c.id] ? `<section class="sec" id="s-fields"><h2>Applications by field</h2><p>Pick your field to practice this chapter's ideas on problems from your area. You can switch fields at any time.</p>
        <div class="fields" role="group" aria-label="Choose a field">${BOOK.fieldNames.map(([k, l]) => `<button class="fbtn" data-field="${k}" aria-pressed="false">${l}</button>`).join("")}</div>
        <div id="fieldfig"></div><div class="practice"><div class="plist" id="fieldprobs" aria-live="polite"></div></div></section>` : ""}
      ${BOOK.code && BOOK.code[c.id] ? codeSection(BOOK.code[c.id]) : ""}
      <nav class="pager">${prev ? `<a href="#${prev.id}"><small>Previous</small>Chapter ${prev.n}: ${prev.title}</a>` : `<a href="#home"><small>Back to</small>All chapters</a>`}
      ${next ? `<a class="nx" href="#${next.id}"><small>Next</small>Chapter ${next.n}: ${next.title}</a>` : `<a class="nx" href="#formulas"><small>Next</small>Formula sheet</a>`}</nav></main>`;
    BOOK.tex(app.querySelector(".chead"));
    BOOK.tex(app.querySelector(".book"));
    app.querySelectorAll("[data-widget]").forEach((el) => {
      el.classList.add("widget");
      try { BOOK.widgets[el.dataset.widget](el); } catch (e) { el.textContent = "This graph could not load."; console.error(e); }
      el.setAttribute("role", "group");
      el.setAttribute("aria-label", "Interactive graph");
      el.querySelectorAll(".fig>svg").forEach((s) => { s.setAttribute("role", "img"); s.setAttribute("aria-label", DESC[el.dataset.widget] || "Interactive graph. Results are written out below it."); });
    });
    c.sections.forEach((s) => {
      const host = app.querySelector(`.plist[data-sec="${s.id}"]`);
      if (host) BOOK.renderProblems(host, c.id, s.id, s.probs);
    });
    const fhost = app.querySelector("#fieldprobs");
    if (fhost) {
      const pick = (k) => {
        BOOK.store.set("field", k);
        app.querySelectorAll(".fbtn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.field === k)));
        BOOK.renderProblems(fhost, c.id, "f-" + k, BOOK.fields[c.id][k]);
        const ff = app.querySelector("#fieldfig");
        if (ff && BOOK.fig) ff.innerHTML = BOOK.fig("f-" + k, "fieldphoto");
        if (BOOK.code && BOOK.code[c.id]) showCode(c.id, k);
      };
      app.querySelectorAll(".fbtn").forEach((b) => b.addEventListener("click", () => pick(b.dataset.field)));
      pick(BOOK.store.get("field", "bio"));
    }
    app.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => { const t = document.getElementById(b.dataset.go); t.scrollIntoView({ behavior: reduce() ? "auto" : "smooth" }); const h2 = t.querySelector("h2"); h2.setAttribute("tabindex", "-1"); h2.focus({ preventScroll: true }); }));
    app.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
      const t = document.getElementById(b.dataset.copy).textContent;
      try { await navigator.clipboard.writeText(t); b.textContent = "Copied"; } catch (e) { b.textContent = "Select the code and copy it"; }
      setTimeout(() => (b.textContent = "Copy code"), 2000);
    }));
    window.scrollTo(0, 0);
  }

  function formulas() {
    navChips("formulas");
    document.title = "Formula sheet · MAT 1193";
    app.innerHTML = `<header class="chead"><div class="cheadin"><div class="lead">Reference</div><h1>Formula sheet</h1><p>Every rule from the eight chapters on one page.</p></div></header><main class="book">${BOOK.formulas}</main>`;
    BOOK.tex(app);
    window.scrollTo(0, 0);
  }

  const DESC = {
    line: "Graph of a straight line through two points on a coordinate grid. Move the points by dragging or with the number boxes; the slope and equation are written out below the graph.",
    expo: "Graph of an exponential model over 30 years with the doubling or halving point marked. The model, growth rate and doubling time are written out below.",
    secant: "Graph of a function with a secant line through two points and the dashed tangent line at the first point. The secant slope, tangent slope and a table of slopes are written out below.",
    deriv: "Two stacked graphs: the function f with its tangent line at x, and below it the derivative f prime with the matching point. The values at x are written out below.",
    tla: "Graph of the fish diet model with its tangent line at the known weight and the predicted point. The prediction, actual value and error are written out below.",
    analyze: "Graph of the function with local maximum, minimum and inflection points marked; rising parts blue, falling parts pink. Sign charts and the critical and inflection points are listed below.",
    models: "Graph of a surge or logistic curve with its peak or fastest-growth point marked. The key values are written out below.",
    riemann: "Rectangles under a rate curve for a left or right sum. The rectangle width, left sum, right sum and exact area are written out below.",
    family: "Several vertical shifts of one antiderivative with the chosen one highlighted. The formula is written out below.",
    ftc: "Graph of the integrand with the area from a to b shaded. The antiderivative and the value of the integral are written out below.",
    euler: "Euler's method points and the exact solution curve. The final estimate, exact value and a full step table are written out below.",
    sir: "S-I-R epidemic curves for a school of 763 students: susceptible falls, infected rises to a peak and then falls, removed rises. A second view plots infected against susceptible. The threshold, peak and final totals are written out below."
  };
  const reduce = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function focusTop(first) {
    if (first) return;
    const h = app.querySelector("h1");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }
  function credits() {
    navChips("credits");
    document.title = "Image credits · MAT 1193";
    const rows = Object.values(BOOK.images).map((m) => `<tr><td><img src="${m.src}" alt="" width="96" loading="lazy"></td><td><b>${m.title}</b><br>Used in: ${m.ch}</td><td>${m.by}</td><td>${m.lic}</td><td><a href="${m.url}" rel="noopener">Wikimedia Commons page<span class="sr"> for ${m.title}</span></a></td></tr>`).join("");
    app.innerHTML = `<header class="chead"><div class="cheadin"><div class="lead">Reference</div><h1>Image credits</h1><p>Every photo in this book is in the public domain or dedicated to it under CC0, so it may be reused freely. Each was downloaded from Wikimedia Commons and resized for the web.</p></div></header><main class="book"><div class="tablewrap"><table class="credits"><caption class="sr">Photo credits</caption><thead><tr><th scope="col"><span class="sr">Thumbnail</span></th><th scope="col">Image and where it appears</th><th scope="col">Creator</th><th scope="col">License</th><th scope="col">Source</th></tr></thead><tbody>${rows}</tbody></table></div><p>Works by U.S. federal employees (USFWS, NIAID, NOAA, U.S. Marine Corps) are in the public domain in the United States. Crediting them is a courtesy, not a requirement.</p></main>`;
  }
  let firstRoute = true;
  function route() {
    const h = location.hash.slice(1);
    const c = CH().find((x) => x.id === h);
    if (h === "app") { app.focus(); return; }
    if (c) chapter(c);
    else if (h === "formulas") formulas();
    else if (h === "credits") credits();
    else home();
    focusTop(firstRoute);
    firstRoute = false;
  }
  window.addEventListener("hashchange", route);
  document.getElementById("skiplink").addEventListener("click", (e) => { e.preventDefault(); app.focus(); app.scrollIntoView(); });
  document.addEventListener("solved", () => {});
  function start() { route(); }
  if (window.renderMathInElement) start();
  else window.addEventListener("load", start);
})();
