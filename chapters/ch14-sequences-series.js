// === Chapter 14: Sequences & Series ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch14',
    number: 14,
    title: 'Sequences & Series',
    subtitle: 'Patterns in numbers: arithmetic and geometric progressions, and the art of adding them up',
    sections: [
        // ============================================================
        // Section 1: Arithmetic Sequences
        // ============================================================
        {
            id: 'arithmetic-sequences',
            title: 'Arithmetic Sequences',
            content: `
<h2>Arithmetic Sequences</h2>

<p>An <strong>arithmetic sequence</strong> is a list of numbers where you add the same value each time to get the next term. That constant step is called the <strong>common difference</strong>.</p>

<div class="env-block definition">
<div class="env-label">Definition 14.1 — Arithmetic Sequence</div>
<p>A sequence \\(a_1, a_2, a_3, \\ldots\\) is <strong>arithmetic</strong> if there exists a constant \\(d\\) such that</p>
\\[a_{n+1} = a_n + d \\quad \\text{for all } n \\ge 1.\\]
<p>The constant \\(d = a_{n+1} - a_n\\) is the <strong>common difference</strong>.</p>
</div>

<div class="env-block example">
<div class="env-label">Example 14.1</div>
<p>The sequence \\(3, 7, 11, 15, 19, \\ldots\\) is arithmetic with first term \\(a_1 = 3\\) and common difference \\(d = 4\\).</p>
</div>

<div class="env-block theorem">
<div class="env-label">Formula 14.1 — nth Term of an Arithmetic Sequence</div>
<p>The \\(n\\)th term of an arithmetic sequence with first term \\(a_1\\) and common difference \\(d\\) is</p>
\\[a_n = a_1 + (n - 1)d.\\]
</div>

<p>This formula tells you any term directly without listing all previous terms. For the sequence \\(3, 7, 11, 15, \\ldots\\), the 100th term is \\(a_{100} = 3 + 99 \\cdot 4 = 399\\).</p>

<div class="env-block theorem">
<div class="env-label">Formula 14.2 — Sum of an Arithmetic Series</div>
<p>The sum of the first \\(n\\) terms of an arithmetic sequence is</p>
\\[S_n = \\frac{n}{2}(a_1 + a_n) = \\frac{n}{2}\\bigl[2a_1 + (n-1)d\\bigr].\\]
</div>

<p>The idea behind this formula is elegant: pair the first term with the last, the second with the second-to-last, and so on. Each pair has the same sum \\(a_1 + a_n\\), and there are \\(n/2\\) such pairs.</p>

<div class="env-block example">
<div class="env-label">Example 14.2</div>
<p>Find the sum \\(2 + 5 + 8 + 11 + \\cdots + 302\\).</p>
<p>Here \\(a_1 = 2\\), \\(d = 3\\), and \\(a_n = 302\\). First find \\(n\\): \\(302 = 2 + (n-1)(3)\\) gives \\(n = 101\\). Then \\(S_{101} = \\frac{101}{2}(2 + 302) = 101 \\cdot 152 = 15{,}352\\).</p>
</div>

<div class="viz-placeholder" data-viz="arith-bar-viz"></div>
`,
            visualizations: [
                {
                    id: 'arith-bar-viz',
                    title: 'Arithmetic Sequence: Bar Chart',
                    description: 'Adjust \\(a_1\\) and \\(d\\) to see how the terms grow linearly. The dashed line shows the linear trend \\(a_n = a_1 + (n-1)d\\).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 360,
                            scale: 30, originX: 50, originY: 310
                        });
                        var a1 = 2, d = 3;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var nTerms = 12;
                            var maxVal = a1 + (nTerms - 1) * d;
                            var minVal = a1 + (d < 0 ? (nTerms - 1) * d : 0);
                            var absMax = Math.max(Math.abs(maxVal), Math.abs(minVal), 1);
                            var yScale = (viz.originY - 40) / absMax;
                            var barW = (viz.width - 80) / nTerms;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(40, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(40, 10); ctx.lineTo(40, viz.height - 20); ctx.stroke();

                            // Bars and labels
                            for (var n = 1; n <= nTerms; n++) {
                                var val = a1 + (n - 1) * d;
                                var bh = val * yScale;
                                var bx = 40 + (n - 1) * barW + 4;
                                var by = viz.originY - Math.max(bh, 0);
                                var color = val >= 0 ? viz.colors.blue : viz.colors.red;
                                ctx.fillStyle = color + 'cc';
                                ctx.fillRect(bx, by, barW - 8, Math.abs(bh));
                                ctx.strokeStyle = color; ctx.lineWidth = 1;
                                ctx.strokeRect(bx, by, barW - 8, Math.abs(bh));

                                // Term label
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText('n=' + n, bx + (barW - 8) / 2, viz.originY + 4);

                                // Value label
                                ctx.fillStyle = viz.colors.white; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textBaseline = val >= 0 ? 'bottom' : 'top';
                                ctx.fillText(val.toFixed(1), bx + (barW - 8) / 2, by - 2 * (val >= 0 ? 1 : -1));
                            }

                            // Trend line
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            for (var n = 1; n <= nTerms; n++) {
                                var val = a1 + (n - 1) * d;
                                var px = 40 + (n - 1) * barW + barW / 2;
                                var py = viz.originY - val * yScale;
                                n === 1 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Info
                            ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('a\u2081 = ' + a1.toFixed(1) + ',  d = ' + d.toFixed(1), 50, 12);
                            var sum = nTerms / 2 * (2 * a1 + (nTerms - 1) * d);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('S\u2081\u2082 = ' + sum.toFixed(1), 50, 30);
                        }

                        VizEngine.createSlider(controls, 'a\u2081', -5, 10, 2, 0.5, function(v) { a1 = v; draw(); });
                        VizEngine.createSlider(controls, 'd', -4, 6, 3, 0.5, function(v) { d = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'An arithmetic sequence has \\(a_3 = 11\\) and \\(a_7 = 27\\). Find \\(a_1\\), \\(d\\), and \\(a_{20}\\).',
                    hint: 'Use \\(a_7 - a_3 = 4d\\) to find \\(d\\), then back-solve for \\(a_1\\).',
                    solution: '\\(a_7 - a_3 = 4d\\), so \\(27 - 11 = 4d\\) gives \\(d = 4\\). Then \\(a_3 = a_1 + 2d\\), so \\(11 = a_1 + 8\\) gives \\(a_1 = 3\\). Finally, \\(a_{20} = 3 + 19 \\cdot 4 = 79\\).'
                },
                {
                    question: 'Find the sum of the first 50 positive odd numbers: \\(1 + 3 + 5 + \\cdots + 99\\).',
                    hint: 'The positive odd numbers form an arithmetic sequence with \\(a_1 = 1\\) and \\(d = 2\\).',
                    solution: '\\(S_{50} = \\frac{50}{2}(1 + 99) = 25 \\times 100 = 2500\\). (In fact, the sum of the first \\(n\\) odd numbers is always \\(n^2\\).)'
                },
                {
                    question: 'If \\(S_n = 3n^2 + 2n\\) for an arithmetic series, find the common difference \\(d\\).',
                    hint: 'Compute \\(a_n = S_n - S_{n-1}\\) and verify it is linear in \\(n\\).',
                    solution: '\\(a_n = S_n - S_{n-1} = (3n^2 + 2n) - (3(n-1)^2 + 2(n-1)) = 6n - 1\\). The common difference is \\(d = a_{n+1} - a_n = 6\\).'
                }
            ]
        },

        // ============================================================
        // Section 2: Geometric Sequences
        // ============================================================
        {
            id: 'geometric-sequences',
            title: 'Geometric Sequences',
            content: `
<h2>Geometric Sequences</h2>

<p>While arithmetic sequences grow by <em>adding</em> a constant, geometric sequences grow by <em>multiplying</em> by a constant. This gives rise to exponential growth (or decay), which appears everywhere from compound interest to population models.</p>

<div class="env-block definition">
<div class="env-label">Definition 14.2 — Geometric Sequence</div>
<p>A sequence \\(a_1, a_2, a_3, \\ldots\\) is <strong>geometric</strong> if there exists a constant \\(r \\neq 0\\) such that</p>
\\[a_{n+1} = a_n \\cdot r \\quad \\text{for all } n \\ge 1.\\]
<p>The constant \\(r = \\dfrac{a_{n+1}}{a_n}\\) is the <strong>common ratio</strong>.</p>
</div>

<div class="env-block example">
<div class="env-label">Example 14.3</div>
<p>The sequence \\(5, 15, 45, 135, \\ldots\\) is geometric with \\(a_1 = 5\\) and \\(r = 3\\). Each term is three times the previous one.</p>
</div>

<div class="env-block theorem">
<div class="env-label">Formula 14.3 — nth Term of a Geometric Sequence</div>
<p>The \\(n\\)th term of a geometric sequence with first term \\(a_1\\) and common ratio \\(r\\) is</p>
\\[a_n = a_1 \\cdot r^{n-1}.\\]
</div>

<div class="env-block theorem">
<div class="env-label">Formula 14.4 — Sum of a Finite Geometric Series</div>
<p>The sum of the first \\(n\\) terms of a geometric sequence (with \\(r \\neq 1\\)) is</p>
\\[S_n = a_1 \\cdot \\frac{1 - r^n}{1 - r}.\\]
</div>

<p>The derivation is clever: multiply \\(S_n\\) by \\(r\\), then subtract to cancel most terms.</p>

<div class="env-block example">
<div class="env-label">Example 14.4</div>
<p>Find \\(S_6\\) for the geometric sequence \\(2, 6, 18, 54, \\ldots\\)</p>
<p>Here \\(a_1 = 2\\), \\(r = 3\\), \\(n = 6\\). So \\(S_6 = 2 \\cdot \\dfrac{1 - 3^6}{1 - 3} = 2 \\cdot \\dfrac{1 - 729}{-2} = 728\\).</p>
</div>

<div class="viz-placeholder" data-viz="geom-bar-viz"></div>
`,
            visualizations: [
                {
                    id: 'geom-bar-viz',
                    title: 'Geometric Sequence: Exponential Bars',
                    description: 'Adjust \\(a_1\\) and \\(r\\) to see exponential growth (\\(|r| \\gt 1\\)) or decay (\\(|r| \\lt 1\\)). Negative \\(r\\) produces alternating signs.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 360,
                            scale: 30, originX: 50, originY: 290
                        });
                        var a1 = 2, r = 1.5;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var nTerms = 10;
                            var terms = [];
                            for (var n = 1; n <= nTerms; n++) {
                                terms.push(a1 * Math.pow(r, n - 1));
                            }
                            var absMax = Math.max.apply(null, terms.map(function(t) { return Math.abs(t); }));
                            if (absMax < 0.01) absMax = 1;
                            var yScale = (viz.originY - 50) / absMax;
                            var barW = (viz.width - 80) / nTerms;

                            // Axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(40, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(40, 10); ctx.lineTo(40, viz.height - 20); ctx.stroke();

                            // Bars
                            for (var i = 0; i < nTerms; i++) {
                                var val = terms[i];
                                var bh = val * yScale;
                                var bx = 40 + i * barW + 4;
                                var by = viz.originY - Math.max(bh, 0);
                                var color = val >= 0 ? viz.colors.teal : viz.colors.red;
                                ctx.fillStyle = color + 'bb';
                                ctx.fillRect(bx, by, barW - 8, Math.abs(bh));
                                ctx.strokeStyle = color; ctx.lineWidth = 1;
                                ctx.strokeRect(bx, by, barW - 8, Math.abs(bh));

                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText('n=' + (i + 1), bx + (barW - 8) / 2, viz.originY + 4);

                                var displayVal = Math.abs(val) > 999 ? val.toExponential(1) : val.toFixed(1);
                                ctx.fillStyle = viz.colors.white; ctx.font = '9px -apple-system,sans-serif';
                                ctx.textBaseline = val >= 0 ? 'bottom' : 'top';
                                var labelY = by + (val >= 0 ? -3 : Math.abs(bh) + 3);
                                ctx.fillText(displayVal, bx + (barW - 8) / 2, labelY);
                            }

                            // Envelope curve
                            ctx.strokeStyle = viz.colors.orange + 'aa'; ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            for (var i = 0; i < nTerms; i++) {
                                var px = 40 + i * barW + barW / 2;
                                var py = viz.originY - terms[i] * yScale;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Info
                            ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('a\u2081 = ' + a1.toFixed(1) + ',  r = ' + r.toFixed(2), 50, 12);
                            var Sn = Math.abs(r - 1) < 0.001 ? a1 * nTerms : a1 * (1 - Math.pow(r, nTerms)) / (1 - r);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('S\u2081\u2080 = ' + (Math.abs(Sn) > 9999 ? Sn.toExponential(2) : Sn.toFixed(2)), 50, 30);
                        }

                        VizEngine.createSlider(controls, 'a\u2081', 0.5, 5, 2, 0.5, function(v) { a1 = v; draw(); });
                        VizEngine.createSlider(controls, 'r', -2, 3, 1.5, 0.1, function(v) { r = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A geometric sequence has \\(a_2 = 12\\) and \\(a_5 = 324\\). Find the common ratio \\(r\\) and the first term \\(a_1\\).',
                    hint: 'Use \\(a_5 = a_2 \\cdot r^3\\) to find \\(r\\), then solve for \\(a_1\\).',
                    solution: '\\(a_5 = a_2 \\cdot r^3\\), so \\(324 = 12 \\cdot r^3\\) gives \\(r^3 = 27\\), hence \\(r = 3\\). Then \\(a_2 = a_1 \\cdot r\\), so \\(12 = 3a_1\\) gives \\(a_1 = 4\\).'
                },
                {
                    question: 'Find the sum \\(1 + 2 + 4 + 8 + \\cdots + 2^{10}\\).',
                    hint: 'This is a geometric series with \\(a_1 = 1\\) and \\(r = 2\\). How many terms are there?',
                    solution: 'There are 11 terms (from \\(2^0\\) to \\(2^{10}\\)). \\(S_{11} = 1 \\cdot \\dfrac{1 - 2^{11}}{1 - 2} = \\dfrac{1 - 2048}{-1} = 2047\\).'
                },
                {
                    question: 'A ball is dropped from a height of 10 meters and bounces to \\(\\frac{3}{5}\\) of its previous height each time. What total distance does it travel in the first 5 bounces (up and down)?',
                    hint: 'The ball falls 10 m, then bounces up \\(10 \\cdot \\frac{3}{5}\\), falls the same, bounces up \\(10 \\cdot (\\frac{3}{5})^2\\), etc.',
                    solution: 'Initial drop: 10 m. Each bounce: the ball goes up and then down by the same height. The bounce heights form a geometric sequence: \\(6, 3.6, 2.16, 1.296, 0.7776\\). Total = \\(10 + 2(6 + 3.6 + 2.16 + 1.296 + 0.7776) = 10 + 2(13.8336) = 37.67\\) m.'
                }
            ]
        },

        // ============================================================
        // Section 3: Infinite Geometric Series
        // ============================================================
        {
            id: 'infinite-geometric-series',
            title: 'Infinite Geometric Series',
            content: `
<h2>Infinite Geometric Series</h2>

<p>What happens if a geometric series never stops? Can we add infinitely many numbers and get a finite answer? Surprisingly, yes, provided the terms shrink fast enough.</p>

<div class="env-block theorem">
<div class="env-label">Theorem 14.1 — Infinite Geometric Series</div>
<p>The infinite geometric series \\(\\displaystyle\\sum_{n=1}^{\\infty} a_1 \\cdot r^{n-1}\\) converges if and only if \\(|r| \\lt 1\\). When it converges,</p>
\\[\\sum_{n=1}^{\\infty} a_1 \\cdot r^{n-1} = \\frac{a_1}{1 - r}.\\]
<p>If \\(|r| \\ge 1\\), the series diverges (the partial sums grow without bound or oscillate).</p>
</div>

<p>The key condition is \\(|r| \\lt 1\\). When the ratio is smaller than 1 in absolute value, each successive term contributes less and less, so the total remains bounded. When \\(|r| \\ge 1\\), the terms do not shrink, and the sum explodes.</p>

<div class="env-block example">
<div class="env-label">Example 14.5</div>
<p>\\(\\displaystyle\\sum_{n=0}^{\\infty} \\frac{1}{2^n} = \\frac{1}{1 - 1/2} = 2\\).</p>
<p>Each term adds half of what is remaining: \\(1 + 0.5 + 0.25 + 0.125 + \\cdots\\) approaches 2.</p>
</div>

<div class="env-block example">
<div class="env-label">Example 14.6</div>
<p>Express the repeating decimal \\(0.\\overline{36} = 0.363636\\ldots\\) as a fraction.</p>
<p>\\(0.\\overline{36} = \\frac{36}{100} + \\frac{36}{10000} + \\cdots = \\frac{36/100}{1 - 1/100} = \\frac{36}{99} = \\frac{4}{11}\\).</p>
</div>

<div class="viz-placeholder" data-viz="infinite-geom-viz"></div>
`,
            visualizations: [
                {
                    id: 'infinite-geom-viz',
                    title: 'Partial Sums of a Geometric Series',
                    description: 'Watch the partial sums \\(S_N = a_1 \\frac{1-r^N}{1-r}\\) approach the limit \\(\\frac{a_1}{1-r}\\) when \\(|r| \\lt 1\\), or diverge when \\(|r| \\ge 1\\).',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 380,
                            scale: 20, originX: 55, originY: 320
                        });
                        var a1 = 1, r = 0.5;

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var maxN = 20;
                            var sums = [];
                            var s = 0;
                            for (var n = 1; n <= maxN; n++) {
                                s += a1 * Math.pow(r, n - 1);
                                sums.push(s);
                            }
                            var converges = Math.abs(r) < 1;
                            var limit = converges ? a1 / (1 - r) : null;

                            // Determine y-range
                            var yVals = sums.slice();
                            if (limit !== null) yVals.push(limit);
                            var yMin = Math.min.apply(null, yVals.concat([0]));
                            var yMax = Math.max.apply(null, yVals.concat([0]));
                            var yRange = yMax - yMin || 1;
                            var plotH = viz.originY - 50;
                            var yScale = plotH / (yRange * 1.2);
                            var yOff = viz.originY;

                            // Grid lines
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= maxN; gx += 5) {
                                var sx = 55 + gx * (viz.width - 70) / maxN;
                                ctx.beginPath(); ctx.moveTo(sx, 20); ctx.lineTo(sx, viz.height - 30); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(55, yOff); ctx.lineTo(viz.width, yOff); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(55, 20); ctx.lineTo(55, viz.height - 30); ctx.stroke();

                            // n-axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var lx = 5; lx <= maxN; lx += 5) {
                                ctx.fillText(lx, 55 + lx * (viz.width - 70) / maxN, yOff + 4);
                            }

                            // Limit line
                            if (converges && limit !== null) {
                                var limY = yOff - (limit - yMin + yRange * 0.1) * yScale;
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath(); ctx.moveTo(55, limY); ctx.lineTo(viz.width, limY); ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = viz.colors.orange; ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
                                ctx.fillText('Limit = ' + limit.toFixed(3), viz.width - 10, limY - 4);
                            }

                            // Plot partial sums
                            var prev = null;
                            for (var n = 0; n < maxN; n++) {
                                var px = 55 + (n + 1) * (viz.width - 70) / maxN;
                                var py = yOff - (sums[n] - yMin + yRange * 0.1) * yScale;
                                py = Math.max(25, Math.min(viz.height - 35, py));

                                if (prev) {
                                    ctx.strokeStyle = viz.colors.blue + '66'; ctx.lineWidth = 1;
                                    ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(px, py); ctx.stroke();
                                }

                                ctx.fillStyle = converges ? viz.colors.blue : viz.colors.red;
                                ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill();
                                prev = [px, py];
                            }

                            // Info text
                            ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('a\u2081 = ' + a1.toFixed(1) + ',  r = ' + r.toFixed(2), 60, 12);
                            ctx.fillStyle = converges ? viz.colors.green : viz.colors.red;
                            ctx.fillText(converges ? 'CONVERGES' : 'DIVERGES', 60, 30);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('S\u2082\u2080 = ' + sums[maxN - 1].toFixed(4), 60, 48);
                        }

                        VizEngine.createSlider(controls, 'a\u2081', 0.5, 5, 1, 0.5, function(v) { a1 = v; draw(); });
                        VizEngine.createSlider(controls, 'r', -1.2, 1.2, 0.5, 0.05, function(v) { r = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Determine whether \\(\\displaystyle\\sum_{n=1}^{\\infty} 3 \\cdot \\left(\\frac{2}{5}\\right)^{n-1}\\) converges. If so, find its sum.',
                    hint: 'Identify \\(a_1\\) and \\(r\\), and check if \\(|r| \\lt 1\\).',
                    solution: 'Here \\(a_1 = 3\\) and \\(r = \\frac{2}{5}\\). Since \\(|r| = 0.4 \\lt 1\\), the series converges. \\(S = \\dfrac{3}{1 - 2/5} = \\dfrac{3}{3/5} = 5\\).'
                },
                {
                    question: 'Express \\(0.\\overline{7} = 0.7777\\ldots\\) as a fraction.',
                    hint: 'Write it as \\(\\frac{7}{10} + \\frac{7}{100} + \\frac{7}{1000} + \\cdots\\).',
                    solution: 'This is a geometric series with \\(a_1 = 7/10\\) and \\(r = 1/10\\). \\(S = \\dfrac{7/10}{1 - 1/10} = \\dfrac{7/10}{9/10} = \\dfrac{7}{9}\\).'
                },
                {
                    question: 'A ball is dropped from height \\(h\\) and bounces to \\(\\frac{3}{4}\\) of its previous height each time, forever. Show that the total distance traveled is \\(7h\\).',
                    hint: 'Total distance = \\(h\\) (initial drop) + \\(2 \\times\\) (sum of all bounce heights). The bounce heights form an infinite geometric series.',
                    solution: 'The bounce heights are \\(\\frac{3h}{4}, \\left(\\frac{3}{4}\\right)^2 h, \\ldots\\), an infinite geometric series with \\(a_1 = \\frac{3h}{4}\\) and \\(r = \\frac{3}{4}\\). Sum = \\(\\frac{3h/4}{1 - 3/4} = 3h\\). Total distance = \\(h + 2(3h) = 7h\\).'
                }
            ]
        },

        // ============================================================
        // Section 4: Sigma Notation & Series
        // ============================================================
        {
            id: 'sigma-notation',
            title: 'Sigma Notation & Series',
            content: `
<h2>Sigma Notation & Series</h2>

<p>Sigma notation (\\(\\Sigma\\)) gives us a compact way to write sums. Instead of writing out every term, we specify a formula and a range.</p>

<div class="env-block definition">
<div class="env-label">Definition 14.3 — Sigma Notation</div>
<p>The expression \\(\\displaystyle\\sum_{k=m}^{n} a_k\\) means</p>
\\[\\sum_{k=m}^{n} a_k = a_m + a_{m+1} + a_{m+2} + \\cdots + a_n.\\]
<p>Here \\(k\\) is the <strong>index</strong>, \\(m\\) is the <strong>lower limit</strong>, and \\(n\\) is the <strong>upper limit</strong>.</p>
</div>

<div class="env-block example">
<div class="env-label">Example 14.7</div>
<p>\\(\\displaystyle\\sum_{k=1}^{5} k^2 = 1^2 + 2^2 + 3^2 + 4^2 + 5^2 = 1 + 4 + 9 + 16 + 25 = 55\\).</p>
</div>

<div class="env-block theorem">
<div class="env-label">Theorem 14.2 — Useful Summation Formulas</div>
<p>For any positive integer \\(n\\):</p>
<ol>
<li>\\(\\displaystyle\\sum_{k=1}^{n} 1 = n\\)</li>
<li>\\(\\displaystyle\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}\\)</li>
<li>\\(\\displaystyle\\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}\\)</li>
<li>\\(\\displaystyle\\sum_{k=1}^{n} k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2\\)</li>
</ol>
</div>

<div class="env-block theorem">
<div class="env-label">Theorem 14.3 — Properties of Summation</div>
<ol>
<li>\\(\\displaystyle\\sum_{k=m}^{n} c \\cdot a_k = c \\cdot \\sum_{k=m}^{n} a_k\\) (constant factor)</li>
<li>\\(\\displaystyle\\sum_{k=m}^{n} (a_k \\pm b_k) = \\sum_{k=m}^{n} a_k \\pm \\sum_{k=m}^{n} b_k\\) (split sums)</li>
</ol>
</div>

<div class="env-block definition">
<div class="env-label">Definition 14.4 — Telescoping Sum</div>
<p>A <strong>telescoping sum</strong> has the form \\(\\displaystyle\\sum_{k=1}^{n}(b_k - b_{k+1})\\). Most terms cancel in pairs, leaving</p>
\\[\\sum_{k=1}^{n}(b_k - b_{k+1}) = b_1 - b_{n+1}.\\]
</div>

<div class="env-block example">
<div class="env-label">Example 14.8</div>
<p>Evaluate \\(\\displaystyle\\sum_{k=1}^{100} \\frac{1}{k(k+1)}\\).</p>
<p>Using partial fractions: \\(\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}\\). This is telescoping:</p>
\\[\\sum_{k=1}^{100} \\left(\\frac{1}{k} - \\frac{1}{k+1}\\right) = 1 - \\frac{1}{101} = \\frac{100}{101}.\\]
</div>

<div class="viz-placeholder" data-viz="sigma-expander-viz"></div>
`,
            visualizations: [
                {
                    id: 'sigma-expander-viz',
                    title: 'Sigma Notation Expander',
                    description: 'Watch terms being added one by one. Choose different formulas and see how the running total builds up.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 380,
                            scale: 20, originX: 55, originY: 330
                        });
                        var nTerms = 8;
                        var formulaChoice = 0;

                        var formulas = [
                            { name: 'k', fn: function(k) { return k; }, label: '\u03A3 k' },
                            { name: 'k\u00B2', fn: function(k) { return k * k; }, label: '\u03A3 k\u00B2' },
                            { name: '1/k', fn: function(k) { return 1 / k; }, label: '\u03A3 1/k' },
                            { name: '(-1)^k \u00B7 k', fn: function(k) { return Math.pow(-1, k) * k; }, label: '\u03A3 (-1)^k k' }
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var f = formulas[formulaChoice];
                            var terms = [];
                            var partials = [];
                            var running = 0;
                            for (var k = 1; k <= nTerms; k++) {
                                var val = f.fn(k);
                                terms.push(val);
                                running += val;
                                partials.push(running);
                            }

                            var allVals = terms.concat(partials).concat([0]);
                            var absMax = Math.max.apply(null, allVals.map(function(v) { return Math.abs(v); }));
                            if (absMax < 0.5) absMax = 1;
                            var plotH = viz.originY - 60;
                            var yScale = plotH / (absMax * 1.3);
                            var colW = (viz.width - 70) / nTerms;

                            // Axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(55, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();

                            // Draw individual term bars (thin, left half)
                            for (var i = 0; i < nTerms; i++) {
                                var val = terms[i];
                                var bh = val * yScale;
                                var bx = 55 + i * colW + 4;
                                var by = viz.originY - Math.max(bh, 0);
                                var halfW = (colW - 12) / 2;

                                // Individual term bar
                                var tColor = val >= 0 ? viz.colors.blue : viz.colors.red;
                                ctx.fillStyle = tColor + '99';
                                ctx.fillRect(bx, by, halfW, Math.abs(bh));

                                // Running sum bar (right half)
                                var sVal = partials[i];
                                var sh = sVal * yScale;
                                var sby = viz.originY - Math.max(sh, 0);
                                var sColor = sVal >= 0 ? viz.colors.teal : viz.colors.orange;
                                ctx.fillStyle = sColor + '99';
                                ctx.fillRect(bx + halfW + 4, sby, halfW, Math.abs(sh));

                                // Labels
                                ctx.fillStyle = viz.colors.text; ctx.font = '9px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText('k=' + (i + 1), bx + (colW - 12) / 2, viz.originY + 4);

                                // Term value
                                ctx.fillStyle = tColor; ctx.font = '9px -apple-system,sans-serif';
                                ctx.textBaseline = val >= 0 ? 'bottom' : 'top';
                                ctx.fillText(val.toFixed(2), bx + halfW / 2, by + (val >= 0 ? -2 : Math.abs(bh) + 2));
                            }

                            // Connecting line for running sum
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var i = 0; i < nTerms; i++) {
                                var px = 55 + i * colW + 4 + (colW - 12) * 0.75;
                                var py = viz.originY - partials[i] * yScale;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Legend and total
                            ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText(f.label + ', n = ' + nTerms, 60, 10);

                            ctx.fillStyle = viz.colors.blue; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Term a_k', 60, 30);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Running sum S_k', 180, 30);

                            ctx.fillStyle = viz.colors.green; ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Total S_' + nTerms + ' = ' + partials[nTerms - 1].toFixed(3), 340, 10);
                        }

                        VizEngine.createSlider(controls, 'n (terms)', 1, 15, 8, 1, function(v) { nTerms = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'Formula', 0, 3, 0, 1, function(v) { formulaChoice = Math.round(v); draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Write out and evaluate \\(\\displaystyle\\sum_{k=2}^{6} (2k - 1)\\).',
                    hint: 'Substitute \\(k = 2, 3, 4, 5, 6\\) into the formula and add.',
                    solution: '\\(\\sum_{k=2}^{6} (2k-1) = 3 + 5 + 7 + 9 + 11 = 35\\). Alternatively, this is an arithmetic series with \\(a_1 = 3\\), \\(d = 2\\), \\(n = 5\\): \\(S_5 = \\frac{5}{2}(3 + 11) = 35\\).'
                },
                {
                    question: 'Using the formula \\(\\displaystyle\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}\\), evaluate \\(\\displaystyle\\sum_{k=1}^{100} (3k + 2)\\).',
                    hint: 'Split: \\(\\sum (3k+2) = 3\\sum k + \\sum 2\\).',
                    solution: '\\(\\sum_{k=1}^{100}(3k+2) = 3 \\cdot \\frac{100 \\cdot 101}{2} + 2 \\cdot 100 = 3 \\cdot 5050 + 200 = 15{,}150 + 200 = 15{,}350\\).'
                },
                {
                    question: 'Evaluate the telescoping sum \\(\\displaystyle\\sum_{k=1}^{50} \\left(\\frac{1}{k} - \\frac{1}{k+2}\\right)\\).',
                    hint: 'Write out the first few and last few terms. What survives after cancellation?',
                    solution: '<p>Expand: \\((\\frac{1}{1}-\\frac{1}{3}) + (\\frac{1}{2}-\\frac{1}{4}) + (\\frac{1}{3}-\\frac{1}{5}) + \\cdots + (\\frac{1}{50}-\\frac{1}{52})\\).</p><p>After cancellation, the surviving terms are \\(\\frac{1}{1} + \\frac{1}{2} - \\frac{1}{51} - \\frac{1}{52} = \\frac{3}{2} - \\frac{103}{2652} = \\frac{3876}{5304} - \\frac{206}{5304} = \\frac{1325}{1802}\\). Simplifying: \\(\\frac{1}{1} + \\frac{1}{2} - \\frac{1}{51} - \\frac{1}{52} = \\frac{3}{2} - \\frac{103}{2652} = \\frac{3875}{2652}\\).</p>'
                }
            ]
        }
    ]
});
