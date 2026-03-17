// === Chapter 9: Exponential Functions ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
  id: 'ch09',
  number: 9,
  title: 'Exponential Functions',
  subtitle: 'Growth, decay, the number e, transformations, and real-world exponential modeling',
  sections: [

    // ═══════════════════════════════════════════════════════════════
    // SECTION 1: Exponential Growth & Decay
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'ch09-sec01',
      title: 'Exponential Growth & Decay',
      content: `
<div class="env-block intuition">
<strong>A New Kind of Function.</strong>
In polynomial and rational functions, the variable \\(x\\) appears in the base: \\(x^2\\), \\(x^3\\), etc. Now we put the variable in the <em>exponent</em>: \\(2^x\\), \\(3^x\\), \\(0.5^x\\). This seemingly small change produces dramatically different behavior. Exponential functions model everything from population growth to radioactive decay, compound interest to the spread of epidemics.
</div>

<h2>Exponential Growth & Decay</h2>

<div class="env-block definition">
<strong>Definition.</strong> An <em>exponential function</em> is a function of the form
\\[
f(x) = a \\cdot b^x
\\]
where \\(a \\neq 0\\), \\(b &gt; 0\\), and \\(b \\neq 1\\). The constant \\(b\\) is called the <strong>base</strong> and \\(a\\) is the <strong>initial value</strong> (since \\(f(0) = a\\)).
</div>

<h3>Growth vs. Decay</h3>

<p>The behavior of \\(f(x) = a \\cdot b^x\\) depends on whether the base is greater than or less than 1:</p>

<ul>
<li>If \\(b &gt; 1\\): the function exhibits <strong>exponential growth</strong>. As \\(x\\) increases, \\(f(x)\\) grows without bound.</li>
<li>If \\(0 &lt; b &lt; 1\\): the function exhibits <strong>exponential decay</strong>. As \\(x\\) increases, \\(f(x)\\) approaches 0.</li>
</ul>

<div class="env-block example">
<strong>Example 1.</strong> A bacterial colony starts with 100 cells and doubles every hour. Write a function modeling the population.
<br><br>
<strong>Solution.</strong> Initial value \\(a = 100\\), growth factor \\(b = 2\\) (doubling), so
\\[
P(t) = 100 \\cdot 2^t
\\]
where \\(t\\) is time in hours. After 5 hours: \\(P(5) = 100 \\cdot 2^5 = 3200\\) cells.
</div>

<h3>Growth Factor and Growth Rate</h3>

<div class="env-block definition">
<strong>Growth Factor vs. Growth Rate.</strong>
<ul>
<li>The <strong>growth factor</strong> is \\(b\\). Each unit increase in \\(x\\) multiplies the output by \\(b\\).</li>
<li>The <strong>growth rate</strong> is \\(r = b - 1\\). If \\(r &gt; 0\\), the quantity grows by \\(r \\cdot 100\\%\\) per period. If \\(r &lt; 0\\), it decays.</li>
<li>Equivalently, \\(b = 1 + r\\), so \\(f(x) = a(1+r)^x\\).</li>
</ul>
</div>

<div class="env-block example">
<strong>Example 2.</strong> A car depreciates by 15% per year. If its initial value is $25,000, write an exponential model.
<br><br>
<strong>Solution.</strong> The decay rate is \\(r = -0.15\\), so the growth factor is \\(b = 1 + (-0.15) = 0.85\\).
\\[
V(t) = 25000 \\cdot (0.85)^t.
\\]
After 3 years: \\(V(3) = 25000 \\cdot (0.85)^3 \\approx \\$15,353\\).
</div>

<h3>Half-Life</h3>

<div class="env-block definition">
<strong>Definition.</strong> The <em>half-life</em> of a quantity undergoing exponential decay is the time it takes for the quantity to reduce to half its current value.
</div>

<p>If the half-life is \\(h\\), then \\(f(t) = a \\cdot \\left(\\frac{1}{2}\\right)^{t/h}\\).</p>

<div class="env-block example">
<strong>Example 3.</strong> Carbon-14 has a half-life of about 5730 years. If a sample originally contains 80 grams, how much remains after 11,460 years?
<br><br>
<strong>Solution.</strong> \\(f(t) = 80 \\cdot \\left(\\frac{1}{2}\\right)^{t/5730}\\). At \\(t = 11460\\):
\\[
f(11460) = 80 \\cdot \\left(\\frac{1}{2}\\right)^{2} = 80 \\cdot \\frac{1}{4} = 20 \\text{ grams}.
\\]
</div>

<div class="viz-placeholder" data-viz="viz-growth-decay"></div>
`,
      visualizations: [
        {
          id: 'viz-growth-decay',
          title: 'Exponential Growth and Decay',
          description: 'Adjust the base b to see how the function changes from growth to decay. Watch the population or quantity evolve over time.',
          setup(body, controls) {
            const viz = new VizEngine(body, { scale: 30, originX: 60, originY: body.clientHeight ? body.clientHeight - 50 : 300 });
            const ctx = viz.ctx;

            let base = 2.0, initVal = 1;
            VizEngine.createSlider(controls, 'base b', 0.2, 3.0, base, 0.1, v => { base = v; });
            VizEngine.createSlider(controls, 'initial a', 0.5, 5, initVal, 0.5, v => { initVal = v; });

            function draw() {
              viz.clear();
              const W = viz.width, H = viz.height;

              // Custom axes for t >= 0
              ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(60, H - 50); ctx.lineTo(W - 10, H - 50); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(60, 20); ctx.lineTo(60, H - 50); ctx.stroke();

              ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              const tMax = 8, yMax = 10;
              const plotW = W - 80, plotH = H - 80;
              function sx(t) { return 60 + (t / tMax) * plotW; }
              function sy(y) { return (H - 50) - (y / yMax) * plotH; }

              // Grid and labels
              for (let t = 0; t <= tMax; t++) {
                ctx.fillStyle = viz.colors.text; ctx.fillText(t, sx(t), H - 35);
                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                ctx.beginPath(); ctx.moveTo(sx(t), H - 50); ctx.lineTo(sx(t), 20); ctx.stroke();
              }
              ctx.textAlign = 'right';
              for (let y = 0; y <= yMax; y += 2) {
                ctx.fillStyle = viz.colors.text; ctx.fillText(y, 54, sy(y) + 4);
                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                ctx.beginPath(); ctx.moveTo(60, sy(y)); ctx.lineTo(W - 10, sy(y)); ctx.stroke();
              }

              // Curve
              const color = base > 1 ? viz.colors.green : viz.colors.orange;
              ctx.strokeStyle = color; ctx.lineWidth = 2.5;
              ctx.beginPath();
              for (let i = 0; i <= 300; i++) {
                const t = tMax * i / 300;
                const y = initVal * Math.pow(base, t);
                if (y > yMax * 1.2) break;
                const px = sx(t), py = sy(y);
                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
              }
              ctx.stroke();

              // Horizontal asymptote y=0
              ctx.setLineDash([5, 4]); ctx.strokeStyle = viz.colors.text + '66'; ctx.lineWidth = 1;
              ctx.beginPath(); ctx.moveTo(60, sy(0)); ctx.lineTo(W - 10, sy(0)); ctx.stroke();
              ctx.setLineDash([]);

              // Point at t=0
              ctx.fillStyle = viz.colors.teal;
              ctx.beginPath(); ctx.arc(sx(0), sy(initVal), 5, 0, Math.PI * 2); ctx.fill();

              // Labels
              ctx.textAlign = 'center';
              ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
              ctx.fillText('f(t) = ' + initVal.toFixed(1) + ' \u00B7 ' + base.toFixed(1) + '^t', W / 2, 15);
              const label = base > 1 ? 'GROWTH (b > 1)' : (base < 1 ? 'DECAY (0 < b < 1)' : 'CONSTANT (b = 1)');
              ctx.fillStyle = color; ctx.font = 'bold 12px -apple-system,sans-serif';
              ctx.fillText(label, W / 2, 35);
              ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
              ctx.fillText('t', W / 2, H - 10);
            }

            viz.animate(draw);
            return viz;
          }
        }
      ],
      exercises: [
        {
          question: 'A town has a population of 5000 and grows at 3% per year. Write an exponential model and find the population after 10 years.',
          hint: 'Growth rate \\(r = 0.03\\), so growth factor \\(b = 1.03\\).',
          solution: '\\(P(t) = 5000 \\cdot (1.03)^t\\). After 10 years: \\(P(10) = 5000 \\cdot (1.03)^{10} \\approx 5000 \\cdot 1.3439 \\approx 6720\\).'
        },
        {
          question: 'A radioactive substance has a half-life of 10 days. Starting with 200 grams, how much remains after 30 days?',
          hint: 'Use the half-life formula: \\(f(t) = 200 \\cdot (1/2)^{t/10}\\).',
          solution: '\\(f(30) = 200 \\cdot (1/2)^{30/10} = 200 \\cdot (1/2)^3 = 200 \\cdot \\frac{1}{8} = 25\\) grams.'
        },
        {
          question: 'A investment loses 8% of its value each year. After how many complete years will it first be worth less than half its original value?',
          hint: 'You need \\((0.92)^n &lt; 0.5\\). Try successive values of \\(n\\).',
          solution: 'We need \\((0.92)^n &lt; 0.5\\). Trying: \\((0.92)^8 \\approx 0.513\\), \\((0.92)^9 \\approx 0.472\\). After \\(n = 9\\) years, the value first drops below half.'
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // SECTION 2: The Number e
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'ch09-sec02',
      title: 'The Number e',
      content: `
<h2>The Number \\(e\\)</h2>

<p class="section-roadmap"><em>Among all possible bases for exponential functions, one special number stands out: \\(e \\approx 2.71828\\). It arises naturally from compound interest, and it is the base that makes calculus work most smoothly. This section introduces \\(e\\) through the lens of finance.</em></p>

<h3>Compound Interest</h3>

<p>Suppose you invest \\(P\\) dollars at an annual interest rate \\(r\\), compounded \\(n\\) times per year. After \\(t\\) years, the amount is:</p>
\\[
A = P\\left(1 + \\frac{r}{n}\\right)^{nt}
\\]

<div class="env-block example">
<strong>Example 1.</strong> Invest $1000 at 6% annual interest, compounded quarterly, for 5 years.
<br><br>
<strong>Solution.</strong> \\(P = 1000\\), \\(r = 0.06\\), \\(n = 4\\), \\(t = 5\\):
\\[
A = 1000\\left(1 + \\frac{0.06}{4}\\right)^{4 \\cdot 5} = 1000(1.015)^{20} \\approx \\$1346.86.
\\]
</div>

<h3>The Limit That Defines \\(e\\)</h3>

<p>What happens if we compound more and more frequently? Let us set \\(P = 1\\), \\(r = 1\\) (100%), \\(t = 1\\), and let \\(n \\to \\infty\\):</p>

\\[
\\left(1 + \\frac{1}{n}\\right)^n \\to e \\approx 2.71828\\ldots
\\]

<table style="width:100%;border-collapse:collapse;margin:0.5rem 0;">
<tr style="background:#1a1a40;">
<th style="padding:6px;border:1px solid #30363d;">\\(n\\)</th>
<th style="padding:6px;border:1px solid #30363d;">1</th>
<th style="padding:6px;border:1px solid #30363d;">10</th>
<th style="padding:6px;border:1px solid #30363d;">100</th>
<th style="padding:6px;border:1px solid #30363d;">1000</th>
<th style="padding:6px;border:1px solid #30363d;">10,000</th>
<th style="padding:6px;border:1px solid #30363d;">\\(\\to \\infty\\)</th>
</tr>
<tr>
<td style="padding:6px;border:1px solid #30363d;">\\(\\left(1+\\frac{1}{n}\\right)^n\\)</td>
<td style="padding:6px;border:1px solid #30363d;">2.000</td>
<td style="padding:6px;border:1px solid #30363d;">2.594</td>
<td style="padding:6px;border:1px solid #30363d;">2.705</td>
<td style="padding:6px;border:1px solid #30363d;">2.717</td>
<td style="padding:6px;border:1px solid #30363d;">2.71815</td>
<td style="padding:6px;border:1px solid #30363d;">\\(e\\approx 2.71828\\)</td>
</tr>
</table>

<div class="env-block definition">
<strong>Definition.</strong> The number \\(e\\) is defined as
\\[
e = \\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n \\approx 2.71828182845\\ldots
\\]
It is an irrational number (like \\(\\pi\\)).
</div>

<h3>Continuous Compounding</h3>

<p>When interest is compounded <em>continuously</em> (\\(n \\to \\infty\\)), the formula becomes:</p>
\\[
A = Pe^{rt}
\\]

<div class="env-block example">
<strong>Example 2.</strong> Invest $1000 at 6% compounded continuously for 5 years.
<br><br>
<strong>Solution.</strong> \\(A = 1000e^{0.06 \\cdot 5} = 1000e^{0.3} \\approx 1000 \\cdot 1.3499 \\approx \\$1349.86\\).
<br>
Compare with quarterly compounding ($1346.86): continuous compounding yields slightly more.
</div>

<div class="env-block definition">
<strong>The Natural Exponential Function.</strong> The function \\(f(x) = e^x\\) is called the <em>natural exponential function</em>. It has a special property: its rate of change at any point equals its value at that point (a preview of calculus).
</div>

<div class="viz-placeholder" data-viz="viz-compound-interest"></div>
`,
      visualizations: [
        {
          id: 'viz-compound-interest',
          title: 'Compound Interest Approaching e',
          description: 'Watch how (1 + 1/n)^n converges to e as you increase the compounding frequency n.',
          setup(body, controls) {
            const viz = new VizEngine(body, { scale: 30 });
            const ctx = viz.ctx;

            let nVal = 1;
            VizEngine.createSlider(controls, 'n (compounding)', 1, 500, 1, 1, v => { nVal = Math.round(v); });

            function draw() {
              viz.clear();
              const W = viz.width, H = viz.height;
              const E = Math.E;

              // Bar chart of (1+1/n)^n for various n
              const nValues = [1, 2, 4, 12, 52, 365, nVal];
              const uniqueN = [...new Set(nValues)].sort((a, b) => a - b);
              const barW = Math.min(60, (W - 100) / uniqueN.length - 10);
              const barArea = W - 80;
              const baseY = H - 60;
              const maxY = 3.0;
              const scaleY = (H - 100) / maxY;

              // Axes
              ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(40, baseY); ctx.lineTo(W - 10, baseY); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(40, 20); ctx.lineTo(40, baseY); ctx.stroke();

              // Y ticks
              ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'right';
              for (let y = 0; y <= 3; y += 0.5) {
                const py = baseY - y * scaleY;
                ctx.fillText(y.toFixed(1), 36, py + 4);
                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                ctx.beginPath(); ctx.moveTo(40, py); ctx.lineTo(W - 10, py); ctx.stroke();
              }

              // e line
              const eLine = baseY - E * scaleY;
              ctx.setLineDash([5, 4]); ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
              ctx.beginPath(); ctx.moveTo(40, eLine); ctx.lineTo(W - 10, eLine); ctx.stroke();
              ctx.setLineDash([]);
              ctx.fillStyle = viz.colors.green; ctx.textAlign = 'right'; ctx.font = 'bold 12px -apple-system,sans-serif';
              ctx.fillText('e \u2248 2.718', W - 15, eLine - 6);

              // Bars
              const labels = [];
              uniqueN.forEach((n, i) => {
                const val = Math.pow(1 + 1 / n, n);
                const x = 60 + i * (barArea / uniqueN.length);
                const barH = val * scaleY;
                const isUser = (n === nVal);
                ctx.fillStyle = isUser ? viz.colors.blue : viz.colors.purple + '88';
                ctx.fillRect(x, baseY - barH, barW, barH);

                ctx.fillStyle = viz.colors.white; ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'center';
                ctx.fillText(val.toFixed(4), x + barW / 2, baseY - barH - 8);

                ctx.fillStyle = viz.colors.text;
                const label = n >= 1000 ? n.toLocaleString() : String(n);
                ctx.fillText('n=' + label, x + barW / 2, baseY + 14);
              });

              // Title
              ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif'; ctx.textAlign = 'center';
              ctx.fillText('(1 + 1/n)^n as n increases', W / 2, 16);

              const currentVal = Math.pow(1 + 1 / nVal, nVal);
              ctx.fillStyle = viz.colors.blue; ctx.font = '13px -apple-system,sans-serif';
              ctx.fillText('n = ' + nVal + ':  (1 + 1/' + nVal + ')^' + nVal + ' = ' + currentVal.toFixed(6), W / 2, 38);
              ctx.fillStyle = viz.colors.orange;
              ctx.fillText('Difference from e: ' + Math.abs(E - currentVal).toFixed(6), W / 2, 55);
            }

            viz.animate(draw);
            return viz;
          }
        }
      ],
      exercises: [
        {
          question: 'You invest $2000 at 5% annual interest compounded monthly. What is the balance after 3 years?',
          hint: 'Use \\(A = P(1 + r/n)^{nt}\\) with \\(P=2000\\), \\(r=0.05\\), \\(n=12\\), \\(t=3\\).',
          solution: '\\(A = 2000(1 + 0.05/12)^{36} = 2000(1.004167)^{36} \\approx 2000 \\cdot 1.16162 \\approx \\$2323.23\\).'
        },
        {
          question: 'If $5000 is invested at 4% compounded continuously, how much will it be worth after 10 years?',
          hint: 'Use the continuous compounding formula \\(A = Pe^{rt}\\).',
          solution: '\\(A = 5000e^{0.04 \\cdot 10} = 5000e^{0.4} \\approx 5000 \\cdot 1.4918 \\approx \\$7459.12\\).'
        },
        {
          question: 'Evaluate \\(\\left(1 + \\frac{1}{100}\\right)^{100}\\) and compare it to \\(e\\). Which is larger?',
          hint: 'Use a calculator or estimate. The limit approaches \\(e\\) from below.',
          solution: '\\((1.01)^{100} \\approx 2.70481\\). Since \\(e \\approx 2.71828\\), we have \\((1.01)^{100} &lt; e\\). The sequence \\((1 + 1/n)^n\\) always approaches \\(e\\) from below.'
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // SECTION 3: Graphs of Exponential Functions
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'ch09-sec03',
      title: 'Graphs of Exponential Functions',
      content: `
<h2>Graphs of Exponential Functions</h2>

<p class="section-roadmap"><em>Now we study the shape of exponential graphs in detail: how changing the base, shifting, reflecting, and stretching affect the curve. You will learn to read a graph and write its equation, and vice versa.</em></p>

<h3>The Basic Shape</h3>

<p>The graph of \\(f(x) = b^x\\) (with \\(b &gt; 0\\), \\(b \\neq 1\\)) has these key features:</p>
<ul>
<li><strong>Domain:</strong> all real numbers \\((-\\infty, \\infty)\\).</li>
<li><strong>Range:</strong> \\((0, \\infty)\\). The function is always positive.</li>
<li><strong>\\(y\\)-intercept:</strong> \\((0, 1)\\), since \\(b^0 = 1\\).</li>
<li><strong>Horizontal asymptote:</strong> \\(y = 0\\) (the \\(x\\)-axis).</li>
<li>If \\(b &gt; 1\\): increasing (rises from left to right).</li>
<li>If \\(0 &lt; b &lt; 1\\): decreasing (falls from left to right).</li>
</ul>

<h3>Transformations</h3>

<p>Just like other functions, exponential functions can be transformed. The general form is:</p>
\\[
g(x) = a \\cdot b^{x - h} + k
\\]
<ul>
<li>\\(a\\): vertical stretch/reflection. If \\(a &lt; 0\\), the graph is reflected over the \\(x\\)-axis.</li>
<li>\\(h\\): horizontal shift. The graph moves \\(h\\) units to the right.</li>
<li>\\(k\\): vertical shift. The graph moves \\(k\\) units up, and the horizontal asymptote becomes \\(y = k\\).</li>
</ul>

<div class="env-block example">
<strong>Example 1.</strong> Describe the graph of \\(g(x) = 2^{x-3} + 1\\).
<br><br>
<strong>Solution.</strong> Start with \\(f(x) = 2^x\\). Shift right 3 units and up 1 unit.
<ul>
<li>\\(y\\)-intercept: \\(g(0) = 2^{-3} + 1 = \\frac{1}{8} + 1 = \\frac{9}{8}\\).</li>
<li>Horizontal asymptote: \\(y = 1\\) (shifted up from \\(y = 0\\)).</li>
<li>The point \\((0, 1)\\) on \\(f\\) moves to \\((3, 2)\\) on \\(g\\).</li>
</ul>
</div>

<div class="env-block example">
<strong>Example 2.</strong> Graph \\(h(x) = -3 \\cdot 2^x + 4\\).
<br><br>
<strong>Solution.</strong> Start with \\(2^x\\). Multiply by \\(-3\\) (vertical stretch by 3 and reflection). Shift up 4.
<ul>
<li>Horizontal asymptote: \\(y = 4\\).</li>
<li>\\(y\\)-intercept: \\(h(0) = -3(1) + 4 = 1\\).</li>
<li>The graph opens downward (reflected) and approaches \\(y = 4\\) from below.</li>
</ul>
</div>

<h3>Comparing Exponential Functions</h3>

<p>For bases \\(b_1 &gt; b_2 &gt; 1\\), the graph of \\(b_1^x\\) grows faster than \\(b_2^x\\). All exponential growth functions eventually overtake any polynomial, no matter how large the degree.</p>

<div class="viz-placeholder" data-viz="viz-exp-transforms"></div>
`,
      visualizations: [
        {
          id: 'viz-exp-transforms',
          title: 'Exponential Function with Transformations',
          description: 'Adjust the base, vertical stretch, horizontal shift, and vertical shift to explore how transformations change the graph.',
          setup(body, controls) {
            const viz = new VizEngine(body, { scale: 30 });
            const ctx = viz.ctx;

            let base = 2, aVal = 1, hVal = 0, kVal = 0;
            VizEngine.createSlider(controls, 'base b', 0.2, 4, base, 0.1, v => { base = v; });
            VizEngine.createSlider(controls, 'a (stretch)', -3, 3, aVal, 0.5, v => { aVal = v; });
            VizEngine.createSlider(controls, 'h (horiz shift)', -4, 4, hVal, 0.5, v => { hVal = v; });
            VizEngine.createSlider(controls, 'k (vert shift)', -4, 4, kVal, 0.5, v => { kVal = v; });

            function draw() {
              viz.clear(); viz.drawGrid(); viz.drawAxes();
              const xMin = -viz.originX / viz.scale;
              const xMax = (viz.width - viz.originX) / viz.scale;

              // Horizontal asymptote y = k
              const [, asy] = viz.toScreen(0, kVal);
              ctx.setLineDash([6, 4]); ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(0, asy); ctx.lineTo(viz.width, asy); ctx.stroke();
              ctx.setLineDash([]);
              viz.screenText('y = ' + kVal.toFixed(1), viz.width - 55, asy - 12, viz.colors.orange, 11);

              // Parent function (faint)
              viz.drawFunction(x => Math.pow(base, x), xMin, xMax, viz.colors.purple + '44', 1.5);

              // Transformed function
              function g(x) { return aVal * Math.pow(base, x - hVal) + kVal; }
              viz.drawFunction(g, xMin, xMax, viz.colors.blue, 2.5);

              // y-intercept
              const yInt = g(0);
              if (isFinite(yInt) && Math.abs(yInt) < 15) {
                viz.drawPoint(0, yInt, viz.colors.green, '(0, ' + yInt.toFixed(2) + ')', 4);
              }

              // Key point: (h, a + k)
              const keyY = aVal + kVal;
              if (isFinite(keyY) && Math.abs(keyY) < 15) {
                viz.drawPoint(hVal, keyY, viz.colors.teal, '(' + hVal.toFixed(1) + ', ' + keyY.toFixed(1) + ')', 4);
              }

              // Label
              const bStr = base.toFixed(1);
              const sign = kVal >= 0 ? ' + ' : ' - ';
              viz.screenText('g(x) = ' + aVal.toFixed(1) + ' \u00B7 ' + bStr + '^(x - ' + hVal.toFixed(1) + ')' + sign + Math.abs(kVal).toFixed(1), viz.width / 2, 15, viz.colors.white, 12);
              viz.screenText('Parent: b^x (purple)', viz.width / 2, 32, viz.colors.purple, 11);
            }

            viz.animate(draw);
            return viz;
          }
        }
      ],
      exercises: [
        {
          question: 'State the domain, range, and horizontal asymptote of \\(f(x) = 3^x - 5\\).',
          hint: 'The transformation is a vertical shift down by 5. How does that affect the range and asymptote?',
          solution: 'Domain: \\((-\\infty, \\infty)\\). Since \\(3^x &gt; 0\\) for all \\(x\\), we have \\(3^x - 5 &gt; -5\\). Range: \\((-5, \\infty)\\). Horizontal asymptote: \\(y = -5\\).'
        },
        {
          question: 'The graph of \\(g(x) = a \\cdot 2^x + k\\) passes through \\((0, 5)\\) and has horizontal asymptote \\(y = 2\\). Find \\(a\\) and \\(k\\).',
          hint: 'The asymptote gives \\(k = 2\\). Substitute \\((0, 5)\\) to find \\(a\\).',
          solution: 'From the asymptote, \\(k = 2\\). Then \\(g(0) = a \\cdot 2^0 + 2 = a + 2 = 5\\), so \\(a = 3\\). The function is \\(g(x) = 3 \\cdot 2^x + 2\\).'
        },
        {
          question: 'Does the graph of \\(f(x) = -2^x + 8\\) have an \\(x\\)-intercept? If so, find it.',
          hint: 'Set \\(f(x) = 0\\) and solve \\(-2^x + 8 = 0\\).',
          solution: 'Set \\(-2^x + 8 = 0\\), so \\(2^x = 8 = 2^3\\), giving \\(x = 3\\). The \\(x\\)-intercept is \\((3, 0)\\).'
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // SECTION 4: Exponential Modeling
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'ch09-sec04',
      title: 'Exponential Modeling',
      content: `
<h2>Exponential Modeling</h2>

<p class="section-roadmap"><em>We now apply exponential functions to real-world problems. You will learn to find doubling time and half-life, fit exponential models to data, and use the continuous growth formula \\(A = Pe^{rt}\\).</em></p>

<h3>Doubling Time</h3>

<div class="env-block definition">
<strong>Definition.</strong> The <em>doubling time</em> of an exponentially growing quantity is the time it takes to double. If \\(f(t) = a \\cdot b^t\\), the doubling time \\(T_d\\) satisfies \\(b^{T_d} = 2\\).
</div>

<p>For continuous growth \\(A = Pe^{rt}\\), the doubling time is:</p>
\\[
T_d = \\frac{\\ln 2}{r} \\approx \\frac{0.693}{r}.
\\]

<div class="env-block example">
<strong>Example 1.</strong> A population grows at 5% per year (continuously). Find the doubling time.
<br><br>
<strong>Solution.</strong> \\(T_d = \\frac{\\ln 2}{0.05} = \\frac{0.693}{0.05} \\approx 13.9\\) years.
</div>

<h3>Half-Life Revisited</h3>

<p>For continuous decay \\(A = Pe^{-rt}\\) (with \\(r &gt; 0\\)), the half-life is:</p>
\\[
T_{1/2} = \\frac{\\ln 2}{r} \\approx \\frac{0.693}{r}.
\\]

<p>Notice: the formula for doubling time and half-life is the same; the difference is whether the quantity grows or decays.</p>

<div class="env-block example">
<strong>Example 2.</strong> A drug has a half-life of 4 hours in the body. If you take 400 mg, how much remains after 10 hours?
<br><br>
<strong>Solution.</strong> First find the decay rate: \\(r = \\frac{\\ln 2}{4} \\approx 0.1733\\).
Then \\(A = 400e^{-0.1733 \\cdot 10} = 400e^{-1.733} \\approx 400 \\cdot 0.1768 \\approx 70.7\\) mg.
<br>
Alternatively: \\(A = 400 \\cdot (1/2)^{10/4} = 400 \\cdot (1/2)^{2.5} \\approx 400 \\cdot 0.1768 \\approx 70.7\\) mg.
</div>

<h3>Fitting an Exponential Model to Data</h3>

<p>Given two data points \\((t_1, y_1)\\) and \\((t_2, y_2)\\), you can find the exponential model \\(y = a \\cdot b^t\\):</p>
<ol>
<li>Divide: \\(\\displaystyle \\frac{y_2}{y_1} = b^{t_2 - t_1}\\), so \\(b = \\left(\\frac{y_2}{y_1}\\right)^{1/(t_2 - t_1)}\\).</li>
<li>Substitute back: \\(a = \\frac{y_1}{b^{t_1}}\\).</li>
</ol>

<div class="env-block example">
<strong>Example 3.</strong> A bacterial culture had 200 cells at \\(t = 0\\) and 1800 cells at \\(t = 4\\) hours. Find the exponential model.
<br><br>
<strong>Solution.</strong>
\\(b = (1800/200)^{1/4} = 9^{1/4} = 3^{1/2} = \\sqrt{3} \\approx 1.732\\).
\\(a = 200 / b^0 = 200\\). Model: \\(P(t) = 200 \\cdot (\\sqrt{3})^t = 200 \\cdot 3^{t/2}\\).
</div>

<h3>Newton's Law of Cooling (Preview)</h3>

<p>The temperature of an object cooling in an environment of temperature \\(T_s\\) follows:</p>
\\[
T(t) = T_s + (T_0 - T_s)e^{-kt}
\\]
<p>where \\(T_0\\) is the initial temperature and \\(k &gt; 0\\) is a constant. This is a shifted exponential decay toward \\(T_s\\).</p>

<div class="viz-placeholder" data-viz="viz-exp-modeling"></div>

<div class="env-block intuition">
<strong>Looking Ahead.</strong> Exponential functions are one side of a coin. The other side is <strong>logarithmic functions</strong> (Chapter 10), which are the inverses of exponentials. Logarithms will give us the tools to solve equations like \\(2^x = 7\\) and \\(e^{0.05t} = 3\\).
</div>
`,
      visualizations: [
        {
          id: 'viz-exp-modeling',
          title: 'Exponential Growth & Decay Scenario',
          description: 'Model a real-world scenario by adjusting the growth rate and initial value. Toggle between growth and decay modes.',
          setup(body, controls) {
            const viz = new VizEngine(body, { scale: 30 });
            const ctx = viz.ctx;

            let initVal = 100, rate = 0.05, mode = 'growth';
            VizEngine.createSlider(controls, 'Initial P\u2080', 10, 500, initVal, 10, v => { initVal = v; });
            VizEngine.createSlider(controls, 'rate r', 0.01, 0.5, rate, 0.01, v => { rate = v; });
            VizEngine.createButton(controls, 'Toggle Growth/Decay', () => { mode = mode === 'growth' ? 'decay' : 'growth'; });

            function draw() {
              viz.clear();
              const W = viz.width, H = viz.height;
              const r = mode === 'growth' ? rate : -rate;

              // Axes
              const plotL = 60, plotR = W - 20, plotT = 50, plotB = H - 55;
              ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(plotL, plotB); ctx.lineTo(plotR, plotB); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(plotL, plotT); ctx.lineTo(plotL, plotB); ctx.stroke();

              const tMax = 50;
              const yPeak = mode === 'growth' ? initVal * Math.exp(rate * tMax) : initVal * 1.2;
              const yMax = Math.min(yPeak, 5000);

              function sx(t) { return plotL + (t / tMax) * (plotR - plotL); }
              function sy(y) { return plotB - (y / yMax) * (plotB - plotT); }

              // Grid
              ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              for (let t = 0; t <= tMax; t += 10) {
                ctx.fillText(t, sx(t), plotB + 14);
                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                ctx.beginPath(); ctx.moveTo(sx(t), plotB); ctx.lineTo(sx(t), plotT); ctx.stroke();
              }
              ctx.textAlign = 'right';
              const yStep = Math.pow(10, Math.floor(Math.log10(yMax / 4)));
              for (let y = 0; y <= yMax; y += yStep) {
                ctx.fillStyle = viz.colors.text;
                ctx.fillText(y.toFixed(0), plotL - 5, sy(y) + 4);
                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                ctx.beginPath(); ctx.moveTo(plotL, sy(y)); ctx.lineTo(plotR, sy(y)); ctx.stroke();
              }

              // Curve: P(t) = P0 * e^(rt)
              const color = mode === 'growth' ? viz.colors.green : viz.colors.orange;
              ctx.strokeStyle = color; ctx.lineWidth = 2.5;
              ctx.beginPath();
              for (let i = 0; i <= 400; i++) {
                const t = tMax * i / 400;
                const y = initVal * Math.exp(r * t);
                if (y > yMax * 1.2 || y < 0) break;
                const px = sx(t), py = sy(y);
                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
              }
              ctx.stroke();

              // Doubling time or half-life marker
              const specialT = Math.log(2) / Math.abs(rate);
              if (specialT <= tMax) {
                const specialY = mode === 'growth' ? initVal * 2 : initVal / 2;
                ctx.setLineDash([4, 3]); ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.moveTo(sx(specialT), plotB); ctx.lineTo(sx(specialT), sy(specialY)); ctx.stroke();
                ctx.beginPath(); ctx.moveTo(plotL, sy(specialY)); ctx.lineTo(sx(specialT), sy(specialY)); ctx.stroke();
                ctx.setLineDash([]);

                ctx.fillStyle = viz.colors.teal; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'center';
                const label = mode === 'growth' ? 'Doubling time' : 'Half-life';
                ctx.fillText(label + ' = ' + specialT.toFixed(1), sx(specialT), plotB + 28);

                ctx.beginPath(); ctx.arc(sx(specialT), sy(specialY), 4, 0, Math.PI * 2); ctx.fill();
              }

              // Title
              ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif'; ctx.textAlign = 'center';
              const modeStr = mode === 'growth' ? 'Growth' : 'Decay';
              ctx.fillText('Continuous ' + modeStr + ': P(t) = ' + initVal.toFixed(0) + ' e^(' + r.toFixed(3) + 't)', W / 2, 15);
              ctx.fillStyle = color; ctx.font = '12px -apple-system,sans-serif';
              ctx.fillText(modeStr.toUpperCase() + ' | rate = ' + (rate * 100).toFixed(1) + '% per unit time', W / 2, 35);

              // Axis labels
              ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'center';
              ctx.fillText('Time (t)', (plotL + plotR) / 2, H - 8);
              ctx.save(); ctx.translate(14, (plotT + plotB) / 2); ctx.rotate(-Math.PI / 2);
              ctx.fillText('Amount P(t)', 0, 0); ctx.restore();
            }

            viz.animate(draw);
            return viz;
          }
        }
      ],
      exercises: [
        {
          question: 'A country\'s GDP grows at a continuous rate of 3.5% per year. What is its doubling time?',
          hint: 'Use \\(T_d = \\ln 2 / r\\).',
          solution: '\\(T_d = \\frac{\\ln 2}{0.035} = \\frac{0.693}{0.035} \\approx 19.8\\) years.'
        },
        {
          question: 'A substance decays from 500 g to 150 g in 8 hours. Find the continuous decay rate \\(r\\).',
          hint: 'Use \\(150 = 500 e^{-8r}\\) and solve for \\(r\\).',
          solution: '\\(150 = 500e^{-8r}\\), so \\(e^{-8r} = 0.3\\), giving \\(-8r = \\ln(0.3) \\approx -1.204\\). Thus \\(r \\approx 0.1505\\), or about 15.05% per hour.'
        },
        {
          question: 'A hot coffee at 90\\(^\\circ\\)C cools in a room at 20\\(^\\circ\\)C. After 5 minutes it is 60\\(^\\circ\\)C. Using Newton\'s Law of Cooling, find its temperature after 15 minutes.',
          hint: 'Use \\(T(t) = 20 + 70e^{-kt}\\). First find \\(k\\) from \\(T(5) = 60\\).',
          solution: '\\(60 = 20 + 70e^{-5k}\\), so \\(e^{-5k} = 40/70 = 4/7\\), giving \\(k = -\\frac{1}{5}\\ln(4/7) \\approx 0.1120\\). Then \\(T(15) = 20 + 70e^{-15 \\cdot 0.1120} = 20 + 70e^{-1.680} \\approx 20 + 70 \\cdot 0.1864 \\approx 33.0^\\circ\\)C.'
        }
      ]
    }
  ]
});
