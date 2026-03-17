// === Chapter 6: Quadratic Functions ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch06',
    number: 6,
    title: 'Quadratic Functions',
    subtitle: 'Parabolas, vertex form, the quadratic formula, factoring, and real-world applications',
    sections: [
        // ===================== Section 1: The Parabola =====================
        {
            id: 'ch06-sec01',
            title: 'The Parabola',
            content: `<h2>The Parabola</h2>

<div class="env-block intuition">
<div class="env-title">Why Quadratics?</div>
<div class="env-body"><p>Quadratic functions are the simplest functions that curve. Every time you throw a ball, calculate the area of a changing rectangle, or study how revenue depends on price, a quadratic is lurking. Mastering quadratics gives you the tools to handle a huge class of real-world problems.</p></div>
</div>

<div class="env-block definition">
<div class="env-title">Definition (Quadratic Function)</div>
<div class="env-body"><p>A <strong>quadratic function</strong> is any function that can be written in <strong>standard form</strong>:
\\[f(x) = ax^2 + bx + c\\]
where \\(a, b, c\\) are real numbers and \\(a \\neq 0\\). Its graph is called a <strong>parabola</strong>.</p></div>
</div>

<h3>Key Features of a Parabola</h3>
<ul>
<li><strong>Opens upward</strong> when \\(a &gt; 0\\); <strong>opens downward</strong> when \\(a &lt; 0\\).</li>
<li>The <strong>vertex</strong> is the highest or lowest point. Its \\(x\\)-coordinate is \\(x_v = -\\frac{b}{2a}\\), and \\(y_v = f(x_v)\\).</li>
<li>The <strong>axis of symmetry</strong> is the vertical line \\(x = -\\frac{b}{2a}\\).</li>
<li>The <strong>y-intercept</strong> is \\((0, c)\\).</li>
</ul>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>For \\(f(x) = 2x^2 - 4x + 1\\), we have \\(a = 2\\), \\(b = -4\\), \\(c = 1\\).
The vertex is at \\(x_v = -\\frac{-4}{2 \\cdot 2} = 1\\) and \\(y_v = 2(1)^2 - 4(1) + 1 = -1\\).
So the vertex is \\((1, -1)\\) and the axis of symmetry is \\(x = 1\\).</p></div>
</div>

<div class="env-block warning">
<div class="env-title">Common Mistake</div>
<div class="env-body"><p>The vertex formula gives \\(x_v = -b/(2a)\\), not \\(b/(2a)\\). Forgetting the negative sign is one of the most frequent errors.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-parabola-explore"></div>`,

            visualizations: [
                {
                    id: 'viz-parabola-explore',
                    title: 'Interactive Parabola: \\(y = ax^2 + bx + c\\)',
                    description: 'Drag the sliders to change a, b, and c. Watch the vertex, axis of symmetry, and shape update in real time.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 30});
                        var a = 1, b = 0, c = 0;

                        function drawCurve(eng, f, xMin, xMax, color, lw) {
                            var ctx = eng.ctx; ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                            ctx.beginPath(); var started = false;
                            for (var i = 0; i <= 300; i++) {
                                var x = xMin + (xMax - xMin) * i / 300;
                                var y = f(x);
                                if (!isFinite(y)) { started = false; continue; }
                                var pt = eng.toScreen(x, y);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                        }

                        VizEngine.createSlider(controls, 'a', -3, 3, a, 0.1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -6, 6, b, 0.1, function(v) { b = v; draw(); });
                        VizEngine.createSlider(controls, 'c', -5, 5, c, 0.1, function(v) { c = v; draw(); });

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            if (Math.abs(a) < 0.01) {
                                viz.screenText('a must be nonzero for a quadratic', viz.width / 2, viz.height / 2, viz.colors.red, 14);
                                return;
                            }
                            var f = function(x) { return a * x * x + b * x + c; };
                            drawCurve(viz, f, -10, 10, viz.colors.blue, 2.5);
                            var xv = -b / (2 * a), yv = f(xv);
                            viz.drawPoint(xv, yv, viz.colors.orange, 'V(' + xv.toFixed(1) + ', ' + yv.toFixed(1) + ')', 6);
                            viz.drawSegment(xv, -10, xv, 10, viz.colors.purple + '66', 1, true);
                            viz.drawPoint(0, c, viz.colors.green, '(0,' + c.toFixed(1) + ')', 4);
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('y = ' + a.toFixed(1) + 'x\u00B2 + (' + b.toFixed(1) + ')x + (' + c.toFixed(1) + ')', viz.width / 2, viz.height - 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the vertex and axis of symmetry of \\(f(x) = 3x^2 + 12x + 7\\).',
                    hint: 'Use \\(x_v = -b/(2a)\\) with \\(a=3\\), \\(b=12\\).',
                    solution: '\\(x_v = -12/(2 \\cdot 3) = -2\\). Then \\(y_v = 3(-2)^2 + 12(-2) + 7 = 12 - 24 + 7 = -5\\). Vertex: \\((-2, -5)\\). Axis of symmetry: \\(x = -2\\).'
                },
                {
                    question: 'Does the parabola \\(y = -2x^2 + 5x - 1\\) open upward or downward? What is the y-intercept?',
                    hint: 'Check the sign of \\(a\\). The y-intercept is \\(c\\).',
                    solution: 'Since \\(a = -2 &lt; 0\\), the parabola opens <strong>downward</strong>. The y-intercept is \\((0, -1)\\).'
                },
                {
                    question: 'A parabola has vertex \\((3, 4)\\) and passes through \\((5, 0)\\). Find \\(a\\) in \\(f(x) = a(x-3)^2 + 4\\).',
                    hint: 'Substitute \\(x = 5\\), \\(f(5) = 0\\) and solve for \\(a\\).',
                    solution: '\\(0 = a(5-3)^2 + 4 = 4a + 4\\), so \\(a = -1\\). The function is \\(f(x) = -(x-3)^2 + 4\\).'
                }
            ]
        },

        // ===================== Section 2: Vertex Form =====================
        {
            id: 'ch06-sec02',
            title: 'Vertex Form',
            content: `<h2>Vertex Form</h2>

<div class="env-block definition">
<div class="env-title">Definition (Vertex Form)</div>
<div class="env-body"><p>A quadratic function in <strong>vertex form</strong> is
\\[f(x) = a(x - h)^2 + k\\]
where \\((h, k)\\) is the vertex and \\(a\\) controls the width and direction of the parabola.</p></div>
</div>

<h3>Converting Standard Form to Vertex Form</h3>
<p>The technique is called <strong>completing the square</strong>. Starting from \\(ax^2 + bx + c\\):</p>
<ol>
<li>Factor \\(a\\) from the first two terms: \\(a\\bigl(x^2 + \\frac{b}{a}x\\bigr) + c\\).</li>
<li>Take half the coefficient of \\(x\\) inside the parentheses, square it: \\(\\left(\\frac{b}{2a}\\right)^2\\).</li>
<li>Add and subtract that value inside the parentheses:
\\[a\\left(x^2 + \\frac{b}{a}x + \\frac{b^2}{4a^2} - \\frac{b^2}{4a^2}\\right) + c = a\\left(x + \\frac{b}{2a}\\right)^2 + c - \\frac{b^2}{4a}\\]</li>
</ol>
<p>So \\(h = -\\frac{b}{2a}\\) and \\(k = c - \\frac{b^2}{4a}\\), confirming the vertex formula.</p>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Convert \\(f(x) = 2x^2 - 8x + 5\\) to vertex form.</p>
<p>\\(f(x) = 2(x^2 - 4x) + 5 = 2(x^2 - 4x + 4 - 4) + 5 = 2(x - 2)^2 - 8 + 5 = 2(x - 2)^2 - 3\\).</p>
<p>Vertex form: \\(f(x) = 2(x - 2)^2 - 3\\), vertex at \\((2, -3)\\).</p></div>
</div>

<div class="env-block intuition">
<div class="env-title">Why Vertex Form Matters</div>
<div class="env-body"><p>Vertex form tells you the vertex directly, no calculation needed. It also shows the transformations applied to \\(y = x^2\\): shift right by \\(h\\), up by \\(k\\), and stretch vertically by \\(a\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-vertex-form"></div>`,

            visualizations: [
                {
                    id: 'viz-vertex-form',
                    title: 'Standard Form \u2194 Vertex Form',
                    description: 'Adjust a, h, k to see vertex form. The equivalent standard form coefficients update automatically.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 30});
                        var a = 1, h = 0, k = 0;

                        function drawCurve(eng, f, xMin, xMax, color, lw) {
                            var ctx = eng.ctx; ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                            ctx.beginPath(); var started = false;
                            for (var i = 0; i <= 300; i++) {
                                var x = xMin + (xMax - xMin) * i / 300;
                                var y = f(x); if (!isFinite(y)) { started = false; continue; }
                                var pt = eng.toScreen(x, y);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                        }

                        VizEngine.createSlider(controls, 'a', -3, 3, a, 0.1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'h', -5, 5, h, 0.1, function(v) { h = v; draw(); });
                        VizEngine.createSlider(controls, 'k', -5, 5, k, 0.1, function(v) { k = v; draw(); });

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            if (Math.abs(a) < 0.01) {
                                viz.screenText('a must be nonzero', viz.width / 2, viz.height / 2, viz.colors.red, 14);
                                return;
                            }
                            var f = function(x) { return a * (x - h) * (x - h) + k; };
                            drawCurve(viz, f, -10, 10, viz.colors.blue, 2.5);
                            viz.drawPoint(h, k, viz.colors.orange, 'V(' + h.toFixed(1) + ',' + k.toFixed(1) + ')', 6);
                            viz.drawSegment(h, -10, h, 10, viz.colors.purple + '55', 1, true);
                            // Show standard form coefficients
                            var bCoeff = -2 * a * h, cCoeff = a * h * h + k;
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.teal; ctx.font = '13px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('Vertex: y = ' + a.toFixed(1) + '(x - ' + h.toFixed(1) + ')\u00B2 + ' + k.toFixed(1), 10, 20);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillText('Standard: y = ' + a.toFixed(1) + 'x\u00B2 + (' + bCoeff.toFixed(1) + ')x + (' + cCoeff.toFixed(1) + ')', 10, 38);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Convert \\(f(x) = x^2 + 6x + 2\\) to vertex form by completing the square.',
                    hint: 'Half of 6 is 3; square it to get 9. Add and subtract 9.',
                    solution: '\\(f(x) = (x^2 + 6x + 9) - 9 + 2 = (x + 3)^2 - 7\\). Vertex form: \\(f(x) = (x+3)^2 - 7\\), vertex \\((-3, -7)\\).'
                },
                {
                    question: 'Write the vertex form of \\(g(x) = -3x^2 + 18x - 25\\).',
                    hint: 'Factor \\(-3\\) from the first two terms, then complete the square.',
                    solution: '\\(g(x) = -3(x^2 - 6x) - 25 = -3(x^2 - 6x + 9 - 9) - 25 = -3(x-3)^2 + 27 - 25 = -3(x-3)^2 + 2\\).'
                },
                {
                    question: 'If \\(f(x) = 2(x - 1)^2 + 5\\), find the minimum value of \\(f\\) and the \\(x\\) at which it occurs.',
                    hint: 'In vertex form, the minimum (when \\(a &gt; 0\\)) occurs at the vertex.',
                    solution: 'Since \\(a = 2 &gt; 0\\), the parabola opens upward. The minimum value is \\(k = 5\\), occurring at \\(x = h = 1\\).'
                }
            ]
        },

        // ===================== Section 3: The Quadratic Formula =====================
        {
            id: 'ch06-sec03',
            title: 'The Quadratic Formula',
            content: `<h2>The Quadratic Formula</h2>

<div class="env-block theorem">
<div class="env-title">Theorem (Quadratic Formula)</div>
<div class="env-body"><p>The solutions of \\(ax^2 + bx + c = 0\\) (with \\(a \\neq 0\\)) are
\\[x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\]</p></div>
</div>

<h3>Derivation (via Completing the Square)</h3>
<p>Start with \\(ax^2 + bx + c = 0\\). Divide by \\(a\\):
\\[x^2 + \\frac{b}{a}x = -\\frac{c}{a}\\]
Complete the square on the left:
\\[\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2}{4a^2} - \\frac{c}{a} = \\frac{b^2 - 4ac}{4a^2}\\]
Take square roots:
\\[x + \\frac{b}{2a} = \\pm \\frac{\\sqrt{b^2 - 4ac}}{2a}\\]
Solving for \\(x\\) gives the formula.</p>

<div class="env-block definition">
<div class="env-title">Definition (Discriminant)</div>
<div class="env-body"><p>The expression \\(\\Delta = b^2 - 4ac\\) is called the <strong>discriminant</strong>. It determines the nature of the roots:
<ul>
<li>\\(\\Delta &gt; 0\\): two distinct real roots</li>
<li>\\(\\Delta = 0\\): one repeated real root (the vertex touches the x-axis)</li>
<li>\\(\\Delta &lt; 0\\): no real roots (the parabola does not cross the x-axis)</li>
</ul></p></div>
</div>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Solve \\(2x^2 - 3x - 2 = 0\\).
Here \\(a=2, b=-3, c=-2\\). The discriminant is \\((-3)^2 - 4(2)(-2) = 9 + 16 = 25\\).
\\[x = \\frac{3 \\pm 5}{4}\\]
So \\(x = 2\\) or \\(x = -\\frac{1}{2}\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-discriminant"></div>`,

            visualizations: [
                {
                    id: 'viz-discriminant',
                    title: 'Discriminant and Number of Roots',
                    description: 'Adjust the discriminant by changing b. Watch the roots appear, merge, or vanish.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 30});
                        var a = 1, b = 0, c = -2;

                        function drawCurve(eng, f, xMin, xMax, color, lw) {
                            var ctx = eng.ctx; ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                            ctx.beginPath(); var started = false;
                            for (var i = 0; i <= 300; i++) {
                                var x = xMin + (xMax - xMin) * i / 300;
                                var y = f(x); if (!isFinite(y)) { started = false; continue; }
                                var pt = eng.toScreen(x, y);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                        }

                        VizEngine.createSlider(controls, 'a', -3, 3, a, 0.1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -6, 6, b, 0.1, function(v) { b = v; draw(); });
                        VizEngine.createSlider(controls, 'c', -5, 5, c, 0.1, function(v) { c = v; draw(); });

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            if (Math.abs(a) < 0.01) {
                                viz.screenText('a must be nonzero', viz.width / 2, viz.height / 2, viz.colors.red, 14);
                                return;
                            }
                            var f = function(x) { return a * x * x + b * x + c; };
                            drawCurve(viz, f, -10, 10, viz.colors.blue, 2.5);
                            var disc = b * b - 4 * a * c;
                            var ctx = viz.ctx;
                            ctx.font = '13px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            var discColor;
                            if (disc > 0.01) {
                                discColor = viz.colors.green;
                                var r1 = (-b + Math.sqrt(disc)) / (2 * a);
                                var r2 = (-b - Math.sqrt(disc)) / (2 * a);
                                viz.drawPoint(r1, 0, viz.colors.orange, 'x\u2081=' + r1.toFixed(2), 6);
                                viz.drawPoint(r2, 0, viz.colors.orange, 'x\u2082=' + r2.toFixed(2), 6);
                                ctx.fillStyle = discColor;
                                ctx.fillText('\u0394 = ' + disc.toFixed(1) + ' > 0 : Two real roots', 10, 20);
                            } else if (Math.abs(disc) <= 0.01) {
                                discColor = viz.colors.yellow;
                                var r = -b / (2 * a);
                                viz.drawPoint(r, 0, viz.colors.orange, 'x=' + r.toFixed(2), 6);
                                ctx.fillStyle = discColor;
                                ctx.fillText('\u0394 \u2248 0 : One repeated root', 10, 20);
                            } else {
                                discColor = viz.colors.red;
                                ctx.fillStyle = discColor;
                                ctx.fillText('\u0394 = ' + disc.toFixed(1) + ' < 0 : No real roots', 10, 20);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the quadratic formula to solve \\(x^2 - 5x + 6 = 0\\).',
                    hint: '\\(a=1, b=-5, c=6\\). Compute the discriminant first.',
                    solution: '\\(\\Delta = 25 - 24 = 1\\). \\(x = \\frac{5 \\pm 1}{2}\\), so \\(x = 3\\) or \\(x = 2\\).'
                },
                {
                    question: 'Determine how many real solutions \\(4x^2 + 4x + 1 = 0\\) has, without solving.',
                    hint: 'Compute the discriminant \\(\\Delta = b^2 - 4ac\\).',
                    solution: '\\(\\Delta = 16 - 16 = 0\\). There is exactly one repeated real root.'
                },
                {
                    question: 'For what values of \\(k\\) does \\(x^2 + kx + 9 = 0\\) have no real solutions?',
                    hint: 'We need \\(\\Delta = k^2 - 36 &lt; 0\\).',
                    solution: '\\(k^2 - 36 &lt; 0\\) gives \\(k^2 &lt; 36\\), so \\(-6 &lt; k &lt; 6\\).'
                }
            ]
        },

        // ===================== Section 4: Factoring Quadratics =====================
        {
            id: 'ch06-sec04',
            title: 'Factoring Quadratics',
            content: `<h2>Factoring Quadratics</h2>

<div class="env-block definition">
<div class="env-title">Definition (Factored Form)</div>
<div class="env-body"><p>When a quadratic \\(ax^2 + bx + c\\) has real roots \\(r_1\\) and \\(r_2\\), it can be written in <strong>factored form</strong>:
\\[f(x) = a(x - r_1)(x - r_2)\\]</p></div>
</div>

<h3>Vieta's Formulas</h3>
<p>The roots \\(r_1, r_2\\) of \\(ax^2 + bx + c = 0\\) satisfy:</p>
\\[r_1 + r_2 = -\\frac{b}{a}, \\qquad r_1 \\cdot r_2 = \\frac{c}{a}\\]
<p>These are called <strong>Vieta's formulas</strong>. They let you check your work or find the equation from its roots.</p>

<div class="env-block example">
<div class="env-title">Example</div>
<div class="env-body"><p>Factor \\(x^2 - 7x + 12\\). We need two numbers that multiply to 12 and add to \\(-7\\). Those are \\(-3\\) and \\(-4\\).
\\[x^2 - 7x + 12 = (x - 3)(x - 4)\\]
Check via Vieta: \\(3 + 4 = 7 = -b/a\\) and \\(3 \\cdot 4 = 12 = c/a\\). Correct!</p></div>
</div>

<div class="env-block intuition">
<div class="env-title">Connecting the Three Forms</div>
<div class="env-body"><p>Standard form \\(ax^2 + bx + c\\) is best for finding the y-intercept. Vertex form \\(a(x-h)^2 + k\\) reveals the vertex directly. Factored form \\(a(x-r_1)(x-r_2)\\) shows the x-intercepts (roots) at a glance. Converting between them is one of the most important skills in this chapter.</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-factor-roots"></div>`,

            visualizations: [
                {
                    id: 'viz-factor-roots',
                    title: 'Drag the Roots',
                    description: 'Drag the two roots along the x-axis. The parabola and its factored form update live.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 30});
                        var aVal = 1;

                        function drawCurve(eng, f, xMin, xMax, color, lw) {
                            var ctx = eng.ctx; ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                            ctx.beginPath(); var started = false;
                            for (var i = 0; i <= 300; i++) {
                                var x = xMin + (xMax - xMin) * i / 300;
                                var y = f(x); if (!isFinite(y)) { started = false; continue; }
                                var pt = eng.toScreen(x, y);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                        }

                        var d1 = viz.addDraggable('r1', -2, 0, viz.colors.orange, 8, function(x) { d1.x = x; d1.y = 0; draw(); });
                        var d2 = viz.addDraggable('r2', 3, 0, viz.colors.green, 8, function(x) { d2.x = x; d2.y = 0; draw(); });

                        VizEngine.createSlider(controls, 'a', -3, 3, aVal, 0.1, function(v) { aVal = v; draw(); });

                        function draw() {
                            var r1 = Math.round(d1.x * 4) / 4;
                            var r2 = Math.round(d2.x * 4) / 4;
                            d1.y = 0; d2.y = 0;
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            if (Math.abs(aVal) < 0.01) {
                                viz.screenText('a must be nonzero', viz.width / 2, viz.height / 2, viz.colors.red, 14);
                                viz.drawDraggables(); return;
                            }
                            var f = function(x) { return aVal * (x - r1) * (x - r2); };
                            drawCurve(viz, f, -10, 10, viz.colors.blue, 2.5);
                            var bCoeff = -aVal * (r1 + r2), cCoeff = aVal * r1 * r2;
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.teal; ctx.font = '13px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('Factored: y = ' + aVal.toFixed(1) + '(x - ' + r1.toFixed(1) + ')(x - ' + r2.toFixed(1) + ')', 10, 20);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillText('Standard: y = ' + aVal.toFixed(1) + 'x\u00B2 + (' + bCoeff.toFixed(1) + ')x + (' + cCoeff.toFixed(1) + ')', 10, 38);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('r\u2081+r\u2082 = ' + (r1 + r2).toFixed(2) + '   r\u2081\u00B7r\u2082 = ' + (r1 * r2).toFixed(2), 10, 56);
                            viz.drawDraggables();
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Factor \\(x^2 + 5x + 6\\).',
                    hint: 'Find two numbers that multiply to 6 and add to 5.',
                    solution: 'The numbers 2 and 3 work: \\(x^2 + 5x + 6 = (x+2)(x+3)\\).'
                },
                {
                    question: 'A quadratic has roots \\(r_1 = -1\\) and \\(r_2 = 4\\), with leading coefficient \\(a = 2\\). Write it in standard form.',
                    hint: 'Start from \\(2(x+1)(x-4)\\) and expand.',
                    solution: '\\(2(x+1)(x-4) = 2(x^2 - 3x - 4) = 2x^2 - 6x - 8\\).'
                },
                {
                    question: 'Without solving \\(3x^2 - 12x + 9 = 0\\), find the sum and product of the roots using Vieta\'s formulas.',
                    hint: 'Sum = \\(-b/a\\), Product = \\(c/a\\).',
                    solution: 'Sum = \\(12/3 = 4\\). Product = \\(9/3 = 3\\). (The roots are 1 and 3.)'
                }
            ]
        },

        // ===================== Section 5: Quadratic Applications =====================
        {
            id: 'ch06-sec05',
            title: 'Quadratic Applications',
            content: `<h2>Quadratic Applications</h2>

<div class="env-block intuition">
<div class="env-title">Quadratics in the Real World</div>
<div class="env-body"><p>Quadratics model many physical phenomena. A ball thrown in the air follows a parabolic path (ignoring air resistance). Revenue as a function of price often forms a downward-opening parabola. Optimization problems frequently reduce to finding the vertex of a quadratic.</p></div>
</div>

<h3>Projectile Motion</h3>
<p>When an object is launched upward with initial speed \\(v_0\\) from height \\(h_0\\), its height at time \\(t\\) is
\\[h(t) = -\\tfrac{1}{2}g\\,t^2 + v_0\\,t + h_0\\]
where \\(g \\approx 9.8\\,\\text{m/s}^2\\). This is a quadratic in \\(t\\) that opens downward.</p>

<div class="env-block example">
<div class="env-title">Example (Maximum Height)</div>
<div class="env-body"><p>A ball is thrown upward at \\(v_0 = 20\\) m/s from the ground. When does it reach its maximum height?
\\[h(t) = -4.9t^2 + 20t\\]
The vertex is at \\(t_v = -20/(2 \\cdot (-4.9)) \\approx 2.04\\) seconds.
Maximum height: \\(h(2.04) \\approx 20.4\\) meters.</p></div>
</div>

<h3>Optimization</h3>
<p>If a quantity is modeled by \\(f(x) = ax^2 + bx + c\\):</p>
<ul>
<li>If \\(a &gt; 0\\), the function has a <strong>minimum</strong> at the vertex.</li>
<li>If \\(a &lt; 0\\), the function has a <strong>maximum</strong> at the vertex.</li>
</ul>

<div class="env-block example">
<div class="env-title">Example (Maximum Revenue)</div>
<div class="env-body"><p>A company sells widgets at price \\(p\\). Demand is \\(q = 100 - 2p\\) units. Revenue is
\\[R(p) = p \\cdot q = p(100 - 2p) = -2p^2 + 100p\\]
Maximum revenue occurs at \\(p = -100/(2 \\cdot (-2)) = 25\\). Maximum revenue: \\(R(25) = 1250\\).</p></div>
</div>

<div class="viz-placeholder" data-viz="viz-projectile"></div>`,

            visualizations: [
                {
                    id: 'viz-projectile',
                    title: 'Projectile Trajectory',
                    description: 'Adjust the launch speed and angle to see the parabolic path. The maximum height and range are shown.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 18, originX: 60, originY: body.clientHeight ? body.clientHeight - 40 : 310});
                        var speed = 15, angleDeg = 60;
                        var g = 9.8;

                        function drawCurve(eng, f, xMin, xMax, color, lw) {
                            var ctx = eng.ctx; ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                            ctx.beginPath(); var started = false;
                            for (var i = 0; i <= 400; i++) {
                                var x = xMin + (xMax - xMin) * i / 400;
                                var y = f(x); if (!isFinite(y) || y < 0) { started = false; continue; }
                                var pt = eng.toScreen(x, y);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                        }

                        VizEngine.createSlider(controls, 'Speed (m/s)', 5, 25, speed, 0.5, function(v) { speed = v; draw(); });
                        VizEngine.createSlider(controls, 'Angle (\u00B0)', 10, 85, angleDeg, 1, function(v) { angleDeg = v; draw(); });

                        function draw() {
                            viz.clear(); viz.drawGrid(5); viz.drawAxes();
                            var rad = angleDeg * Math.PI / 180;
                            var vx = speed * Math.cos(rad), vy = speed * Math.sin(rad);
                            // trajectory: y = tan(a)*x - g*x^2/(2*vx^2)
                            var tanA = Math.tan(rad);
                            var coeff = g / (2 * vx * vx);
                            var f = function(x) { return tanA * x - coeff * x * x; };
                            var range = (speed * speed * Math.sin(2 * rad)) / g;
                            var maxH = (vy * vy) / (2 * g);
                            var tMax = vy / g;
                            var xAtMax = vx * tMax;
                            drawCurve(viz, f, 0, Math.max(range, 1), viz.colors.orange, 3);
                            viz.drawPoint(xAtMax, maxH, viz.colors.teal, 'max: ' + maxH.toFixed(1) + 'm', 5);
                            viz.drawPoint(range, 0, viz.colors.green, 'R=' + range.toFixed(1) + 'm', 5);
                            // velocity arrow
                            var arrLen = speed / 5;
                            viz.drawVector(0, 0, arrLen * Math.cos(rad), arrLen * Math.sin(rad), viz.colors.yellow, 'v\u2080');
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.white; ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('v\u2080=' + speed.toFixed(1) + ' m/s, \u03B8=' + angleDeg.toFixed(0) + '\u00B0', 10, 20);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A ball is launched upward at 30 m/s from the ground. Using \\(h(t) = -4.9t^2 + 30t\\), find the time to reach maximum height and the maximum height.',
                    hint: 'Maximum height is at the vertex: \\(t_v = -b/(2a)\\).',
                    solution: '\\(t_v = -30/(2 \\cdot (-4.9)) \\approx 3.06\\) s. \\(h(3.06) \\approx -4.9(3.06)^2 + 30(3.06) \\approx 45.9\\) m.'
                },
                {
                    question: 'A farmer has 100 m of fencing and wants to enclose a rectangular area against a wall (so only 3 sides need fencing). Express the area as a function of the width \\(x\\) and find the maximum area.',
                    hint: 'If the width is \\(x\\), the length is \\(100 - 2x\\). Area = \\(x(100 - 2x)\\).',
                    solution: '\\(A(x) = x(100-2x) = -2x^2 + 100x\\). Maximum at \\(x = 25\\): \\(A(25) = 1250\\) m\\(^2\\).'
                },
                {
                    question: 'Revenue is given by \\(R(x) = -5x^2 + 200x - 500\\). Find the price \\(x\\) that maximizes revenue and the maximum revenue.',
                    hint: 'This is a downward-opening parabola. Find the vertex.',
                    solution: '\\(x = -200/(2 \\cdot (-5)) = 20\\). \\(R(20) = -5(400) + 4000 - 500 = 1500\\).'
                }
            ]
        }
    ]
});
