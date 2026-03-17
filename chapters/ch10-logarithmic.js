// === Chapter 10: Logarithmic Functions ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch10',
    number: 10,
    title: 'Logarithmic Functions',
    subtitle: 'Inverses of exponentials: definitions, properties, and graphs of logarithmic functions',
    sections: [
        // ========== SECTION 1: What is a Logarithm? ==========
        {
            id: 'ch10-sec01',
            title: 'What is a Logarithm?',
            content: `
<h2>10.1 What is a Logarithm?</h2>

<p class="section-roadmap"><em>In this section you will learn to interpret logarithms as the inverse operation of exponentiation, convert between exponential and logarithmic forms, and evaluate simple logarithmic expressions.</em></p>

<p>In Chapter 9 we studied exponential functions \\(f(x) = b^x\\). Given a base \\(b\\) and an exponent \\(x\\), we can compute the output \\(b^x\\). But what if we know the output and want to find the exponent? For instance, if \\(2^x = 8\\), what is \\(x\\)? This "reverse" question is exactly what logarithms answer.</p>

<div class="env-block definition">
<div class="env-title">Definition (Logarithm)</div>
<div class="env-body"><p>Let \\(b &gt; 0\\) and \\(b \\neq 1\\). The <strong>logarithm base \\(b\\)</strong> of a positive number \\(x\\) is the exponent to which \\(b\\) must be raised to produce \\(x\\). We write</p>
\\[
\\log_b(x) = y \\quad \\Longleftrightarrow \\quad b^y = x.
\\]
</div>
</div>

<p>In words: "\\(\\log_b(x)\\) is the answer to the question, '\\(b\\) to what power gives \\(x\\)?'"</p>

<div class="env-block example">
<div class="env-title">Example 10.1.1</div>
<div class="env-body">
<p>Convert between forms:</p>
<ul>
<li>\\(\\log_2(8) = 3\\) because \\(2^3 = 8\\).</li>
<li>\\(\\log_{10}(1000) = 3\\) because \\(10^3 = 1000\\).</li>
<li>\\(\\log_5(1) = 0\\) because \\(5^0 = 1\\).</li>
<li>\\(\\log_3\\!\\left(\\tfrac{1}{9}\\right) = -2\\) because \\(3^{-2} = \\tfrac{1}{9}\\).</li>
</ul>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Inverse Relationship</div>
<div class="env-body"><p>Since \\(\\log_b\\) and \\(b^x\\) are inverse functions:</p>
\\[
\\log_b(b^x) = x \\quad \\text{for all } x, \\qquad b^{\\log_b(x)} = x \\quad \\text{for all } x &gt; 0.
\\]
<p>Graphically, the curves \\(y = b^x\\) and \\(y = \\log_b(x)\\) are reflections of each other across the line \\(y = x\\).</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-log-inverse"></div>

<div class="env-block remark">
<div class="env-title">Domain Restriction</div>
<div class="env-body"><p>Since \\(b^y &gt; 0\\) for every real \\(y\\), the logarithm \\(\\log_b(x)\\) is only defined for \\(x &gt; 0\\). You cannot take the logarithm of zero or a negative number.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 10.1.2</div>
<div class="env-body">
<p>Evaluate each expression:</p>
<ul>
<li>\\(\\log_4(64) = ?\\) Since \\(4^3 = 64\\), the answer is \\(3\\).</li>
<li>\\(\\log_7(7) = ?\\) Since \\(7^1 = 7\\), the answer is \\(1\\).</li>
<li>\\(2^{\\log_2(5)} = ?\\) By the inverse property, the answer is \\(5\\).</li>
</ul>
</div>
</div>
`,
            exercises: [
                {
                    question: 'Evaluate \\(\\log_3(81)\\).',
                    hint: 'Express 81 as a power of 3: \\(3^? = 81\\).',
                    solution: 'Since \\(3^4 = 81\\), we have \\(\\log_3(81) = 4\\).'
                },
                {
                    question: 'Rewrite \\(5^{-2} = \\tfrac{1}{25}\\) in logarithmic form.',
                    hint: 'Use the equivalence \\(b^y = x \\Leftrightarrow \\log_b(x) = y\\).',
                    solution: '\\(\\log_5\\!\\left(\\tfrac{1}{25}\\right) = -2\\).'
                },
                {
                    question: 'Simplify \\(\\log_6(6^{\\sqrt{2}})\\).',
                    hint: 'Apply the inverse property \\(\\log_b(b^x) = x\\).',
                    solution: 'By the inverse property, \\(\\log_6(6^{\\sqrt{2}}) = \\sqrt{2}\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-log-inverse',
                    title: 'Exponential and Logarithm as Reflections',
                    description: 'The blue curve is \\(y = b^x\\) and the teal curve is its inverse \\(y = \\log_b(x)\\). They are mirror images across \\(y = x\\) (dashed). Adjust the base \\(b\\) to see how both curves change together.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { scale: 40, originX: 160, originY: 260 });
                        const ctx = viz.ctx;
                        let base = 2;

                        VizEngine.createSlider(controls, 'b', 1.2, 5, base, 0.1, v => { base = v; draw(); });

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

                            // y = x line
                            viz.drawLine(0, 0, 1, 1, viz.colors.yellow + '55', 1, true);

                            // Exponential y = b^x
                            drawCurve(x => Math.pow(base, x), -3, 5, viz.colors.blue, 2.5);
                            // Logarithm y = log_b(x)
                            drawCurve(x => Math.log(x) / Math.log(base), 0.01, 12, viz.colors.teal, 2.5);

                            // Mirror point demonstration
                            const px = 1.5;
                            const py = Math.pow(base, px);
                            viz.drawPoint(px, py, viz.colors.blue, '', 4);
                            viz.drawPoint(py, px, viz.colors.teal, '', 4);
                            viz.drawSegment(px, py, py, px, viz.colors.yellow + '44', 1, true);

                            // Labels
                            viz.drawText('y = b^x', 3.5, Math.min(Math.pow(base, 3.5), 8) + 0.5, viz.colors.blue, 13);
                            viz.drawText('y = log_b(x)', 8, Math.log(8) / Math.log(base) + 0.6, viz.colors.teal, 13);
                            viz.drawText('y = x', 5.5, 6, viz.colors.yellow, 12);

                            // Input/output arrows
                            const arrowY = -1.2;
                            viz.screenText('Input x=' + px.toFixed(1) + '  \u2192  b^x = ' + py.toFixed(2), viz.width / 2, viz.height - 30, viz.colors.blue, 12);
                            viz.screenText('Input x=' + py.toFixed(2) + '  \u2192  log_b(x) = ' + px.toFixed(1), viz.width / 2, viz.height - 12, viz.colors.teal, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ========== SECTION 2: Properties of Logarithms ==========
        {
            id: 'ch10-sec02',
            title: 'Properties of Logarithms',
            content: `
<h2>10.2 Properties of Logarithms</h2>

<p class="section-roadmap"><em>In this section you will learn the product, quotient, and power rules for logarithms, and use them to expand and condense logarithmic expressions.</em></p>

<p>Logarithms convert multiplication into addition, division into subtraction, and exponentiation into multiplication. These properties are direct consequences of the corresponding exponent rules.</p>

<div class="env-block theorem">
<div class="env-title">Logarithm Rules</div>
<div class="env-body"><p>Let \\(b &gt; 0\\), \\(b \\neq 1\\), and let \\(M, N &gt; 0\\). Then:</p>
<ol>
<li><strong>Product Rule:</strong> \\(\\log_b(MN) = \\log_b(M) + \\log_b(N)\\)</li>
<li><strong>Quotient Rule:</strong> \\(\\log_b\\!\\left(\\dfrac{M}{N}\\right) = \\log_b(M) - \\log_b(N)\\)</li>
<li><strong>Power Rule:</strong> \\(\\log_b(M^k) = k \\cdot \\log_b(M)\\) for any real \\(k\\)</li>
</ol>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">Why the Product Rule Works</div>
<div class="env-body"><p>Set \\(a = \\log_b(M)\\) and \\(c = \\log_b(N)\\), so \\(M = b^a\\) and \\(N = b^c\\). Then</p>
\\[
MN = b^a \\cdot b^c = b^{a+c},
\\]
<p>which means \\(\\log_b(MN) = a + c = \\log_b(M) + \\log_b(N)\\). The product rule is really just the exponent addition rule in disguise.</p>
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 10.2.1 (Expanding)</div>
<div class="env-body">
<p>Expand \\(\\log_2(8x^3y)\\):</p>
\\[
\\log_2(8x^3y) = \\log_2(8) + \\log_2(x^3) + \\log_2(y) = 3 + 3\\log_2(x) + \\log_2(y).
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 10.2.2 (Condensing)</div>
<div class="env-body">
<p>Write as a single logarithm: \\(2\\log(x) - \\log(y) + \\tfrac{1}{2}\\log(z)\\).</p>
\\[
2\\log(x) - \\log(y) + \\tfrac{1}{2}\\log(z) = \\log(x^2) - \\log(y) + \\log(\\sqrt{z}) = \\log\\!\\left(\\frac{x^2\\sqrt{z}}{y}\\right).
\\]
</div>
</div>

<div class="viz-placeholder" data-viz="viz-log-rules"></div>

<div class="env-block remark">
<div class="env-title">Common Mistakes</div>
<div class="env-body">
<p>Watch out for these errors:</p>
<ul>
<li>\\(\\log_b(M + N) \\neq \\log_b(M) + \\log_b(N)\\). The product rule applies to \\(\\log_b(M \\cdot N)\\), not to sums inside the log.</li>
<li>\\(\\log_b(M) \\cdot \\log_b(N) \\neq \\log_b(MN)\\). The product rule gives addition of logs, not multiplication.</li>
<li>\\(\\frac{\\log_b(M)}{\\log_b(N)} \\neq \\log_b(M/N)\\). The quotient rule gives subtraction of logs.</li>
</ul>
</div>
</div>
`,
            exercises: [
                {
                    question: 'Expand \\(\\log_3\\!\\left(\\dfrac{27x^2}{y}\\right)\\) using logarithm rules.',
                    hint: 'Apply the quotient rule first, then the product rule, then the power rule.',
                    solution: '\\(\\log_3\\!\\left(\\dfrac{27x^2}{y}\\right) = \\log_3(27) + \\log_3(x^2) - \\log_3(y) = 3 + 2\\log_3(x) - \\log_3(y)\\).'
                },
                {
                    question: 'Condense \\(3\\ln(x) + \\ln(y) - 2\\ln(z)\\) into a single logarithm.',
                    hint: 'Use the power rule to move coefficients into exponents, then combine with product/quotient rules.',
                    solution: '\\(3\\ln(x) + \\ln(y) - 2\\ln(z) = \\ln(x^3) + \\ln(y) - \\ln(z^2) = \\ln\\!\\left(\\dfrac{x^3 y}{z^2}\\right)\\).'
                },
                {
                    question: 'True or false: \\(\\log_2(16 + 16) = \\log_2(16) + \\log_2(16)\\). Explain.',
                    hint: 'Compute both sides separately.',
                    solution: 'False. The left side is \\(\\log_2(32) = 5\\). The right side is \\(4 + 4 = 8\\). The product rule applies to \\(\\log_2(16 \\cdot 16) = 8\\), not to a sum inside the logarithm.'
                }
            ],
            visualizations: [
                {
                    id: 'viz-log-rules',
                    title: 'Visualizing the Product Rule',
                    description: 'Adjust \\(a\\) and \\(b\\) to see that \\(\\log_{10}(a \\cdot b) = \\log_{10}(a) + \\log_{10}(b)\\). The number line shows how the logs add up.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { scale: 40 });
                        const ctx = viz.ctx;
                        let valA = 2, valB = 5;

                        VizEngine.createSlider(controls, 'a', 0.5, 20, valA, 0.5, v => { valA = v; draw(); });
                        VizEngine.createSlider(controls, 'b', 0.5, 20, valB, 0.5, v => { valB = v; draw(); });

                        function draw() {
                            viz.clear();
                            const W = viz.width, H = viz.height;

                            const logA = Math.log10(valA);
                            const logB = Math.log10(valB);
                            const logAB = Math.log10(valA * valB);

                            // Title
                            viz.screenText('Product Rule: log\u2081\u2080(a \u00b7 b) = log\u2081\u2080(a) + log\u2081\u2080(b)', W / 2, 30, viz.colors.white, 15);

                            // Show values
                            viz.screenText('a = ' + valA.toFixed(1) + '    b = ' + valB.toFixed(1) + '    a\u00b7b = ' + (valA * valB).toFixed(1), W / 2, 60, viz.colors.text, 13);

                            // Number line for log values
                            const lineY1 = 120, lineY2 = 200, lineY3 = 280;
                            const margin = 60;
                            const maxLog = 3;
                            const scale = (W - 2 * margin) / maxLog;

                            function logToX(v) { return margin + v * scale; }

                            // Draw log(a) bar
                            viz.screenText('log\u2081\u2080(a) = ' + logA.toFixed(3), W / 2, lineY1 - 25, viz.colors.blue, 13);
                            ctx.fillStyle = viz.colors.blue + '44';
                            ctx.fillRect(logToX(0), lineY1 - 10, logA * scale, 20);
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.strokeRect(logToX(0), lineY1 - 10, logA * scale, 20);

                            // Draw log(b) bar
                            viz.screenText('log\u2081\u2080(b) = ' + logB.toFixed(3), W / 2, lineY2 - 25, viz.colors.teal, 13);
                            ctx.fillStyle = viz.colors.teal + '44';
                            ctx.fillRect(logToX(0), lineY2 - 10, logB * scale, 20);
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                            ctx.strokeRect(logToX(0), lineY2 - 10, logB * scale, 20);

                            // Draw log(a*b) bar = log(a) + log(b) stacked
                            viz.screenText('log\u2081\u2080(a\u00b7b) = ' + logAB.toFixed(3), W / 2, lineY3 - 25, viz.colors.orange, 13);
                            // log(a) portion
                            ctx.fillStyle = viz.colors.blue + '44';
                            ctx.fillRect(logToX(0), lineY3 - 10, logA * scale, 20);
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 1;
                            ctx.strokeRect(logToX(0), lineY3 - 10, logA * scale, 20);
                            // log(b) portion (appended)
                            ctx.fillStyle = viz.colors.teal + '44';
                            ctx.fillRect(logToX(logA), lineY3 - 10, logB * scale, 20);
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 1;
                            ctx.strokeRect(logToX(logA), lineY3 - 10, logB * scale, 20);
                            // Total outline
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.strokeRect(logToX(0), lineY3 - 10, logAB * scale, 20);

                            // Number line ticks
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            for (let t = 0; t <= maxLog; t += 0.5) {
                                const tx = logToX(t);
                                ctx.beginPath(); ctx.moveTo(tx, lineY3 + 15); ctx.lineTo(tx, lineY3 + 22); ctx.stroke();
                                viz.screenText(t.toFixed(1), tx, lineY3 + 32, viz.colors.text, 10);
                            }

                            // Equality check
                            const diff = Math.abs(logAB - (logA + logB));
                            viz.screenText('\u2714 log\u2081\u2080(' + (valA * valB).toFixed(1) + ') = ' + logA.toFixed(3) + ' + ' + logB.toFixed(3) + ' = ' + logAB.toFixed(3), W / 2, lineY3 + 55, viz.colors.green, 13);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ========== SECTION 3: Common & Natural Logarithms ==========
        {
            id: 'ch10-sec03',
            title: 'Common & Natural Logarithms',
            content: `
<h2>10.3 Common and Natural Logarithms</h2>

<p class="section-roadmap"><em>In this section you will learn about the two most important logarithm bases (10 and \\(e\\)), the notation conventions, and the change-of-base formula.</em></p>

<p>While logarithms can use any base \\(b &gt; 0\\), \\(b \\neq 1\\), two bases arise so often that they receive special notation.</p>

<div class="env-block definition">
<div class="env-title">Common and Natural Logarithms</div>
<div class="env-body">
<ul>
<li><strong>Common logarithm:</strong> \\(\\log(x) = \\log_{10}(x)\\). Used in pH calculations, decibel scales, and Richter magnitude.</li>
<li><strong>Natural logarithm:</strong> \\(\\ln(x) = \\log_e(x)\\), where \\(e \\approx 2.71828\\). The natural base arises from continuous growth and calculus.</li>
</ul>
</div>
</div>

<div class="env-block intuition">
<div class="env-title">Why \\(e\\)?</div>
<div class="env-body"><p>The number \\(e\\) is special because the function \\(f(x) = e^x\\) is the unique exponential function that equals its own rate of change (its derivative, in calculus terms). This makes \\(\\ln\\) the natural choice for modeling continuous processes like population growth, radioactive decay, and compound interest.</p>
</div>
</div>

<h3>The Change-of-Base Formula</h3>

<p>Your calculator likely has buttons for \\(\\log\\) and \\(\\ln\\) but not for \\(\\log_b\\) with an arbitrary base. The change-of-base formula lets you compute any logarithm using either of these.</p>

<div class="env-block theorem">
<div class="env-title">Change-of-Base Formula</div>
<div class="env-body">
<p>For any valid bases \\(a, b\\):</p>
\\[
\\log_b(x) = \\frac{\\log_a(x)}{\\log_a(b)} = \\frac{\\ln(x)}{\\ln(b)} = \\frac{\\log(x)}{\\log(b)}.
\\]
</div>
</div>

<div class="env-block example">
<div class="env-title">Example 10.3.1</div>
<div class="env-body">
<p>Compute \\(\\log_5(20)\\) using natural logarithms:</p>
\\[
\\log_5(20) = \\frac{\\ln(20)}{\\ln(5)} = \\frac{2.9957}{1.6094} \\approx 1.861.
\\]
<p>Check: \\(5^{1.861} \\approx 20\\). \\(\\checkmark\\)</p>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-log-base"></div>

<div class="env-block example">
<div class="env-title">Example 10.3.2</div>
<div class="env-body">
<p>Compare \\(\\log_2(x)\\), \\(\\ln(x)\\), and \\(\\log_{10}(x)\\) at \\(x = 100\\):</p>
<ul>
<li>\\(\\log_2(100) = \\frac{\\ln 100}{\\ln 2} \\approx 6.644\\)</li>
<li>\\(\\ln(100) \\approx 4.605\\)</li>
<li>\\(\\log_{10}(100) = 2\\)</li>
</ul>
<p>A smaller base means the log function grows faster (higher output for the same input).</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'Use the change-of-base formula to compute \\(\\log_7(50)\\). Round to three decimal places.',
                    hint: '\\(\\log_7(50) = \\frac{\\ln(50)}{\\ln(7)}\\). Use \\(\\ln(50) \\approx 3.912\\) and \\(\\ln(7) \\approx 1.946\\).',
                    solution: '\\(\\log_7(50) = \\frac{\\ln 50}{\\ln 7} \\approx \\frac{3.912}{1.946} \\approx 2.011\\).'
                },
                {
                    question: 'Solve \\(\\log(x) = 2.5\\) for \\(x\\).',
                    hint: 'Recall \\(\\log(x)\\) means \\(\\log_{10}(x)\\), so rewrite in exponential form.',
                    solution: '\\(\\log_{10}(x) = 2.5\\) means \\(x = 10^{2.5} = 10^2 \\cdot 10^{0.5} = 100\\sqrt{10} \\approx 316.23\\).'
                },
                {
                    question: 'Explain why \\(\\log_b(x)\\) is larger when \\(b\\) is smaller (for \\(x &gt; 1\\)).',
                    hint: 'Think about what \\(\\log_b(x)\\) measures: how many times you multiply by \\(b\\) to reach \\(x\\).',
                    solution: 'A smaller base \\(b\\) means each multiplication contributes less growth, so you need more multiplications (a larger exponent) to reach the same value \\(x\\). Hence \\(\\log_b(x)\\) is larger for smaller \\(b\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-log-base',
                    title: 'Logarithm Curves for Different Bases',
                    description: 'Drag the slider to change the base \\(b\\). Watch how the shape of \\(y = \\log_b(x)\\) stretches and compresses. Smaller bases give steeper curves.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { scale: 40, originX: 120, originY: 220 });
                        const ctx = viz.ctx;
                        let base = 2;

                        VizEngine.createSlider(controls, 'b', 1.5, 10, base, 0.1, v => { base = v; draw(); });

                        function drawCurve(f, xMin, xMax, color, lw) {
                            ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                            ctx.beginPath();
                            let started = false;
                            for (let i = 0; i <= 400; i++) {
                                const x = xMin + (xMax - xMin) * i / 400;
                                const y = f(x);
                                if (!isFinite(y) || Math.abs(y) > 15) { started = false; continue; }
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

                            // Reference curves (faint)
                            drawCurve(x => Math.log(x) / Math.log(2), 0.01, 14, viz.colors.purple + '55', 1.5);
                            drawCurve(x => Math.log(x) / Math.log(10), 0.01, 14, viz.colors.orange + '55', 1.5);
                            drawCurve(x => Math.log(x), 0.01, 14, viz.colors.green + '55', 1.5);

                            // Active curve
                            drawCurve(x => Math.log(x) / Math.log(base), 0.01, 14, viz.colors.blue, 3);

                            // Labels for reference curves
                            viz.drawText('log\u2082', 10, Math.log(10) / Math.log(2) + 0.5, viz.colors.purple + '88', 11);
                            viz.drawText('ln', 10, Math.log(10) + 0.5, viz.colors.green + '88', 11);
                            viz.drawText('log\u2081\u2080', 10, Math.log(10) / Math.log(10) + 0.5, viz.colors.orange + '88', 11);

                            // Active label
                            const labelX = 8;
                            const labelY = Math.log(labelX) / Math.log(base);
                            viz.drawText('log_' + base.toFixed(1), labelX + 1.5, labelY, viz.colors.blue, 13);

                            // Key point: (b, 1)
                            viz.drawPoint(base, 1, viz.colors.yellow, '(' + base.toFixed(1) + ', 1)', 5);
                            // Key point: (1, 0)
                            viz.drawPoint(1, 0, viz.colors.yellow, '(1, 0)', 5);

                            viz.screenText('All log curves pass through (1, 0) and (b, 1)', viz.width / 2, viz.height - 15, viz.colors.text, 12);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        },

        // ========== SECTION 4: Graphs of Logarithmic Functions ==========
        {
            id: 'ch10-sec04',
            title: 'Graphs of Logarithmic Functions',
            content: `
<h2>10.4 Graphs of Logarithmic Functions</h2>

<p class="section-roadmap"><em>In this section you will learn to graph logarithmic functions, identify domain, range, and asymptotes, and apply transformations (shifts and stretches).</em></p>

<h3>The Parent Function \\(y = \\log_b(x)\\)</h3>

<p>The basic logarithmic function \\(y = \\log_b(x)\\) (with \\(b &gt; 1\\)) has these features:</p>

<table class="data-table" style="margin:12px auto;border-collapse:collapse;text-align:center;">
<tr style="border-bottom:2px solid #30363d;"><th style="padding:4px 12px;">Property</th><th style="padding:4px 12px;">Value</th></tr>
<tr><td>Domain</td><td>\\((0, \\infty)\\)</td></tr>
<tr><td>Range</td><td>\\((-\\infty, \\infty)\\)</td></tr>
<tr><td>Vertical asymptote</td><td>\\(x = 0\\)</td></tr>
<tr><td>x-intercept</td><td>\\((1, 0)\\)</td></tr>
<tr><td>Key point</td><td>\\((b, 1)\\)</td></tr>
<tr><td>Behavior</td><td>Increasing, concave down</td></tr>
</table>

<h3>Transformations</h3>

<p>Transformations work the same way as for any function (Chapter 4). Given the general form</p>
\\[
y = a\\,\\log_b(x - h) + k,
\\]
<ul>
<li>\\(h\\): horizontal shift (right if \\(h &gt; 0\\), left if \\(h &lt; 0\\))</li>
<li>\\(k\\): vertical shift (up if \\(k &gt; 0\\), down if \\(k &lt; 0\\))</li>
<li>\\(a\\): vertical stretch/compression; if \\(a &lt; 0\\), reflection across x-axis</li>
<li>The vertical asymptote moves to \\(x = h\\)</li>
<li>The domain becomes \\((h, \\infty)\\)</li>
</ul>

<div class="env-block example">
<div class="env-title">Example 10.4.1</div>
<div class="env-body">
<p>Graph \\(y = \\log_2(x - 3) + 1\\):</p>
<ul>
<li>Start with the parent \\(y = \\log_2(x)\\).</li>
<li>Shift right 3 units and up 1 unit.</li>
<li>Vertical asymptote: \\(x = 3\\).</li>
<li>Domain: \\((3, \\infty)\\). Range: \\((-\\infty, \\infty)\\).</li>
<li>The point \\((1,0)\\) on the parent moves to \\((4, 1)\\).</li>
<li>The point \\((2,1)\\) on the parent moves to \\((5, 2)\\).</li>
</ul>
</div>
</div>

<div class="viz-placeholder" data-viz="viz-log-transform"></div>

<div class="env-block example">
<div class="env-title">Example 10.4.2</div>
<div class="env-body">
<p>Find the domain of \\(f(x) = \\ln(5 - x)\\).</p>
<p>The argument of the logarithm must be positive: \\(5 - x &gt; 0\\), so \\(x &lt; 5\\). Domain: \\((-\\infty, 5)\\).</p>
<p>The vertical asymptote is at \\(x = 5\\), and the graph is a reflection (decreasing).</p>
</div>
</div>

<div class="env-block remark">
<div class="env-title">Reading the Graph</div>
<div class="env-body"><p>Logarithmic growth is <em>very slow</em>. For example, \\(\\log_{10}(1{,}000{,}000) = 6\\). You need to go from 1 to a million on the x-axis to go from 0 to 6 on the y-axis. This slow growth is why logarithmic scales are used to display data that spans many orders of magnitude (earthquake magnitudes, sound intensity, pH).</p>
</div>
</div>
`,
            exercises: [
                {
                    question: 'State the domain, range, and vertical asymptote of \\(f(x) = \\log_3(x + 2) - 4\\).',
                    hint: 'The argument \\(x + 2\\) must be positive, so \\(x &gt; -2\\). The vertical asymptote is where the argument equals zero.',
                    solution: 'Domain: \\((-2, \\infty)\\). Range: \\((-\\infty, \\infty)\\). Vertical asymptote: \\(x = -2\\).'
                },
                {
                    question: 'Describe the transformations to obtain \\(y = -2\\ln(x - 1) + 3\\) from \\(y = \\ln(x)\\).',
                    hint: 'Identify \\(a = -2\\), \\(h = 1\\), and \\(k = 3\\) in \\(y = a\\ln(x - h) + k\\).',
                    solution: 'Shift right 1 unit, stretch vertically by factor 2, reflect across the x-axis (because \\(a = -2\\)), then shift up 3 units.'
                },
                {
                    question: 'Find the x-intercept of \\(g(x) = \\log_2(x) - 5\\).',
                    hint: 'Set \\(g(x) = 0\\) and solve for \\(x\\).',
                    solution: '\\(0 = \\log_2(x) - 5\\) gives \\(\\log_2(x) = 5\\), so \\(x = 2^5 = 32\\). The x-intercept is \\((32, 0)\\).'
                }
            ],
            visualizations: [
                {
                    id: 'viz-log-transform',
                    title: 'Logarithm Transformations Explorer',
                    description: 'Use the sliders to apply shifts and stretches to \\(y = a\\,\\log_2(x - h) + k\\). The dashed curve is the parent \\(y = \\log_2(x)\\).',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { scale: 30, originX: 180, originY: 220 });
                        const ctx = viz.ctx;
                        let a = 1, h = 0, k = 0;

                        VizEngine.createSlider(controls, 'a', -3, 3, a, 0.1, v => { a = v; draw(); });
                        VizEngine.createSlider(controls, 'h', -5, 5, h, 0.5, v => { h = v; draw(); });
                        VizEngine.createSlider(controls, 'k', -5, 5, k, 0.5, v => { k = v; draw(); });

                        function drawCurve(f, xMin, xMax, color, lw, dashed) {
                            if (dashed) ctx.setLineDash([6, 4]);
                            ctx.strokeStyle = color; ctx.lineWidth = lw || 2;
                            ctx.beginPath();
                            let started = false;
                            for (let i = 0; i <= 500; i++) {
                                const x = xMin + (xMax - xMin) * i / 500;
                                const y = f(x);
                                if (!isFinite(y) || Math.abs(y) > 20) { started = false; continue; }
                                const [sx, sy] = viz.toScreen(x, y);
                                if (sx < -10 || sx > viz.width + 10 || sy < -10 || sy > viz.height + 10) { started = false; continue; }
                                if (!started) { ctx.moveTo(sx, sy); started = true; }
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                            if (dashed) ctx.setLineDash([]);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            // Parent function (dashed)
                            drawCurve(x => Math.log2(x), 0.01, 20, viz.colors.blue + '55', 1.5, true);

                            // Asymptote for parent
                            const [asx0] = viz.toScreen(0, 0);
                            ctx.strokeStyle = viz.colors.red + '33'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(asx0, 0); ctx.lineTo(asx0, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Transformed function
                            const fn = x => {
                                const arg = x - h;
                                if (arg <= 0) return NaN;
                                return a * Math.log2(arg) + k;
                            };
                            drawCurve(fn, h + 0.01, 20, viz.colors.teal, 2.5, false);

                            // Transformed asymptote
                            const [asxH] = viz.toScreen(h, 0);
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 3]);
                            ctx.beginPath(); ctx.moveTo(asxH, 0); ctx.lineTo(asxH, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Key point: (h+1, k) maps from (1, 0)
                            const kpx = h + 1, kpy = k;
                            viz.drawPoint(kpx, kpy, viz.colors.orange, '(' + kpx.toFixed(1) + ', ' + kpy.toFixed(1) + ')', 5);

                            // Key point: (h+2, a+k) maps from (2, 1)
                            const kpx2 = h + 2, kpy2 = a + k;
                            viz.drawPoint(kpx2, kpy2, viz.colors.orange, '(' + kpx2.toFixed(1) + ', ' + kpy2.toFixed(1) + ')', 5);

                            // Info
                            viz.screenText('Asymptote: x = ' + h.toFixed(1), viz.width - 10, 20, viz.colors.red, 12, 'right');
                            viz.screenText('Domain: (' + h.toFixed(1) + ', \u221e)', viz.width - 10, 38, viz.colors.text, 12, 'right');
                            viz.screenText('y = ' + a.toFixed(1) + ' log\u2082(x - ' + h.toFixed(1) + ') + ' + k.toFixed(1), viz.width / 2, viz.height - 12, viz.colors.teal, 13);
                        }

                        draw();
                        return viz;
                    }
                }
            ]
        }
    ]
});
