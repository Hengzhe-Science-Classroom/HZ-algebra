// === Chapter 8: Rational Functions ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
  id: 'ch08',
  number: 8,
  title: 'Rational Functions',
  subtitle: 'Simplifying rational expressions, asymptotes, graphing, and solving rational equations',
  sections: [

    // ═══════════════════════════════════════════════════════════════
    // SECTION 1: Rational Expressions
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'ch08-sec01',
      title: 'Rational Expressions',
      content: `
<div class="env-block intuition">
<strong>From Polynomials to Ratios.</strong>
In Chapter 7 you studied polynomial functions. Now we take the next natural step: dividing one polynomial by another. The resulting <em>rational expressions</em> behave much like numerical fractions, but domain restrictions add an important twist. Understanding these restrictions is the key to everything that follows in this chapter.
</div>

<h2>Rational Expressions</h2>

<p>Recall that a <strong>rational number</strong> is a ratio of two integers, such as \\(\\frac{3}{5}\\). A <strong>rational expression</strong> extends this idea to polynomials.</p>

<div class="env-block definition">
<strong>Definition.</strong> A <em>rational expression</em> is a quotient
\\[
\\frac{P(x)}{Q(x)}
\\]
where \\(P(x)\\) and \\(Q(x)\\) are polynomials and \\(Q(x) \\neq 0\\).
</div>

<p>Examples: \\(\\displaystyle \\frac{x+1}{x-2}\\), \\(\\displaystyle \\frac{3x^2 - 5}{x^2 + 1}\\), \\(\\displaystyle \\frac{1}{x}\\).</p>

<h3>Domain Restrictions</h3>

<p>A rational expression is undefined whenever the denominator equals zero. We must exclude those values from the domain.</p>

<div class="env-block example">
<strong>Example 1.</strong> Find the domain of \\(\\displaystyle f(x) = \\frac{x+3}{x^2 - 4}\\).
<br><br>
<strong>Solution.</strong> Set the denominator equal to zero: \\(x^2 - 4 = 0\\), so \\((x-2)(x+2) = 0\\), giving \\(x = 2\\) or \\(x = -2\\). The domain is all real numbers except \\(x = 2\\) and \\(x = -2\\).
</div>

<h3>Simplifying by Cancellation</h3>

<p>To simplify a rational expression, factor both the numerator and denominator, then cancel common factors. This works exactly like simplifying numerical fractions such as \\(\\frac{6}{9} = \\frac{2 \\cdot 3}{3 \\cdot 3} = \\frac{2}{3}\\).</p>

<div class="env-block example">
<strong>Example 2.</strong> Simplify \\(\\displaystyle \\frac{x^2 - 9}{x^2 + 5x + 6}\\).
<br><br>
<strong>Solution.</strong> Factor:
\\[
\\frac{x^2 - 9}{x^2 + 5x + 6} = \\frac{(x-3)(x+3)}{(x+2)(x+3)} = \\frac{x-3}{x+2}, \\quad x \\neq -3.
\\]
We must note \\(x \\neq -3\\) because the original expression is undefined there, even though the simplified form is not.
</div>

<div class="env-block definition">
<strong>Key Principle.</strong> When you cancel a common factor \\((x - a)\\), always record the restriction \\(x \\neq a\\). The simplified expression equals the original <em>except</em> at \\(x = a\\).
</div>

<h3>Operations with Rational Expressions</h3>

<p><strong>Multiplication:</strong> Multiply numerators and denominators, then simplify.</p>
\\[
\\frac{P}{Q} \\cdot \\frac{R}{S} = \\frac{PR}{QS}
\\]

<p><strong>Division:</strong> Multiply by the reciprocal.</p>
\\[
\\frac{P}{Q} \\div \\frac{R}{S} = \\frac{P}{Q} \\cdot \\frac{S}{R} = \\frac{PS}{QR}
\\]

<p><strong>Addition/Subtraction:</strong> Find a common denominator, then combine.</p>

<div class="env-block example">
<strong>Example 3.</strong> Add \\(\\displaystyle \\frac{2}{x-1} + \\frac{3}{x+2}\\).
<br><br>
<strong>Solution.</strong> LCD is \\((x-1)(x+2)\\):
\\[
\\frac{2(x+2) + 3(x-1)}{(x-1)(x+2)} = \\frac{2x+4+3x-3}{(x-1)(x+2)} = \\frac{5x+1}{(x-1)(x+2)}.
\\]
</div>

<div class="viz-placeholder" data-viz="viz-factor-cancel"></div>
`,
      visualizations: [
        {
          id: 'viz-factor-cancel',
          title: 'Factor and Cancel Common Factors',
          description: 'Watch how common factors cancel in a rational expression. Adjust the expression to see factor trees for numerator and denominator.',
          setup(body, controls) {
            const viz = new VizEngine(body, { scale: 40 });
            const ctx = viz.ctx;

            // Expression: (x^2 + ax) / (x^2 + bx) = x(x+a) / x(x+b)
            let a = 3, b = -2;
            VizEngine.createSlider(controls, 'a', -5, 5, a, 1, v => { a = v; });
            VizEngine.createSlider(controls, 'b', -5, 5, b, 1, v => { b = v; });

            function draw() {
              viz.clear();
              const W = viz.width, H = viz.height;

              // Title
              ctx.fillStyle = viz.colors.white; ctx.font = 'bold 15px -apple-system,sans-serif';
              ctx.textAlign = 'center'; ctx.textBaseline = 'top';
              ctx.fillText('Simplifying a Rational Expression', W / 2, 12);

              // Original expression
              ctx.font = '16px -apple-system,sans-serif';
              ctx.fillStyle = viz.colors.blue;
              const aStr = a >= 0 ? '+ ' + a : '- ' + Math.abs(a);
              const bStr = b >= 0 ? '+ ' + b : '- ' + Math.abs(b);
              ctx.fillText('x\u00B2 ' + aStr + 'x', W * 0.25, 55);
              ctx.strokeStyle = viz.colors.text; ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(W * 0.25 - 55, 78); ctx.lineTo(W * 0.25 + 55, 78); ctx.stroke();
              ctx.fillText('x\u00B2 ' + bStr + 'x', W * 0.25, 85);

              // Arrow
              ctx.fillStyle = viz.colors.orange; ctx.font = 'bold 22px -apple-system,sans-serif';
              ctx.fillText('\u2192', W * 0.48, 68);

              // Factored form
              ctx.font = '16px -apple-system,sans-serif';
              ctx.fillStyle = viz.colors.green;
              ctx.fillText('x (x ' + aStr + ')', W * 0.72, 55);
              ctx.strokeStyle = viz.colors.text; ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(W * 0.72 - 60, 78); ctx.lineTo(W * 0.72 + 60, 78); ctx.stroke();
              ctx.fillText('x (x ' + bStr + ')', W * 0.72, 85);

              // Cancel lines on x
              ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
              const nx = W * 0.72 - 48;
              ctx.beginPath(); ctx.moveTo(nx - 6, 50); ctx.lineTo(nx + 10, 72); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(nx - 6, 82); ctx.lineTo(nx + 10, 104); ctx.stroke();

              // Result
              ctx.fillStyle = viz.colors.white; ctx.font = 'bold 16px -apple-system,sans-serif';
              ctx.fillText('Result:', W * 0.22, 135);
              ctx.fillStyle = viz.colors.teal; ctx.font = '18px -apple-system,sans-serif';
              ctx.fillText('x ' + aStr, W * 0.52, 131);
              ctx.strokeStyle = viz.colors.text; ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(W * 0.52 - 30, 152); ctx.lineTo(W * 0.52 + 30, 152); ctx.stroke();
              ctx.fillText('x ' + bStr, W * 0.52, 158);
              ctx.fillStyle = viz.colors.red; ctx.font = '13px -apple-system,sans-serif';
              ctx.fillText('(x \u2260 0' + (b !== 0 ? ', x \u2260 ' + (-b) : '') + ')', W * 0.78, 148);

              // Graph of original and simplified
              const xMin = -viz.originX / viz.scale;
              const xMax = (viz.width - viz.originX) / viz.scale;
              const gY = H * 0.65; const gH = H * 0.3; const gW = W - 40;
              const gL = 20;

              // Mini axes
              ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
              ctx.beginPath(); ctx.moveTo(gL, gY); ctx.lineTo(gL + gW, gY); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(gL + gW / 2, gY - gH / 2); ctx.lineTo(gL + gW / 2, gY + gH / 2); ctx.stroke();

              ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('Graph: original (blue) vs simplified (green dashed)', W / 2, gY - gH / 2 - 8);

              const gScale = gW / 14; // -7 to 7
              const gCx = gL + gW / 2;
              function gsx(x) { return gCx + x * gScale; }
              function gsy(y) { return gY - y * (gH / 8); }

              // Draw simplified: (x+a)/(x+b)
              ctx.setLineDash([5, 4]); ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
              ctx.beginPath(); let started = false;
              for (let i = 0; i <= 400; i++) {
                const x = -7 + 14 * i / 400;
                if (Math.abs(x + b) < 0.05) { started = false; continue; }
                const y = (x + a) / (x + b);
                if (!isFinite(y) || Math.abs(y) > 8) { started = false; continue; }
                const sx = gsx(x), sy = gsy(y);
                if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
              }
              ctx.stroke(); ctx.setLineDash([]);

              // Draw original: x(x+a) / (x(x+b))
              ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
              ctx.beginPath(); started = false;
              for (let i = 0; i <= 400; i++) {
                const x = -7 + 14 * i / 400;
                const denom = x * (x + b);
                if (Math.abs(denom) < 0.05) { started = false; continue; }
                const y = (x * (x + a)) / denom;
                if (!isFinite(y) || Math.abs(y) > 8) { started = false; continue; }
                const sx = gsx(x), sy = gsy(y);
                if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
              }
              ctx.stroke();

              // Hole at x=0
              const holeY = (b !== 0) ? (0 + a) / (0 + b) : NaN;
              if (isFinite(holeY) && Math.abs(holeY) < 8) {
                ctx.beginPath(); ctx.arc(gsx(0), gsy(holeY), 5, 0, Math.PI * 2);
                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2; ctx.stroke();
                ctx.fillStyle = viz.colors.red; ctx.font = '11px -apple-system,sans-serif';
                ctx.fillText('hole at x=0', gsx(0), gsy(holeY) - 10);
              }
            }

            viz.animate(draw);
            return viz;
          }
        }
      ],
      exercises: [
        {
          question: 'Find the domain of \\(\\displaystyle f(x) = \\frac{x+5}{x^2 - x - 6}\\).',
          hint: 'Factor the denominator: \\(x^2 - x - 6 = (x-3)(x+2)\\). Set each factor to zero.',
          solution: 'The denominator factors as \\((x-3)(x+2) = 0\\) when \\(x = 3\\) or \\(x = -2\\). The domain is all real numbers except \\(x = 3\\) and \\(x = -2\\).'
        },
        {
          question: 'Simplify \\(\\displaystyle \\frac{x^2 - 4x + 3}{x^2 - 1}\\).',
          hint: 'Factor both: numerator is \\((x-1)(x-3)\\), denominator is \\((x-1)(x+1)\\).',
          solution: '\\(\\displaystyle \\frac{(x-1)(x-3)}{(x-1)(x+1)} = \\frac{x-3}{x+1}\\), with \\(x \\neq 1\\).'
        },
        {
          question: 'Subtract: \\(\\displaystyle \\frac{3}{x+1} - \\frac{2}{x-4}\\).',
          hint: 'The LCD is \\((x+1)(x-4)\\). Multiply each fraction by the appropriate factor.',
          solution: '\\(\\displaystyle \\frac{3(x-4) - 2(x+1)}{(x+1)(x-4)} = \\frac{3x - 12 - 2x - 2}{(x+1)(x-4)} = \\frac{x - 14}{(x+1)(x-4)}\\).'
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // SECTION 2: Vertical & Horizontal Asymptotes
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'ch08-sec02',
      title: 'Vertical & Horizontal Asymptotes',
      content: `
<h2>Vertical & Horizontal Asymptotes</h2>

<p class="section-roadmap"><em>In this section you will learn to identify the invisible boundary lines that rational functions approach but never cross (or cross only in special cases). Asymptotes are the skeleton of every rational function graph.</em></p>

<h3>Vertical Asymptotes</h3>

<p>A <strong>vertical asymptote</strong> occurs at \\(x = a\\) if the function values grow without bound as \\(x\\) approaches \\(a\\). In other words, the graph shoots up to \\(+\\infty\\) or down to \\(-\\infty\\).</p>

<div class="env-block definition">
<strong>Definition.</strong> The line \\(x = a\\) is a <em>vertical asymptote</em> of \\(f(x) = P(x)/Q(x)\\) if \\(Q(a) = 0\\) but \\(P(a) \\neq 0\\) (after cancelling any common factors).
</div>

<div class="env-block example">
<strong>Example 1.</strong> Find the vertical asymptotes of \\(\\displaystyle f(x) = \\frac{2x}{x^2 - 9}\\).
<br><br>
<strong>Solution.</strong> Factor the denominator: \\(x^2 - 9 = (x-3)(x+3)\\). Since \\(2x\\) shares no common factor with the denominator, there are vertical asymptotes at \\(x = 3\\) and \\(x = -3\\).
</div>

<div class="env-block definition">
<strong>Holes vs. Asymptotes.</strong> If both \\(P(a) = 0\\) and \\(Q(a) = 0\\), the common factor cancels and you get a <em>hole</em> (removable discontinuity), not a vertical asymptote.
</div>

<h3>Horizontal Asymptotes</h3>

<p>A <strong>horizontal asymptote</strong> describes the long-run behavior of the function as \\(x \\to \\pm\\infty\\). It tells you what value \\(f(x)\\) approaches when \\(x\\) is very large (positive or negative).</p>

<div class="env-block definition">
<strong>Rules for Horizontal Asymptotes.</strong> Let \\(f(x) = \\dfrac{a_n x^n + \\cdots}{b_m x^m + \\cdots}\\), where the numerator has degree \\(n\\) and denominator has degree \\(m\\).
<ul>
<li>If \\(n &lt; m\\): the horizontal asymptote is \\(y = 0\\).</li>
<li>If \\(n = m\\): the horizontal asymptote is \\(y = \\dfrac{a_n}{b_m}\\) (ratio of leading coefficients).</li>
<li>If \\(n &gt; m\\): there is <strong>no</strong> horizontal asymptote (the function grows without bound).</li>
</ul>
</div>

<div class="env-block example">
<strong>Example 2.</strong> Find the horizontal asymptote of \\(\\displaystyle f(x) = \\frac{3x^2 + 1}{2x^2 - 5}\\).
<br><br>
<strong>Solution.</strong> The degrees are equal (both 2). The horizontal asymptote is \\(y = \\dfrac{3}{2}\\).
</div>

<div class="env-block example">
<strong>Example 3.</strong> Find all asymptotes of \\(\\displaystyle g(x) = \\frac{x+1}{x^2 + 4x + 3}\\).
<br><br>
<strong>Solution.</strong> Factor: \\(g(x) = \\dfrac{x+1}{(x+1)(x+3)} = \\dfrac{1}{x+3}\\), \\(x \\neq -1\\).
<ul>
<li>Hole at \\(x = -1\\) (cancelled factor).</li>
<li>Vertical asymptote at \\(x = -3\\).</li>
<li>Horizontal asymptote: degree of numerator (0) &lt; degree of denominator (1), so \\(y = 0\\).</li>
</ul>
</div>

<h3>Behavior Near Vertical Asymptotes</h3>

<p>Near a vertical asymptote \\(x = a\\), the function blows up. To determine the <em>direction</em> (up or down), test a value just to the left and just to the right of \\(a\\).</p>

<div class="env-block example">
<strong>Example 4.</strong> Describe the behavior of \\(f(x) = \\dfrac{1}{x-2}\\) near \\(x = 2\\).
<br><br>
<strong>Solution.</strong> For \\(x\\) slightly greater than 2 (e.g., \\(x = 2.01\\)): \\(f(2.01) = \\frac{1}{0.01} = 100 \\to +\\infty\\).
<br>For \\(x\\) slightly less than 2 (e.g., \\(x = 1.99\\)): \\(f(1.99) = \\frac{1}{-0.01} = -100 \\to -\\infty\\).
</div>

<div class="viz-placeholder" data-viz="viz-asymptotes"></div>
`,
      visualizations: [
        {
          id: 'viz-asymptotes',
          title: 'Rational Function with Asymptotes',
          description: 'Adjust the degrees of the numerator and denominator to see how asymptotic behavior changes.',
          setup(body, controls) {
            const viz = new VizEngine(body, { scale: 35 });
            const ctx = viz.ctx;

            let numDeg = 1, denDeg = 2, numCoeff = 1, denCoeff = 1;
            VizEngine.createSlider(controls, 'Num degree', 0, 3, numDeg, 1, v => { numDeg = Math.round(v); });
            VizEngine.createSlider(controls, 'Den degree', 1, 3, denDeg, 1, v => { denDeg = Math.round(v); });
            VizEngine.createSlider(controls, 'Num coeff', -3, 3, numCoeff, 0.5, v => { numCoeff = v; });
            VizEngine.createSlider(controls, 'Den coeff', 0.5, 3, denCoeff, 0.5, v => { denCoeff = v; });

            function draw() {
              viz.clear(); viz.drawGrid(); viz.drawAxes();

              const xMin = -viz.originX / viz.scale;
              const xMax = (viz.width - viz.originX) / viz.scale;

              // f(x) = numCoeff * x^numDeg / (denCoeff * (x^denDeg - 4))
              // Roots of denom at x^denDeg = 4
              function f(x) {
                const num = numCoeff * Math.pow(x, numDeg);
                const den = denCoeff * (Math.pow(x, denDeg) - 4);
                if (Math.abs(den) < 1e-6) return NaN;
                return num / den;
              }

              // Draw vertical asymptotes
              const roots = [];
              if (denDeg === 1) { roots.push(4); }
              else if (denDeg === 2) { roots.push(2, -2); }
              else if (denDeg === 3) { roots.push(Math.pow(4, 1 / 3)); }

              ctx.setLineDash([6, 4]);
              roots.forEach(r => {
                const [sx] = viz.toScreen(r, 0);
                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                viz.screenText('x = ' + r.toFixed(1), sx + 5, 18, viz.colors.red, 11, 'left');
              });
              ctx.setLineDash([]);

              // Draw horizontal asymptote
              let ha = null;
              if (numDeg < denDeg) ha = 0;
              else if (numDeg === denDeg) ha = numCoeff / denCoeff;

              if (ha !== null) {
                const [, sy] = viz.toScreen(0, ha);
                ctx.setLineDash([6, 4]); ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                ctx.setLineDash([]);
                viz.screenText('y = ' + ha.toFixed(2), viz.width - 60, sy - 12, viz.colors.orange, 11);
              }

              // Draw function
              viz.drawFunction(f, xMin, xMax, viz.colors.blue, 2.5, 600);

              // Label
              const haText = ha !== null ? 'HA: y = ' + ha.toFixed(2) : 'No HA (deg num > deg den)';
              viz.screenText('f(x) = ' + numCoeff + 'x^' + numDeg + ' / ' + denCoeff + '(x^' + denDeg + ' - 4)', viz.width / 2, viz.height - 15, viz.colors.white, 12);
              viz.screenText(haText, viz.width / 2, viz.height - 32, viz.colors.orange, 11);
            }

            viz.animate(draw);
            return viz;
          }
        }
      ],
      exercises: [
        {
          question: 'Find all vertical and horizontal asymptotes of \\(\\displaystyle f(x) = \\frac{2x+1}{x-3}\\).',
          hint: 'Vertical: set \\(x - 3 = 0\\). Horizontal: compare the degrees.',
          solution: 'Vertical asymptote at \\(x = 3\\). Since the degrees are equal (both 1), the horizontal asymptote is \\(y = \\frac{2}{1} = 2\\).'
        },
        {
          question: 'Does \\(\\displaystyle g(x) = \\frac{x^2 + 1}{x - 1}\\) have a horizontal asymptote? Explain.',
          hint: 'Compare the degree of the numerator (2) to the degree of the denominator (1).',
          solution: 'No. The degree of the numerator (2) is greater than the degree of the denominator (1), so \\(g(x)\\) grows without bound. In fact, polynomial long division gives a slant (oblique) asymptote \\(y = x + 1\\).'
        },
        {
          question: 'Find all asymptotes and holes of \\(\\displaystyle h(x) = \\frac{x^2 - 4}{x^2 - 5x + 6}\\).',
          hint: 'Factor: numerator is \\((x-2)(x+2)\\), denominator is \\((x-2)(x-3)\\).',
          solution: 'Factor: \\(h(x) = \\frac{(x-2)(x+2)}{(x-2)(x-3)} = \\frac{x+2}{x-3}\\), \\(x \\neq 2\\). There is a hole at \\(x = 2\\) (cancelled factor), a vertical asymptote at \\(x = 3\\), and a horizontal asymptote at \\(y = 1\\) (equal degrees, ratio of leading coefficients is \\(1/1\\)).'
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // SECTION 3: Graphing Rational Functions
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'ch08-sec03',
      title: 'Graphing Rational Functions',
      content: `
<h2>Graphing Rational Functions</h2>

<p class="section-roadmap"><em>Now we combine everything: asymptotes, intercepts, holes, and sign analysis to produce a complete graph of any rational function.</em></p>

<h3>Step-by-Step Graphing Procedure</h3>

<div class="env-block definition">
<strong>Graphing Algorithm.</strong> To graph \\(f(x) = \\dfrac{P(x)}{Q(x)}\\):
<ol>
<li><strong>Factor</strong> both \\(P(x)\\) and \\(Q(x)\\) completely.</li>
<li><strong>Holes:</strong> Cancel common factors; note the \\(x\\)-values as holes.</li>
<li><strong>Intercepts:</strong>
  <ul>
    <li>\\(y\\)-intercept: evaluate \\(f(0)\\).</li>
    <li>\\(x\\)-intercepts: set the (reduced) numerator equal to zero.</li>
  </ul>
</li>
<li><strong>Vertical asymptotes:</strong> set the (reduced) denominator equal to zero.</li>
<li><strong>Horizontal/Slant asymptote:</strong> compare degrees.</li>
<li><strong>Sign chart:</strong> test intervals between zeros and asymptotes.</li>
<li><strong>Plot</strong> a few additional points and sketch.</li>
</ol>
</div>

<div class="env-block example">
<strong>Example 1.</strong> Graph \\(\\displaystyle f(x) = \\frac{2x}{x^2 - 1}\\).
<br><br>
<strong>Solution.</strong>
<ol>
<li>Factor: \\(f(x) = \\frac{2x}{(x-1)(x+1)}\\). No common factors.</li>
<li>No holes.</li>
<li>\\(y\\)-intercept: \\(f(0) = 0\\). \\(x\\)-intercept: \\(2x = 0 \\Rightarrow x = 0\\).</li>
<li>Vertical asymptotes at \\(x = 1\\) and \\(x = -1\\).</li>
<li>Degree of numerator (1) &lt; degree of denominator (2), so \\(y = 0\\) is the horizontal asymptote.</li>
<li>Sign chart:
<table style="width:100%;border-collapse:collapse;margin:0.5rem 0;">
<tr style="background:#1a1a40;">
<th style="padding:6px;border:1px solid #30363d;">Interval</th>
<th style="padding:6px;border:1px solid #30363d;">\\((-\\infty,-1)\\)</th>
<th style="padding:6px;border:1px solid #30363d;">\\((-1,0)\\)</th>
<th style="padding:6px;border:1px solid #30363d;">\\((0,1)\\)</th>
<th style="padding:6px;border:1px solid #30363d;">\\((1,\\infty)\\)</th>
</tr>
<tr>
<td style="padding:6px;border:1px solid #30363d;">Sign of \\(f(x)\\)</td>
<td style="padding:6px;border:1px solid #30363d;color:#f85149;">\\(-\\)</td>
<td style="padding:6px;border:1px solid #30363d;color:#3fb950;">\\(+\\)</td>
<td style="padding:6px;border:1px solid #30363d;color:#f85149;">\\(-\\)</td>
<td style="padding:6px;border:1px solid #30363d;color:#3fb950;">\\(+\\)</td>
</tr>
</table>
</li>
</ol>
</div>

<h3>Holes on the Graph</h3>

<p>When a common factor cancels, the simplified function has the same graph <em>except</em> for a missing point (a hole). To find the \\(y\\)-coordinate of the hole, plug the \\(x\\)-value into the <em>simplified</em> function.</p>

<div class="env-block example">
<strong>Example 2.</strong> Graph \\(\\displaystyle g(x) = \\frac{x^2 - 4}{x - 2}\\).
<br><br>
<strong>Solution.</strong> Factor: \\(g(x) = \\frac{(x-2)(x+2)}{x-2} = x + 2\\), \\(x \\neq 2\\).
The graph is the line \\(y = x + 2\\) with a hole at \\((2, 4)\\).
</div>

<h3>Slant (Oblique) Asymptotes</h3>

<p>When the degree of the numerator is exactly one more than the denominator, divide to find the slant asymptote.</p>

<div class="env-block example">
<strong>Example 3.</strong> Find the slant asymptote of \\(\\displaystyle h(x) = \\frac{x^2 + 2x + 1}{x - 1}\\).
<br><br>
<strong>Solution.</strong> Long division: \\(x^2 + 2x + 1 = (x - 1)(x + 3) + 4\\), so
\\[h(x) = x + 3 + \\frac{4}{x-1}.\\]
As \\(x \\to \\pm\\infty\\), the remainder vanishes, giving slant asymptote \\(y = x + 3\\).
</div>

<div class="viz-placeholder" data-viz="viz-rational-grapher"></div>
`,
      visualizations: [
        {
          id: 'viz-rational-grapher',
          title: 'Rational Function Grapher',
          description: 'Explore the graph of a rational function with labeled intercepts, asymptotes, and holes.',
          setup(body, controls) {
            const viz = new VizEngine(body, { scale: 35 });
            const ctx = viz.ctx;

            // f(x) = a(x - r1) / ((x - p1)(x - p2))
            let r1 = 0, p1 = -2, p2 = 3, a = 1;
            VizEngine.createSlider(controls, 'zero (r)', -4, 4, r1, 1, v => { r1 = v; });
            VizEngine.createSlider(controls, 'pole (p\u2081)', -5, 2, p1, 1, v => { p1 = v; });
            VizEngine.createSlider(controls, 'pole (p\u2082)', 0, 5, p2, 1, v => { p2 = v; });
            VizEngine.createSlider(controls, 'a', -3, 3, a, 0.5, v => { a = v; });

            function draw() {
              viz.clear(); viz.drawGrid(); viz.drawAxes();
              const xMin = -viz.originX / viz.scale;
              const xMax = (viz.width - viz.originX) / viz.scale;

              function f(x) {
                const den = (x - p1) * (x - p2);
                if (Math.abs(den) < 0.02) return NaN;
                return a * (x - r1) / den;
              }

              // Vertical asymptotes
              ctx.setLineDash([6, 4]); ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1.5;
              if (Math.abs(p1 - p2) > 0.01) {
                [p1, p2].forEach(p => {
                  const [sx] = viz.toScreen(p, 0);
                  ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                });
              } else {
                const [sx] = viz.toScreen(p1, 0);
                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
              }
              ctx.setLineDash([]);

              // Horizontal asymptote y=0 (deg num < deg den)
              ctx.setLineDash([6, 4]); ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1;
              const [, haSy] = viz.toScreen(0, 0);
              ctx.beginPath(); ctx.moveTo(0, haSy); ctx.lineTo(viz.width, haSy); ctx.stroke();
              ctx.setLineDash([]);

              // Function
              viz.drawFunction(f, xMin, xMax, viz.colors.blue, 2.5, 800);

              // x-intercept
              const yi = f(r1);
              if (isFinite(yi)) viz.drawPoint(r1, 0, viz.colors.green, 'x-int (' + r1 + ', 0)', 5);

              // y-intercept
              const yInt = f(0);
              if (isFinite(yInt)) viz.drawPoint(0, yInt, viz.colors.teal, 'y-int (0, ' + yInt.toFixed(2) + ')', 4);

              // Labels
              viz.screenText('f(x) = ' + a + '(x - ' + r1 + ') / [(x - ' + p1 + ')(x - ' + p2 + ')]', viz.width / 2, 15, viz.colors.white, 12);
              viz.screenText('VA: x=' + p1 + ', x=' + p2, 80, viz.height - 12, viz.colors.red, 11, 'left');
              viz.screenText('HA: y=0', viz.width - 60, viz.height - 12, viz.colors.orange, 11);
            }

            viz.animate(draw);
            return viz;
          }
        }
      ],
      exercises: [
        {
          question: 'Graph \\(\\displaystyle f(x) = \\frac{x-1}{x+2}\\). State all intercepts and asymptotes.',
          hint: 'Find the \\(x\\)-intercept by setting the numerator to 0. Find the \\(y\\)-intercept by evaluating \\(f(0)\\).',
          solution: '\\(x\\)-intercept: \\((1, 0)\\). \\(y\\)-intercept: \\(f(0) = \\frac{-1}{2}\\), so \\((0, -\\frac{1}{2})\\). Vertical asymptote: \\(x = -2\\). Horizontal asymptote: \\(y = 1\\) (equal degrees, ratio = 1/1).'
        },
        {
          question: 'Find any holes in \\(\\displaystyle g(x) = \\frac{x^2 - 2x - 3}{x^2 - 9}\\) and give the hole coordinates.',
          hint: 'Factor: numerator = \\((x-3)(x+1)\\), denominator = \\((x-3)(x+3)\\).',
          solution: 'Cancel \\((x-3)\\): \\(g(x) = \\frac{x+1}{x+3}\\), \\(x \\neq 3\\). Hole at \\(x = 3\\): plug into simplified form, \\(y = \\frac{3+1}{3+3} = \\frac{2}{3}\\). Hole at \\((3, \\frac{2}{3})\\).'
        },
        {
          question: 'Find the slant asymptote of \\(\\displaystyle h(x) = \\frac{2x^2 + x - 1}{x + 1}\\).',
          hint: 'Perform polynomial long division of \\(2x^2 + x - 1\\) by \\(x + 1\\).',
          solution: 'Divide: \\(2x^2 + x - 1 = (x + 1)(2x - 1) + 0\\). So \\(h(x) = 2x - 1\\) for \\(x \\neq -1\\). Actually, the numerator factors as \\((2x - 1)(x + 1)\\), so there is a hole at \\(x = -1\\) and the graph is the line \\(y = 2x - 1\\) with a hole at \\((-1, -3)\\).'
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // SECTION 4: Solving Rational Equations
    // ═══════════════════════════════════════════════════════════════
    {
      id: 'ch08-sec04',
      title: 'Solving Rational Equations',
      content: `
<h2>Solving Rational Equations</h2>

<p class="section-roadmap"><em>In this final section we solve equations that involve rational expressions. The key technique is clearing fractions by multiplying both sides by the LCD, but this can introduce extraneous solutions that you must check.</em></p>

<h3>The Strategy: Clear the Denominator</h3>

<p>A <strong>rational equation</strong> is an equation containing at least one rational expression. To solve it, multiply every term by the <em>least common denominator</em> (LCD), turning the equation into a polynomial equation.</p>

<div class="env-block example">
<strong>Example 1.</strong> Solve \\(\\displaystyle \\frac{2}{x} + \\frac{3}{x+1} = 1\\).
<br><br>
<strong>Solution.</strong> LCD = \\(x(x+1)\\). Multiply both sides:
\\[
2(x+1) + 3x = x(x+1)
\\]
\\[
2x + 2 + 3x = x^2 + x
\\]
\\[
5x + 2 = x^2 + x \\quad \\Rightarrow \\quad x^2 - 4x - 2 = 0
\\]
By the quadratic formula: \\(x = \\frac{4 \\pm \\sqrt{16+8}}{2} = \\frac{4 \\pm \\sqrt{24}}{2} = 2 \\pm \\sqrt{6}\\).
<br>
Check: neither value is 0 or \\(-1\\), so both are valid. \\(x = 2 + \\sqrt{6}\\) or \\(x = 2 - \\sqrt{6}\\).
</div>

<h3>Extraneous Solutions</h3>

<p>When you multiply both sides by an expression containing \\(x\\), you might introduce solutions that make the original denominator zero. These are called <strong>extraneous solutions</strong> and must be rejected.</p>

<div class="env-block definition">
<strong>Critical Rule.</strong> After solving a rational equation, always check each solution in the <em>original</em> equation. Reject any value that makes a denominator zero.
</div>

<div class="env-block example">
<strong>Example 2.</strong> Solve \\(\\displaystyle \\frac{x}{x-2} - \\frac{2}{x-2} = 1\\).
<br><br>
<strong>Solution.</strong> LCD = \\(x - 2\\). Multiply:
\\[
x - 2 = x - 2
\\]
This is an identity, true for all \\(x\\). But \\(x = 2\\) makes the original denominators zero, so we exclude it.
The solution is all real numbers except \\(x = 2\\).
</div>

<div class="env-block example">
<strong>Example 3.</strong> Solve \\(\\displaystyle \\frac{x}{x-3} = \\frac{3}{x-3} + 2\\).
<br><br>
<strong>Solution.</strong> LCD = \\(x - 3\\). Multiply:
\\[
x = 3 + 2(x-3) = 3 + 2x - 6 = 2x - 3
\\]
\\[
x = 2x - 3 \\quad \\Rightarrow \\quad x = 3.
\\]
<strong>Check:</strong> \\(x = 3\\) makes the original denominators zero. This is <strong>extraneous</strong>. The equation has <strong>no solution</strong>.
</div>

<h3>Cross-Multiplication</h3>

<p>When a rational equation has the form \\(\\frac{A}{B} = \\frac{C}{D}\\), you can cross-multiply: \\(AD = BC\\).</p>

<div class="env-block example">
<strong>Example 4.</strong> Solve \\(\\displaystyle \\frac{x+1}{x-1} = \\frac{x+3}{x+2}\\).
<br><br>
<strong>Solution.</strong> Cross-multiply:
\\[
(x+1)(x+2) = (x+3)(x-1)
\\]
\\[
x^2 + 3x + 2 = x^2 + 2x - 3
\\]
\\[
x = -5.
\\]
Check: \\(x = -5\\) does not make any denominator zero. Valid solution.
</div>

<div class="viz-placeholder" data-viz="viz-extraneous-check"></div>

<div class="env-block intuition">
<strong>Looking Ahead.</strong> You now have a complete toolkit for rational functions: simplifying, finding asymptotes, graphing, and solving equations. In Chapter 9, we move to a fundamentally different type of function: <strong>exponential functions</strong>, where the variable appears in the exponent rather than the base.
</div>
`,
      visualizations: [
        {
          id: 'viz-extraneous-check',
          title: 'Checking for Extraneous Solutions',
          description: 'See how candidate solutions are tested against the original equation. An extraneous solution makes a denominator zero.',
          setup(body, controls) {
            const viz = new VizEngine(body, { scale: 35 });
            const ctx = viz.ctx;

            // Equation: x/(x-a) = a/(x-a) + k
            // After clearing: x = a + k(x-a) => x = a + kx - ka => x(1-k) = a(1-k)
            // If k != 1: x = a (extraneous!)  If k = 1: 0=0 (all x except a)
            let a = 3, k = 1;
            VizEngine.createSlider(controls, 'a', 1, 5, a, 1, v => { a = v; });
            VizEngine.createSlider(controls, 'k', 0, 3, k, 0.5, v => { k = v; });

            function draw() {
              viz.clear();
              const W = viz.width, H = viz.height;

              ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
              ctx.textAlign = 'center'; ctx.textBaseline = 'top';
              ctx.fillText('Equation: x/(x - ' + a + ') = ' + a + '/(x - ' + a + ') + ' + k, W / 2, 15);

              // Solve
              ctx.font = '13px -apple-system,sans-serif';
              ctx.fillStyle = viz.colors.blue;
              ctx.fillText('Step 1: Multiply both sides by (x - ' + a + ')', W / 2, 45);
              ctx.fillText('x = ' + a + ' + ' + k + '(x - ' + a + ')', W / 2, 65);

              let candidate, extraneous;
              if (Math.abs(k - 1) < 0.01) {
                ctx.fillText('x = ' + a + ' + x - ' + a + '  =>  0 = 0  (identity)', W / 2, 85);
                candidate = 'all x';
                extraneous = false;
                ctx.fillStyle = viz.colors.green; ctx.font = 'bold 14px -apple-system,sans-serif';
                ctx.fillText('Solution: all real x except x = ' + a, W / 2, 115);
              } else {
                const rhs = a + k * (-a);
                const lhsCoeff = 1 - k;
                const sol = (lhsCoeff !== 0) ? rhs / lhsCoeff : NaN;

                ctx.fillText('x(1 - ' + k + ') = ' + a + '(1 - ' + k + ')', W / 2, 85);
                if (isFinite(sol)) {
                  ctx.fillText('x = ' + sol.toFixed(2), W / 2, 105);
                  candidate = sol;
                  extraneous = Math.abs(sol - a) < 0.01;
                } else {
                  ctx.fillText('No solution (contradiction)', W / 2, 105);
                  candidate = null;
                  extraneous = false;
                }

                ctx.font = 'bold 14px -apple-system,sans-serif';
                if (candidate !== null) {
                  ctx.fillStyle = viz.colors.orange;
                  ctx.fillText('Step 2: Check x = ' + sol.toFixed(2) + ' in original', W / 2, 135);
                  if (extraneous) {
                    ctx.fillStyle = viz.colors.red;
                    ctx.fillText('x = ' + a + ' makes denominator (x - ' + a + ') = 0', W / 2, 160);
                    ctx.fillText('EXTRANEOUS! No valid solution.', W / 2, 185);
                  } else {
                    ctx.fillStyle = viz.colors.green;
                    ctx.fillText('Denominator = ' + (sol - a).toFixed(2) + ' \u2260 0. VALID!', W / 2, 160);
                    ctx.fillText('Solution: x = ' + sol.toFixed(2), W / 2, 185);
                  }
                }
              }

              // Visual: graph both sides
              const gY0 = H * 0.62, gH2 = H * 0.32, gW2 = W - 60, gL2 = 30;
              ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
              ctx.beginPath(); ctx.moveTo(gL2, gY0); ctx.lineTo(gL2 + gW2, gY0); ctx.stroke();

              const xRange = 10;
              function gsx(x) { return gL2 + ((x + xRange / 2) / xRange) * gW2; }
              function gsy(y) { return gY0 - y * (gH2 / 6); }

              // LHS: x/(x-a)
              ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
              ctx.beginPath(); let started = false;
              for (let i = 0; i <= 400; i++) {
                const x = -xRange / 2 + xRange * i / 400;
                if (Math.abs(x - a) < 0.08) { started = false; continue; }
                const y = x / (x - a);
                if (!isFinite(y) || Math.abs(y) > 6) { started = false; continue; }
                if (!started) { ctx.moveTo(gsx(x), gsy(y)); started = true; } else ctx.lineTo(gsx(x), gsy(y));
              }
              ctx.stroke();

              // RHS: a/(x-a) + k
              ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
              ctx.beginPath(); started = false;
              for (let i = 0; i <= 400; i++) {
                const x = -xRange / 2 + xRange * i / 400;
                if (Math.abs(x - a) < 0.08) { started = false; continue; }
                const y = a / (x - a) + k;
                if (!isFinite(y) || Math.abs(y) > 6) { started = false; continue; }
                if (!started) { ctx.moveTo(gsx(x), gsy(y)); started = true; } else ctx.lineTo(gsx(x), gsy(y));
              }
              ctx.stroke();

              ctx.fillStyle = viz.colors.blue; ctx.font = '11px -apple-system,sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText('LHS (blue)', gL2 + 5, gY0 + gH2 / 2 + 10);
              ctx.fillStyle = viz.colors.orange;
              ctx.fillText('RHS (orange)', gL2 + 85, gY0 + gH2 / 2 + 10);
            }

            viz.animate(draw);
            return viz;
          }
        }
      ],
      exercises: [
        {
          question: 'Solve \\(\\displaystyle \\frac{5}{x+1} = \\frac{3}{x-1}\\).',
          hint: 'Cross-multiply: \\(5(x-1) = 3(x+1)\\).',
          solution: 'Cross-multiply: \\(5x - 5 = 3x + 3\\), so \\(2x = 8\\) and \\(x = 4\\). Check: \\(x = 4\\) does not make any denominator zero. Valid solution.'
        },
        {
          question: 'Solve \\(\\displaystyle \\frac{x+2}{x-3} + 1 = \\frac{5}{x-3}\\). Check for extraneous solutions.',
          hint: 'Multiply both sides by \\(x - 3\\) and solve the resulting equation.',
          solution: 'Multiply by \\(x-3\\): \\((x+2) + (x-3) = 5\\), so \\(2x - 1 = 5\\) and \\(x = 3\\). Check: \\(x = 3\\) makes the denominator zero. This is extraneous. <strong>No solution.</strong>'
        },
        {
          question: 'Solve \\(\\displaystyle \\frac{2}{x} - \\frac{1}{x+3} = \\frac{1}{x(x+3)}\\).',
          hint: 'LCD = \\(x(x+3)\\). Multiply each term by the LCD.',
          solution: 'Multiply by \\(x(x+3)\\): \\(2(x+3) - 1 \\cdot x = 1\\). So \\(2x + 6 - x = 1\\), giving \\(x = -5\\). Check: \\(x = -5 \\neq 0\\) and \\(x = -5 \\neq -3\\). Valid solution.'
        }
      ]
    }
  ]
});
