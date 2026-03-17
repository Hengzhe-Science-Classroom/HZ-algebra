// === Chapter 7: Polynomial Functions ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch07',
    number: 7,
    title: 'Polynomial Functions',
    subtitle: 'Degree, end behavior, zeros, factoring, division, and graphing polynomials',
    sections: [
        // ===================== Section 1: Polynomial Basics =====================
        {
            id: 'ch07-sec01',
            title: 'Polynomial Basics',
            content: `<h2>Polynomial Basics</h2>

<div class="env-block intuition">
<div class="env-title">Beyond Quadratics</div>
<div class="env-body"><p>Quadratics are degree-2 polynomials. Now we study polynomials of any degree. Higher-degree polynomials can model more complex behavior: multiple turning points, multiple roots, and richer end behavior. They appear everywhere, from physics (potential energy surfaces) to computer graphics (Bezier curves).</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition (Polynomial Function)</div>
<div class="env-body"><p>A <strong>polynomial function</strong> of degree \\(n\\) is
\\[p(x) = a_n x^n + a_{n-1} x^{n-1} + \\cdots + a_1 x + a_0\\]
where \\(a_n \\neq 0\\) and \\(n\\) is a non-negative integer. The number \\(a_n\\) is the <strong>leading coefficient</strong> and \\(n\\) is the <strong>degree</strong>.</p></div>
</div>

<h3>Terminology</h3>
<ul>
<li><strong>Monomial:</strong> a single term like \\(3x^4\\)</li>
<li><strong>Binomial:</strong> two terms like \\(x^2 - 1\\)</li>
<li><strong>Trinomial:</strong> three terms like \\(x^2 + 5x + 6\\)</li>
<li><strong>Leading term:</strong> \\(a_n x^n\\), the term that dominates for large \\(|x|\\)</li>
</ul>

<h3>End Behavior</h3>
<p>For large \\(|x|\\), the polynomial behaves like its leading term \\(a_n x^n\\). The end behavior depends on two things: the <strong>degree</strong> \\(n\\) (even or odd) and the <strong>sign of \\(a_n\\)</strong>.</p>

<table style="margin:1em auto;border-collapse:collapse;color:var(--text-primary);">
<tr><th style="border:1px solid #444;padding:6px 12px;">Degree</th><th style="border:1px solid #444;padding:6px 12px;">\\(a_n\\)</th><th style="border:1px solid #444;padding:6px 12px;">Left end</th><th style="border:1px solid #444;padding:6px 12px;">Right end</th></tr>
<tr><td style="border:1px solid #444;padding:6px 12px;">Even</td><td style="border:1px solid #444;padding:6px 12px;">\\(+\\)</td><td style="border:1px solid #444;padding:6px 12px;">\\(+\\infty\\)</td><td style="border:1px solid #444;padding:6px 12px;">\\(+\\infty\\)</td></tr>
<tr><td style="border:1px solid #444;padding:6px 12px;">Even</td><td style="border:1px solid #444;padding:6px 12px;">\\(-\\)</td><td style="border:1px solid #444;padding:6px 12px;">\\(-\\infty\\)</td><td style="border:1px solid #444;padding:6px 12px;">\\(-\\infty\\)</td></tr>
<tr><td style="border:1px solid #444;padding:6px 12px;">Odd</td><td style="border:1px solid #444;padding:6px 12px;">\\(+\\)</td><td style="border:1px solid #444;padding:6px 12px;">\\(-\\infty\\)</td><td style="border:1px solid #444;padding:6px 12px;">\\(+\\infty\\)</td></tr>
<tr><td style="border:1px solid #444;padding:6px 12px;">Odd</td><td style="border:1px solid #444;padding:6px 12px;">\\(-\\)</td><td style="border:1px solid #444;padding:6px 12px;">\\(+\\infty\\)</td><td style="border:1px solid #444;padding:6px 12px;">\\(-\\infty\\)</td></tr>
</table>

<div class="env-block theorem">
<div class="env-title">Turning Points Bound</div>
<div class="env-body"><p>A polynomial of degree \\(n\\) has at most \\(n - 1\\) turning points (local maxima or minima).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-poly-degree"></div>`,

            visualizations: [
                {
                    id: 'viz-poly-degree',
                    title: 'Polynomial End Behavior',
                    description: 'Adjust the degree and leading coefficient. End behavior arrows show which direction each side goes.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 25});
                        var degree = 3, leadCoeff = 0.3;

                        function drawCurve(eng, f, xMin, xMax, color, lw) {
                            var ctx = eng.ctx; ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                            ctx.beginPath(); var started = false;
                            for (var i = 0; i <= 400; i++) {
                                var x = xMin + (xMax - xMin) * i / 400;
                                var y = f(x); if (!isFinite(y)) { started = false; continue; }
                                var sy = eng.toScreen(x, y);
                                if (sy[1] < -50 || sy[1] > eng.height + 50) { started = false; continue; }
                                if (!started) { ctx.moveTo(sy[0], sy[1]); started = true; }
                                else ctx.lineTo(sy[0], sy[1]);
                            }
                            ctx.stroke();
                        }

                        VizEngine.createSlider(controls, 'Degree', 1, 7, degree, 1, function(v) { degree = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'Lead coeff', -1, 1, leadCoeff, 0.05, function(v) { leadCoeff = v; draw(); });

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            if (Math.abs(leadCoeff) < 0.001) {
                                viz.screenText('Lead coefficient cannot be zero', viz.width / 2, viz.height / 2, viz.colors.red, 14);
                                return;
                            }
                            var f = function(x) { return leadCoeff * Math.pow(x, degree); };
                            drawCurve(viz, f, -8, 8, viz.colors.blue, 2.5);
                            // End behavior text
                            var leftEnd, rightEnd;
                            if (degree % 2 === 0) {
                                leftEnd = leadCoeff > 0 ? '+\u221E' : '-\u221E';
                                rightEnd = leadCoeff > 0 ? '+\u221E' : '-\u221E';
                            } else {
                                leftEnd = leadCoeff > 0 ? '-\u221E' : '+\u221E';
                                rightEnd = leadCoeff > 0 ? '+\u221E' : '-\u221E';
                            }
                            var ctx = viz.ctx;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.orange; ctx.textAlign = 'left';
                            ctx.fillText('x \u2192 -\u221E: y \u2192 ' + leftEnd, 10, 20);
                            ctx.textAlign = 'right';
                            ctx.fillText('x \u2192 +\u221E: y \u2192 ' + rightEnd, viz.width - 10, 20);
                            ctx.fillStyle = viz.colors.white; ctx.textAlign = 'center';
                            ctx.fillText('p(x) = ' + leadCoeff.toFixed(2) + 'x^' + degree + '   (degree ' + degree + ', ' + (degree % 2 === 0 ? 'even' : 'odd') + ')', viz.width / 2, viz.height - 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'State the degree, leading coefficient, and end behavior of \\(p(x) = -2x^5 + 3x^3 - x + 7\\).',
                    hint: 'The leading term is \\(-2x^5\\). Odd degree with negative leading coefficient.',
                    solution: 'Degree 5, leading coefficient \\(-2\\). Since degree is odd and \\(a_n &lt; 0\\): as \\(x \\to -\\infty\\), \\(p(x) \\to +\\infty\\); as \\(x \\to +\\infty\\), \\(p(x) \\to -\\infty\\).'
                },
                {
                    question: 'What is the maximum number of turning points for a degree-6 polynomial?',
                    hint: 'A degree-\\(n\\) polynomial has at most \\(n-1\\) turning points.',
                    solution: 'At most \\(6 - 1 = 5\\) turning points.'
                },
                {
                    question: 'True or false: \\(f(x) = 3x^4 - x^2 + 2\\) has both ends going to \\(+\\infty\\). Explain.',
                    hint: 'Even degree, positive leading coefficient.',
                    solution: 'True. Degree 4 (even) and \\(a_4 = 3 &gt; 0\\), so both ends go to \\(+\\infty\\).'
                }
            ]
        },

        // ===================== Section 2: Zeros & Factoring =====================
        {
            id: 'ch07-sec02',
            title: 'Zeros & Factoring',
            content: `<h2>Zeros & Factoring</h2>

<div class="env-block definition">
<div class="env-title">Definition (Zero / Root)</div>
<div class="env-body"><p>A number \\(r\\) is a <strong>zero</strong> (or root) of \\(p(x)\\) if \\(p(r) = 0\\). Graphically, the zeros are the x-intercepts of the polynomial.</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Factor Theorem</div>
<div class="env-body"><p>\\(r\\) is a zero of \\(p(x)\\) if and only if \\((x - r)\\) is a factor of \\(p(x)\\).
That is: \\(p(r) = 0 \\iff p(x) = (x - r) \\cdot q(x)\\) for some polynomial \\(q(x)\\).</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Rational Root Theorem</div>
<div class="env-body"><p>If \\(p(x) = a_n x^n + \\cdots + a_0\\) has integer coefficients and \\(\\frac{p}{q}\\) (in lowest terms) is a rational root, then:
<ul>
<li>\\(p\\) divides \\(a_0\\) (the constant term)</li>
<li>\\(q\\) divides \\(a_n\\) (the leading coefficient)</li>
</ul>
This gives a finite list of candidates to test.</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Factor \\(p(x) = x^3 - 6x^2 + 11x - 6\\).
Possible rational roots: \\(\\pm 1, \\pm 2, \\pm 3, \\pm 6\\).
Testing: \\(p(1) = 1 - 6 + 11 - 6 = 0\\). So \\((x-1)\\) is a factor.
Dividing: \\(x^3 - 6x^2 + 11x - 6 = (x-1)(x^2 - 5x + 6) = (x-1)(x-2)(x-3)\\).</p></div>
</div>

<div class="env-block theorem">
<div class="env-title">Number of Real Zeros</div>
<div class="env-body"><p>A polynomial of degree \\(n\\) has at most \\(n\\) real zeros (counting multiplicities). It has at least 1 real zero if \\(n\\) is odd.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-poly-roots"></div>`,

            visualizations: [
                {
                    id: 'viz-poly-roots',
                    title: 'Draggable Roots',
                    description: 'Drag up to 4 roots on the x-axis. The polynomial and its expanded coefficients update live.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 20});
                        var numRoots = 3;

                        function drawCurve(eng, f, xMin, xMax, color, lw) {
                            var ctx = eng.ctx; ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                            ctx.beginPath(); var started = false;
                            for (var i = 0; i <= 400; i++) {
                                var x = xMin + (xMax - xMin) * i / 400;
                                var y = f(x); if (!isFinite(y)) { started = false; continue; }
                                var sy = eng.toScreen(x, y);
                                if (sy[1] < -100 || sy[1] > eng.height + 100) { started = false; continue; }
                                if (!started) { ctx.moveTo(sy[0], sy[1]); started = true; }
                                else ctx.lineTo(sy[0], sy[1]);
                            }
                            ctx.stroke();
                        }

                        var rootColors = [viz.colors.orange, viz.colors.green, viz.colors.teal, viz.colors.pink];
                        var drags = [];
                        for (var i = 0; i < 4; i++) {
                            (function(idx) {
                                var startX = -3 + idx * 2;
                                var d = viz.addDraggable('root' + idx, startX, 0, rootColors[idx], 7, function(x) {
                                    drags[idx].x = Math.round(x * 4) / 4; drags[idx].y = 0; draw();
                                });
                                drags.push(d);
                            })(i);
                        }

                        VizEngine.createSlider(controls, '# Roots', 1, 4, numRoots, 1, function(v) { numRoots = Math.round(v); draw(); });

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var roots = [];
                            for (var i = 0; i < numRoots; i++) { roots.push(drags[i].x); drags[i].y = 0; }
                            // Compute polynomial value
                            var scaleFactor = 0.5;
                            var f = function(x) {
                                var val = scaleFactor;
                                for (var j = 0; j < roots.length; j++) val *= (x - roots[j]);
                                return val;
                            };
                            drawCurve(viz, f, -10, 10, viz.colors.blue, 2.5);
                            // Draw only active root draggables
                            for (var i = 0; i < 4; i++) {
                                if (i < numRoots) {
                                    var pt = viz.toScreen(drags[i].x, 0);
                                    var ctx = viz.ctx;
                                    ctx.fillStyle = rootColors[i] + '33';
                                    ctx.beginPath(); ctx.arc(pt[0], pt[1], 11, 0, Math.PI * 2); ctx.fill();
                                    ctx.fillStyle = rootColors[i];
                                    ctx.beginPath(); ctx.arc(pt[0], pt[1], 7, 0, Math.PI * 2); ctx.fill();
                                }
                            }
                            // Label
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.teal; ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            var factorStr = '0.5';
                            for (var i = 0; i < roots.length; i++) {
                                var rv = roots[i].toFixed(1);
                                factorStr += rv >= 0 ? '(x - ' + rv + ')' : '(x + ' + (-rv) + ')';
                            }
                            ctx.fillText('p(x) = ' + factorStr, 10, 20);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('Degree: ' + roots.length + ',  Zeros: ' + roots.map(function(r) { return r.toFixed(1); }).join(', '), 10, 38);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the Rational Root Theorem to list all possible rational roots of \\(p(x) = 2x^3 - x^2 - 7x + 6\\). Then find the actual roots.',
                    hint: 'Possible roots: \\(\\pm\\) (factors of 6) / (factors of 2) = \\(\\pm 1, \\pm 2, \\pm 3, \\pm 6, \\pm 1/2, \\pm 3/2\\).',
                    solution: 'Testing \\(x = 1\\): \\(2 - 1 - 7 + 6 = 0\\). So \\((x-1)\\) is a factor. Dividing: \\(2x^3 - x^2 - 7x + 6 = (x-1)(2x^2 + x - 6) = (x-1)(2x-3)(x+2)\\). Roots: \\(x = 1, \\frac{3}{2}, -2\\).'
                },
                {
                    question: 'If \\(p(x) = x^4 + x^3 - 3x^2 - x + 2\\) and \\(p(1) = 0\\), factor out \\((x-1)\\) and find all zeros.',
                    hint: 'After dividing by \\((x-1)\\), try to factor the resulting cubic by testing more rational roots.',
                    solution: '\\(p(x) = (x-1)(x^3 + 2x^2 - x - 2)\\). Factor the cubic: \\(x^3 + 2x^2 - x - 2 = (x-1)(x^2 + 3x + 2) = (x-1)(x+1)(x+2)\\). So \\(p(x) = (x-1)^2(x+1)(x+2)\\). Zeros: \\(x = 1\\) (multiplicity 2), \\(x = -1\\), \\(x = -2\\).'
                },
                {
                    question: 'True or false: a degree-5 polynomial with real coefficients must have at least one real zero.',
                    hint: 'Odd-degree polynomials have opposite end behavior on left and right. Apply the Intermediate Value Theorem.',
                    solution: 'True. A degree-5 polynomial has opposite end behaviors (one end goes to \\(+\\infty\\), the other to \\(-\\infty\\)). By the Intermediate Value Theorem, it must cross the x-axis at least once.'
                }
            ]
        },

        // ===================== Section 3: Polynomial Division =====================
        {
            id: 'ch07-sec03',
            title: 'Polynomial Division',
            content: `<h2>Polynomial Division</h2>

<div class="env-block definition">
<div class="env-title">Division Algorithm for Polynomials</div>
<div class="env-body"><p>Given polynomials \\(p(x)\\) and \\(d(x)\\) with \\(d(x) \\neq 0\\), there exist unique polynomials \\(q(x)\\) (quotient) and \\(r(x)\\) (remainder) such that:
\\[p(x) = d(x) \\cdot q(x) + r(x)\\]
where \\(\\deg(r) &lt; \\deg(d)\\) or \\(r = 0\\).</p></div>
</div>

<h3>Long Division</h3>
<p>Polynomial long division works exactly like numerical long division:</p>
<ol>
<li>Divide the leading term of the dividend by the leading term of the divisor.</li>
<li>Multiply the entire divisor by this result and subtract from the dividend.</li>
<li>Repeat with the new (reduced) dividend until the degree is less than the divisor.</li>
</ol>

<div class="env-block example">
<div class="env-title">Example (Long Division)</div>
<div class="env-body"><p>Divide \\(x^3 + 2x^2 - 5x + 3\\) by \\(x - 1\\):
\\[x^3 + 2x^2 - 5x + 3 = (x - 1)(x^2 + 3x - 2) + 1\\]
Quotient: \\(x^2 + 3x - 2\\), Remainder: \\(1\\). Check: \\(p(1) = 1 + 2 - 5 + 3 = 1\\), which equals the remainder (Remainder Theorem!).</p></div>
</div>

<h3>Synthetic Division</h3>
<p>When dividing by a linear factor \\((x - c)\\), <strong>synthetic division</strong> is faster. Write down the coefficients, bring down the first, then repeatedly multiply by \\(c\\) and add.</p>

<div class="env-block theorem">
<div class="env-title">Remainder Theorem</div>
<div class="env-body"><p>When \\(p(x)\\) is divided by \\((x - c)\\), the remainder is \\(p(c)\\). This is a quick way to evaluate a polynomial at a point.</p></div>
</div>

<div class="env-block example">
<div class="env-title">Example (Synthetic Division)</div>
<div class="env-body"><p>Divide \\(2x^3 - 3x^2 + 4x - 5\\) by \\((x - 2)\\).
Coefficients: \\([2, -3, 4, -5]\\), divisor root: \\(c = 2\\).
<br>Bring down 2. Multiply \\(2 \\times 2 = 4\\), add to \\(-3\\): get 1. Multiply \\(1 \\times 2 = 2\\), add to 4: get 6. Multiply \\(6 \\times 2 = 12\\), add to \\(-5\\): get 7.
<br>Quotient: \\(2x^2 + x + 6\\), Remainder: \\(7\\). Check: \\(p(2) = 16 - 12 + 8 - 5 = 7\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-synth-div"></div>`,

            visualizations: [
                {
                    id: 'viz-synth-div',
                    title: 'Synthetic Division Step-by-Step',
                    description: 'Enter coefficients and divisor root. Click "Next Step" to walk through the synthetic division algorithm.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 1, originX: 0, originY: 0});
                        var coeffs = [1, -6, 11, -6];
                        var cVal = 2;
                        var step = 0;

                        VizEngine.createSlider(controls, 'c (divide by x - c)', -5, 5, cVal, 1, function(v) {
                            cVal = Math.round(v); step = 0; draw();
                        });

                        var nextBtn = VizEngine.createButton(controls, 'Next Step', function() {
                            if (step <= coeffs.length) { step++; draw(); }
                        });
                        var resetBtn = VizEngine.createButton(controls, 'Reset', function() {
                            step = 0; draw();
                        });
                        var polyBtns = document.createElement('div');
                        polyBtns.style.cssText = 'margin-top:4px;display:flex;gap:4px;flex-wrap:wrap;';
                        var presets = [
                            {label: 'x\u00B3-6x\u00B2+11x-6', c: [1,-6,11,-6]},
                            {label: '2x\u00B3-3x\u00B2+4x-5', c: [2,-3,4,-5]},
                            {label: 'x\u2074-1', c: [1,0,0,0,-1]}
                        ];
                        presets.forEach(function(pr) {
                            var b = document.createElement('button');
                            b.style.cssText = 'padding:2px 8px;border:1px solid #30363d;border-radius:3px;background:#1a1a40;color:#c9d1d9;font-size:0.72rem;cursor:pointer;';
                            b.textContent = pr.label;
                            b.addEventListener('click', function() { coeffs = pr.c.slice(); step = 0; draw(); });
                            polyBtns.appendChild(b);
                        });
                        controls.appendChild(polyBtns);

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var n = coeffs.length;
                            var cellW = Math.min(80, (viz.width - 80) / (n + 1));
                            var startX = 70, startY = 40;
                            // Header: c |  coefficients
                            ctx.fillStyle = viz.colors.orange; ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText(cVal, 30, startY + 20);
                            // Vertical bar
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(55, startY - 5); ctx.lineTo(55, startY + 100); ctx.stroke();

                            // Coefficients row
                            ctx.fillStyle = viz.colors.white; ctx.font = '15px -apple-system,sans-serif';
                            for (var i = 0; i < n; i++) {
                                ctx.fillText(coeffs[i], startX + i * cellW + cellW / 2, startY + 20);
                            }
                            // Compute synthetic division up to current step
                            var carry = []; // values carried down
                            var result = []; // bottom row
                            var mults = []; // multiply row
                            result.push(coeffs[0]);
                            for (var i = 1; i < n; i++) {
                                if (i <= step) {
                                    var m = result[i - 1] * cVal;
                                    mults.push(m);
                                    result.push(coeffs[i] + m);
                                }
                            }

                            // Horizontal line
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(55, startY + 65); ctx.lineTo(startX + n * cellW, startY + 65); ctx.stroke();

                            // Multiply row (middle)
                            ctx.fillStyle = viz.colors.teal; ctx.font = '14px -apple-system,sans-serif';
                            for (var i = 0; i < mults.length; i++) {
                                ctx.fillText(mults[i], startX + (i + 1) * cellW + cellW / 2, startY + 50);
                            }

                            // Result row (bottom)
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            for (var i = 0; i < result.length; i++) {
                                ctx.fillStyle = (i === result.length - 1 && result.length === n) ? viz.colors.yellow : viz.colors.green;
                                ctx.fillText(result[i], startX + i * cellW + cellW / 2, startY + 85);
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            if (result.length === n) {
                                var qStr = 'Quotient: ';
                                for (var i = 0; i < n - 1; i++) {
                                    var deg = n - 2 - i;
                                    var coef = result[i];
                                    if (i > 0 && coef >= 0) qStr += ' + ';
                                    else if (i > 0 && coef < 0) qStr += ' - ';
                                    var absC = i > 0 ? Math.abs(coef) : coef;
                                    if (deg === 0) qStr += absC;
                                    else if (deg === 1) qStr += (Math.abs(absC) === 1 ? (absC < 0 ? '-' : '') : absC) + 'x';
                                    else qStr += (Math.abs(absC) === 1 ? (absC < 0 ? '-' : '') : absC) + 'x^' + deg;
                                }
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText(qStr, 10, startY + 120);
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.fillText('Remainder: ' + result[n - 1], 10, startY + 140);
                            }

                            // Step indicator
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Step ' + step + ' / ' + (n - 1), 10, viz.height - 15);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use synthetic division to divide \\(x^3 + 4x^2 - x - 4\\) by \\((x + 4)\\). State the quotient and remainder.',
                    hint: 'For \\((x + 4) = (x - (-4))\\), use \\(c = -4\\). Coefficients: \\([1, 4, -1, -4]\\).',
                    solution: 'Synthetic division with \\(c = -4\\): bring down 1; \\(1 \\times (-4) = -4\\), add to 4: 0; \\(0 \\times (-4) = 0\\), add to \\(-1\\): \\(-1\\); \\((-1) \\times (-4) = 4\\), add to \\(-4\\): 0. Quotient: \\(x^2 - 1\\), Remainder: 0. So \\((x+4)\\) is a factor.'
                },
                {
                    question: 'Find the remainder when \\(p(x) = 3x^4 - 2x^2 + x - 7\\) is divided by \\((x - 1)\\), without performing division.',
                    hint: 'Use the Remainder Theorem: the remainder equals \\(p(1)\\).',
                    solution: '\\(p(1) = 3 - 2 + 1 - 7 = -5\\). The remainder is \\(-5\\).'
                },
                {
                    question: 'Divide \\(2x^3 + 5x^2 - x - 6\\) by \\((x + 2)\\) using synthetic division. Then factor the quotient completely.',
                    hint: 'Use \\(c = -2\\). After finding the quotient (a quadratic), factor it.',
                    solution: 'Synthetic division: \\(c = -2\\), coeffs \\([2, 5, -1, -6]\\). Results: \\(2, 1, -3, 0\\). Quotient: \\(2x^2 + x - 3 = (2x + 3)(x - 1)\\). So \\(2x^3 + 5x^2 - x - 6 = (x+2)(2x+3)(x-1)\\).'
                }
            ]
        },

        // ===================== Section 4: Graphing Polynomials =====================
        {
            id: 'ch07-sec04',
            title: 'Graphing Polynomials',
            content: `<h2>Graphing Polynomials</h2>

<div class="env-block intuition">
<div class="env-title">A Sketch Strategy</div>
<div class="env-body"><p>To sketch a polynomial, combine everything you know: end behavior (from degree and leading coefficient), zeros (from factoring or the rational root theorem), and the behavior at each zero (from multiplicity). These three ingredients are enough to draw a good approximation of any polynomial.</p></div>
</div>

<h3>Multiplicity of Zeros</h3>
<p>If \\((x - r)^m\\) is a factor of \\(p(x)\\) but \\((x - r)^{m+1}\\) is not, then \\(r\\) has <strong>multiplicity</strong> \\(m\\).</p>
<ul>
<li><strong>Odd multiplicity</strong> (1, 3, 5, ...): the graph <strong>crosses</strong> the x-axis at \\(r\\).</li>
<li><strong>Even multiplicity</strong> (2, 4, 6, ...): the graph <strong>touches</strong> the x-axis at \\(r\\) and bounces back.</li>
<li>Higher multiplicity means the curve flattens more near \\(r\\).</li>
</ul>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Consider \\(p(x) = (x + 2)(x - 1)^2(x - 3)\\).
<ul>
<li>Degree 4, leading coefficient 1 (positive, even), so both ends go to \\(+\\infty\\).</li>
<li>Zeros: \\(x = -2\\) (mult. 1, crosses), \\(x = 1\\) (mult. 2, bounces), \\(x = 3\\) (mult. 1, crosses).</li>
</ul>
Combining these clues, you can sketch the graph without a calculator.</p></div>
</div>

<h3>Turning Points</h3>
<p>A polynomial of degree \\(n\\) has at most \\(n - 1\\) turning points. Between two consecutive zeros of \\(p(x)\\) there is at least one turning point of \\(p(x)\\).</p>

<div class="env-block warning">
<div class="env-title">Watch Out</div>
<div class="env-body"><p>The number of turning points can be <em>less</em> than \\(n - 1\\). For example, \\(x^5\\) has degree 5 but only 0 turning points. The bound \\(n - 1\\) is a maximum, not an exact count.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-poly-graph"></div>`,

            visualizations: [
                {
                    id: 'viz-poly-graph',
                    title: 'Polynomial Grapher with Multiplicities',
                    description: 'Set up to 3 roots and their multiplicities. The polynomial is graphed with crossing/bouncing behavior shown.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 20});
                        var roots = [{x: -2, m: 1}, {x: 1, m: 2}, {x: 3, m: 1}];
                        var numRoots = 3;

                        function drawCurve(eng, f, xMin, xMax, color, lw) {
                            var ctx = eng.ctx; ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                            ctx.beginPath(); var started = false;
                            for (var i = 0; i <= 500; i++) {
                                var x = xMin + (xMax - xMin) * i / 500;
                                var y = f(x); if (!isFinite(y)) { started = false; continue; }
                                var sy = eng.toScreen(x, y);
                                if (sy[1] < -80 || sy[1] > eng.height + 80) { started = false; continue; }
                                if (!started) { ctx.moveTo(sy[0], sy[1]); started = true; }
                                else ctx.lineTo(sy[0], sy[1]);
                            }
                            ctx.stroke();
                        }

                        VizEngine.createSlider(controls, '# Roots', 1, 3, numRoots, 1, function(v) { numRoots = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'Root 1', -5, 5, roots[0].x, 0.5, function(v) { roots[0].x = v; draw(); });
                        VizEngine.createSlider(controls, 'Mult 1', 1, 3, roots[0].m, 1, function(v) { roots[0].m = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'Root 2', -5, 5, roots[1].x, 0.5, function(v) { roots[1].x = v; draw(); });
                        VizEngine.createSlider(controls, 'Mult 2', 1, 3, roots[1].m, 1, function(v) { roots[1].m = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'Root 3', -5, 5, roots[2].x, 0.5, function(v) { roots[2].x = v; draw(); });
                        VizEngine.createSlider(controls, 'Mult 3', 1, 3, roots[2].m, 1, function(v) { roots[2].m = Math.round(v); draw(); });

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var activeRoots = roots.slice(0, numRoots);
                            var totalDeg = 0;
                            for (var i = 0; i < activeRoots.length; i++) totalDeg += activeRoots[i].m;

                            // Scale factor to keep the curve visible
                            var sf = 0.3;
                            if (totalDeg >= 5) sf = 0.1;
                            if (totalDeg >= 7) sf = 0.03;

                            var f = function(x) {
                                var val = sf;
                                for (var j = 0; j < activeRoots.length; j++) {
                                    val *= Math.pow(x - activeRoots[j].x, activeRoots[j].m);
                                }
                                return val;
                            };
                            drawCurve(viz, f, -9, 9, viz.colors.blue, 2.5);

                            // Mark roots with multiplicity info
                            var rColors = [viz.colors.orange, viz.colors.green, viz.colors.pink];
                            var ctx = viz.ctx;
                            for (var i = 0; i < activeRoots.length; i++) {
                                var r = activeRoots[i];
                                var label = 'r=' + r.x.toFixed(1) + ' (m=' + r.m + ')';
                                viz.drawPoint(r.x, 0, rColors[i], label, 6);
                                // Show cross vs bounce
                                var behavior = r.m % 2 === 0 ? 'bounce' : 'cross';
                                var pt = viz.toScreen(r.x, 0);
                                ctx.fillStyle = rColors[i]; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(behavior, pt[0], pt[1] + 22);
                            }
                            // Info
                            ctx.fillStyle = viz.colors.white; ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('Degree: ' + totalDeg + '  |  Max turning points: ' + (totalDeg - 1), 10, 20);
                            // End behavior
                            var evenDeg = (totalDeg % 2 === 0);
                            var leftEnd = evenDeg ? '+\u221E' : '-\u221E';
                            var rightEnd = '+\u221E';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('End: left \u2192 ' + leftEnd + ', right \u2192 ' + rightEnd, 10, 36);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Sketch the key features of \\(p(x) = -(x+1)^2(x-2)(x-4)\\). State the end behavior, zeros with multiplicities, and whether the graph crosses or bounces at each zero.',
                    hint: 'Degree 4, negative leading coefficient. List each factor and its multiplicity.',
                    solution: 'Degree 4, negative leading coefficient, so both ends go to \\(-\\infty\\). Zeros: \\(x = -1\\) (mult. 2, bounces), \\(x = 2\\) (mult. 1, crosses), \\(x = 4\\) (mult. 1, crosses).'
                },
                {
                    question: 'A polynomial has zeros at \\(x = 0\\) (mult. 3), \\(x = 2\\) (mult. 1), and \\(x = -3\\) (mult. 2). What is the minimum degree? How many turning points can it have at most?',
                    hint: 'Add the multiplicities for the minimum degree.',
                    solution: 'Minimum degree: \\(3 + 1 + 2 = 6\\). At most \\(6 - 1 = 5\\) turning points.'
                },
                {
                    question: 'Explain why \\(p(x) = x^4 + 1\\) has no real zeros, even though it is degree 4.',
                    hint: 'Consider whether \\(x^4 + 1\\) can ever equal zero for real \\(x\\).',
                    solution: 'For all real \\(x\\), \\(x^4 \\geq 0\\), so \\(x^4 + 1 \\geq 1 &gt; 0\\). The polynomial is always positive and never touches the x-axis. (Its zeros are complex.)'
                }
            ]
        }
    ]
});
