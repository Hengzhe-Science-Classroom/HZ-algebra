window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch00',
    number: 0,
    title: 'Numbers & the Real Line',
    subtitle: 'From counting to the continuum: classifying numbers, measuring distance, and describing intervals',
    sections: [
        // ============================================================
        // SECTION 1: Natural Numbers to Reals
        // ============================================================
        {
            id: 'ch00-sec01',
            title: 'Natural Numbers to Reals',
            content: `<h2>Natural Numbers to Reals</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Big Picture</div>
                    <div class="env-body"><p>All of algebra is built on <strong>numbers</strong>. But not all numbers are the same! Over thousands of years, mathematicians discovered that they needed bigger and bigger "families" of numbers to solve more and more equations. In this section, you will meet every family of numbers you will use in this course, and learn how to tell them apart.</p></div>
                </div>

                <p>Imagine you are building a number system from scratch. You start with the simplest idea: counting.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition (Natural Numbers)</div>
                    <div class="env-body"><p>The <strong>natural numbers</strong> are the counting numbers:
                    \\[\\mathbb{N} = \\{1, 2, 3, 4, 5, \\ldots\\}\\]
                    Some textbooks include 0 in \\(\\mathbb{N}\\); we will include 0 when convenient.</p></div>
                </div>

                <p>Natural numbers are great for counting sheep, but what if you owe someone a sheep? You need <em>negative</em> numbers. What if you want to split a pizza equally among friends? You need <em>fractions</em>.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition (Integers)</div>
                    <div class="env-body"><p>The <strong>integers</strong> extend the naturals by adding zero and negative whole numbers:
                    \\[\\mathbb{Z} = \\{\\ldots, -3, -2, -1, 0, 1, 2, 3, \\ldots\\}\\]
                    The letter \\(\\mathbb{Z}\\) comes from the German word <em>Zahlen</em> (numbers).</p></div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition (Rational Numbers)</div>
                    <div class="env-body"><p>The <strong>rational numbers</strong> are all numbers that can be written as a fraction of two integers (with a nonzero denominator):
                    \\[\\mathbb{Q} = \\left\\{\\frac{a}{b} \\;:\\; a, b \\in \\mathbb{Z},\\; b \\neq 0\\right\\}\\]
                    Examples: \\(\\frac{3}{4}\\), \\(-\\frac{7}{2}\\), \\(0.\\overline{3} = \\frac{1}{3}\\), and \\(5 = \\frac{5}{1}\\).</p></div>
                </div>

                <p>You might think fractions cover everything. But the ancient Greeks discovered a shocking fact: the diagonal of a unit square, \\(\\sqrt{2}\\), cannot be written as any fraction \\(\\frac{a}{b}\\). Numbers like \\(\\sqrt{2}\\), \\(\\pi\\), and \\(e\\) are called <strong>irrational</strong>.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition (Real Numbers)</div>
                    <div class="env-body"><p>The <strong>real numbers</strong> \\(\\mathbb{R}\\) consist of all rational and irrational numbers together. Every point on the number line corresponds to exactly one real number, and vice versa.</p></div>
                </div>

                <h3>The Number Set Hierarchy</h3>
                <p>Each set is contained inside the next, like nesting boxes:</p>
                \\[\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}\\]
                <p>Every natural number is an integer, every integer is rational, and every rational number is real. But the reverse is <em>not</em> true: \\(\\pi\\) is real but not rational, \\(-3\\) is an integer but not a natural number.</p>

                <div class="env-block example">
                    <div class="env-title">Example (Classifying Numbers)</div>
                    <div class="env-body"><p>Classify each number into its <strong>smallest</strong> set:</p>
                    <ul>
                        <li>\\(7 \\in \\mathbb{N}\\) (it is a counting number)</li>
                        <li>\\(-4 \\in \\mathbb{Z}\\) (integer, but not natural)</li>
                        <li>\\(\\frac{2}{5} \\in \\mathbb{Q}\\) (rational, not an integer)</li>
                        <li>\\(\\sqrt{3} \\in \\mathbb{R} \\setminus \\mathbb{Q}\\) (irrational)</li>
                    </ul></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-number-classify"></div>`,

            visualizations: [
                {
                    id: 'viz-number-classify',
                    title: 'Number Classifier',
                    description: 'Drag the point along the number line. The display shows which number sets the value belongs to.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 50, originY: 160, height: 320 });
                        var pt = viz.addDraggable('p', 2.5, 0, viz.colors.orange, 10);

                        function classify(x) {
                            var rounded = Math.round(x * 100) / 100;
                            if (rounded === Math.round(rounded)) {
                                var n = Math.round(rounded);
                                if (n >= 1) return { label: n.toString(), sets: ['N', 'Z', 'Q', 'R'] };
                                if (n === 0) return { label: '0', sets: ['Z', 'Q', 'R'] };
                                return { label: n.toString(), sets: ['Z', 'Q', 'R'] };
                            }
                            var nearFracs = [];
                            for (var d = 2; d <= 12; d++) {
                                var num = Math.round(rounded * d);
                                if (Math.abs(num / d - rounded) < 0.02) {
                                    nearFracs.push({ n: num, d: d });
                                }
                            }
                            if (nearFracs.length > 0) {
                                var f = nearFracs[0];
                                return { label: f.n + '/' + f.d, sets: ['Q', 'R'] };
                            }
                            return { label: rounded.toFixed(2) + '...', sets: ['R'] };
                        }

                        var specials = [
                            { x: Math.PI, label: 'pi', display: 'irrational' },
                            { x: Math.sqrt(2), label: 'sqrt2', display: 'irrational' },
                            { x: Math.E, label: 'e', display: 'irrational' }
                        ];

                        function draw() {
                            pt.y = 0;
                            viz.clear();
                            viz.drawGrid();
                            var ctx = viz.ctx;

                            // Draw number line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            var ly = viz.originY;
                            ctx.beginPath(); ctx.moveTo(10, ly); ctx.lineTo(viz.width - 10, ly); ctx.stroke();

                            // Tick marks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            for (var i = -5; i <= 5; i++) {
                                var sx = viz.originX + i * viz.scale;
                                ctx.strokeStyle = viz.colors.axis;
                                ctx.beginPath(); ctx.moveTo(sx, ly - 6); ctx.lineTo(sx, ly + 6); ctx.stroke();
                                ctx.fillText(i, sx, ly + 10);
                            }

                            // Special irrational markers
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.purple + '88';
                            for (var s = 0; s < specials.length; s++) {
                                var sp = specials[s];
                                var spx = viz.originX + sp.x * viz.scale;
                                ctx.beginPath(); ctx.arc(spx, ly, 3, 0, Math.PI * 2); ctx.fill();
                            }

                            // Draw draggable point
                            var px = viz.originX + pt.x * viz.scale;
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath(); ctx.arc(px, ly, 10, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = '#ffffff44';
                            ctx.beginPath(); ctx.arc(px - 3, ly - 3, 3, 0, Math.PI * 2); ctx.fill();

                            // Classification
                            var info = classify(pt.x);
                            var isNearSpecial = false;
                            for (var s2 = 0; s2 < specials.length; s2++) {
                                if (Math.abs(pt.x - specials[s2].x) < 0.15) {
                                    isNearSpecial = true;
                                    info = { label: specials[s2].label, sets: ['R (irrational)'] };
                                    break;
                                }
                            }

                            // Display box
                            var bx = viz.width / 2, by = 40;
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(bx - 180, by - 20, 360, 100);
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(bx - 180, by - 20, 360, 100);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 18px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'middle';
                            ctx.fillText('Value: ' + info.label, bx, by + 5);

                            ctx.font = '14px -apple-system,sans-serif';
                            var setColors = { 'N': viz.colors.green, 'Z': viz.colors.blue, 'Q': viz.colors.orange, 'R': viz.colors.purple, 'R (irrational)': viz.colors.red };
                            var setX = bx - (info.sets.length - 1) * 40;
                            for (var si = 0; si < info.sets.length; si++) {
                                var sn = info.sets[si];
                                ctx.fillStyle = setColors[sn] || viz.colors.white;
                                ctx.fillText(sn, setX + si * 80, by + 45);
                            }

                            // Nesting diagram at bottom
                            var ny = viz.height - 50;
                            var layers = [
                                { name: 'R', color: viz.colors.purple, w: 300 },
                                { name: 'Q', color: viz.colors.orange, w: 220 },
                                { name: 'Z', color: viz.colors.blue, w: 150 },
                                { name: 'N', color: viz.colors.green, w: 80 }
                            ];
                            for (var li = 0; li < layers.length; li++) {
                                var la = layers[li];
                                var active = info.sets.indexOf(la.name) >= 0;
                                ctx.fillStyle = active ? la.color + '33' : la.color + '0d';
                                ctx.strokeStyle = active ? la.color : la.color + '44';
                                ctx.lineWidth = active ? 2 : 1;
                                ctx.beginPath();
                                ctx.roundRect(bx - la.w / 2, ny - 18, la.w, 36, 18);
                                ctx.fill(); ctx.stroke();
                                ctx.fillStyle = active ? la.color : la.color + '66';
                                ctx.font = (active ? 'bold ' : '') + '11px -apple-system,sans-serif';
                                ctx.fillText(la.name, bx - la.w / 2 + 16, ny);
                            }
                        }

                        pt.onDrag = function(wx) { pt.x = Math.max(-5, Math.min(5, wx)); pt.y = 0; draw(); };
                        draw();
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Classify each number into its <strong>smallest</strong> number set (\\(\\mathbb{N}\\), \\(\\mathbb{Z}\\), \\(\\mathbb{Q}\\), or irrational): (a) \\(12\\), (b) \\(-\\frac{7}{3}\\), (c) \\(0\\), (d) \\(\\sqrt{5}\\).',
                    hint: 'Ask: is it a counting number? An integer? A fraction of integers? Or none of these?',
                    solution: '(a) \\(12 \\in \\mathbb{N}\\) (positive whole number). (b) \\(-\\frac{7}{3} \\in \\mathbb{Q}\\) (ratio of integers, not itself an integer). (c) \\(0 \\in \\mathbb{Z}\\) (integer, but not a natural number under our convention). (d) \\(\\sqrt{5}\\) is irrational (\\(\\in \\mathbb{R} \\setminus \\mathbb{Q}\\)) since 5 is not a perfect square.'
                },
                {
                    question: 'True or false: every integer is a rational number. Explain.',
                    hint: 'Can you write any integer \\(n\\) as a fraction?',
                    solution: 'True. Any integer \\(n\\) can be written as \\(\\frac{n}{1}\\), which is a ratio of two integers with nonzero denominator. Therefore \\(\\mathbb{Z} \\subset \\mathbb{Q}\\).'
                },
                {
                    question: 'Give an example of a number that is rational but not an integer, and explain why.',
                    hint: 'Think of a simple fraction whose numerator is not divisible by its denominator.',
                    solution: '\\(\\frac{3}{4}\\) is rational because it is a ratio of integers (\\(3\\) and \\(4\\)). It is not an integer because \\(3 \\div 4 = 0.75\\), which is not a whole number.'
                }
            ]
        },

        // ============================================================
        // SECTION 2: The Real Number Line
        // ============================================================
        {
            id: 'ch00-sec02',
            title: 'The Real Number Line',
            content: `<h2>The Real Number Line</h2>

                <div class="env-block intuition">
                    <div class="env-title">Why a Line?</div>
                    <div class="env-body"><p>Numbers are not just abstract symbols; they have a beautiful <strong>geometry</strong>. By placing numbers on a line, we can <em>see</em> relationships: which number is bigger, how far apart two numbers are, and what "between" means. The number line is the bridge between algebra and geometry.</p></div>
                </div>

                <h3>Ordering Real Numbers</h3>
                <p>On the number line, numbers increase from left to right. We write \\(a &lt; b\\) to mean "\\(a\\) is to the left of \\(b\\)." For example, \\(-3 &lt; 1 &lt; 4.5\\).</p>

                <div class="env-block definition">
                    <div class="env-title">Definition (Absolute Value)</div>
                    <div class="env-body"><p>The <strong>absolute value</strong> of a real number \\(x\\), written \\(|x|\\), is its distance from zero on the number line:
                    \\[|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x &lt; 0 \\end{cases}\\]
                    For example, \\(|5| = 5\\) and \\(|-3| = 3\\).</p></div>
                </div>

                <p>Think of absolute value as "how far from zero, ignoring direction." It strips away the sign and keeps only the magnitude.</p>

                <h3>Distance Between Two Numbers</h3>
                <div class="env-block definition">
                    <div class="env-title">Definition (Distance on the Number Line)</div>
                    <div class="env-body"><p>The <strong>distance</strong> between two real numbers \\(a\\) and \\(b\\) is
                    \\[d(a, b) = |a - b|\\]
                    This is always non-negative and gives the same answer regardless of order: \\(|a - b| = |b - a|\\).</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>The distance between \\(-2\\) and \\(5\\) is \\(|-2 - 5| = |-7| = 7\\). Equivalently, \\(|5 - (-2)| = |7| = 7\\). Both give the same answer.</p></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-number-line-distance"></div>

                <h3>Properties of Absolute Value</h3>
                <p>These properties come up again and again in algebra:</p>
                <ul>
                    <li>\\(|x| \\geq 0\\) for all \\(x\\), and \\(|x| = 0\\) only when \\(x = 0\\)</li>
                    <li>\\(|xy| = |x| \\cdot |y|\\) (absolute value of a product)</li>
                    <li>\\(|x + y| \\leq |x| + |y|\\) (the <strong>triangle inequality</strong>)</li>
                </ul>

                <div class="env-block intuition">
                    <div class="env-title">Triangle Inequality Intuition</div>
                    <div class="env-body"><p>Going from 0 to \\(x + y\\) is never longer than going from 0 to \\(x\\) and then adding the distance from 0 to \\(y\\). If \\(x\\) and \\(y\\) have opposite signs, some cancellation occurs, making \\(|x+y|\\) strictly less than \\(|x| + |y|\\).</p></div>
                </div>`,

            visualizations: [
                {
                    id: 'viz-number-line-distance',
                    title: 'Distance & Absolute Value Explorer',
                    description: 'Drag points A and B to see the distance |A - B| computed in real time.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 45, originY: 150, height: 300 });
                        var ptA = viz.addDraggable('a', -2, 0, viz.colors.blue, 10);
                        var ptB = viz.addDraggable('b', 3, 0, viz.colors.teal, 10);

                        function snap(v) { return Math.round(v * 4) / 4; }

                        function draw() {
                            ptA.y = 0; ptB.y = 0;
                            var a = snap(ptA.x), b = snap(ptB.x);
                            ptA.x = Math.max(-5, Math.min(5, a));
                            ptB.x = Math.max(-5, Math.min(5, b));
                            a = ptA.x; b = ptB.x;

                            viz.clear();
                            var ctx = viz.ctx;

                            // Number line
                            var ly = viz.originY;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(10, ly); ctx.lineTo(viz.width - 10, ly); ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var i = -5; i <= 5; i++) {
                                var sx = viz.originX + i * viz.scale;
                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(sx, ly - 5); ctx.lineTo(sx, ly + 5); ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(i, sx, ly + 10);
                            }

                            // Points
                            var ax = viz.originX + a * viz.scale;
                            var bx = viz.originX + b * viz.scale;

                            // Distance bracket
                            var bracketY = ly - 40;
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(ax, bracketY + 10); ctx.lineTo(ax, bracketY);
                            ctx.lineTo(bx, bracketY); ctx.lineTo(bx, bracketY + 10);
                            ctx.stroke();

                            var dist = Math.abs(a - b);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('|A - B| = ' + dist.toFixed(2), (ax + bx) / 2, bracketY - 4);

                            // |A| bracket from origin
                            var ox = viz.originX;
                            var absAy = ly + 35;
                            ctx.strokeStyle = viz.colors.blue + 'aa'; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(ox, absAy - 8); ctx.lineTo(ox, absAy);
                            ctx.lineTo(ax, absAy); ctx.lineTo(ax, absAy - 8);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('|A| = ' + Math.abs(a).toFixed(2), (ox + ax) / 2, absAy + 14);

                            // |B| bracket from origin
                            var absBY = ly + 60;
                            ctx.strokeStyle = viz.colors.teal + 'aa'; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(ox, absBY - 8); ctx.lineTo(ox, absBY);
                            ctx.lineTo(bx, absBY); ctx.lineTo(bx, absBY - 8);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('|B| = ' + Math.abs(b).toFixed(2), (ox + bx) / 2, absBY + 14);

                            // Draw points on top
                            ctx.fillStyle = viz.colors.blue;
                            ctx.beginPath(); ctx.arc(ax, ly, 10, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('A = ' + a.toFixed(2), ax, ly - 14);

                            ctx.fillStyle = viz.colors.teal;
                            ctx.beginPath(); ctx.arc(bx, ly, 10, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('B = ' + b.toFixed(2), bx, ly - 14);

                            // Formula display
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('d(A, B) = |' + a.toFixed(2) + ' - (' + b.toFixed(2) + ')| = |' + (a - b).toFixed(2) + '| = ' + dist.toFixed(2), viz.width / 2, viz.height - 30);
                        }

                        ptA.onDrag = function(wx) { ptA.x = Math.max(-5, Math.min(5, snap(wx))); ptA.y = 0; draw(); };
                        ptB.onDrag = function(wx) { ptB.x = Math.max(-5, Math.min(5, snap(wx))); ptB.y = 0; draw(); };
                        draw();
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Compute: (a) \\(|-9|\\), (b) \\(|0|\\), (c) \\(|3 - 8|\\).',
                    hint: 'Remember, absolute value gives the distance from zero, which is always non-negative.',
                    solution: '(a) \\(|-9| = 9\\). (b) \\(|0| = 0\\). (c) \\(|3 - 8| = |-5| = 5\\).'
                },
                {
                    question: 'Find the distance between \\(-7\\) and \\(4\\) on the number line.',
                    hint: 'Use the formula \\(d(a,b) = |a - b|\\).',
                    solution: '\\(d(-7, 4) = |-7 - 4| = |-11| = 11\\).'
                },
                {
                    question: 'For which values of \\(x\\) is \\(|x - 3| = 5\\)?',
                    hint: 'This asks: which points are exactly 5 units away from 3?',
                    solution: '\\(|x - 3| = 5\\) means \\(x - 3 = 5\\) or \\(x - 3 = -5\\). So \\(x = 8\\) or \\(x = -2\\). On the number line, both 8 and \\(-2\\) are exactly 5 units from 3.'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Intervals & Inequalities
        // ============================================================
        {
            id: 'ch00-sec03',
            title: 'Intervals & Inequalities',
            content: `<h2>Intervals & Inequalities</h2>

                <div class="env-block intuition">
                    <div class="env-title">Why Intervals?</div>
                    <div class="env-body"><p>In algebra, solutions to equations are often single numbers. But solutions to <strong>inequalities</strong> are entire <em>ranges</em> of numbers. Intervals give us a compact, precise notation for describing these ranges. You will use interval notation constantly when describing domains of functions, solution sets, and more.</p></div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition (Interval Types)</div>
                    <div class="env-body">
                    <p>Let \\(a &lt; b\\) be real numbers. The four basic interval types are:</p>
                    <ul>
                        <li><strong>Open:</strong> \\((a, b) = \\{x \\in \\mathbb{R} : a &lt; x &lt; b\\}\\) &mdash; endpoints excluded</li>
                        <li><strong>Closed:</strong> \\([a, b] = \\{x \\in \\mathbb{R} : a \\leq x \\leq b\\}\\) &mdash; endpoints included</li>
                        <li><strong>Half-open:</strong> \\([a, b) = \\{x : a \\leq x &lt; b\\}\\) or \\((a, b] = \\{x : a &lt; x \\leq b\\}\\)</li>
                        <li><strong>Infinite:</strong> \\((a, \\infty) = \\{x : x &gt; a\\}\\), \\((-\\infty, b] = \\{x : x \\leq b\\}\\), etc.</li>
                    </ul>
                    </div>
                </div>

                <p>A round parenthesis \\((\\) means "does not include the endpoint" and a square bracket \\([\\) means "includes the endpoint." Think of it this way: a bracket <em>grabs</em> the endpoint; a parenthesis lets it <em>escape</em>.</p>

                <div class="env-block warning">
                    <div class="env-title">Important Convention</div>
                    <div class="env-body"><p>We always use parentheses (never brackets) next to \\(\\pm\\infty\\), because infinity is not a real number and cannot be "included." Write \\((2, \\infty)\\), never \\([2, \\infty]\\).</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example (Solving an Inequality)</div>
                    <div class="env-body"><p>Solve \\(2x - 1 &lt; 5\\).</p>
                    <p>Add 1 to both sides: \\(2x &lt; 6\\). Divide by 2: \\(x &lt; 3\\). The solution set is \\((-\\infty, 3)\\).</p></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-interval-builder"></div>

                <h3>Combining Intervals</h3>
                <p>Sometimes a solution set consists of multiple intervals. We use the <strong>union</strong> symbol \\(\\cup\\) to combine them:</p>
                \\[(-\\infty, -1) \\cup (3, \\infty)\\]
                <p>means "all real numbers less than \\(-1\\) or greater than \\(3\\)."</p>`,

            visualizations: [
                {
                    id: 'viz-interval-builder',
                    title: 'Interval Builder',
                    description: 'Drag the endpoints to create an interval. Click the endpoint circles to toggle between open (hollow) and closed (filled).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 50, originY: 120, height: 260 });
                        var leftPt = viz.addDraggable('left', -2, 0, viz.colors.green, 10);
                        var rightPt = viz.addDraggable('right', 3, 0, viz.colors.green, 10);
                        var leftClosed = true;
                        var rightClosed = false;

                        function snap(v) { return Math.round(v * 2) / 2; }

                        // Toggle open/closed on click
                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var cx = e.clientX - rect.left;
                            var cy = e.clientY - rect.top;
                            var ly = viz.originY;
                            var lsx = viz.originX + leftPt.x * viz.scale;
                            var rsx = viz.originX + rightPt.x * viz.scale;
                            if (Math.sqrt((cx - lsx) * (cx - lsx) + (cy - ly) * (cy - ly)) < 16) {
                                leftClosed = !leftClosed; draw();
                            } else if (Math.sqrt((cx - rsx) * (cx - rsx) + (cy - ly) * (cy - ly)) < 16) {
                                rightClosed = !rightClosed; draw();
                            }
                        });

                        VizEngine.createButton(controls, 'Toggle Left', function() { leftClosed = !leftClosed; draw(); });
                        VizEngine.createButton(controls, 'Toggle Right', function() { rightClosed = !rightClosed; draw(); });

                        function draw() {
                            leftPt.y = 0; rightPt.y = 0;
                            var a = snap(Math.max(-5, Math.min(4.5, leftPt.x)));
                            var b = snap(Math.max(-4.5, Math.min(5, rightPt.x)));
                            if (a > b) { var tmp = a; a = b; b = tmp; }
                            leftPt.x = a; rightPt.x = b;

                            viz.clear();
                            var ctx = viz.ctx;
                            var ly = viz.originY;

                            // Number line
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(10, ly); ctx.lineTo(viz.width - 10, ly); ctx.stroke();
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var i = -5; i <= 5; i++) {
                                var sx = viz.originX + i * viz.scale;
                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(sx, ly - 4); ctx.lineTo(sx, ly + 4); ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText(i, sx, ly + 8);
                            }

                            var lsx = viz.originX + a * viz.scale;
                            var rsx = viz.originX + b * viz.scale;

                            // Shaded region
                            ctx.fillStyle = viz.colors.green + '33';
                            ctx.fillRect(lsx, ly - 14, rsx - lsx, 28);
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 3;
                            ctx.beginPath(); ctx.moveTo(lsx, ly); ctx.lineTo(rsx, ly); ctx.stroke();

                            // Left endpoint
                            ctx.lineWidth = 2.5; ctx.strokeStyle = viz.colors.green;
                            ctx.beginPath(); ctx.arc(lsx, ly, 8, 0, Math.PI * 2);
                            if (leftClosed) { ctx.fillStyle = viz.colors.green; ctx.fill(); }
                            else { ctx.fillStyle = viz.colors.bg; ctx.fill(); ctx.stroke(); }

                            // Right endpoint
                            ctx.beginPath(); ctx.arc(rsx, ly, 8, 0, Math.PI * 2);
                            if (rightClosed) { ctx.fillStyle = viz.colors.green; ctx.fill(); }
                            else { ctx.fillStyle = viz.colors.bg; ctx.fill(); ctx.stroke(); }

                            // Notation display
                            var lBracket = leftClosed ? '[' : '(';
                            var rBracket = rightClosed ? ']' : ')';
                            var notation = lBracket + a.toFixed(1) + ', ' + b.toFixed(1) + rBracket;

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 20px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText(notation, viz.width / 2, 35);

                            // Set-builder notation
                            var lIneq = leftClosed ? ' \\u2264 ' : ' < ';
                            var rIneq = rightClosed ? ' \\u2264 ' : ' < ';
                            var setBuilder = '{ x : ' + a.toFixed(1) + lIneq + 'x' + rIneq + b.toFixed(1) + ' }';
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText(setBuilder, viz.width / 2, 65);

                            // Type label
                            var typeName = '';
                            if (leftClosed && rightClosed) typeName = 'Closed interval';
                            else if (!leftClosed && !rightClosed) typeName = 'Open interval';
                            else typeName = 'Half-open interval';
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText(typeName, viz.width / 2, viz.height - 20);

                            // Hint
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text + '88';
                            ctx.fillText('Click an endpoint or use buttons to toggle open/closed', viz.width / 2, viz.height - 5);
                        }

                        leftPt.onDrag = function(wx) { leftPt.x = snap(Math.max(-5, Math.min(5, wx))); leftPt.y = 0; draw(); };
                        rightPt.onDrag = function(wx) { rightPt.x = snap(Math.max(-5, Math.min(5, wx))); rightPt.y = 0; draw(); };
                        draw();
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Write each set in interval notation: (a) all \\(x\\) with \\(-1 \\leq x &lt; 4\\), (b) all \\(x\\) with \\(x &gt; 7\\), (c) all real numbers.',
                    hint: 'For (c), the set of all real numbers stretches from \\(-\\infty\\) to \\(+\\infty\\).',
                    solution: '(a) \\([-1, 4)\\). (b) \\((7, \\infty)\\). (c) \\((-\\infty, \\infty)\\).'
                },
                {
                    question: 'Solve \\(3 - 2x \\geq 7\\) and write the solution in interval notation.',
                    hint: 'Subtract 3, then divide by \\(-2\\). Remember: dividing by a negative number <strong>flips</strong> the inequality!',
                    solution: '\\(3 - 2x \\geq 7 \\implies -2x \\geq 4 \\implies x \\leq -2\\). Flipping the inequality when dividing by \\(-2\\). Solution: \\((-\\infty, -2]\\).'
                },
                {
                    question: 'Describe in words: \\((-\\infty, 0) \\cup [5, \\infty)\\). What numbers are <em>not</em> in this set?',
                    hint: 'The union combines two separate intervals. What numbers are left out?',
                    solution: 'This is all negative numbers together with all numbers from 5 onward. The numbers NOT in this set are \\([0, 5)\\): from 0 (inclusive) up to but not including 5.'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Properties of Real Numbers
        // ============================================================
        {
            id: 'ch00-sec04',
            title: 'Properties of Real Numbers',
            content: `<h2>Properties of Real Numbers</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Rules of the Game</div>
                    <div class="env-body"><p>Every algebraic manipulation you will ever do, from simplifying expressions to solving equations, relies on a small set of <strong>properties</strong> (or "rules") of real numbers. These properties are so familiar that you use them without thinking, but naming them precisely helps you understand <em>why</em> each step in an algebraic argument is valid.</p></div>
                </div>

                <h3>Commutative Properties</h3>
                <p>The order in which you add or multiply does not matter:</p>
                \\[a + b = b + a \\qquad \\text{and} \\qquad a \\cdot b = b \\cdot a\\]

                <h3>Associative Properties</h3>
                <p>The grouping in addition or multiplication does not matter:</p>
                \\[(a + b) + c = a + (b + c) \\qquad \\text{and} \\qquad (a \\cdot b) \\cdot c = a \\cdot (b \\cdot c)\\]

                <h3>Distributive Property</h3>
                <p>This property connects multiplication and addition. It is the single most-used property in algebra:</p>
                \\[a(b + c) = ab + ac\\]

                <div class="env-block intuition">
                    <div class="env-title">Distributive Property as Area</div>
                    <div class="env-body"><p>Imagine a rectangle with width \\(a\\) and height \\(b + c\\). Its area is \\(a(b + c)\\). But you can split it into two smaller rectangles: one with area \\(ab\\) and one with area \\(ac\\). The total area is \\(ab + ac\\). Same rectangle, same area, two ways to compute it. That is the distributive property!</p></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-distributive-area"></div>

                <h3>Identity and Inverse Properties</h3>
                <ul>
                    <li><strong>Additive identity:</strong> \\(a + 0 = a\\) (adding zero changes nothing)</li>
                    <li><strong>Multiplicative identity:</strong> \\(a \\cdot 1 = a\\) (multiplying by one changes nothing)</li>
                    <li><strong>Additive inverse:</strong> For every \\(a\\), there exists \\(-a\\) such that \\(a + (-a) = 0\\)</li>
                    <li><strong>Multiplicative inverse:</strong> For every \\(a \\neq 0\\), there exists \\(\\frac{1}{a}\\) such that \\(a \\cdot \\frac{1}{a} = 1\\)</li>
                </ul>

                <div class="env-block warning">
                    <div class="env-title">Subtraction and Division Are Not Commutative!</div>
                    <div class="env-body"><p>\\(5 - 3 \\neq 3 - 5\\) and \\(6 \\div 2 \\neq 2 \\div 6\\). The commutative property applies only to addition and multiplication. Subtraction is really "adding the inverse," and division is "multiplying by the inverse."</p></div>
                </div>`,

            visualizations: [
                {
                    id: 'viz-distributive-area',
                    title: 'Distributive Property: Area Model',
                    description: 'Adjust a, b, and c to see how a(b + c) splits into ab + ac as rectangular areas.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 40, originY: 40, height: 340 });
                        var aVal = 3, bVal = 4, cVal = 2;

                        VizEngine.createSlider(controls, 'a', 1, 6, aVal, 0.5, function(v) { aVal = v; draw(); });
                        VizEngine.createSlider(controls, 'b', 1, 6, bVal, 0.5, function(v) { bVal = v; draw(); });
                        VizEngine.createSlider(controls, 'c', 1, 6, cVal, 0.5, function(v) { cVal = v; draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var pad = 50;
                            var maxDim = Math.max(aVal, bVal + cVal);
                            var unitPx = Math.min((viz.width - pad * 2) / (bVal + cVal), (viz.height - pad * 2 - 60) / aVal);
                            unitPx = Math.min(unitPx, 50);

                            var x0 = pad + 20;
                            var y0 = pad + 20;
                            var wB = bVal * unitPx;
                            var wC = cVal * unitPx;
                            var h = aVal * unitPx;

                            // Rectangle for a * b (blue)
                            ctx.fillStyle = viz.colors.blue + '44';
                            ctx.fillRect(x0, y0, wB, h);
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(x0, y0, wB, h);

                            // Rectangle for a * c (teal)
                            ctx.fillStyle = viz.colors.teal + '44';
                            ctx.fillRect(x0 + wB, y0, wC, h);
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(x0 + wB, y0, wC, h);

                            // Outer rectangle
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 3;
                            ctx.strokeRect(x0, y0, wB + wC, h);

                            // Labels on sides
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';

                            // Width labels (top)
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('b = ' + bVal.toFixed(1), x0 + wB / 2, y0 - 14);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('c = ' + cVal.toFixed(1), x0 + wB + wC / 2, y0 - 14);

                            // Total width (very top)
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.fillText('b + c = ' + (bVal + cVal).toFixed(1), x0 + (wB + wC) / 2, y0 - 34);
                            // Bracket for total width
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(x0, y0 - 24); ctx.lineTo(x0, y0 - 28);
                            ctx.lineTo(x0 + wB + wC, y0 - 28); ctx.lineTo(x0 + wB + wC, y0 - 24);
                            ctx.stroke();

                            // Height label (left)
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.save();
                            ctx.translate(x0 - 20, y0 + h / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('a = ' + aVal.toFixed(1), 0, 0);
                            ctx.restore();

                            // Area labels inside rectangles
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('ab', x0 + wB / 2, y0 + h / 2 - 10);
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('= ' + (aVal * bVal).toFixed(1), x0 + wB / 2, y0 + h / 2 + 10);

                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('ac', x0 + wB + wC / 2, y0 + h / 2 - 10);
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('= ' + (aVal * cVal).toFixed(1), x0 + wB + wC / 2, y0 + h / 2 + 10);

                            // Equation at bottom
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var eqY = y0 + h + 40;
                            var total = aVal * (bVal + cVal);
                            var sum = aVal * bVal + aVal * cVal;

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('a(b + c)', viz.width / 2 - 100, eqY);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('=', viz.width / 2 - 30, eqY);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('ab', viz.width / 2 + 10, eqY);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('+', viz.width / 2 + 40, eqY);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('ac', viz.width / 2 + 70, eqY);

                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText(aVal.toFixed(1) + ' x ' + (bVal + cVal).toFixed(1) + ' = ' + total.toFixed(1) + '  =  ' + (aVal * bVal).toFixed(1) + ' + ' + (aVal * cVal).toFixed(1) + ' = ' + sum.toFixed(1), viz.width / 2, eqY + 25);
                        }

                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Name the property used in each step: (a) \\(3 + 7 = 7 + 3\\), (b) \\((2 \\cdot 5) \\cdot 4 = 2 \\cdot (5 \\cdot 4)\\), (c) \\(6(x + 2) = 6x + 12\\).',
                    hint: 'The three key properties are commutative, associative, and distributive.',
                    solution: '(a) Commutative property of addition. (b) Associative property of multiplication. (c) Distributive property.'
                },
                {
                    question: 'Use the distributive property to expand \\(5(2a - 3b + 1)\\).',
                    hint: 'Multiply 5 by each term inside the parentheses, including the sign.',
                    solution: '\\(5(2a - 3b + 1) = 5 \\cdot 2a + 5 \\cdot (-3b) + 5 \\cdot 1 = 10a - 15b + 5\\).'
                },
                {
                    question: 'Explain why \\(a \\cdot 0 = 0\\) using the distributive property. (Hint: start with \\(a \\cdot 0 = a(1 - 1)\\).)',
                    hint: 'Expand \\(a(1 - 1)\\) using the distributive property, then simplify.',
                    solution: '\\(a \\cdot 0 = a(1 - 1) = a \\cdot 1 - a \\cdot 1 = a - a = 0\\). The distributive property, combined with the additive inverse, proves that anything times zero is zero.'
                }
            ]
        }
    ]
});
