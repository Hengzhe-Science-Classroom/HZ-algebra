// === Chapter 12: Systems of Equations ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch12',
    number: 12,
    title: 'Systems of Equations',
    subtitle: 'Solving systems by graphing, substitution, elimination, and Gaussian elimination',
    sections: [

        // ========== SECTION 1: Systems of Two Linear Equations ==========
        {
            id: 'ch12-sec01',
            title: 'Systems of Two Linear Equations',
            content: `
<h2>12.1 Systems of Two Linear Equations</h2>

<div class="env-block intuition">
<strong>Why systems?</strong> So far we have solved equations in one variable. But many real-world problems involve two or more unknowns that are linked by several conditions simultaneously. A <em>system of equations</em> bundles those conditions together and asks: which values satisfy <em>all</em> of them at once?
</div>

<div class="env-block definition">
<strong>Definition.</strong> A <em>system of two linear equations in two unknowns</em> has the form
\\[
\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}
\\]
A <em>solution</em> is an ordered pair \\((x, y)\\) that satisfies both equations.
</div>

<h3>Graphical Method</h3>
<p>Each linear equation represents a line in the \\(xy\\)-plane. The solution to the system is the <strong>intersection point</strong> of the two lines. If the lines cross at exactly one point, that point gives the unique solution.</p>

<div class="env-block example">
<strong>Example 12.1.1.</strong> Solve the system
\\[
\\begin{cases} x + y = 5 \\\\ 2x - y = 1 \\end{cases}
\\]
<em>Graphically:</em> Line 1 has slope \\(-1\\) and \\(y\\)-intercept 5. Line 2 has slope 2 and \\(y\\)-intercept \\(-1\\). They intersect at \\((2, 3)\\). We verify: \\(2 + 3 = 5\\) and \\(2(2) - 3 = 1\\). Both check out.
</div>

<div class="viz-placeholder" data-viz="ch12-viz01"></div>

<h3>Substitution Method</h3>
<p>The idea is simple: solve one equation for one variable, then substitute into the other.</p>
<ol>
  <li>Pick the equation where isolating a variable is easiest.</li>
  <li>Express that variable in terms of the other.</li>
  <li>Substitute into the second equation to get a single-variable equation.</li>
  <li>Solve, then back-substitute.</li>
</ol>

<div class="env-block example">
<strong>Example 12.1.2.</strong> Solve \\(\\begin{cases} 3x + 2y = 12 \\\\ x - y = 1 \\end{cases}\\)

From equation 2: \\(x = y + 1\\). Substituting into equation 1:
\\[3(y + 1) + 2y = 12 \\implies 5y + 3 = 12 \\implies y = \\tfrac{9}{5}\\]
Then \\(x = \\tfrac{9}{5} + 1 = \\tfrac{14}{5}\\). Solution: \\(\\bigl(\\tfrac{14}{5},\\, \\tfrac{9}{5}\\bigr)\\).
</div>

<h3>Elimination Method</h3>
<p>Multiply the equations by suitable constants so that adding (or subtracting) them cancels one variable.</p>

<div class="env-block example">
<strong>Example 12.1.3.</strong> Solve \\(\\begin{cases} 2x + 3y = 7 \\\\ 4x - 3y = 5 \\end{cases}\\)

Adding the two equations: \\(6x = 12\\), so \\(x = 2\\). Substituting back: \\(2(2) + 3y = 7 \\implies y = 1\\). Solution: \\((2, 1)\\).
</div>

<div class="env-block remark">
<strong>Which method to choose?</strong> Graphing gives geometric intuition but limited precision. Substitution is cleanest when one variable has coefficient \\(\\pm 1\\). Elimination shines when coefficients are set up for easy cancellation.
</div>
`,
            visualizations: [
                {
                    id: 'ch12-viz01',
                    title: 'Two Lines: Adjust Slopes and Intercepts',
                    description: 'Drag the sliders to change each line. The intersection point (the solution) updates in real time.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: 240, originY: 220 });
                        var m1 = -1, b1 = 5, m2 = 2, b2 = -1;

                        VizEngine.createSlider(controls, 'm\u2081', -5, 5, m1, 0.1, function(v) { m1 = v; });
                        VizEngine.createSlider(controls, 'b\u2081', -6, 6, b1, 0.1, function(v) { b1 = v; });
                        VizEngine.createSlider(controls, 'm\u2082', -5, 5, m2, 0.1, function(v) { m2 = v; });
                        VizEngine.createSlider(controls, 'b\u2082', -6, 6, b2, 0.1, function(v) { b2 = v; });

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();

                            // Line 1: y = m1*x + b1
                            viz.drawFunction(function(x) { return m1 * x + b1; }, -7, 7, viz.colors.blue, 2.5);
                            // Line 2: y = m2*x + b2
                            viz.drawFunction(function(x) { return m2 * x + b2; }, -7, 7, viz.colors.teal, 2.5);

                            // Labels
                            viz.screenText('y = ' + m1.toFixed(1) + 'x + ' + b1.toFixed(1), 10, 16, viz.colors.blue, 12, 'left');
                            viz.screenText('y = ' + m2.toFixed(1) + 'x + ' + b2.toFixed(1), 10, 32, viz.colors.teal, 12, 'left');

                            // Intersection
                            var denom = m1 - m2;
                            if (Math.abs(denom) > 1e-8) {
                                var ix = (b2 - b1) / denom;
                                var iy = m1 * ix + b1;
                                viz.drawPoint(ix, iy, viz.colors.orange, '(' + ix.toFixed(2) + ', ' + iy.toFixed(2) + ')', 7);
                                viz.drawSegment(ix, 0, ix, iy, viz.colors.orange + '55', 1, true);
                                viz.drawSegment(0, iy, ix, iy, viz.colors.orange + '55', 1, true);
                            } else {
                                viz.screenText(Math.abs(b1 - b2) < 1e-8 ? 'Same line (infinitely many solutions)' : 'Parallel lines (no solution)', viz.width / 2, viz.height - 16, viz.colors.red, 13);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve the system by substitution: \\(\\begin{cases} y = 2x - 1 \\\\ 3x + y = 9 \\end{cases}\\)',
                    hint: 'Substitute \\(y = 2x - 1\\) into the second equation to get \\(3x + (2x - 1) = 9\\).',
                    solution: 'Substituting: \\(5x - 1 = 9\\), so \\(x = 2\\) and \\(y = 2(2) - 1 = 3\\). The solution is \\((2, 3)\\).'
                },
                {
                    question: 'Solve by elimination: \\(\\begin{cases} 5x + 2y = 16 \\\\ 3x - 2y = 0 \\end{cases}\\)',
                    hint: 'Adding the equations eliminates \\(y\\) directly.',
                    solution: 'Adding: \\(8x = 16\\), so \\(x = 2\\). Then \\(3(2) - 2y = 0 \\implies y = 3\\). Solution: \\((2, 3)\\).'
                },
                {
                    question: 'Find the intersection of \\(2x - 3y = -1\\) and \\(x + 2y = 8\\) using any method.',
                    hint: 'From the second equation, \\(x = 8 - 2y\\). Substitute into the first.',
                    solution: 'Substituting \\(x = 8 - 2y\\): \\(2(8 - 2y) - 3y = -1 \\implies 16 - 7y = -1 \\implies y = \\tfrac{17}{7}\\). Then \\(x = 8 - \\tfrac{34}{7} = \\tfrac{22}{7}\\). Solution: \\(\\bigl(\\tfrac{22}{7},\\, \\tfrac{17}{7}\\bigr)\\).'
                }
            ]
        },

        // ========== SECTION 2: Types of Systems ==========
        {
            id: 'ch12-sec02',
            title: 'Types of Systems',
            content: `
<h2>12.2 Types of Systems</h2>

<p>Not every system has a unique solution. The geometric relationship between the lines determines the number of solutions.</p>

<div class="env-block definition">
<strong>Definition.</strong> A system of linear equations is:
<ul>
  <li><strong>Consistent and independent</strong> if it has exactly one solution (lines intersect at one point).</li>
  <li><strong>Inconsistent</strong> if it has no solution (lines are parallel).</li>
  <li><strong>Consistent and dependent</strong> if it has infinitely many solutions (lines coincide).</li>
</ul>
</div>

<h3>Algebraic Detection</h3>
<p>For the system \\(\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}\\), compare the ratios of coefficients:</p>
<ul>
  <li>If \\(\\dfrac{a_1}{a_2} \\neq \\dfrac{b_1}{b_2}\\), the system is <strong>consistent and independent</strong> (one solution).</li>
  <li>If \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\neq \\dfrac{c_1}{c_2}\\), the system is <strong>inconsistent</strong> (no solution).</li>
  <li>If \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\), the system is <strong>dependent</strong> (infinitely many solutions).</li>
</ul>

<div class="env-block example">
<strong>Example 12.2.1.</strong> Classify each system:
<ol>
  <li>\\(\\begin{cases} x + 2y = 5 \\\\ 3x - y = 1 \\end{cases}\\): \\(\\frac{1}{3} \\neq \\frac{2}{-1}\\), so <strong>consistent and independent</strong>.</li>
  <li>\\(\\begin{cases} 2x + 4y = 6 \\\\ x + 2y = 8 \\end{cases}\\): \\(\\frac{2}{1} = \\frac{4}{2} = 2\\) but \\(\\frac{6}{8} \\neq 2\\), so <strong>inconsistent</strong>.</li>
  <li>\\(\\begin{cases} 3x - 6y = 9 \\\\ x - 2y = 3 \\end{cases}\\): \\(\\frac{3}{1} = \\frac{-6}{-2} = \\frac{9}{3} = 3\\), so <strong>dependent</strong>.</li>
</ol>
</div>

<div class="viz-placeholder" data-viz="ch12-viz02"></div>

<div class="env-block remark">
<strong>Determinant connection.</strong> The system has a unique solution precisely when the determinant \\(a_1 b_2 - a_2 b_1 \\neq 0\\). This is the foundation for using matrices to solve systems, which we will explore in Chapter 16.
</div>
`,
            visualizations: [
                {
                    id: 'ch12-viz02',
                    title: 'Three Types of Systems',
                    description: 'Toggle between the three types to see intersecting, parallel, and coincident lines.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: 240, originY: 220 });
                        var mode = 0; // 0 = independent, 1 = inconsistent, 2 = dependent

                        VizEngine.createButton(controls, 'One Solution', function() { mode = 0; });
                        VizEngine.createButton(controls, 'No Solution', function() { mode = 1; });
                        VizEngine.createButton(controls, 'Infinite Solutions', function() { mode = 2; });

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();

                            if (mode === 0) {
                                // Intersecting: x + y = 4 and x - y = 0
                                viz.drawFunction(function(x) { return 4 - x; }, -7, 7, viz.colors.blue, 2.5);
                                viz.drawFunction(function(x) { return x; }, -7, 7, viz.colors.teal, 2.5);
                                viz.drawPoint(2, 2, viz.colors.orange, '(2, 2)', 7);
                                viz.screenText('Consistent & Independent: ONE solution', viz.width / 2, viz.height - 14, viz.colors.green, 12);
                                viz.screenText('x + y = 4', 10, 16, viz.colors.blue, 12, 'left');
                                viz.screenText('x - y = 0', 10, 32, viz.colors.teal, 12, 'left');
                            } else if (mode === 1) {
                                // Parallel: y = 2x + 1 and y = 2x - 2
                                viz.drawFunction(function(x) { return 2 * x + 1; }, -7, 7, viz.colors.blue, 2.5);
                                viz.drawFunction(function(x) { return 2 * x - 2; }, -7, 7, viz.colors.teal, 2.5);
                                viz.screenText('Inconsistent: NO solution (parallel)', viz.width / 2, viz.height - 14, viz.colors.red, 12);
                                viz.screenText('y = 2x + 1', 10, 16, viz.colors.blue, 12, 'left');
                                viz.screenText('y = 2x - 2', 10, 32, viz.colors.teal, 12, 'left');
                            } else {
                                // Coincident: y = -x + 3 (drawn twice, one thicker)
                                viz.drawFunction(function(x) { return -x + 3; }, -7, 7, viz.colors.purple, 5);
                                viz.drawFunction(function(x) { return -x + 3; }, -7, 7, viz.colors.blue, 2);
                                viz.screenText('Dependent: INFINITELY MANY solutions (same line)', viz.width / 2, viz.height - 14, viz.colors.purple, 12);
                                viz.screenText('x + y = 3  and  2x + 2y = 6', 10, 16, viz.colors.purple, 12, 'left');
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Classify the system: \\(\\begin{cases} 4x - 6y = 10 \\\\ 2x - 3y = 5 \\end{cases}\\)',
                    hint: 'Check whether the second equation is a scalar multiple of the first.',
                    solution: 'The first equation is exactly \\(2\\) times the second, so \\(\\frac{4}{2} = \\frac{-6}{-3} = \\frac{10}{5} = 2\\). The system is <strong>consistent and dependent</strong> (infinitely many solutions).'
                },
                {
                    question: 'Classify the system: \\(\\begin{cases} 3x + 9y = 12 \\\\ x + 3y = 7 \\end{cases}\\)',
                    hint: 'Compare \\(\\frac{3}{1}\\), \\(\\frac{9}{3}\\), and \\(\\frac{12}{7}\\).',
                    solution: '\\(\\frac{3}{1} = \\frac{9}{3} = 3\\) but \\(\\frac{12}{7} \\neq 3\\). Same slopes, different intercepts, so the lines are parallel. The system is <strong>inconsistent</strong> (no solution).'
                },
                {
                    question: 'For what value of \\(k\\) does the system \\(\\begin{cases} 2x + ky = 6 \\\\ x + 3y = 4 \\end{cases}\\) have no solution?',
                    hint: 'No solution means the lines are parallel: same slope but different intercepts. Set \\(\\frac{2}{1} = \\frac{k}{3}\\).',
                    solution: 'Parallel when \\(\\frac{2}{1} = \\frac{k}{3}\\), giving \\(k = 6\\). Check: with \\(k = 6\\), the first equation becomes \\(2x + 6y = 6\\) and the second is \\(x + 3y = 4\\). Dividing the first by 2 gives \\(x + 3y = 3 \\neq 4\\), confirming no solution. So \\(k = 6\\).'
                }
            ]
        },

        // ========== SECTION 3: Systems of Three Equations ==========
        {
            id: 'ch12-sec03',
            title: 'Systems of Three Equations',
            content: `
<h2>12.3 Systems of Three Equations</h2>

<p>Many applications require three (or more) unknowns. The method of elimination extends naturally. <strong>Gaussian elimination</strong> systematically reduces a system to a simpler form that is easy to solve by back-substitution.</p>

<div class="env-block definition">
<strong>Definition.</strong> A system of three linear equations in three unknowns has the form
\\[
\\begin{cases}
a_1 x + b_1 y + c_1 z = d_1 \\\\
a_2 x + b_2 y + c_2 z = d_2 \\\\
a_3 x + b_3 y + c_3 z = d_3
\\end{cases}
\\]
A solution is an ordered triple \\((x, y, z)\\) satisfying all three equations.
</div>

<h3>Gaussian Elimination</h3>
<p>The strategy has two phases:</p>
<ol>
  <li><strong>Forward elimination:</strong> Use the first equation to eliminate \\(x\\) from equations 2 and 3. Then use (the new) equation 2 to eliminate \\(y\\) from equation 3. This produces a <em>triangular</em> system.</li>
  <li><strong>Back-substitution:</strong> Solve the last equation for \\(z\\), substitute into the second for \\(y\\), then substitute both into the first for \\(x\\).</li>
</ol>

<div class="env-block example">
<strong>Example 12.3.1.</strong> Solve the system:
\\[
\\begin{cases}
x + y + z = 6 \\\\
2x + 3y + z = 14 \\\\
x - y + 2z = 2
\\end{cases}
\\]
<strong>Step 1:</strong> Eliminate \\(x\\) from equations 2 and 3.
<ul>
  <li>\\(R_2 \\leftarrow R_2 - 2R_1\\): \\(y - z = 2\\)</li>
  <li>\\(R_3 \\leftarrow R_3 - R_1\\): \\(-2y + z = -4\\)</li>
</ul>

<strong>Step 2:</strong> Eliminate \\(y\\) from the new equation 3.
<ul>
  <li>\\(R_3 \\leftarrow R_3 + 2R_2\\): \\(-z = 0\\), so \\(z = 0\\).</li>
</ul>

<strong>Step 3:</strong> Back-substitute. From \\(y - z = 2\\): \\(y = 2\\). From \\(x + 2 + 0 = 6\\): \\(x = 4\\).

Solution: \\((4, 2, 0)\\).
</div>

<div class="viz-placeholder" data-viz="ch12-viz03"></div>

<div class="env-block remark">
<strong>Remark.</strong> Gaussian elimination is the same algorithm whether you have 3 equations or 300. It is the workhorse of computational linear algebra, and you will study it further with matrices in Chapter 16.
</div>
`,
            visualizations: [
                {
                    id: 'ch12-viz03',
                    title: 'Gaussian Elimination Step-by-Step',
                    description: 'Click through each step to watch the system reduce to triangular form.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 40, originX: 40, originY: 40 });
                        var step = 0;

                        VizEngine.createButton(controls, 'Next Step', function() { step = Math.min(step + 1, 4); });
                        VizEngine.createButton(controls, 'Reset', function() { step = 0; });

                        var steps = [
                            {
                                title: 'Original System',
                                rows: [
                                    [1, 1, 1, 6],
                                    [2, 3, 1, 14],
                                    [1, -1, 2, 2]
                                ],
                                note: 'Start: three equations, three unknowns'
                            },
                            {
                                title: 'R\u2082 \u2190 R\u2082 - 2R\u2081',
                                rows: [
                                    [1, 1, 1, 6],
                                    [0, 1, -1, 2],
                                    [1, -1, 2, 2]
                                ],
                                note: 'Eliminated x from equation 2',
                                highlight: 1
                            },
                            {
                                title: 'R\u2083 \u2190 R\u2083 - R\u2081',
                                rows: [
                                    [1, 1, 1, 6],
                                    [0, 1, -1, 2],
                                    [0, -2, 1, -4]
                                ],
                                note: 'Eliminated x from equation 3',
                                highlight: 2
                            },
                            {
                                title: 'R\u2083 \u2190 R\u2083 + 2R\u2082',
                                rows: [
                                    [1, 1, 1, 6],
                                    [0, 1, -1, 2],
                                    [0, 0, -1, 0]
                                ],
                                note: 'Triangular form achieved! Eliminated y from equation 3',
                                highlight: 2
                            },
                            {
                                title: 'Back-Substitution',
                                rows: [
                                    [1, 1, 1, 6],
                                    [0, 1, -1, 2],
                                    [0, 0, -1, 0]
                                ],
                                note: 'z = 0, then y = 2, then x = 4. Solution: (4, 2, 0)'
                            }
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var s = steps[step];
                            var vars = ['x', 'y', 'z'];

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(s.title, viz.width / 2, 30);

                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Step ' + step + ' of 4', viz.width / 2, 50);

                            // Draw augmented matrix
                            var startY = 90;
                            var rowH = 40;
                            var colW = 70;
                            var startX = viz.width / 2 - 160;

                            // Header
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var c = 0; c < 3; c++) {
                                ctx.fillText(vars[c], startX + c * colW + 35, startY - 10);
                            }
                            ctx.fillText('=', startX + 3 * colW, startY - 10);
                            ctx.fillText('RHS', startX + 3 * colW + 40, startY - 10);

                            for (var r = 0; r < 3; r++) {
                                var color = (s.highlight === r) ? viz.colors.orange : viz.colors.white;
                                ctx.fillStyle = color;
                                ctx.font = '16px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                for (var c2 = 0; c2 < 3; c2++) {
                                    var val = s.rows[r][c2];
                                    ctx.fillText(val.toString(), startX + c2 * colW + 35, startY + r * rowH + 20);
                                }
                                // Vertical bar
                                ctx.strokeStyle = viz.colors.text;
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(startX + 3 * colW - 5, startY);
                                ctx.lineTo(startX + 3 * colW - 5, startY + 3 * rowH);
                                ctx.stroke();
                                // RHS
                                ctx.fillStyle = color;
                                ctx.fillText(s.rows[r][3].toString(), startX + 3 * colW + 40, startY + r * rowH + 20);
                            }

                            // Bracket
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(startX - 10, startY - 2);
                            ctx.lineTo(startX - 18, startY - 2);
                            ctx.lineTo(startX - 18, startY + 3 * rowH - 8);
                            ctx.lineTo(startX - 10, startY + 3 * rowH - 8);
                            ctx.stroke();

                            // Note
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(s.note, viz.width / 2, startY + 3 * rowH + 30);

                            // Highlight pivots if in triangular form
                            if (step >= 3) {
                                ctx.fillStyle = viz.colors.green + '33';
                                for (var p = 0; p < 3; p++) {
                                    ctx.fillRect(startX + p * colW + 10, startY + p * rowH, 50, rowH - 5);
                                }
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillText('Pivots on the diagonal', viz.width / 2, startY + 3 * rowH + 55);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve by Gaussian elimination: \\(\\begin{cases} x + 2y - z = 3 \\\\ 2x + y + z = 8 \\\\ -x + y + 2z = -1 \\end{cases}\\)',
                    hint: 'First eliminate \\(x\\) from equations 2 and 3 using equation 1. Then eliminate \\(y\\) from the new equation 3.',
                    solution: '\\(R_2 - 2R_1\\): \\(-3y + 3z = 2\\). \\(R_3 + R_1\\): \\(3y + z = 2\\). Adding these: \\(4z = 4\\), so \\(z = 1\\). Then \\(y = \\frac{1}{3}\\) and \\(x = 3 - \\frac{2}{3} + 1 = \\frac{10}{3}\\). Solution: \\(\\bigl(\\frac{10}{3},\\, \\frac{1}{3},\\, 1\\bigr)\\).'
                },
                {
                    question: 'What happens when Gaussian elimination produces the equation \\(0 = 5\\) in the last row?',
                    hint: 'Think about what \\(0 = 5\\) means logically.',
                    solution: 'The equation \\(0 = 5\\) is a contradiction, so the system has <strong>no solution</strong> (it is inconsistent). Geometrically, at least two of the three planes are parallel or the three planes form a triangular "prism" with no common point.'
                },
                {
                    question: 'Solve: \\(\\begin{cases} 2x + y - z = 1 \\\\ x - y + 2z = 5 \\\\ 3x + 2y - z = 4 \\end{cases}\\)',
                    hint: 'Swap equations 1 and 2 so the leading coefficient is 1, then eliminate.',
                    solution: 'Swap: \\(R_1 \\leftrightarrow R_2\\). New system: \\(x - y + 2z = 5\\), \\(2x + y - z = 1\\), \\(3x + 2y - z = 4\\). \\(R_2 - 2R_1\\): \\(3y - 5z = -9\\). \\(R_3 - 3R_1\\): \\(5y - 7z = -11\\). \\(R_3 - \\frac{5}{3}R_2\\): \\(\\frac{4}{3}z = \\frac{4}{3}\\), so \\(z = 1\\). Then \\(y = \\frac{-9 + 5}{3} = -\\frac{4}{3}\\) and \\(x = 5 + (-\\frac{4}{3}) - 2 = \\frac{5}{3}\\). Hmm, let us verify more carefully. \\(3y - 5(1) = -9 \\implies y = -\\frac{4}{3}\\). \\(x - (-\\frac{4}{3}) + 2(1) = 5 \\implies x = 5 - \\frac{4}{3} - 2 = \\frac{5}{3}\\). Solution: \\(\\bigl(\\frac{5}{3},\\, -\\frac{4}{3},\\, 1\\bigr)\\).'
                }
            ]
        },

        // ========== SECTION 4: Applications of Systems ==========
        {
            id: 'ch12-sec04',
            title: 'Applications of Systems',
            content: `
<h2>12.4 Applications of Systems</h2>

<div class="env-block intuition">
<strong>Why this matters.</strong> Systems of equations are everywhere in practice: mixing chemicals to a desired concentration, finding break-even points in business, balancing a diet, or analyzing traffic flow. The skill is translating a word problem into equations, then solving.
</div>

<h3>Mixture Problems</h3>
<p>Mixture problems involve combining two or more substances with different properties (concentrations, prices, speeds) to achieve a desired result.</p>

<div class="env-block example">
<strong>Example 12.4.1.</strong> A chemist has two acid solutions: 30% acid and 70% acid. How many liters of each should be mixed to produce 100 liters of a 45% acid solution?

Let \\(x\\) = liters of 30% solution and \\(y\\) = liters of 70% solution.
\\[
\\begin{cases}
x + y = 100 & \\text{(total volume)} \\\\
0.30x + 0.70y = 0.45(100) & \\text{(acid content)}
\\end{cases}
\\]
From equation 1: \\(x = 100 - y\\). Substituting: \\(0.30(100 - y) + 0.70y = 45\\), giving \\(30 + 0.40y = 45\\), so \\(y = 37.5\\) liters and \\(x = 62.5\\) liters.
</div>

<h3>Break-Even Analysis</h3>
<p>In business, the <strong>break-even point</strong> is where total revenue equals total cost. Beyond this point, the business turns a profit.</p>

<div class="env-block definition">
<strong>Break-Even Model.</strong>
<ul>
  <li>Cost function: \\(C(x) = F + vx\\), where \\(F\\) is fixed cost and \\(v\\) is variable cost per unit.</li>
  <li>Revenue function: \\(R(x) = px\\), where \\(p\\) is the price per unit.</li>
  <li>Break-even: \\(C(x) = R(x)\\), i.e., \\(F + vx = px\\), giving \\(x = \\dfrac{F}{p - v}\\).</li>
</ul>
</div>

<div class="env-block example">
<strong>Example 12.4.2.</strong> A startup has fixed costs of \\$10{,}000/month and variable costs of \\$15 per unit. Each unit sells for \\$40. Find the break-even quantity.

\\[10000 + 15x = 40x \\implies 25x = 10000 \\implies x = 400 \\text{ units}\\]
At \\(x = 400\\), revenue = cost = \\$16{,}000.
</div>

<div class="viz-placeholder" data-viz="ch12-viz04"></div>

<h3>Distance-Rate-Time Problems</h3>

<div class="env-block example">
<strong>Example 12.4.3.</strong> A boat travels 48 km downstream in 2 hours and returns upstream in 3 hours. Find the boat's speed in still water and the current speed.

Let \\(b\\) = boat speed, \\(c\\) = current speed.
\\[
\\begin{cases}
(b + c) \\cdot 2 = 48 \\\\ (b - c) \\cdot 3 = 48
\\end{cases}
\\implies
\\begin{cases}
b + c = 24 \\\\ b - c = 16
\\end{cases}
\\]
Adding: \\(2b = 40\\), so \\(b = 20\\) km/h and \\(c = 4\\) km/h.
</div>
`,
            visualizations: [
                {
                    id: 'ch12-viz04',
                    title: 'Break-Even Analysis',
                    description: 'Adjust fixed cost, variable cost, and price to see how the break-even point changes. The green region is profit; the red region is loss.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 0.3, originX: 60, originY: 340 });
                        var fixedCost = 10000, varCost = 15, price = 40;

                        VizEngine.createSlider(controls, 'Fixed Cost ($)', 2000, 30000, fixedCost, 500, function(v) { fixedCost = v; });
                        VizEngine.createSlider(controls, 'Var Cost ($/unit)', 5, 35, varCost, 1, function(v) { varCost = v; });
                        VizEngine.createSlider(controls, 'Price ($/unit)', 20, 80, price, 1, function(v) { price = v; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            var margin = 60;

                            // Compute break-even
                            var diff = price - varCost;
                            var bex = diff > 0 ? fixedCost / diff : Infinity;
                            var maxX = Math.min(bex * 2.5, 3000);
                            if (!isFinite(maxX) || maxX <= 0) maxX = 1500;
                            var maxY = Math.max(price * maxX, fixedCost + varCost * maxX) * 1.1;

                            function toSX(x) { return margin + (x / maxX) * (W - margin - 20); }
                            function toSY(y) { return H - margin - (y / maxY) * (H - margin - 30); }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(margin, 30); ctx.lineTo(margin, H - margin); ctx.lineTo(W - 20, H - margin); ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Units Produced', W / 2, H - 10);
                            ctx.save(); ctx.translate(14, H / 2); ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Dollars ($)', 0, 0); ctx.restore();

                            // Tick marks
                            for (var t = 0; t <= 5; t++) {
                                var tx = maxX * t / 5;
                                var ty = maxY * t / 5;
                                ctx.fillText(Math.round(tx).toString(), toSX(tx), H - margin + 16);
                                ctx.textAlign = 'right';
                                ctx.fillText('$' + Math.round(ty).toString(), margin - 6, toSY(ty));
                                ctx.textAlign = 'center';
                            }

                            // Shade profit/loss regions
                            if (isFinite(bex) && bex > 0 && bex < maxX) {
                                // Loss region (left of break-even)
                                ctx.fillStyle = viz.colors.red + '18';
                                ctx.beginPath();
                                ctx.moveTo(toSX(0), toSY(fixedCost));
                                ctx.lineTo(toSX(bex), toSY(fixedCost + varCost * bex));
                                ctx.lineTo(toSX(bex), toSY(price * bex));
                                ctx.lineTo(toSX(0), toSY(0));
                                ctx.closePath(); ctx.fill();

                                // Profit region (right of break-even)
                                ctx.fillStyle = viz.colors.green + '18';
                                ctx.beginPath();
                                ctx.moveTo(toSX(bex), toSY(price * bex));
                                ctx.lineTo(toSX(maxX), toSY(price * maxX));
                                ctx.lineTo(toSX(maxX), toSY(fixedCost + varCost * maxX));
                                ctx.lineTo(toSX(bex), toSY(fixedCost + varCost * bex));
                                ctx.closePath(); ctx.fill();
                            }

                            // Cost line
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(toSX(0), toSY(fixedCost));
                            ctx.lineTo(toSX(maxX), toSY(fixedCost + varCost * maxX));
                            ctx.stroke();

                            // Revenue line
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(toSX(0), toSY(0));
                            ctx.lineTo(toSX(maxX), toSY(price * maxX));
                            ctx.stroke();

                            // Break-even point
                            if (isFinite(bex) && bex > 0 && bex < maxX) {
                                var bey = price * bex;
                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath(); ctx.arc(toSX(bex), toSY(bey), 7, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = viz.colors.orange; ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText('Break-even: ' + Math.round(bex) + ' units, $' + Math.round(bey), toSX(bex) + 12, toSY(bey) - 8);
                            } else {
                                ctx.fillStyle = viz.colors.red; ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText('No break-even (price \u2264 variable cost)', W / 2, 50);
                            }

                            // Legend
                            ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.red; ctx.fillText('Cost: C(x) = ' + Math.round(fixedCost) + ' + ' + varCost.toFixed(0) + 'x', W - 200, 20);
                            ctx.fillStyle = viz.colors.green; ctx.fillText('Revenue: R(x) = ' + price.toFixed(0) + 'x', W - 200, 38);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A store sells two types of coffee: premium at \\$12/kg and standard at \\$8/kg. A customer wants 5 kg of a blend costing \\$9.60/kg. How many kg of each type?',
                    hint: 'Set up: \\(x + y = 5\\) and \\(12x + 8y = 9.60 \\times 5\\).',
                    solution: '\\(x + y = 5\\) and \\(12x + 8y = 48\\). From equation 1: \\(y = 5 - x\\). Then \\(12x + 8(5 - x) = 48\\), so \\(4x = 8\\), \\(x = 2\\). Premium: 2 kg, Standard: 3 kg.'
                },
                {
                    question: 'A company has fixed costs of \\$6{,}000 and variable costs of \\$20/unit. It sells each unit for \\$50. How many units must it sell to earn a profit of \\$3{,}000?',
                    hint: 'Profit = Revenue - Cost. Set \\(50x - (6000 + 20x) = 3000\\).',
                    solution: '\\(50x - 6000 - 20x = 3000 \\implies 30x = 9000 \\implies x = 300\\) units.'
                },
                {
                    question: 'An airplane flies 1200 km with a tailwind in 2 hours, and 1200 km against the wind in 3 hours. Find the airplane speed in still air and the wind speed.',
                    hint: 'With tailwind: speed is \\(a + w\\). Against: \\(a - w\\). Use distance = rate \\(\\times\\) time.',
                    solution: '\\(a + w = 600\\) and \\(a - w = 400\\). Adding: \\(2a = 1000\\), so \\(a = 500\\) km/h and \\(w = 100\\) km/h.'
                }
            ]
        }
    ]
});
