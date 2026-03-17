// === Chapter 17: Counting & Probability ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch17',
    number: 17,
    title: 'Counting & Probability',
    subtitle: 'Counting principles, permutations, combinations, probability, and the binomial theorem',
    sections: [
        // ===== SECTION 1: Counting Principles =====
        {
            id: 'sec-counting-principles',
            title: 'Counting Principles',
            content: `
<h2>Counting Principles</h2>

<div class="env-block intuition">
<div class="env-title">Why Learn to Count?</div>
<div class="env-body">
<p>Counting sounds simple, but it quickly becomes subtle. How many license plates can a state issue? How many ways can you arrange a committee? These questions require systematic counting methods. The two fundamental tools are the <strong>multiplication principle</strong> (for sequences of independent choices) and the <strong>addition principle</strong> (for mutually exclusive alternatives).</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 17.1 -- Multiplication Principle (Fundamental Counting Principle)</div>
<p>If a task consists of \\(k\\) stages, where stage 1 can be done in \\(n_1\\) ways, stage 2 in \\(n_2\\) ways, and so on, then the total number of ways to complete the task is</p>
\\[
n_1 \\times n_2 \\times \\cdots \\times n_k.
\\]
</div>

<div class="env-block example">
<div class="env-title">Example 17.2</div>
<p>A restaurant offers 3 appetizers, 5 mains, and 4 desserts. A three-course meal consists of one item from each category. The number of possible meals is \\(3 \\times 5 \\times 4 = 60\\).</p>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 17.3 -- Addition Principle</div>
<p>If a task can be done in one of \\(k\\) mutually exclusive ways, where way \\(i\\) has \\(n_i\\) options, then the total number of options is</p>
\\[
n_1 + n_2 + \\cdots + n_k.
\\]
</div>

<div class="env-block example">
<div class="env-title">Example 17.4</div>
<p>A student can travel home by bus (4 routes), train (2 routes), or plane (1 route). Since these are mutually exclusive choices, the total number of options is \\(4 + 2 + 1 = 7\\).</p>
</div>

<div class="env-block example">
<div class="env-title">Example 17.5</div>
<p>A license plate has 3 letters followed by 4 digits. Each letter is chosen from 26, each digit from 10. By the multiplication principle, the number of plates is \\(26^3 \\times 10^4 = 17{,}576 \\times 10{,}000 = 175{,}760{,}000\\).</p>
</div>

<div class="viz-placeholder" data-viz="viz-tree-diagram"></div>
`,
            visualizations: [
                {
                    id: 'viz-tree-diagram',
                    title: 'Tree Diagram for Counting',
                    description: 'See how the multiplication principle generates all outcomes. Adjust the number of choices at each stage.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { width: 560, height: 380, scale: 1, originX: 0, originY: 0 });
                        const ctx = viz.ctx;
                        let stage1 = 2, stage2 = 3;
                        const labels1 = ['A', 'B', 'C', 'D'];
                        const labels2 = ['1', '2', '3', '4'];

                        VizEngine.createSlider(controls, 'Stage 1 choices', 2, 4, 2, 1, v => { stage1 = Math.round(v); });
                        VizEngine.createSlider(controls, 'Stage 2 choices', 2, 4, 3, 1, v => { stage2 = Math.round(v); });

                        function draw() {
                            viz.clear();
                            const total = stage1 * stage2;
                            const rootX = 60, rootY = viz.height / 2;
                            const midX = 220, endX = 400;

                            // Title
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(`${stage1} \u00D7 ${stage2} = ${total} outcomes`, 280, 24);

                            // Root
                            ctx.fillStyle = viz.colors.teal;
                            ctx.beginPath(); ctx.arc(rootX, rootY, 6, 0, Math.PI * 2); ctx.fill();

                            const s1Spacing = Math.min(70, (viz.height - 60) / stage1);
                            const s1Start = rootY - (stage1 - 1) * s1Spacing / 2;

                            for (let i = 0; i < stage1; i++) {
                                const y1 = s1Start + i * s1Spacing;

                                // Branch root -> stage 1
                                ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 1.5;
                                ctx.beginPath(); ctx.moveTo(rootX, rootY); ctx.lineTo(midX, y1); ctx.stroke();

                                // Stage 1 node
                                ctx.fillStyle = viz.colors.blue;
                                ctx.beginPath(); ctx.arc(midX, y1, 5, 0, Math.PI * 2); ctx.fill();
                                ctx.fillStyle = viz.colors.blue; ctx.font = 'bold 13px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                                ctx.fillText(labels1[i], midX + 10, y1);

                                // Stage 2 branches
                                const s2Spacing = Math.min(24, s1Spacing / (stage2 + 0.5));
                                const s2Start = y1 - (stage2 - 1) * s2Spacing / 2;

                                for (let j = 0; j < stage2; j++) {
                                    const y2 = s2Start + j * s2Spacing;

                                    ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1;
                                    ctx.beginPath(); ctx.moveTo(midX, y1); ctx.lineTo(endX, y2); ctx.stroke();

                                    ctx.fillStyle = viz.colors.orange;
                                    ctx.beginPath(); ctx.arc(endX, y2, 3, 0, Math.PI * 2); ctx.fill();

                                    // Outcome label
                                    ctx.fillStyle = viz.colors.white; ctx.font = '11px -apple-system,sans-serif';
                                    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                                    ctx.fillText(labels1[i] + labels2[j], endX + 8, y2);
                                }
                            }

                            // Stage labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Start', rootX, viz.height - 15);
                            ctx.fillText('Stage 1', midX, viz.height - 15);
                            ctx.fillText('Stage 2', endX, viz.height - 15);
                            ctx.fillText('Outcomes', endX + 40, viz.height - 15);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A password must be 4 characters long. The first two characters are letters (A-Z) and the last two are digits (0-9). How many passwords are possible?',
                    hint: 'Use the multiplication principle: 26 choices for each letter, 10 for each digit.',
                    solution: '\\(26 \\times 26 \\times 10 \\times 10 = 67{,}600\\) passwords.'
                },
                {
                    question: 'A committee consists of either 2 teachers chosen from 8, or 3 students chosen from 15. How many choices are there? (Use addition principle; assume you pick one type or the other.)',
                    hint: 'The two options are mutually exclusive. Count each separately and add. For "choosing" we will learn combinations in the next section; for now, 2 teachers from 8 can be chosen in \\(\\binom{8}{2} = 28\\) ways, and 3 students from 15 in \\(\\binom{15}{3} = 455\\) ways.',
                    solution: 'By the addition principle: \\(28 + 455 = 483\\) possible committees.'
                },
                {
                    question: 'How many 3-digit numbers (from 100 to 999) have all digits different?',
                    hint: 'The hundreds digit can be 1-9 (9 choices), the tens digit can be any digit except the hundreds digit (9 choices), and the units digit can be any remaining digit (8 choices).',
                    solution: '\\(9 \\times 9 \\times 8 = 648\\) such numbers.'
                }
            ]
        },

        // ===== SECTION 2: Permutations & Combinations =====
        {
            id: 'sec-perm-comb',
            title: 'Permutations & Combinations',
            content: `
<h2>Permutations & Combinations</h2>

<div class="env-block intuition">
<div class="env-title">Order Matters vs. Order Doesn't</div>
<div class="env-body">
<p>When choosing \\(r\\) items from \\(n\\), the crucial question is: <strong>does the order of selection matter?</strong> If yes, we count <em>permutations</em>. If no, we count <em>combinations</em>. Arranging people in a line (order matters) is different from forming a committee (order doesn't).</p>
</div>
</div>

<h3>Factorials</h3>

<div class="env-block definition">
<div class="env-title">Definition 17.6 -- Factorial</div>
<p>For a nonneg. integer \\(n\\), the <strong>factorial</strong> \\(n!\\) is defined by</p>
\\[
n! = n \\times (n-1) \\times (n-2) \\times \\cdots \\times 2 \\times 1, \\qquad 0! = 1.
\\]
<p>For example, \\(5! = 120\\), \\(3! = 6\\), and \\(1! = 1\\).</p>
</div>

<h3>Permutations</h3>

<div class="env-block definition">
<div class="env-title">Definition 17.7 -- Permutation</div>
<p>A <strong>permutation</strong> of \\(r\\) objects chosen from \\(n\\) distinct objects is an <em>ordered</em> arrangement. The number of such permutations is</p>
\\[
P(n, r) = \\frac{n!}{(n-r)!} = n(n-1)(n-2)\\cdots(n-r+1).
\\]
</div>

<div class="env-block example">
<div class="env-title">Example 17.8</div>
<p>How many ways can 3 runners finish 1st, 2nd, 3rd from a field of 8? Answer: \\(P(8,3) = 8 \\times 7 \\times 6 = 336\\).</p>
</div>

<h3>Combinations</h3>

<div class="env-block definition">
<div class="env-title">Definition 17.9 -- Combination</div>
<p>A <strong>combination</strong> of \\(r\\) objects from \\(n\\) is an <em>unordered</em> selection. The number of such combinations is</p>
\\[
\\binom{n}{r} = C(n,r) = \\frac{n!}{r!(n-r)!}.
\\]
</div>

<div class="env-block example">
<div class="env-title">Example 17.10</div>
<p>Choose a 3-person committee from 8 people: \\(\\binom{8}{3} = \\frac{8!}{3!\\,5!} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56\\).</p>
</div>

<p>Notice that \\(\\binom{n}{r} = \\frac{P(n,r)}{r!}\\). Dividing by \\(r!\\) removes the overcounting from different orderings of the same group.</p>

<h3>Pascal's Triangle</h3>

<div class="env-block theorem">
<div class="env-title">Theorem 17.11 -- Pascal's Identity</div>
<p>For \\(1 \\leq r \\leq n-1\\),</p>
\\[
\\binom{n}{r} = \\binom{n-1}{r-1} + \\binom{n-1}{r}.
\\]
<p>This identity generates Pascal's triangle, where each entry is the sum of the two entries above it.</p>
</div>

<div class="viz-placeholder" data-viz="viz-pascal"></div>
`,
            visualizations: [
                {
                    id: 'viz-pascal',
                    title: "Pascal's Triangle & C(n,r) Calculator",
                    description: 'Click any entry to see its value. Use the slider to highlight a row. Each entry equals the sum of the two above it.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { width: 560, height: 380, scale: 1, originX: 0, originY: 0 });
                        const ctx = viz.ctx;
                        const maxRows = 9;
                        let hlRow = 4;
                        let hlR = -1;

                        VizEngine.createSlider(controls, 'Highlight row n', 0, maxRows, 4, 1, v => { hlRow = Math.round(v); hlR = -1; });

                        // Precompute Pascal's triangle
                        const tri = [];
                        for (let n = 0; n <= maxRows; n++) {
                            tri[n] = [];
                            for (let r = 0; r <= n; r++) {
                                if (r === 0 || r === n) tri[n][r] = 1;
                                else tri[n][r] = tri[n-1][r-1] + tri[n-1][r];
                            }
                        }

                        // Click detection
                        viz.canvas.addEventListener('click', (e) => {
                            const rect = viz.canvas.getBoundingClientRect();
                            const mx = e.clientX - rect.left, my = e.clientY - rect.top;
                            const startY = 40, rowH = 34, cx = viz.width / 2, cellW = 46;
                            for (let n = 0; n <= maxRows; n++) {
                                const y = startY + n * rowH;
                                for (let r = 0; r <= n; r++) {
                                    const x = cx + (r - n / 2) * cellW;
                                    if (Math.abs(mx - x) < 18 && Math.abs(my - y) < 14) {
                                        hlRow = n; hlR = r; return;
                                    }
                                }
                            }
                        });

                        function draw() {
                            viz.clear();
                            const startY = 40, rowH = 34, cx = viz.width / 2, cellW = 46;

                            for (let n = 0; n <= maxRows; n++) {
                                for (let r = 0; r <= n; r++) {
                                    const x = cx + (r - n / 2) * cellW;
                                    const y = startY + n * rowH;
                                    const isHlRow = n === hlRow;
                                    const isHlCell = n === hlRow && r === hlR;

                                    if (isHlCell) {
                                        ctx.fillStyle = viz.colors.yellow + '55';
                                        ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.fill();
                                    } else if (isHlRow) {
                                        ctx.fillStyle = viz.colors.blue + '22';
                                        ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2); ctx.fill();
                                    }

                                    ctx.fillStyle = isHlCell ? viz.colors.yellow : (isHlRow ? viz.colors.blue : viz.colors.white);
                                    ctx.font = (isHlCell ? 'bold ' : '') + '14px -apple-system,sans-serif';
                                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                    ctx.fillText(tri[n][r].toString(), x, y);
                                }
                            }

                            // Row label
                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            for (let n = 0; n <= maxRows; n++) {
                                ctx.textAlign = 'right';
                                ctx.fillText('n=' + n, cx - (n / 2) * cellW - 24, startY + n * rowH);
                            }

                            // Info panel
                            const infoY = startY + (maxRows + 1) * rowH + 10;
                            ctx.fillStyle = viz.colors.blue; ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            if (hlR >= 0) {
                                ctx.fillText(`C(${hlRow}, ${hlR}) = ${tri[hlRow][hlR]}`, 280, infoY);
                                ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText(`= ${hlRow}! / (${hlR}! \u00D7 ${hlRow - hlR}!)`, 280, infoY + 20);
                            } else {
                                ctx.fillText(`Row ${hlRow}: sum = ${tri[hlRow].reduce((a,b) => a+b, 0)} = 2^${hlRow}`, 280, infoY);
                            }

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Click any number to see C(n,r). Each = sum of two entries above.', 280, viz.height - 12);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In how many ways can 5 books be arranged on a shelf?',
                    hint: 'This is a permutation of all 5 objects: \\(5!\\).',
                    solution: '\\(5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120\\) arrangements.'
                },
                {
                    question: 'A pizza shop offers 10 toppings. How many ways can you choose 3 toppings?',
                    hint: 'Order does not matter (pepperoni-mushroom-onion is the same pizza as onion-pepperoni-mushroom), so use combinations.',
                    solution: '\\(\\binom{10}{3} = \\frac{10!}{3!\\,7!} = \\frac{10 \\times 9 \\times 8}{6} = 120\\) combinations.'
                },
                {
                    question: 'Show that \\(\\binom{n}{r} = \\binom{n}{n-r}\\) using the formula.',
                    hint: 'Write out the formula for \\(\\binom{n}{n-r}\\) and simplify.',
                    solution: '\\(\\binom{n}{n-r} = \\frac{n!}{(n-r)!\\,(n-(n-r))!} = \\frac{n!}{(n-r)!\\,r!} = \\binom{n}{r}\\). The formula is symmetric because choosing \\(r\\) items to include is equivalent to choosing \\(n-r\\) items to exclude.'
                }
            ]
        },

        // ===== SECTION 3: Basic Probability =====
        {
            id: 'sec-basic-probability',
            title: 'Basic Probability',
            content: `
<h2>Basic Probability</h2>

<div class="env-block intuition">
<div class="env-title">From Counting to Probability</div>
<div class="env-body">
<p>Probability quantifies uncertainty. If you flip a fair coin, the probability of heads is \\(1/2\\). More generally, when all outcomes are equally likely, probability reduces to a counting problem: \\(P(\\text{event}) = \\frac{\\text{favorable outcomes}}{\\text{total outcomes}}\\). The counting tools from the previous sections become essential here.</p>
</div>
</div>

<div class="env-block definition">
<div class="env-title">Definition 17.12 -- Sample Space and Event</div>
<p>The <strong>sample space</strong> \\(S\\) is the set of all possible outcomes of an experiment. An <strong>event</strong> \\(A\\) is a subset of \\(S\\).</p>
</div>

<div class="env-block definition">
<div class="env-title">Definition 17.13 -- Probability (Equally Likely Outcomes)</div>
<p>If all outcomes in a finite sample space \\(S\\) are equally likely, the probability of event \\(A\\) is</p>
\\[
P(A) = \\frac{|A|}{|S|} = \\frac{\\text{number of outcomes in } A}{\\text{total number of outcomes}}.
\\]
</div>

<div class="env-block example">
<div class="env-title">Example 17.14</div>
<p>A standard die is rolled. \\(S = \\{1,2,3,4,5,6\\}\\). Let \\(A\\) = "rolling an even number" = \\(\\{2,4,6\\}\\). Then \\(P(A) = 3/6 = 1/2\\).</p>
</div>

<h3>Complement, Union, and Intersection</h3>

<div class="env-block theorem">
<div class="env-title">Theorem 17.15 -- Complement Rule</div>
<p>\\(P(A^c) = 1 - P(A)\\), where \\(A^c\\) denotes the complement of \\(A\\) (all outcomes <em>not</em> in \\(A\\)).</p>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 17.16 -- Addition Rule (Inclusion-Exclusion)</div>
<p>For any events \\(A\\) and \\(B\\),</p>
\\[
P(A \\cup B) = P(A) + P(B) - P(A \\cap B).
\\]
<p>If \\(A\\) and \\(B\\) are <strong>mutually exclusive</strong> (\\(A \\cap B = \\emptyset\\)), then \\(P(A \\cup B) = P(A) + P(B)\\).</p>
</div>

<div class="env-block example">
<div class="env-title">Example 17.17</div>
<p>A card is drawn from a standard 52-card deck. Let \\(A\\) = "heart" and \\(B\\) = "face card." Then \\(P(A) = 13/52\\), \\(P(B) = 12/52\\), and \\(P(A \\cap B) = 3/52\\) (the 3 heart face cards). So \\(P(A \\cup B) = 13/52 + 12/52 - 3/52 = 22/52 = 11/26\\).</p>
</div>

<div class="viz-placeholder" data-viz="viz-venn-prob"></div>
`,
            visualizations: [
                {
                    id: 'viz-venn-prob',
                    title: 'Venn Diagram: P(A \u222A B)',
                    description: 'Drag the circles to adjust overlap. The probabilities update to show the inclusion-exclusion formula.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { width: 560, height: 360, scale: 1, originX: 0, originY: 0 });
                        const ctx = viz.ctx;

                        let pA = 0.4, pB = 0.35, pAB = 0.15;
                        let circAx = 200, circAy = 170, circBx = 340, circBy = 170;
                        const R = 85;
                        let dragging = null;

                        VizEngine.createSlider(controls, 'P(A)', 0.1, 0.7, 0.4, 0.05, v => { pA = v; pAB = Math.min(pAB, pA, pB); });
                        VizEngine.createSlider(controls, 'P(B)', 0.1, 0.7, 0.35, 0.05, v => { pB = v; pAB = Math.min(pAB, pA, pB); });
                        VizEngine.createSlider(controls, 'P(A\u2229B)', 0.0, 0.4, 0.15, 0.05, v => { pAB = Math.min(v, pA, pB); });

                        // Manual dragging for circles
                        viz.canvas.addEventListener('mousedown', e => {
                            const rect = viz.canvas.getBoundingClientRect();
                            const mx = e.clientX - rect.left, my = e.clientY - rect.top;
                            if (Math.sqrt((mx - circAx) ** 2 + (my - circAy) ** 2) < R) dragging = 'A';
                            else if (Math.sqrt((mx - circBx) ** 2 + (my - circBy) ** 2) < R) dragging = 'B';
                        });
                        viz.canvas.addEventListener('mousemove', e => {
                            if (!dragging) return;
                            const rect = viz.canvas.getBoundingClientRect();
                            const mx = e.clientX - rect.left, my = e.clientY - rect.top;
                            if (dragging === 'A') { circAx = mx; circAy = my; }
                            else { circBx = mx; circBy = my; }
                        });
                        viz.canvas.addEventListener('mouseup', () => { dragging = null; });
                        viz.canvas.addEventListener('mouseleave', () => { dragging = null; });

                        // Touch support
                        viz.canvas.addEventListener('touchstart', e => {
                            const rect = viz.canvas.getBoundingClientRect();
                            const mx = e.touches[0].clientX - rect.left, my = e.touches[0].clientY - rect.top;
                            if (Math.sqrt((mx - circAx) ** 2 + (my - circAy) ** 2) < R) dragging = 'A';
                            else if (Math.sqrt((mx - circBx) ** 2 + (my - circBy) ** 2) < R) dragging = 'B';
                            if (dragging) e.preventDefault();
                        }, { passive: false });
                        viz.canvas.addEventListener('touchmove', e => {
                            if (!dragging) return;
                            e.preventDefault();
                            const rect = viz.canvas.getBoundingClientRect();
                            const mx = e.touches[0].clientX - rect.left, my = e.touches[0].clientY - rect.top;
                            if (dragging === 'A') { circAx = mx; circAy = my; }
                            else { circBx = mx; circBy = my; }
                        }, { passive: false });
                        viz.canvas.addEventListener('touchend', () => { dragging = null; });

                        function draw() {
                            viz.clear();

                            // Draw A only region
                            ctx.save();
                            ctx.beginPath(); ctx.arc(circAx, circAy, R, 0, Math.PI * 2); ctx.clip();
                            ctx.fillStyle = viz.colors.blue + '44';
                            ctx.fillRect(0, 0, viz.width, viz.height);
                            ctx.restore();

                            // Draw B only region
                            ctx.save();
                            ctx.beginPath(); ctx.arc(circBx, circBy, R, 0, Math.PI * 2); ctx.clip();
                            ctx.fillStyle = viz.colors.orange + '44';
                            ctx.fillRect(0, 0, viz.width, viz.height);
                            ctx.restore();

                            // Draw intersection highlight
                            ctx.save();
                            ctx.beginPath(); ctx.arc(circAx, circAy, R, 0, Math.PI * 2); ctx.clip();
                            ctx.beginPath(); ctx.arc(circBx, circBy, R, 0, Math.PI * 2); ctx.clip();
                            ctx.fillStyle = viz.colors.green + '66';
                            ctx.fillRect(0, 0, viz.width, viz.height);
                            ctx.restore();

                            // Circle outlines
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.arc(circAx, circAy, R, 0, Math.PI * 2); ctx.stroke();
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(circBx, circBy, R, 0, Math.PI * 2); ctx.stroke();

                            // Labels
                            ctx.font = 'bold 16px -apple-system,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillStyle = viz.colors.blue; ctx.fillText('A', circAx - 30, circAy - 30);
                            ctx.fillStyle = viz.colors.orange; ctx.fillText('B', circBx + 30, circBy - 30);

                            // Formula box
                            const pUnion = pA + pB - pAB;
                            const boxY = 300;
                            ctx.fillStyle = viz.colors.white; ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(`P(A) = ${pA.toFixed(2)}   P(B) = ${pB.toFixed(2)}   P(A\u2229B) = ${pAB.toFixed(2)}`, 280, boxY);
                            ctx.fillStyle = viz.colors.green; ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.fillText(`P(A\u222AB) = ${pA.toFixed(2)} + ${pB.toFixed(2)} \u2212 ${pAB.toFixed(2)} = ${pUnion.toFixed(2)}`, 280, boxY + 24);

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('Drag circles to reposition. Use sliders to set probabilities.', 280, viz.height - 10);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Two dice are rolled. What is the probability the sum is 7?',
                    hint: 'The sample space has \\(6 \\times 6 = 36\\) outcomes. List pairs that sum to 7: \\((1,6), (2,5), (3,4), (4,3), (5,2), (6,1)\\).',
                    solution: 'There are 6 favorable outcomes out of 36 total: \\(P = 6/36 = 1/6\\).'
                },
                {
                    question: 'In a class of 30, 18 play soccer, 12 play basketball, and 5 play both. What is the probability a randomly chosen student plays at least one sport?',
                    hint: 'Use inclusion-exclusion: \\(P(S \\cup B) = P(S) + P(B) - P(S \\cap B)\\).',
                    solution: '\\(P(S \\cup B) = \\frac{18}{30} + \\frac{12}{30} - \\frac{5}{30} = \\frac{25}{30} = \\frac{5}{6}\\).'
                },
                {
                    question: 'A bag has 4 red, 3 blue, and 5 green marbles. What is the probability of <em>not</em> drawing a green marble?',
                    hint: 'Use the complement rule. \\(P(\\text{green}) = 5/12\\), so \\(P(\\text{not green}) = ?\\)',
                    solution: '\\(P(\\text{not green}) = 1 - P(\\text{green}) = 1 - \\frac{5}{12} = \\frac{7}{12}\\).'
                }
            ]
        },

        // ===== SECTION 4: Binomial Theorem =====
        {
            id: 'sec-binomial-theorem',
            title: 'Binomial Theorem',
            content: `
<h2>Binomial Theorem</h2>

<div class="env-block intuition">
<div class="env-title">Expanding Powers of a Binomial</div>
<div class="env-body">
<p>You already know \\((a+b)^2 = a^2 + 2ab + b^2\\). What about \\((a+b)^{10}\\)? Expanding by hand would be tedious and error-prone. The <strong>Binomial Theorem</strong> gives a formula for \\((a+b)^n\\) in one shot, and the coefficients turn out to be exactly the entries of Pascal's triangle.</p>
</div>
</div>

<div class="env-block theorem">
<div class="env-title">Theorem 17.18 -- Binomial Theorem</div>
<p>For any nonnegative integer \\(n\\),</p>
\\[
(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k = \\binom{n}{0}a^n + \\binom{n}{1}a^{n-1}b + \\binom{n}{2}a^{n-2}b^2 + \\cdots + \\binom{n}{n}b^n.
\\]
</div>

<div class="env-block example">
<div class="env-title">Example 17.19</div>
<p>Expand \\((x + y)^4\\):</p>
\\[
(x+y)^4 = \\binom{4}{0}x^4 + \\binom{4}{1}x^3y + \\binom{4}{2}x^2y^2 + \\binom{4}{3}xy^3 + \\binom{4}{4}y^4 = x^4 + 4x^3y + 6x^2y^2 + 4xy^3 + y^4.
\\]
</div>

<div class="env-block example">
<div class="env-title">Example 17.20</div>
<p>Find the coefficient of \\(x^3\\) in \\((2x - 3)^5\\).</p>
<p>Here \\(a = 2x\\) and \\(b = -3\\). The \\(x^3\\) term has \\(a^3 b^2\\), corresponding to \\(k = 2\\):</p>
\\[
\\binom{5}{2}(2x)^3(-3)^2 = 10 \\cdot 8x^3 \\cdot 9 = 720x^3.
\\]
<p>The coefficient is 720.</p>
</div>

<h3>Special Cases</h3>

<div class="env-block theorem">
<div class="env-title">Corollary 17.21 -- Sum of Binomial Coefficients</div>
<p>Setting \\(a = b = 1\\) in the binomial theorem gives</p>
\\[
\\sum_{k=0}^{n} \\binom{n}{k} = 2^n.
\\]
<p>This confirms that the row sums of Pascal's triangle are powers of 2.</p>
</div>

<div class="viz-placeholder" data-viz="viz-binomial-expand"></div>
`,
            visualizations: [
                {
                    id: 'viz-binomial-expand',
                    title: 'Binomial Expansion',
                    description: 'Adjust n to see the expansion of (a + b)^n. The coefficients come from Pascal\'s triangle.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });
                        const ctx = viz.ctx;
                        let n = 4;

                        VizEngine.createSlider(controls, 'n', 0, 8, 4, 1, v => { n = Math.round(v); });

                        // Precompute binomial coefficients
                        function C(n, k) {
                            if (k < 0 || k > n) return 0;
                            let val = 1;
                            for (let i = 0; i < k; i++) val = val * (n - i) / (i + 1);
                            return Math.round(val);
                        }

                        function draw() {
                            viz.clear();

                            // Title
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(`(a + b)^${n}`, 280, 30);

                            // Expansion terms
                            const terms = [];
                            for (let k = 0; k <= n; k++) {
                                const coeff = C(n, k);
                                let aPart = '', bPart = '';
                                const aPow = n - k, bPow = k;
                                if (aPow > 0) aPart = aPow === 1 ? 'a' : 'a^' + aPow;
                                if (bPow > 0) bPart = bPow === 1 ? 'b' : 'b^' + bPow;
                                let term = '';
                                if (coeff === 1 && aPart === '' && bPart === '') term = '1';
                                else if (coeff === 1) term = aPart + bPart;
                                else term = coeff + aPart + bPart;
                                terms.push({ coeff, aPow, bPow, text: term });
                            }

                            // Draw the expansion as a single line (or wrapped)
                            const startY = 70;
                            ctx.font = '15px -apple-system,sans-serif';
                            let lineText = '= ';
                            for (let i = 0; i < terms.length; i++) {
                                if (i > 0) lineText += ' + ';
                                lineText += terms[i].text;
                            }
                            // If too long, wrap
                            if (ctx.measureText(lineText).width > 500 && terms.length > 5) {
                                let line1 = '= ', line2 = '  ';
                                const half = Math.ceil(terms.length / 2);
                                for (let i = 0; i < half; i++) {
                                    if (i > 0) line1 += ' + ';
                                    line1 += terms[i].text;
                                }
                                for (let i = half; i < terms.length; i++) {
                                    if (i > half) line2 += ' + ';
                                    line2 += terms[i].text;
                                }
                                ctx.fillStyle = viz.colors.white; ctx.textAlign = 'center';
                                ctx.fillText(line1, 280, startY);
                                ctx.fillText('+ ' + line2.trim(), 280, startY + 24);
                            } else {
                                ctx.fillStyle = viz.colors.white; ctx.textAlign = 'center';
                                ctx.fillText(lineText, 280, startY);
                            }

                            // Pascal's triangle row highlight
                            const ptStartY = 140;
                            ctx.fillStyle = viz.colors.text; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText("Pascal's triangle row " + n + ':', 280, ptStartY);

                            const cellW = Math.min(52, 400 / (n + 1));
                            const rowStartX = 280 - (n * cellW) / 2;
                            for (let k = 0; k <= n; k++) {
                                const x = rowStartX + k * cellW;
                                const y = ptStartY + 28;
                                const coeff = C(n, k);

                                ctx.fillStyle = viz.colors.blue + '33';
                                ctx.beginPath();
                                ctx.roundRect ? ctx.roundRect(x - cellW / 2 + 4, y - 14, cellW - 8, 28, 4) : ctx.rect(x - cellW / 2 + 4, y - 14, cellW - 8, 28);
                                ctx.fill();

                                ctx.fillStyle = viz.colors.blue; ctx.font = 'bold 15px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText(coeff.toString(), x, y);
                            }

                            // Bar chart of coefficients
                            const barY = ptStartY + 80;
                            const barAreaH = 150;
                            const maxCoeff = Math.max(...terms.map(t => t.coeff));
                            const barW = Math.min(40, 400 / (n + 1) - 8);
                            const barStartX = 280 - (n * (barW + 8)) / 2;

                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Coefficient magnitudes', 280, barY - 18);

                            for (let k = 0; k <= n; k++) {
                                const coeff = C(n, k);
                                const barH = maxCoeff > 0 ? (coeff / maxCoeff) * (barAreaH - 30) : 0;
                                const x = barStartX + k * (barW + 8);
                                const y = barY + barAreaH - barH - 15;

                                // Color gradient
                                const t = n > 0 ? k / n : 0.5;
                                const r = Math.round(88 + t * 160);
                                const g = Math.round(166 - t * 80);
                                const bl = Math.round(255 - t * 100);
                                ctx.fillStyle = `rgb(${r},${g},${bl})`;
                                ctx.fillRect(x, y, barW, barH);

                                // Value label
                                ctx.fillStyle = viz.colors.white; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                                ctx.fillText(coeff.toString(), x + barW / 2, y - 2);

                                // k label
                                ctx.fillStyle = viz.colors.text; ctx.textBaseline = 'top';
                                ctx.fillText('k=' + k, x + barW / 2, barY + barAreaH - 10);
                            }

                            // Sum
                            const sum = terms.reduce((s, t) => s + t.coeff, 0);
                            ctx.fillStyle = viz.colors.teal; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText(`Sum of coefficients = ${sum} = 2^${n}`, 280, barY + barAreaH + 4);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Expand \\((x + 2)^3\\) using the Binomial Theorem.',
                    hint: 'Apply \\((a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3\\) with \\(a = x\\) and \\(b = 2\\).',
                    solution: '\\((x+2)^3 = x^3 + 3x^2(2) + 3x(4) + 8 = x^3 + 6x^2 + 12x + 8\\).'
                },
                {
                    question: 'Find the coefficient of \\(x^4\\) in \\((x - 1)^6\\).',
                    hint: 'Use \\(a = x, b = -1\\). The \\(x^4\\) term has \\(k = 2\\) (since the exponent on \\(a\\) is \\(n - k = 4\\)).',
                    solution: '\\(\\binom{6}{2} x^4 (-1)^2 = 15 \\cdot x^4 \\cdot 1 = 15x^4\\). The coefficient is 15.'
                },
                {
                    question: 'Use the Binomial Theorem to show that \\(\\sum_{k=0}^{n} (-1)^k \\binom{n}{k} = 0\\) for \\(n \\geq 1\\).',
                    hint: 'Set \\(a = 1\\) and \\(b = -1\\) in \\((a + b)^n\\).',
                    solution: '\\((1 + (-1))^n = 0^n = 0\\). But by the theorem, this equals \\(\\sum_{k=0}^{n} \\binom{n}{k}(1)^{n-k}(-1)^k = \\sum_{k=0}^{n}(-1)^k \\binom{n}{k}\\). So the alternating sum of binomial coefficients is 0 for \\(n \\geq 1\\).'
                }
            ]
        }
    ]
});
