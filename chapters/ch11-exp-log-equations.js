// === Chapter 11: Exponential & Logarithmic Equations ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch11',
    number: 11,
    title: 'Exponential & Log Equations',
    subtitle: 'Techniques for solving equations involving exponentials and logarithms, with real-world applications',
    sections: [
        // ========== SECTION 1: Solving Exponential Equations ==========
        {
            id: 'ch11-sec01',
            title: 'Solving Exponential Equations',
            content: `
<h2>11.1 Solving Exponential Equations</h2>

<p class="section-roadmap"><em>In this section you will learn two main strategies for solving equations where the variable appears in an exponent: rewriting both sides with the same base, and taking logarithms of both sides.</em></p>

<h3>Strategy 1: Same-Base Method</h3>

<p>If both sides of an equation can be expressed as powers of the same base, you can set the exponents equal.</p>

<div class="env-block theorem">
<div class="env-title">One-to-One Property of Exponentials</div>
<div class="env-body"><p>If \\(b &gt; 0\\) and \\(b \\neq 1\\), then</p>
\\[
b^m = b^n \\quad \\Longleftrightarrow \\quad m = n.
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.1.1</div>
<div class="env-body">
<p>Solve \\(4^{x+1} = 8^x\\).</p>
<p>Rewrite in base 2: \\((2^2)^{x+1} = (2^3)^x\\), so \\(2^{2x+2} = 2^{3x}\\).</p>
<p>Equate exponents: \\(2x + 2 = 3x\\), giving \\(x = 2\\).</p>
<p>Check: \\(4^3 = 64\\) and \\(8^2 = 64\\). \\(\\checkmark\\)</p>
</div>
</div>

<h3>Strategy 2: Taking Logarithms</h3>

<p>When the same-base approach is not feasible, take the logarithm of both sides. Since \\(\\log\\) is a one-to-one function, this preserves equality.</p>

<div class="env-block example">
<div class="env-title">Example 11.1.2</div>
<div class="env-body">
<p>Solve \\(5^x = 17\\).</p>
<p>Take \\(\\ln\\) of both sides: \\(x \\ln 5 = \\ln 17\\), so</p>
\\[
x = \\frac{\\ln 17}{\\ln 5} = \\frac{2.8332}{1.6094} \\approx 1.760.
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.1.3</div>
<div class="env-body">
<p>Solve \\(3 \\cdot 2^{x-1} = 48\\).</p>
<p>Divide both sides by 3: \\(2^{x-1} = 16 = 2^4\\).</p>
<p>So \\(x - 1 = 4\\), giving \\(x = 5\\).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-exp-solve"></div>

<div class="env-block remark">
<div class="env-title">When to Use Which Strategy</div>
<div class="env-body">
<ul>
<li>Same-base method: best when both sides involve powers of 2, 3, 5, or 10.</li>
<li>Logarithm method: required when the bases are different and cannot be reconciled, or when the answer is not a nice integer/fraction.</li>
</ul>
</div>
</div>
`,
            exercises: [
                {
                    question: 'Solve \\(9^{2x} = 27^{x+1}\\).',
                    hint: 'Write both sides as powers of 3: \\(9 = 3^2\\) and \\(27 = 3^3\\).',
                    solution: '\\((3^2)^{2x} = (3^3)^{x+1}\\) gives \\(3^{4x} = 3^{3x+3}\\). Equating exponents: \\(4x = 3x + 3\\), so \\(x = 3\\).'
                },
                {
                    question: 'Solve \\(7^{x} = 200\\). Round to three decimal places.',
                    hint: 'Take \\(\\ln\\) of both sides: \\(x \\ln 7 = \\ln 200\\).',
                    solution: '\\(x = \\frac{\\ln 200}{\\ln 7} \\approx \\frac{5.298}{1.946} \\approx 2.723\\).'
                },
                {
                    question: 'Solve \\(e^{2x} - 5e^x + 6 = 0\\).',
                    hint: 'Let \\(u = e^x\\). The equation becomes \\(u^2 - 5u + 6 = 0\\).',
                    solution: 'Substituting \\(u = e^x\\): \\(u^2 - 5u + 6 = (u-2)(u-3) = 0\\), so \\(u = 2\\) or \\(u = 3\\). Thus \\(e^x = 2\\) giving \\(x = \\ln 2 \\approx 0.693\\), or \\(e^x = 3\\) giving \\(x = \\ln 3 \\approx 1.099\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-exp-solve',
                    title: 'Graphical Solution of Exponential Equations',
                    description: 'Solving \\(b^x = c\\) means finding where the blue curve \\(y = b^x\\) meets the orange horizontal line \\(y = c\\). Adjust \\(b\\) and \\(c\\) to see the intersection move.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { scale: 30, originX: 120, originY: 260 });
                        const ctx = viz.ctx;
                        let base = 2, target = 10;

                        VizEngine.createSlider(controls, 'b', 1.2, 5, base, 0.1, v => { base = v; draw(); });
                        VizEngine.createSlider(controls, 'c', 1, 50, target, 1, v => { target = v; draw(); });

                        function drawCurve(f, xMin, xMax, color, lw) {
                            ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                            ctx.beginPath();
                            let started = false;
                            for (let i = 0; i <= 400; i++) {
                                const x = xMin + (xMax - xMin) * i / 400;
                                const y = f(x);
                                if (!isFinite(y) || y > 20 || y < -5) { started = false; continue; }
                                const [sx, sy] = viz.toScreen(x, y);
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Clip target for display
                            const dispTarget = Math.min(target, 18);
                            const solution = Math.log(target) / Math.log(base);

                            // y = b^x
                            drawCurve(x => Math.pow(base, x), -3, 12, viz.colors.blue, 2.5);

                            // y = c (horizontal line)
                            if (dispTarget <= 18) {
                                viz.drawSegment(-3, dispTarget, 12, dispTarget, viz.colors.orange, 1.5, true);
                                viz.drawText('y = ' + target.toFixed(0), -2, dispTarget + 0.8, viz.colors.orange, 12);
                            }

                            // Intersection
                            if (isFinite(solution) && solution > -3 && solution < 12) {
                                const iy = Math.pow(base, solution);
                                if (iy <= 18) {
                                    viz.drawSegment(solution, 0, solution, iy, viz.colors.green + '66', 1, true);
                                    viz.drawPoint(solution, iy, viz.colors.green, '', 6);
                                    viz.drawText('x \u2248 ' + solution.toFixed(3), solution, -1, viz.colors.green, 13);
                                }
                            }

                            // Labels
                            viz.drawText('y = ' + base.toFixed(1) + '^x', 2, 14, viz.colors.blue, 13);
                            viz.screenText('Solution: x = log_' + base.toFixed(1) + '(' + target.toFixed(0) + ') = ln(' + target.toFixed(0) + ')/ln(' + base.toFixed(1) + ') \u2248 ' + solution.toFixed(3), viz.width / 2, viz.height - 12, viz.colors.white, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ========== SECTION 2: Solving Logarithmic Equations ==========
        {
            id: 'ch11-sec02',
            title: 'Solving Logarithmic Equations',
            content: `
<h2>11.2 Solving Logarithmic Equations</h2>

<p class="section-roadmap"><em>In this section you will learn to solve equations containing logarithms by converting to exponential form, using log properties to combine terms, and checking for extraneous solutions.</em></p>

<h3>Basic Strategy: Convert to Exponential Form</h3>

<p>The key idea is to isolate the logarithm, then rewrite the equation in exponential form using \\(\\log_b(x) = y \\Leftrightarrow b^y = x\\).</p>

<div class="env-block example">
<div class="env-title">Example 11.2.1</div>
<div class="env-body">
<p>Solve \\(\\log_2(x) = 5\\).</p>
<p>Convert: \\(x = 2^5 = 32\\). Check: \\(\\log_2(32) = 5\\). \\(\\checkmark\\)</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.2.2</div>
<div class="env-body">
<p>Solve \\(\\log_3(2x - 1) = 4\\).</p>
<p>Convert: \\(2x - 1 = 3^4 = 81\\), so \\(2x = 82\\), giving \\(x = 41\\).</p>
<p>Check: \\(\\log_3(2 \\cdot 41 - 1) = \\log_3(81) = 4\\). \\(\\checkmark\\)</p>
</div>
</div>

<h3>Using Log Properties to Combine Terms</h3>

<p>When an equation has multiple logarithmic terms, use the product, quotient, or power rules to combine them into a single logarithm before converting.</p>

<div class="env-block example">
<div class="env-title">Example 11.2.3</div>
<div class="env-body">
<p>Solve \\(\\log(x) + \\log(x - 3) = 1\\).</p>
<p>Combine: \\(\\log(x(x-3)) = 1\\), so \\(x(x-3) = 10^1 = 10\\).</p>
<p>Expand: \\(x^2 - 3x - 10 = 0 \\Rightarrow (x-5)(x+2) = 0\\), giving \\(x = 5\\) or \\(x = -2\\).</p>
<p>Check domain: \\(\\log(x)\\) requires \\(x &gt; 0\\), and \\(\\log(x-3)\\) requires \\(x &gt; 3\\). So \\(x = -2\\) is <strong>extraneous</strong>. The solution is \\(x = 5\\).</p>
</div>
</div>

<div class="env-block remark">
<div class="env-title">Always Check for Extraneous Solutions</div>
<div class="env-body"><p>When solving logarithmic equations, you may introduce solutions that make the argument of a logarithm zero or negative. These are <strong>extraneous</strong> and must be rejected. Always verify that each solution keeps every logarithmic argument positive.</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-log-solve"></div>
`,
            exercises: [
                {
                    question: 'Solve \\(\\ln(x + 4) = 3\\). Round to two decimal places.',
                    hint: 'Convert to exponential form: \\(x + 4 = e^3\\).',
                    solution: '\\(x + 4 = e^3 \\approx 20.086\\), so \\(x \\approx 16.09\\). Check: \\(\\ln(20.09) \\approx 3\\). \\(\\checkmark\\)'
                },
                {
                    question: 'Solve \\(\\log_2(x) + \\log_2(x - 2) = 3\\).',
                    hint: 'Combine using the product rule, then convert to exponential form.',
                    solution: '\\(\\log_2(x(x-2)) = 3\\) gives \\(x^2 - 2x = 8\\), so \\(x^2 - 2x - 8 = (x-4)(x+2) = 0\\). Thus \\(x = 4\\) or \\(x = -2\\). Since we need \\(x &gt; 0\\) and \\(x &gt; 2\\), we keep \\(x = 4\\).'
                },
                {
                    question: 'Solve \\(\\log(x + 5) - \\log(x - 1) = \\log(4)\\).',
                    hint: 'Use the quotient rule on the left, then apply the one-to-one property.',
                    solution: '\\(\\log\\!\\left(\\frac{x+5}{x-1}\\right) = \\log(4)\\), so \\(\\frac{x+5}{x-1} = 4\\). Cross-multiply: \\(x + 5 = 4x - 4\\), giving \\(9 = 3x\\), so \\(x = 3\\). Check: \\(x - 1 = 2 &gt; 0\\). \\(\\checkmark\\)'
                }
            ],
            visualizations: [
                {
                    id: 'viz-log-solve',
                    title: 'Step-by-Step Logarithmic Equation Solver',
                    description: 'This visualization walks through solving \\(\\log_b(x) = c\\) and checks the domain. Adjust \\(b\\) and \\(c\\) to see how the solution changes.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { scale: 30, originX: 140, originY: 220 });
                        const ctx = viz.ctx;
                        let base = 2, c = 3;

                        VizEngine.createSlider(controls, 'b', 1.5, 10, base, 0.1, v => { base = v; draw(); });
                        VizEngine.createSlider(controls, 'c', -2, 5, c, 0.5, v => { c = v; draw(); });

                        function drawCurve(f, xMin, xMax, color, lw) {
                            ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                            ctx.beginPath();
                            let started = false;
                            for (let i = 0; i <= 400; i++) {
                                const x = xMin + (xMax - xMin) * i / 400;
                                const y = f(x);
                                if (!isFinite(y) || Math.abs(y) > 20) { started = false; continue; }
                                const [sx, sy] = viz.toScreen(x, y);
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // y = log_b(x)
                            drawCurve(x => Math.log(x) / Math.log(base), 0.01, 20, viz.colors.teal, 2.5);

                            // y = c (horizontal line)
                            viz.drawSegment(-1, c, 20, c, viz.colors.orange, 1.5, true);
                            viz.drawText('y = ' + c.toFixed(1), -0.5, c + 0.6, viz.colors.orange, 12, 'right');

                            // Vertical asymptote
                            ctx.strokeStyle = viz.colors.red + '66'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            const [asx] = viz.toScreen(0, 0);
                            ctx.beginPath(); ctx.moveTo(asx, 0); ctx.lineTo(asx, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Solution point
                            const sol = Math.pow(base, c);
                            if (sol > 0 && sol < 20) {
                                viz.drawSegment(sol, 0, sol, c, viz.colors.green + '66', 1, true);
                                viz.drawPoint(sol, c, viz.colors.green, '', 6);
                                viz.drawText('x = ' + sol.toFixed(2), sol, -0.8, viz.colors.green, 12);
                            }

                            // Label
                            viz.drawText('y = log_' + base.toFixed(1) + '(x)', 12, Math.log(12) / Math.log(base) + 0.7, viz.colors.teal, 13);

                            // Step-by-step at bottom
                            const steps = [
                                'Equation: log_' + base.toFixed(1) + '(x) = ' + c.toFixed(1),
                                'Convert: x = ' + base.toFixed(1) + '^' + c.toFixed(1) + ' = ' + sol.toFixed(3),
                                'Domain check: x = ' + sol.toFixed(3) + ' > 0 \u2714'
                            ];
                            steps.forEach((s, i) => {
                                viz.screenText(s, viz.width / 2, viz.height - 50 + i * 18, i === 2 ? viz.colors.green : viz.colors.white, 12);
                            });
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ========== SECTION 3: Applications ==========
        {
            id: 'ch11-sec03',
            title: 'Applications',
            content: `
<h2>11.3 Applications of Exponential and Logarithmic Equations</h2>

<p class="section-roadmap"><em>In this section you will apply your equation-solving skills to real-world models: population growth, radioactive decay (carbon dating), pH, and decibel scales.</em></p>

<h3>Exponential Growth and Decay</h3>

<p>Many natural phenomena follow the model</p>
\\[
A(t) = A_0 \\cdot e^{rt},
\\]
<p>where \\(A_0\\) is the initial amount, \\(r\\) is the continuous growth rate (positive for growth, negative for decay), and \\(t\\) is time.</p>

<div class="env-block example">
<div class="env-title">Example 11.3.1 (Population Growth)</div>
<div class="env-body">
<p>A town has 5,000 people growing at 3% per year continuously. When will the population reach 10,000?</p>
\\[
10{,}000 = 5{,}000 \\, e^{0.03t} \\quad \\Rightarrow \\quad 2 = e^{0.03t} \\quad \\Rightarrow \\quad \\ln 2 = 0.03t \\quad \\Rightarrow \\quad t = \\frac{\\ln 2}{0.03} \\approx 23.1 \\text{ years.}
\\]
</div>
</div>

<h3>Radioactive Decay and Carbon Dating</h3>

<p>Radioactive substances decay exponentially. The amount remaining after time \\(t\\) is</p>
\\[
A(t) = A_0 \\cdot \\left(\\frac{1}{2}\\right)^{t/h},
\\]
<p>where \\(h\\) is the <strong>half-life</strong>. For carbon-14, \\(h \\approx 5{,}730\\) years.</p>

<div class="env-block example">
<div class="env-title">Example 11.3.2 (Carbon Dating)</div>
<div class="env-body">
<p>A fossil contains 20% of its original carbon-14. How old is it?</p>
\\[
0.20 = \\left(\\frac{1}{2}\\right)^{t/5730} \\quad \\Rightarrow \\quad \\ln(0.20) = \\frac{t}{5730}\\ln\\!\\left(\\frac{1}{2}\\right) \\quad \\Rightarrow \\quad t = \\frac{5730 \\cdot \\ln(0.20)}{\\ln(0.5)} \\approx 13{,}305 \\text{ years.}
\\]
</div>
</div>

<div class="viz-placeholder" data-viz="viz-carbon-dating"></div>

<h3>Logarithmic Scales</h3>

<div class="env-block definition">
<div class="env-title">pH and Decibels</div>
<div class="env-body">
<ul>
<li><strong>pH:</strong> \\(\\text{pH} = -\\log[H^+]\\), where \\([H^+]\\) is hydrogen ion concentration in mol/L.</li>
<li><strong>Decibels:</strong> \\(L = 10\\log\\!\\left(\\dfrac{I}{I_0}\\right)\\), where \\(I_0 = 10^{-12}\\) W/m\\(^2\\) is the threshold of hearing.</li>
</ul>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.3.3</div>
<div class="env-body">
<p>A solution has \\([H^+] = 3.2 \\times 10^{-4}\\). Find its pH.</p>
\\[
\\text{pH} = -\\log(3.2 \\times 10^{-4}) = -(\\log 3.2 + \\log 10^{-4}) = -(0.505 - 4) = 3.495.
\\]
<p>This is acidic (pH \\(&lt;\\) 7).</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'An investment of $2,000 grows continuously at 5% per year. How long until it triples?',
                    hint: 'Set \\(6000 = 2000\\,e^{0.05t}\\) and solve for \\(t\\).',
                    solution: '\\(3 = e^{0.05t}\\) gives \\(t = \\frac{\\ln 3}{0.05} = \\frac{1.0986}{0.05} \\approx 21.97\\) years.'
                },
                {
                    question: 'A sample has 65% of its original carbon-14. Estimate its age.',
                    hint: 'Use \\(0.65 = (1/2)^{t/5730}\\) and solve for \\(t\\).',
                    solution: '\\(\\ln(0.65) = \\frac{t}{5730}\\ln(0.5)\\), so \\(t = \\frac{5730 \\times \\ln(0.65)}{\\ln(0.5)} = \\frac{5730 \\times (-0.4308)}{-0.6931} \\approx 3{,}561\\) years.'
                },
                {
                    question: 'A sound has intensity \\(I = 10^{-5}\\) W/m\\(^2\\). What is its decibel level?',
                    hint: 'Use \\(L = 10\\log(I/I_0)\\) with \\(I_0 = 10^{-12}\\).',
                    solution: '\\(L = 10\\log\\!\\left(\\frac{10^{-5}}{10^{-12}}\\right) = 10\\log(10^7) = 10 \\times 7 = 70\\) dB.'
                }
            ],
            visualizations: [
                {
                    id: 'viz-carbon-dating',
                    title: 'Carbon-14 Dating Calculator',
                    description: 'Drag the slider to set the remaining percentage of carbon-14. The visualization shows the exponential decay curve and computes the estimated age.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { scale: 1, originX: 80, originY: 30 });
                        const ctx = viz.ctx;
                        let pct = 50;
                        const halfLife = 5730;

                        VizEngine.createSlider(controls, '% remaining', 1, 99, pct, 1, v => { pct = v; draw(); });

                        function draw() {
                            viz.clear();
                            const W = viz.width, H = viz.height;
                            const margin = { left: 80, right: 30, top: 50, bottom: 60 };
                            const plotW = W - margin.left - margin.right;
                            const plotH = H - margin.top - margin.bottom;
                            const maxT = 30000;

                            function tToX(t) { return margin.left + (t / maxT) * plotW; }
                            function pToY(p) { return margin.top + (1 - p / 100) * plotH; }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(margin.left, margin.top);
                            ctx.lineTo(margin.left, margin.top + plotH);
                            ctx.lineTo(margin.left + plotW, margin.top + plotH);
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (let t = 0; t <= maxT; t += 5000) {
                                const tx = tToX(t);
                                ctx.beginPath(); ctx.moveTo(tx, margin.top + plotH); ctx.lineTo(tx, margin.top + plotH + 5); ctx.stroke();
                                ctx.fillText((t / 1000).toFixed(0) + 'k', tx, margin.top + plotH + 8);
                            }
                            viz.screenText('Years', W / 2, H - 10, viz.colors.text, 12);

                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (let p = 0; p <= 100; p += 20) {
                                const py = pToY(p);
                                ctx.fillText(p + '%', margin.left - 8, py);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(margin.left, py); ctx.lineTo(margin.left + plotW, py); ctx.stroke();
                            }

                            // Decay curve
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (let i = 0; i <= 300; i++) {
                                const t = (i / 300) * maxT;
                                const p = 100 * Math.pow(0.5, t / halfLife);
                                const sx = tToX(t), sy = pToY(p);
                                i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Half-life markers
                            for (let n = 1; n <= 4; n++) {
                                const ht = n * halfLife;
                                const hp = 100 * Math.pow(0.5, n);
                                if (ht <= maxT) {
                                    ctx.fillStyle = viz.colors.purple + '44';
                                    ctx.beginPath(); ctx.arc(tToX(ht), pToY(hp), 4, 0, Math.PI * 2); ctx.fill();
                                    viz.screenText(n + ' half-life', tToX(ht), pToY(hp) - 12, viz.colors.purple + 'aa', 10);
                                }
                            }

                            // Current percentage and age
                            const age = halfLife * Math.log(100 / pct) / Math.log(2);
                            const curX = tToX(age), curY = pToY(pct);

                            // Dashed lines to intersection
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1;
                            ctx.setLineDash([5, 3]);
                            ctx.beginPath(); ctx.moveTo(margin.left, curY); ctx.lineTo(curX, curY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(curX, curY); ctx.lineTo(curX, margin.top + plotH); ctx.stroke();
                            ctx.setLineDash([]);

                            // Intersection point
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(curX, curY, 6, 0, Math.PI * 2); ctx.fill();

                            // Info text
                            viz.screenText('C-14 remaining: ' + pct + '%', W / 2, 18, viz.colors.orange, 14);
                            viz.screenText('Estimated age: ' + Math.round(age).toLocaleString() + ' years', W / 2, 36, viz.colors.green, 14);

                            // Curve label
                            viz.screenText('A(t) = A\u2080 \u00b7 (1/2)^(t/5730)', W - margin.right - 10, margin.top + 15, viz.colors.blue, 11, 'right');
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ========== SECTION 4: Logistic Growth ==========
        {
            id: 'ch11-sec04',
            title: 'Logistic Growth',
            content: `
<h2>11.4 Logistic Growth</h2>

<p class="section-roadmap"><em>In this section you will learn about logistic growth, a more realistic model for populations with limited resources. You will identify the carrying capacity, inflection point, and S-curve shape.</em></p>

<h3>Why Exponential Growth Cannot Last Forever</h3>

<p>In Section 11.3, we modeled population with \\(A(t) = A_0 e^{rt}\\). This model predicts unlimited, ever-accelerating growth. But in reality, resources are finite: food, space, and energy impose limits. The <strong>logistic model</strong> adds a ceiling.</p>

<div class="env-block definition">
<div class="env-title">Logistic Growth Model</div>
<div class="env-body">
\\[
P(t) = \\frac{K}{1 + \\left(\\frac{K - P_0}{P_0}\\right)e^{-rt}},
\\]
<p>where:</p>
<ul>
<li>\\(K\\) = <strong>carrying capacity</strong> (maximum sustainable population),</li>
<li>\\(P_0\\) = initial population,</li>
<li>\\(r\\) = intrinsic growth rate,</li>
<li>\\(t\\) = time.</li>
</ul>
</div>
</div>

<h3>Key Features of the Logistic Curve</h3>

<p>The logistic curve is shaped like an elongated "S":</p>
<ol>
<li><strong>Early phase:</strong> the population is small relative to \\(K\\), so growth is nearly exponential.</li>
<li><strong>Inflection point:</strong> growth is fastest when \\(P = K/2\\). This occurs at \\(t = \\frac{\\ln\\!\\left(\\frac{K - P_0}{P_0}\\right)}{r}\\).</li>
<li><strong>Saturation phase:</strong> as \\(P\\) approaches \\(K\\), resources become scarce and growth slows to zero.</li>
</ol>

<div class="env-block theorem">
<div class="env-title">Horizontal Asymptotes</div>
<div class="env-body">
\\[
\\lim_{t \\to -\\infty} P(t) = 0, \\qquad \\lim_{t \\to \\infty} P(t) = K.
\\]
<p>The population starts near zero and levels off at the carrying capacity \\(K\\).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.4.1</div>
<div class="env-body">
<p>A lake can support \\(K = 10{,}000\\) fish. Starting with \\(P_0 = 500\\) fish and \\(r = 0.4\\) per year, when will the population reach 8,000?</p>
\\[
8000 = \\frac{10000}{1 + 19\\,e^{-0.4t}} \\quad \\Rightarrow \\quad 1 + 19\\,e^{-0.4t} = \\frac{10000}{8000} = 1.25
\\]
\\[
19\\,e^{-0.4t} = 0.25 \\quad \\Rightarrow \\quad e^{-0.4t} = \\frac{0.25}{19} \\quad \\Rightarrow \\quad t = \\frac{-\\ln(0.25/19)}{0.4} \\approx \\frac{4.33}{0.4} \\approx 10.8 \\text{ years.}
\\]
</div>
</div>

<div class="viz-placeholder" data-viz="viz-logistic"></div>

<div class="env-block remark">
<div class="env-title">Logistic vs. Exponential</div>
<div class="env-body"><p>The logistic model reduces to exponential growth when \\(K \\to \\infty\\) (no resource constraint). In practice, the logistic model is used for populations (biology), the spread of diseases (epidemiology), adoption of new technologies (marketing), and the learning curve (psychology).</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 11.4.2</div>
<div class="env-body">
<p>A rumor spreads through a school of 800 students following \\(P(t) = \\frac{800}{1 + 79\\,e^{-0.5t}}\\). Find:</p>
<ul>
<li>\\(P(0) = \\frac{800}{1+79} = 10\\) students know initially.</li>
<li>Inflection at \\(P = 400\\): \\(t = \\frac{\\ln 79}{0.5} \\approx 8.7\\) hours (fastest spread).</li>
<li>After 12 hours: \\(P(12) = \\frac{800}{1 + 79e^{-6}} \\approx \\frac{800}{1 + 0.196} \\approx 669\\) students.</li>
</ul>
</div>
</div>
`,
            exercises: [
                {
                    question: 'A logistic model for a bacteria colony is \\(P(t) = \\frac{5000}{1 + 24\\,e^{-0.6t}}\\). Find the initial population and the carrying capacity.',
                    hint: 'Evaluate \\(P(0)\\) for the initial value. The carrying capacity is the numerator.',
                    solution: '\\(P(0) = \\frac{5000}{1 + 24} = \\frac{5000}{25} = 200\\). The carrying capacity is \\(K = 5000\\).'
                },
                {
                    question: 'Using the model from the previous exercise, find when the population reaches 2,500 (half of carrying capacity).',
                    hint: 'Set \\(P(t) = 2500\\). The inflection point formula gives \\(t = \\frac{\\ln(24)}{0.6}\\).',
                    solution: '\\(2500 = \\frac{5000}{1 + 24\\,e^{-0.6t}}\\) gives \\(1 + 24e^{-0.6t} = 2\\), so \\(e^{-0.6t} = 1/24\\), and \\(t = \\frac{\\ln 24}{0.6} \\approx \\frac{3.178}{0.6} \\approx 5.30\\) time units.'
                },
                {
                    question: 'A technology is adopted following \\(P(t) = \\frac{1{,}000{,}000}{1 + 999\\,e^{-0.3t}}\\) (users, \\(t\\) in months). How many users after 20 months?',
                    hint: 'Substitute \\(t = 20\\) and compute \\(e^{-6}\\approx 0.00248\\).',
                    solution: '\\(P(20) = \\frac{1{,}000{,}000}{1 + 999 \\times e^{-6}} = \\frac{1{,}000{,}000}{1 + 999 \\times 0.00248} = \\frac{1{,}000{,}000}{1 + 2.478} \\approx \\frac{1{,}000{,}000}{3.478} \\approx 287{,}500\\) users.'
                }
            ],
            visualizations: [
                {
                    id: 'viz-logistic',
                    title: 'Logistic Growth Explorer',
                    description: 'Adjust the carrying capacity \\(K\\) and growth rate \\(r\\) to see how the S-curve changes. The inflection point (fastest growth) is marked.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { scale: 1, originX: 80, originY: 30 });
                        const ctx = viz.ctx;
                        let K = 1000, r = 0.5, P0 = 50;

                        VizEngine.createSlider(controls, 'K', 200, 2000, K, 100, v => { K = v; draw(); });
                        VizEngine.createSlider(controls, 'r', 0.1, 2.0, r, 0.1, v => { r = v; draw(); });

                        function draw() {
                            viz.clear();
                            const W = viz.width, H = viz.height;
                            const margin = { left: 70, right: 30, top: 40, bottom: 55 };
                            const plotW = W - margin.left - margin.right;
                            const plotH = H - margin.top - margin.bottom;
                            const maxT = 30;

                            function tToX(t) { return margin.left + (t / maxT) * plotW; }
                            function pToY(p) { return margin.top + (1 - p / K) * plotH; }

                            const A = (K - P0) / P0;

                            function P(t) {
                                return K / (1 + A * Math.exp(-r * t));
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(margin.left, margin.top);
                            ctx.lineTo(margin.left, margin.top + plotH);
                            ctx.lineTo(margin.left + plotW, margin.top + plotH);
                            ctx.stroke();

                            // Time ticks
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (let t = 0; t <= maxT; t += 5) {
                                const tx = tToX(t);
                                ctx.beginPath(); ctx.moveTo(tx, margin.top + plotH); ctx.lineTo(tx, margin.top + plotH + 4); ctx.stroke();
                                ctx.fillText(t, tx, margin.top + plotH + 6);
                            }
                            viz.screenText('Time', W / 2, H - 8, viz.colors.text, 12);

                            // Population ticks
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            const step = K <= 500 ? 100 : K <= 1000 ? 200 : 500;
                            for (let p = 0; p <= K; p += step) {
                                const py = pToY(p);
                                ctx.fillText(p, margin.left - 6, py);
                                ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(margin.left, py); ctx.lineTo(margin.left + plotW, py); ctx.stroke();
                            }

                            // Carrying capacity line
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1.5;
                            ctx.setLineDash([8, 4]);
                            ctx.beginPath(); ctx.moveTo(margin.left, pToY(K)); ctx.lineTo(margin.left + plotW, pToY(K)); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('K = ' + K, margin.left + plotW - 5, pToY(K) - 12, viz.colors.red, 12, 'right');

                            // K/2 line
                            ctx.strokeStyle = viz.colors.yellow + '66'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(margin.left, pToY(K / 2)); ctx.lineTo(margin.left + plotW, pToY(K / 2)); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('K/2 = ' + (K / 2).toFixed(0), margin.left + plotW - 5, pToY(K / 2) + 14, viz.colors.yellow + 'aa', 10, 'right');

                            // Exponential comparison (faint)
                            ctx.strokeStyle = viz.colors.purple + '44'; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            let startedExp = false;
                            for (let i = 0; i <= 300; i++) {
                                const t = (i / 300) * maxT;
                                const pe = P0 * Math.exp(r * t);
                                if (pe > K * 1.5) break;
                                const sx = tToX(t), sy = pToY(pe);
                                if (sy < margin.top - 20) break;
                                if (!startedExp) { ctx.moveTo(sx, sy); startedExp = true; }
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                            viz.screenText('exponential (no limit)', margin.left + 100, pToY(K) - 28, viz.colors.purple + '88', 10);

                            // Logistic curve
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (let i = 0; i <= 400; i++) {
                                const t = (i / 400) * maxT;
                                const p = P(t);
                                const sx = tToX(t), sy = pToY(p);
                                i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Inflection point
                            const tInflect = Math.log(A) / r;
                            if (tInflect > 0 && tInflect < maxT) {
                                const pInflect = K / 2;
                                const ix = tToX(tInflect), iy = pToY(pInflect);
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath(); ctx.arc(ix, iy, 6, 0, Math.PI * 2); ctx.fill();
                                viz.screenText('Inflection (fastest growth)', ix + 8, iy - 12, viz.colors.orange, 11, 'left');
                                viz.screenText('t \u2248 ' + tInflect.toFixed(1), ix + 8, iy + 4, viz.colors.orange, 10, 'left');
                            }

                            // Labels
                            viz.screenText('Logistic: P(t) = K / (1 + Ae^(-rt))', W / 2, margin.top - 18, viz.colors.teal, 13);
                            viz.screenText('P\u2080 = ' + P0 + '   r = ' + r.toFixed(1) + '   K = ' + K, W / 2, H - 24, viz.colors.text, 11);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        }
    ]
});
