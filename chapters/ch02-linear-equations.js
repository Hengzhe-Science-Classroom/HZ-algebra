// === Chapter 2: Linear Equations & Inequalities ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch02',
    number: 2,
    title: 'Linear Equations & Inequalities',
    subtitle: 'Solving equations, translating word problems, graphing inequalities, and absolute value',
    sections: [
        // ========== SECTION 1: Solving Linear Equations ==========
        {
            id: 'sec01-solving-linear',
            title: 'Solving Linear Equations',
            content: `
<h2>2.1 Solving Linear Equations</h2>

<div class="env-block intuition">
<strong>The Big Idea.</strong> A linear equation in one variable is a statement that two expressions are equal. Solving it means finding the value of the variable that makes the statement true. The strategy is always the same: perform the same operation on both sides to isolate the variable, like keeping a balance scale level.
</div>

<div class="env-block definition">
<strong>Definition 2.1.1.</strong> A <em>linear equation in one variable</em> is an equation that can be written in the form
\\[
ax + b = 0, \\quad a \\neq 0,
\\]
where \\(a\\) and \\(b\\) are real numbers and \\(x\\) is the variable. The solution is \\(x = -b/a\\).
</div>

<p>Most equations you encounter will not start in this clean form. You will need to simplify, distribute, combine like terms, and clear fractions before isolating \\(x\\).</p>

<h3>Multi-Step Equations</h3>

<div class="env-block example">
<strong>Example 2.1.2.</strong> Solve \\(3(2x - 4) + 5 = 2x + 9\\).

<p><strong>Step 1.</strong> Distribute: \\(6x - 12 + 5 = 2x + 9\\).</p>
<p><strong>Step 2.</strong> Combine like terms: \\(6x - 7 = 2x + 9\\).</p>
<p><strong>Step 3.</strong> Subtract \\(2x\\) from both sides: \\(4x - 7 = 9\\).</p>
<p><strong>Step 4.</strong> Add 7 to both sides: \\(4x = 16\\).</p>
<p><strong>Step 5.</strong> Divide by 4: \\(x = 4\\).</p>
<p><strong>Check:</strong> \\(3(2 \\cdot 4 - 4) + 5 = 3(4) + 5 = 17\\) and \\(2(4) + 9 = 17\\). \\(\\checkmark\\)</p>
</div>

<h3>Equations with Fractions</h3>

<p>When an equation contains fractions, multiply every term by the least common denominator (LCD) to clear them.</p>

<div class="env-block example">
<strong>Example 2.1.3.</strong> Solve \\(\\dfrac{x}{3} + \\dfrac{x-2}{4} = 5\\).

<p>The LCD of 3 and 4 is 12. Multiply both sides by 12:</p>
\\[
4x + 3(x - 2) = 60 \\implies 4x + 3x - 6 = 60 \\implies 7x = 66 \\implies x = \\frac{66}{7}.
\\]
</div>

<div class="env-block warning">
<strong>Watch Out: Contradictions and Identities.</strong> Not every equation has exactly one solution.
<ul>
<li><strong>No solution (contradiction):</strong> \\(2x + 3 = 2x + 7\\) simplifies to \\(3 = 7\\), which is false.</li>
<li><strong>All real numbers (identity):</strong> \\(3(x + 1) = 3x + 3\\) simplifies to \\(0 = 0\\), which is always true.</li>
</ul>
</div>

<div class="viz-placeholder" data-viz="viz-balance-scale"></div>

<div class="env-block remark">
<strong>Strategy Summary.</strong> To solve any linear equation:
<ol>
<li>Clear fractions (multiply by LCD).</li>
<li>Distribute and simplify each side.</li>
<li>Collect variable terms on one side, constants on the other.</li>
<li>Divide by the coefficient of the variable.</li>
<li>Check your answer in the original equation.</li>
</ol>
</div>
`,
            visualizations: [
                {
                    id: 'viz-balance-scale',
                    title: 'Balance Scale: Solve the Equation',
                    description: 'Use the buttons to add or remove from both sides. Keep the scale balanced to isolate x. Currently solving: 2x + 3 = 11.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { width: 560, height: 340, scale: 1, originX: 280, originY: 170 });
                        const ctx = viz.ctx;

                        let leftX = 2, leftConst = 3, rightX = 0, rightConst = 11;
                        let message = '';

                        function reset() {
                            leftX = 2; leftConst = 3; rightX = 0; rightConst = 11;
                            message = '';
                        }

                        function isSolved() {
                            const netX = leftX - rightX;
                            const netC = rightConst - leftConst;
                            return netX === 1 && netC >= 0 && leftConst === 0 && rightX === 0;
                        }

                        function draw() {
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, 0, 560, 340);

                            const leftVal = leftX * (rightConst - leftConst) / (leftX - rightX || 1) + leftConst;
                            const rightVal = rightConst;
                            const diff = (leftX + leftConst) - (rightX + rightConst);
                            const tilt = Math.max(-0.15, Math.min(0.15, diff * 0.03));

                            // Fulcrum
                            ctx.fillStyle = viz.colors.axis;
                            ctx.beginPath();
                            ctx.moveTo(280, 260); ctx.lineTo(260, 300); ctx.lineTo(300, 300);
                            ctx.closePath(); ctx.fill();

                            // Beam
                            ctx.save();
                            ctx.translate(280, 250);
                            ctx.rotate(tilt);
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 4;
                            ctx.beginPath(); ctx.moveTo(-200, 0); ctx.lineTo(200, 0); ctx.stroke();

                            // Left pan
                            ctx.fillStyle = viz.colors.blue + '44';
                            ctx.fillRect(-200, 5, 140, 50);
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(-200, 5, 140, 50);

                            // Right pan
                            ctx.fillStyle = viz.colors.orange + '44';
                            ctx.fillRect(60, 5, 140, 50);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.strokeRect(60, 5, 140, 50);

                            // Left contents
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            let leftStr = '';
                            if (leftX !== 0) leftStr += leftX === 1 ? 'x' : leftX === -1 ? '-x' : leftX + 'x';
                            if (leftConst > 0) leftStr += (leftStr ? ' + ' : '') + leftConst;
                            else if (leftConst < 0) leftStr += ' - ' + Math.abs(leftConst);
                            if (!leftStr) leftStr = '0';
                            ctx.fillText(leftStr, -130, 30);

                            // Right contents
                            ctx.fillStyle = viz.colors.orange;
                            let rightStr = '';
                            if (rightX !== 0) rightStr += rightX === 1 ? 'x' : rightX === -1 ? '-x' : rightX + 'x';
                            if (rightConst > 0) rightStr += (rightStr ? ' + ' : '') + rightConst;
                            else if (rightConst < 0) rightStr += ' - ' + Math.abs(rightConst);
                            if (!rightStr) rightStr = '0';
                            ctx.fillText(rightStr, 130, 30);

                            ctx.restore();

                            // Equation display
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 18px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(leftStr + ' = ' + rightStr, 280, 30);

                            // Message
                            if (isSolved()) {
                                const solVal = rightConst;
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 16px -apple-system,sans-serif';
                                ctx.fillText('Solved! x = ' + solVal, 280, 60);
                            } else if (message) {
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText(message, 280, 60);
                            }
                        }

                        draw();

                        VizEngine.createButton(controls, '-1 both', () => { leftConst--; rightConst--; draw(); });
                        VizEngine.createButton(controls, '+1 both', () => { leftConst++; rightConst++; draw(); });
                        VizEngine.createButton(controls, '-x both', () => { leftX--; rightX--; draw(); });
                        VizEngine.createButton(controls, '\u00F72 both', () => {
                            if (leftX % 2 === 0 && leftConst % 2 === 0 && rightX % 2 === 0 && rightConst % 2 === 0) {
                                leftX /= 2; leftConst /= 2; rightX /= 2; rightConst /= 2;
                            } else { message = 'Cannot divide evenly by 2'; }
                            draw();
                        });
                        VizEngine.createButton(controls, 'Reset', () => { reset(); draw(); });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(5x - 3(x + 2) = 4x - 10\\).',
                    hint: 'Distribute: \\(5x - 3x - 6 = 4x - 10\\), then simplify to \\(2x - 6 = 4x - 10\\).',
                    solution: '\\(5x - 3x - 6 = 4x - 10 \\implies 2x - 6 = 4x - 10 \\implies -2x = -4 \\implies x = 2\\). Check: \\(5(2) - 3(4) = 10 - 12 = -2\\) and \\(4(2) - 10 = -2\\). \\(\\checkmark\\)'
                },
                {
                    question: 'Solve \\(\\dfrac{2x+1}{3} - \\dfrac{x}{2} = 1\\).',
                    hint: 'Multiply every term by the LCD, which is 6.',
                    solution: 'Multiply by 6: \\(2(2x+1) - 3x = 6 \\implies 4x + 2 - 3x = 6 \\implies x = 4\\).'
                },
                {
                    question: 'Determine whether \\(4(x - 1) + 2 = 4x - 2\\) has one solution, no solution, or infinitely many solutions.',
                    hint: 'Simplify the left side and compare with the right side.',
                    solution: 'Left side: \\(4x - 4 + 2 = 4x - 2\\). Right side: \\(4x - 2\\). Since both sides are identical, the equation is an identity with infinitely many solutions (all real numbers).'
                },
                {
                    question: 'Solve \\(\\dfrac{x+3}{5} + \\dfrac{2x-1}{3} = \\dfrac{7}{15}\\).',
                    hint: 'The LCD of 5, 3, and 15 is 15. Multiply through by 15.',
                    solution: '\\(3(x+3) + 5(2x-1) = 7 \\implies 3x + 9 + 10x - 5 = 7 \\implies 13x + 4 = 7 \\implies 13x = 3 \\implies x = \\frac{3}{13}\\).'
                }
            ]
        },

        // ========== SECTION 2: Word Problems ==========
        {
            id: 'sec02-word-problems',
            title: 'Word Problems',
            content: `
<h2>2.2 Word Problems</h2>

<div class="env-block intuition">
<strong>From English to Algebra.</strong> The hardest part of word problems is not solving the equation; it is setting it up. The key skill is translating a sentence into a mathematical relationship. Once you have an equation, the mechanics from Section 2.1 take over.
</div>

<h3>Translation Guide</h3>

<table class="data-table" style="margin:12px auto;border-collapse:collapse;text-align:left;font-size:0.9rem;">
<tr style="border-bottom:2px solid #30363d;"><th style="padding:6px 16px;">English Phrase</th><th style="padding:6px 16px;">Math Symbol</th></tr>
<tr><td>"is," "equals," "the result is"</td><td>\\(=\\)</td></tr>
<tr><td>"more than," "increased by," "sum"</td><td>\\(+\\)</td></tr>
<tr><td>"less than," "decreased by," "difference"</td><td>\\(-\\)</td></tr>
<tr><td>"times," "product," "of" (with fractions)</td><td>\\(\\times\\)</td></tr>
<tr><td>"divided by," "quotient," "per"</td><td>\\(\\div\\)</td></tr>
<tr><td>"a number," "an unknown quantity"</td><td>\\(x\\)</td></tr>
</table>

<div class="env-block example">
<strong>Example 2.2.1 (Age Problem).</strong> Maria is 5 years older than twice Tom's age. In 3 years, Maria will be 3 times Tom's current age. How old is Tom?

<p>Let \\(t\\) = Tom's current age. Then Maria's age is \\(2t + 5\\).</p>
<p>In 3 years, Maria's age will be \\(2t + 5 + 3 = 2t + 8\\).</p>
<p>We are told \\(2t + 8 = 3t\\), so \\(t = 8\\). Tom is 8 years old.</p>
</div>

<h3>Distance, Rate, and Time</h3>

<div class="env-block definition">
<strong>The Distance Formula.</strong> If an object moves at constant speed (rate) \\(r\\) for time \\(t\\), the distance traveled is
\\[
d = r \\cdot t.
\\]
Equivalently, \\(r = d/t\\) and \\(t = d/r\\).
</div>

<div class="env-block example">
<strong>Example 2.2.2.</strong> Two cars leave the same point at the same time, traveling in opposite directions. Car A goes 60 km/h and Car B goes 80 km/h. After how many hours are they 420 km apart?

<p>After \\(t\\) hours: distance from A = \\(60t\\), distance from B = \\(80t\\).</p>
<p>Total distance apart: \\(60t + 80t = 420 \\implies 140t = 420 \\implies t = 3\\) hours.</p>
</div>

<div class="viz-placeholder" data-viz="viz-distance-rate-time"></div>

<div class="env-block example">
<strong>Example 2.2.3 (Catch-Up Problem).</strong> A cyclist leaves home at 10 km/h. One hour later, a motorcyclist leaves the same point at 40 km/h in the same direction. How long until the motorcyclist catches the cyclist?

<p>Let \\(t\\) = time (hours) after the motorcyclist departs.</p>
<p>Cyclist has a 1-hour head start: cyclist's distance = \\(10(t + 1)\\), motorcyclist's distance = \\(40t\\).</p>
<p>They meet when \\(40t = 10(t + 1) \\implies 40t = 10t + 10 \\implies 30t = 10 \\implies t = \\frac{1}{3}\\) hour (20 minutes).</p>
</div>
`,
            visualizations: [
                {
                    id: 'viz-distance-rate-time',
                    title: 'Distance-Rate-Time: Two Cars',
                    description: 'Watch two cars travel in opposite directions. Adjust time with the slider to see them separate. The total distance equals the sum of individual distances.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { width: 560, height: 280, scale: 1, originX: 280, originY: 140 });
                        const ctx = viz.ctx;

                        let time = 0;
                        const rateA = 60, rateB = 80;

                        function draw() {
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, 0, 560, 280);

                            // Road
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(20, 150); ctx.lineTo(540, 150); ctx.stroke();

                            // Center marker
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Start', 280, 170);
                            ctx.fillStyle = viz.colors.white + '66';
                            ctx.beginPath(); ctx.arc(280, 150, 4, 0, Math.PI * 2); ctx.fill();

                            // Scale: 1 px = 1 km (roughly)
                            const pxPerKm = 0.5;
                            const dA = rateA * time;
                            const dB = rateB * time;

                            // Car A (goes left)
                            const axPos = 280 - dA * pxPerKm;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(Math.max(20, axPos - 15), 138, 30, 12);
                            ctx.font = 'bold 11px -apple-system,sans-serif';
                            ctx.fillText('A', Math.max(35, axPos), 130);
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText(dA.toFixed(0) + ' km', Math.max(35, axPos), 118);

                            // Car B (goes right)
                            const bxPos = 280 + dB * pxPerKm;
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(Math.min(510, bxPos - 15), 138, 30, 12);
                            ctx.font = 'bold 11px -apple-system,sans-serif';
                            ctx.fillText('B', Math.min(525, bxPos), 130);
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText(dB.toFixed(0) + ' km', Math.min(525, bxPos), 118);

                            // Total distance
                            const total = dA + dB;
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Total apart: ' + total.toFixed(0) + ' km', 280, 40);

                            // Formula
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('d = 60t + 80t = 140t', 280, 60);
                            ctx.fillText('t = ' + time.toFixed(1) + ' h', 280, 80);

                            // Highlight when 420
                            if (Math.abs(total - 420) < 5) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.fillText('420 km apart at t = 3 h!', 280, 210);
                            }

                            // Distance arrows
                            if (time > 0) {
                                ctx.setLineDash([4, 4]);
                                ctx.strokeStyle = viz.colors.blue + '88';
                                ctx.beginPath(); ctx.moveTo(280, 190); ctx.lineTo(Math.max(30, axPos), 190); ctx.stroke();
                                ctx.strokeStyle = viz.colors.orange + '88';
                                ctx.beginPath(); ctx.moveTo(280, 200); ctx.lineTo(Math.min(530, bxPos), 200); ctx.stroke();
                                ctx.setLineDash([]);
                            }
                        }

                        draw();
                        VizEngine.createSlider(controls, 't (hours)', 0, 4, 0, 0.1, (v) => { time = v; draw(); });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'The sum of three consecutive integers is 72. Find the integers.',
                    hint: 'Let the integers be \\(n\\), \\(n+1\\), and \\(n+2\\). Set up \\(n + (n+1) + (n+2) = 72\\).',
                    solution: '\\(3n + 3 = 72 \\implies 3n = 69 \\implies n = 23\\). The integers are 23, 24, and 25.'
                },
                {
                    question: 'A train leaves City A heading toward City B at 90 km/h. At the same time, another train leaves City B heading toward City A at 110 km/h. If the cities are 600 km apart, when do the trains meet?',
                    hint: 'The trains approach each other, so their combined rate is \\(90 + 110 = 200\\) km/h.',
                    solution: '\\(200t = 600 \\implies t = 3\\) hours.'
                },
                {
                    question: 'A phone plan charges a flat fee of $25 plus $0.10 per minute. Another plan charges $0.15 per minute with no flat fee. After how many minutes do they cost the same?',
                    hint: 'Set the costs equal: \\(25 + 0.10m = 0.15m\\).',
                    solution: '\\(25 + 0.10m = 0.15m \\implies 25 = 0.05m \\implies m = 500\\) minutes.'
                }
            ]
        },

        // ========== SECTION 3: Linear Inequalities ==========
        {
            id: 'sec03-inequalities',
            title: 'Linear Inequalities',
            content: `
<h2>2.3 Linear Inequalities</h2>

<div class="env-block intuition">
<strong>From Equations to Inequalities.</strong> An equation asks "when are two sides equal?" An inequality asks "when is one side larger (or smaller) than the other?" The solving process is almost identical, with one critical exception: multiplying or dividing by a negative number reverses the inequality sign.
</div>

<div class="env-block definition">
<strong>Definition 2.3.1.</strong> A <em>linear inequality</em> in one variable has one of the forms
\\[
ax + b \\lt c, \\quad ax + b \\le c, \\quad ax + b \\gt c, \\quad ax + b \\ge c,
\\]
where \\(a \\neq 0\\). Its solution set is typically an interval on the number line.
</div>

<h3>Solving Linear Inequalities</h3>

<div class="env-block theorem">
<strong>Properties of Inequalities.</strong> For real numbers \\(a\\), \\(b\\), \\(c\\):
<ol>
<li><strong>Addition/Subtraction:</strong> If \\(a \\lt b\\), then \\(a + c \\lt b + c\\).</li>
<li><strong>Multiplication by positive:</strong> If \\(a \\lt b\\) and \\(c \\gt 0\\), then \\(ac \\lt bc\\).</li>
<li><strong>Multiplication by negative (FLIP!):</strong> If \\(a \\lt b\\) and \\(c \\lt 0\\), then \\(ac \\gt bc\\).</li>
</ol>
</div>

<div class="env-block example">
<strong>Example 2.3.2.</strong> Solve \\(-3x + 7 \\le 1\\) and graph the solution.

<p>Subtract 7: \\(-3x \\le -6\\).</p>
<p>Divide by \\(-3\\) and <strong>flip the sign</strong>: \\(x \\ge 2\\).</p>
<p>Solution set: \\([2, \\infty)\\). On the number line, shade from 2 to the right with a closed dot at 2.</p>
</div>

<h3>Compound Inequalities</h3>

<div class="env-block definition">
<strong>Definition 2.3.3.</strong> A <em>compound inequality</em> combines two inequalities:
<ul>
<li><strong>"And" (intersection):</strong> \\(a \\lt x\\) and \\(x \\lt b\\) means \\(x \\in (a, b)\\).</li>
<li><strong>"Or" (union):</strong> \\(x \\lt a\\) or \\(x \\gt b\\) means \\(x \\in (-\\infty, a) \\cup (b, \\infty)\\).</li>
</ul>
</div>

<div class="env-block example">
<strong>Example 2.3.4.</strong> Solve \\(-2 \\lt 3x + 1 \\le 10\\).

<p>This is an "and" compound inequality. Solve all three parts simultaneously:</p>
<p>Subtract 1: \\(-3 \\lt 3x \\le 9\\).</p>
<p>Divide by 3: \\(-1 \\lt x \\le 3\\).</p>
<p>Solution set: \\((-1, 3]\\).</p>
</div>

<div class="viz-placeholder" data-viz="viz-number-line-ineq"></div>

<div class="env-block warning">
<strong>The Sign-Flip Rule.</strong> Forgetting to reverse the inequality when multiplying or dividing by a negative number is the most common mistake in this section. Always ask yourself: "Am I multiplying/dividing by a negative?"
</div>
`,
            visualizations: [
                {
                    id: 'viz-number-line-ineq',
                    title: 'Inequality on the Number Line',
                    description: 'Adjust the coefficient and constant to see how the solution region changes. Watch the sign flip when you multiply by a negative number.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { width: 560, height: 200, scale: 40, originX: 280, originY: 100 });
                        const ctx = viz.ctx;

                        let a = -2, b = 5; // ax + b <= 0 form: solve ax <= -b

                        function draw() {
                            viz.clear();

                            // Number line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(20, 100); ctx.lineTo(540, 100); ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (let i = -6; i <= 6; i++) {
                                const px = 280 + i * 40;
                                ctx.beginPath(); ctx.moveTo(px, 95); ctx.lineTo(px, 105); ctx.stroke();
                                ctx.fillText(i, px, 118);
                            }

                            // Solve: ax + b <= 0 => ax <= -b
                            // If a > 0: x <= -b/a
                            // If a < 0: x >= -b/a (flip)
                            const boundary = -b / a;

                            // Display the inequality
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            let eqStr = '';
                            if (a === 1) eqStr = 'x';
                            else if (a === -1) eqStr = '-x';
                            else eqStr = a + 'x';
                            if (b >= 0) eqStr += ' + ' + b;
                            else eqStr += ' - ' + Math.abs(b);
                            ctx.fillText(eqStr + ' \u2264 0', 280, 25);

                            // Show the solving steps
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            if (a > 0) {
                                ctx.fillText(a + 'x \u2264 ' + (-b) + '  \u21D2  x \u2264 ' + (Number.isInteger(boundary) ? boundary : boundary.toFixed(2)), 280, 48);
                            } else if (a < 0) {
                                ctx.fillText(a + 'x \u2264 ' + (-b) + '  \u21D2  x \u2265 ' + (Number.isInteger(boundary) ? boundary : boundary.toFixed(2)) + '  (sign flipped!)', 280, 48);
                                ctx.fillStyle = viz.colors.red;
                                ctx.font = 'bold 11px -apple-system,sans-serif';
                                ctx.fillText('\u26A0 Divided by negative: inequality reversed', 280, 65);
                            }

                            // Shade the solution region
                            const bPx = 280 + boundary * 40;
                            ctx.fillStyle = viz.colors.teal + '44';
                            if (a > 0) {
                                // x <= boundary: shade left
                                ctx.fillRect(20, 85, bPx - 20, 30);
                            } else {
                                // x >= boundary: shade right
                                ctx.fillRect(bPx, 85, 540 - bPx, 30);
                            }

                            // Boundary point (closed dot for <=)
                            if (bPx > 20 && bPx < 540) {
                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath(); ctx.arc(bPx, 100, 6, 0, Math.PI * 2); ctx.fill();
                            }

                            // Arrow showing direction
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 3;
                            if (a > 0 && bPx > 60) {
                                ctx.beginPath(); ctx.moveTo(bPx, 100); ctx.lineTo(30, 100); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(30, 100); ctx.lineTo(42, 94); ctx.moveTo(30, 100); ctx.lineTo(42, 106); ctx.stroke();
                            } else if (a < 0 && bPx < 520) {
                                ctx.beginPath(); ctx.moveTo(bPx, 100); ctx.lineTo(530, 100); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(530, 100); ctx.lineTo(518, 94); ctx.moveTo(530, 100); ctx.lineTo(518, 106); ctx.stroke();
                            }

                            // Solution in interval notation
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            const bStr = Number.isInteger(boundary) ? '' + boundary : boundary.toFixed(2);
                            if (a > 0) {
                                ctx.fillText('Solution: (\u2212\u221E, ' + bStr + ']', 280, 165);
                            } else {
                                ctx.fillText('Solution: [' + bStr + ', \u221E)', 280, 165);
                            }
                        }

                        draw();
                        VizEngine.createSlider(controls, 'a', -5, 5, a, 1, (v) => { if (v !== 0) { a = v; draw(); } });
                        VizEngine.createSlider(controls, 'b', -8, 8, b, 1, (v) => { b = v; draw(); });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(4 - 2x \\gt 10\\) and express the solution in interval notation.',
                    hint: 'Subtract 4: \\(-2x \\gt 6\\). Divide by \\(-2\\) and flip the sign.',
                    solution: '\\(-2x \\gt 6 \\implies x \\lt -3\\). Solution: \\((-\\infty, -3)\\).'
                },
                {
                    question: 'Solve the compound inequality \\(1 \\le 2x - 3 \\lt 9\\).',
                    hint: 'Add 3 to all parts: \\(4 \\le 2x \\lt 12\\). Then divide by 2.',
                    solution: '\\(4 \\le 2x \\lt 12 \\implies 2 \\le x \\lt 6\\). Solution: \\([2, 6)\\).'
                },
                {
                    question: 'Solve \\(\\dfrac{3x - 1}{2} \\ge x + 2\\).',
                    hint: 'Multiply both sides by 2 to clear the fraction, then collect terms.',
                    solution: '\\(3x - 1 \\ge 2x + 4 \\implies x \\ge 5\\). Solution: \\([5, \\infty)\\).'
                },
                {
                    question: 'Solve \\(x + 1 \\lt -2\\) or \\(x - 3 \\gt 1\\) and express the solution in interval notation.',
                    hint: 'Solve each inequality separately, then take the union.',
                    solution: '\\(x \\lt -3\\) or \\(x \\gt 4\\). Solution: \\((-\\infty, -3) \\cup (4, \\infty)\\).'
                }
            ]
        },

        // ========== SECTION 4: Absolute Value Equations & Inequalities ==========
        {
            id: 'sec04-absolute-value',
            title: 'Absolute Value Equations & Inequalities',
            content: `
<h2>2.4 Absolute Value Equations & Inequalities</h2>

<div class="env-block intuition">
<strong>Distance Interpretation.</strong> The absolute value \\(|x - a|\\) measures the <em>distance</em> between \\(x\\) and \\(a\\) on the number line. This geometric viewpoint makes every absolute value equation and inequality a question about distance.
</div>

<div class="env-block definition">
<strong>Definition 2.4.1.</strong> The <em>absolute value</em> of a real number \\(x\\) is
\\[
|x| = \\begin{cases} x & \\text{if } x \\ge 0, \\\\ -x & \\text{if } x \\lt 0. \\end{cases}
\\]
Equivalently, \\(|x| = \\sqrt{x^2}\\).
</div>

<h3>Absolute Value Equations</h3>

<div class="env-block theorem">
<strong>Theorem 2.4.2.</strong> For \\(b \\ge 0\\), the equation \\(|x - a| = b\\) has solutions
\\[
x = a + b \\quad \\text{or} \\quad x = a - b.
\\]
If \\(b \\lt 0\\), there is no solution (distance cannot be negative).
</div>

<div class="env-block example">
<strong>Example 2.4.3.</strong> Solve \\(|2x - 6| = 10\\).

<p><strong>Case 1:</strong> \\(2x - 6 = 10 \\implies 2x = 16 \\implies x = 8\\).</p>
<p><strong>Case 2:</strong> \\(2x - 6 = -10 \\implies 2x = -4 \\implies x = -2\\).</p>
<p>Solution set: \\(\\{-2, 8\\}\\).</p>
<p>Geometrically, \\(|2x - 6| = |2(x - 3)| = 2|x - 3| = 10\\), so \\(|x - 3| = 5\\). The points at distance 5 from 3 are \\(x = -2\\) and \\(x = 8\\).</p>
</div>

<h3>Absolute Value Inequalities</h3>

<div class="env-block theorem">
<strong>Theorem 2.4.4.</strong> For \\(b \\gt 0\\):
<ul>
<li>\\(|x - a| \\lt b \\iff a - b \\lt x \\lt a + b\\) (within distance \\(b\\) of \\(a\\)).</li>
<li>\\(|x - a| \\gt b \\iff x \\lt a - b\\) or \\(x \\gt a + b\\) (farther than distance \\(b\\) from \\(a\\)).</li>
</ul>
The same rules apply with \\(\\le\\) and \\(\\ge\\), using closed intervals.
</div>

<div class="env-block example">
<strong>Example 2.4.5.</strong> Solve \\(|x - 4| \\le 3\\).

<p>This means: the distance from \\(x\\) to 4 is at most 3.</p>
<p>So \\(4 - 3 \\le x \\le 4 + 3\\), which gives \\(1 \\le x \\le 7\\).</p>
<p>Solution set: \\([1, 7]\\).</p>
</div>

<div class="env-block example">
<strong>Example 2.4.6.</strong> Solve \\(|3x + 1| \\gt 5\\).

<p><strong>Case 1:</strong> \\(3x + 1 \\gt 5 \\implies x \\gt 4/3\\).</p>
<p><strong>Case 2:</strong> \\(3x + 1 \\lt -5 \\implies x \\lt -2\\).</p>
<p>Solution set: \\((-\\infty, -2) \\cup (4/3, \\infty)\\).</p>
</div>

<div class="viz-placeholder" data-viz="viz-abs-value-distance"></div>

<div class="env-block remark">
<strong>Quick Reference.</strong>
<ul>
<li>\\(|\\text{expression}| \\lt b\\): the expression is trapped between \\(-b\\) and \\(b\\) (one interval).</li>
<li>\\(|\\text{expression}| \\gt b\\): the expression escapes beyond \\(-b\\) or \\(b\\) (two intervals).</li>
<li>Think: "less than" = "between," "greater than" = "outside."</li>
</ul>
</div>
`,
            visualizations: [
                {
                    id: 'viz-abs-value-distance',
                    title: 'Absolute Value as Distance',
                    description: 'Adjust the center \\(a\\) and radius \\(b\\) to see the solution set of \\(|x - a| \\le b\\) (shaded region) and \\(|x - a| \\gt b\\) (outside arrows).',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { width: 560, height: 220, scale: 40, originX: 280, originY: 100 });
                        const ctx = viz.ctx;

                        let a = 2, b = 3;
                        let mode = 'leq'; // 'leq' or 'gt'

                        function draw() {
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, 0, 560, 220);

                            // Number line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(20, 110); ctx.lineTo(540, 110); ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (let i = -6; i <= 6; i++) {
                                const px = 280 + i * 40;
                                if (px < 20 || px > 540) continue;
                                ctx.beginPath(); ctx.moveTo(px, 105); ctx.lineTo(px, 115); ctx.stroke();
                                ctx.fillText(i, px, 128);
                            }

                            const aPx = 280 + a * 40;
                            const leftPx = 280 + (a - b) * 40;
                            const rightPx = 280 + (a + b) * 40;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            if (mode === 'leq') {
                                ctx.fillText('|x - ' + a + '| \u2264 ' + b, 280, 22);
                            } else {
                                ctx.fillText('|x - ' + a + '| > ' + b, 280, 22);
                            }

                            // Center point
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.beginPath(); ctx.arc(aPx, 110, 5, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('a = ' + a, aPx, 145);

                            if (mode === 'leq') {
                                // Shade the interval [a-b, a+b]
                                const sL = Math.max(20, leftPx);
                                const sR = Math.min(540, rightPx);
                                if (sR > sL) {
                                    ctx.fillStyle = viz.colors.teal + '44';
                                    ctx.fillRect(sL, 95, sR - sL, 30);
                                }
                                // Closed dots
                                if (leftPx >= 20 && leftPx <= 540) {
                                    ctx.fillStyle = viz.colors.teal;
                                    ctx.beginPath(); ctx.arc(leftPx, 110, 6, 0, Math.PI * 2); ctx.fill();
                                }
                                if (rightPx >= 20 && rightPx <= 540) {
                                    ctx.fillStyle = viz.colors.teal;
                                    ctx.beginPath(); ctx.arc(rightPx, 110, 6, 0, Math.PI * 2); ctx.fill();
                                }

                                // Distance arrows
                                ctx.strokeStyle = viz.colors.purple;
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([4, 3]);
                                const arrowY = 80;
                                ctx.beginPath(); ctx.moveTo(aPx, arrowY); ctx.lineTo(Math.max(25, leftPx), arrowY); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(aPx, arrowY); ctx.lineTo(Math.min(535, rightPx), arrowY); ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = viz.colors.purple;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillText('b = ' + b, aPx, arrowY - 8);

                                // Solution
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.fillText('Solution: [' + (a - b) + ', ' + (a + b) + ']', 280, 185);
                            } else {
                                // Shade outside
                                const sL = Math.max(20, leftPx);
                                const sR = Math.min(540, rightPx);
                                ctx.fillStyle = viz.colors.red + '33';
                                ctx.fillRect(20, 95, sL - 20, 30);
                                ctx.fillRect(sR, 95, 540 - sR, 30);

                                // Open dots
                                if (leftPx >= 20 && leftPx <= 540) {
                                    ctx.strokeStyle = viz.colors.red;
                                    ctx.lineWidth = 2;
                                    ctx.beginPath(); ctx.arc(leftPx, 110, 6, 0, Math.PI * 2); ctx.stroke();
                                }
                                if (rightPx >= 20 && rightPx <= 540) {
                                    ctx.strokeStyle = viz.colors.red;
                                    ctx.lineWidth = 2;
                                    ctx.beginPath(); ctx.arc(rightPx, 110, 6, 0, Math.PI * 2); ctx.stroke();
                                }

                                // Solution
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.fillText('Solution: (\u2212\u221E, ' + (a - b) + ') \u222A (' + (a + b) + ', \u221E)', 280, 185);
                            }
                        }

                        draw();
                        VizEngine.createSlider(controls, 'a', -4, 4, a, 1, (v) => { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', 0, 5, b, 0.5, (v) => { b = Math.max(0, v); draw(); });
                        VizEngine.createButton(controls, '|x\u2212a| \u2264 b', () => { mode = 'leq'; draw(); });
                        VizEngine.createButton(controls, '|x\u2212a| > b', () => { mode = 'gt'; draw(); });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(|x + 5| = 8\\).',
                    hint: 'Rewrite as \\(|x - (-5)| = 8\\). The solutions are at distance 8 from \\(-5\\).',
                    solution: '\\(x + 5 = 8\\) gives \\(x = 3\\). \\(x + 5 = -8\\) gives \\(x = -13\\). Solution: \\(\\{-13, 3\\}\\).'
                },
                {
                    question: 'Solve \\(|2x - 1| \\lt 7\\) and express the answer in interval notation.',
                    hint: 'This means \\(-7 \\lt 2x - 1 \\lt 7\\). Add 1 to all parts, then divide by 2.',
                    solution: '\\(-7 \\lt 2x - 1 \\lt 7 \\implies -6 \\lt 2x \\lt 8 \\implies -3 \\lt x \\lt 4\\). Solution: \\((-3, 4)\\).'
                },
                {
                    question: 'Solve \\(|4 - x| \\ge 6\\).',
                    hint: 'This is equivalent to \\(4 - x \\ge 6\\) or \\(4 - x \\le -6\\).',
                    solution: 'Case 1: \\(4 - x \\ge 6 \\implies x \\le -2\\). Case 2: \\(4 - x \\le -6 \\implies x \\ge 10\\). Solution: \\((-\\infty, -2] \\cup [10, \\infty)\\).'
                }
            ]
        }
    ]
});
