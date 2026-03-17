window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch04',
    number: 4,
    title: 'Transformations of Functions',
    subtitle: 'Shifts, reflections, stretches, and symmetry: reshaping graphs systematically',
    sections: [
        // ===================== Section 1: Vertical & Horizontal Shifts =====================
        {
            id: 'ch04-sec01',
            title: 'Vertical & Horizontal Shifts',
            content: `<h2>Vertical &amp; Horizontal Shifts</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Big Idea</div>
                    <div class="env-body"><p>Every function has a graph. Instead of plotting a new function from scratch, we can take a familiar graph and <strong>slide it around</strong> the coordinate plane. Adding a number to the output moves the graph up or down; subtracting a number from the input moves it left or right. Master this, and you can sketch dozens of functions from a single parent.</p></div>
                </div>

                <h3>Vertical Shifts</h3>
                <p>If \\(f(x)\\) is a function and \\(k\\) is a real number, then the graph of</p>
                \\[y = f(x) + k\\]
                <p>is the graph of \\(f\\) shifted <strong>vertically</strong> by \\(k\\) units:</p>
                <ul>
                    <li>\\(k &gt; 0\\): shift <strong>up</strong></li>
                    <li>\\(k &lt; 0\\): shift <strong>down</strong></li>
                </ul>

                <div class="env-block definition">
                    <div class="env-title">Definition (Vertical Shift)</div>
                    <div class="env-body"><p>Given a function \\(f\\), the function \\(g(x) = f(x) + k\\) is a <strong>vertical translation</strong> of \\(f\\). Every point \\((a, f(a))\\) on the original graph moves to \\((a, f(a) + k)\\).</p></div>
                </div>

                <h3>Horizontal Shifts</h3>
                <p>The graph of</p>
                \\[y = f(x - h)\\]
                <p>is the graph of \\(f\\) shifted <strong>horizontally</strong> by \\(h\\) units:</p>
                <ul>
                    <li>\\(h &gt; 0\\): shift <strong>right</strong></li>
                    <li>\\(h &lt; 0\\): shift <strong>left</strong></li>
                </ul>

                <div class="env-block warning">
                    <div class="env-title">Watch the Sign!</div>
                    <div class="env-body"><p>The horizontal shift goes in the <strong>opposite</strong> direction of what you might expect. Writing \\(f(x - 3)\\) shifts the graph 3 units to the <strong>right</strong>, not the left. Think of it this way: the point that used to receive input \\(x = 0\\) now needs input \\(x = 3\\) to produce the same output, so the graph moves right.</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>Start with \\(f(x) = x^2\\). Then:</p>
                    <ul>
                        <li>\\(g(x) = x^2 + 3\\) shifts the parabola <strong>up 3</strong> units. The vertex moves from \\((0,0)\\) to \\((0,3)\\).</li>
                        <li>\\(h(x) = (x - 2)^2\\) shifts the parabola <strong>right 2</strong> units. The vertex moves from \\((0,0)\\) to \\((2,0)\\).</li>
                        <li>\\(p(x) = (x + 1)^2 - 4\\) shifts <strong>left 1</strong> and <strong>down 4</strong>. The vertex lands at \\((-1, -4)\\).</li>
                    </ul></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-shifts"></div>`,

            visualizations: [
                {
                    id: 'viz-shifts',
                    title: 'Vertical &amp; Horizontal Shifts Explorer',
                    description: 'Adjust \\(h\\) and \\(k\\) to shift the base function \\(f(x) = x^2\\). The dashed curve is the original; the solid curve is \\(f(x - h) + k\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 30});
                        var h = 0, k = 0;

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            // Base: dashed
                            viz.drawFunction(function(x) { return x * x; }, -7, 7, viz.colors.text + '55', 1.5);
                            // Transformed: solid
                            viz.drawFunction(function(x) { return (x - h) * (x - h) + k; }, -7, 7, viz.colors.blue, 2.5);
                            // Mark vertex
                            viz.drawPoint(h, k, viz.colors.orange, '(' + h.toFixed(1) + ', ' + k.toFixed(1) + ')', 5);
                            // Label
                            viz.screenText('y = (x - ' + h.toFixed(1) + ')² + ' + k.toFixed(1), viz.width / 2, 18, viz.colors.blue, 13);
                        }

                        VizEngine.createSlider(controls, 'h (horizontal)', -4, 4, h, 0.1, function(v) { h = v; draw(); });
                        VizEngine.createSlider(controls, 'k (vertical)', -4, 4, k, 0.1, function(v) { k = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch04-sec01-ex01',
                    type: 'short-answer',
                    question: 'The graph of \\(g(x) = \\sqrt{x - 5} + 2\\) is obtained from \\(f(x) = \\sqrt{x}\\) by which shifts?',
                    hint: 'Compare \\(g(x)\\) to \\(f(x - h) + k\\). What are \\(h\\) and \\(k\\)?',
                    solution: 'We have \\(g(x) = f(x - 5) + 2\\), so the graph shifts <strong>right 5</strong> units and <strong>up 2</strong> units. The starting point of \\(\\sqrt{x}\\) moves from \\((0,0)\\) to \\((5,2)\\).'
                },
                {
                    id: 'ch04-sec01-ex02',
                    type: 'short-answer',
                    question: 'Write the equation of \\(|x|\\) shifted left 3 and down 1.',
                    hint: 'Shifting left by 3 means replacing \\(x\\) with \\(x + 3\\). Shifting down by 1 means subtracting 1.',
                    solution: '\\(g(x) = |x + 3| - 1\\). The vertex of the V-shape moves from \\((0,0)\\) to \\((-3, -1)\\).'
                },
                {
                    id: 'ch04-sec01-ex03',
                    type: 'short-answer',
                    question: 'The vertex of a parabola is at \\((4, -7)\\). Write its equation in vertex form \\(y = a(x - h)^2 + k\\) given that the parabola passes through \\((6, 1)\\).',
                    hint: 'Plug in \\(h = 4\\), \\(k = -7\\), and the point \\((6,1)\\) to solve for \\(a\\).',
                    solution: '\\(1 = a(6-4)^2 + (-7) = 4a - 7\\), so \\(4a = 8\\) and \\(a = 2\\). The equation is \\(y = 2(x - 4)^2 - 7\\).'
                }
            ]
        },

        // ===================== Section 2: Reflections & Stretches =====================
        {
            id: 'ch04-sec02',
            title: 'Reflections & Stretches',
            content: `<h2>Reflections &amp; Stretches</h2>

                <p>Beyond sliding a graph around, we can also <strong>flip</strong> it across an axis or <strong>stretch/compress</strong> it vertically or horizontally. These operations, combined with shifts, let you build a huge variety of graphs from a single parent function.</p>

                <h3>Reflections</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition (Reflections)</div>
                    <div class="env-body">
                    <ul>
                        <li><strong>Reflection across the x-axis:</strong> \\(y = -f(x)\\). Every output is negated, so points \\((a, b)\\) become \\((a, -b)\\).</li>
                        <li><strong>Reflection across the y-axis:</strong> \\(y = f(-x)\\). Every input is negated, so points \\((a, b)\\) become \\((-a, b)\\).</li>
                    </ul></div>
                </div>

                <h3>Vertical Stretches and Compressions</h3>
                <p>Multiplying the output by a constant \\(a\\) scales the graph vertically:</p>
                \\[y = a \\cdot f(x)\\]
                <ul>
                    <li>\\(|a| &gt; 1\\): the graph is <strong>stretched</strong> away from the x-axis</li>
                    <li>\\(0 &lt; |a| &lt; 1\\): the graph is <strong>compressed</strong> toward the x-axis</li>
                    <li>\\(a &lt; 0\\): the stretch/compression is combined with an x-axis reflection</li>
                </ul>

                <h3>Horizontal Stretches and Compressions</h3>
                <p>Multiplying the input by a constant \\(b\\) scales the graph horizontally:</p>
                \\[y = f(b \\cdot x)\\]
                <ul>
                    <li>\\(|b| &gt; 1\\): the graph is <strong>compressed</strong> horizontally (narrower)</li>
                    <li>\\(0 &lt; |b| &lt; 1\\): the graph is <strong>stretched</strong> horizontally (wider)</li>
                </ul>

                <div class="env-block warning">
                    <div class="env-title">Horizontal is Counter-Intuitive</div>
                    <div class="env-body"><p>Just like horizontal shifts, horizontal scaling works "backwards." Multiplying the input by 2 makes the graph <em>narrower</em>, not wider. The factor \\(b\\) compresses by a factor of \\(|b|\\), so each x-coordinate is divided by \\(b\\).</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>Start with \\(f(x) = x^2\\).</p>
                    <ul>
                        <li>\\(y = 3x^2\\): vertically stretched by factor 3. The point \\((1,1)\\) moves to \\((1,3)\\).</li>
                        <li>\\(y = -x^2\\): reflected across the x-axis. The parabola opens downward.</li>
                        <li>\\(y = (2x)^2 = 4x^2\\): horizontally compressed by factor 2. The point \\((2,4)\\) moves to \\((1,4)\\).</li>
                    </ul></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-stretch-reflect"></div>`,

            visualizations: [
                {
                    id: 'viz-stretch-reflect',
                    title: 'Reflections &amp; Stretches Explorer',
                    description: 'Adjust \\(a\\) (vertical scale) and \\(b\\) (horizontal scale), and toggle reflections. Base function is \\(f(x) = x^2\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 30});
                        var a = 1, b = 1, reflX = false, reflY = false;

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            // Base dashed
                            viz.drawFunction(function(x) { return x * x; }, -7, 7, viz.colors.text + '55', 1.5);
                            // Transformed
                            var signA = reflX ? -a : a;
                            viz.drawFunction(function(x) {
                                var inp = reflY ? -x : x;
                                return signA * (b * inp) * (b * inp);
                            }, -7, 7, viz.colors.blue, 2.5);
                            // Info
                            var label = 'y = ';
                            if (reflX) label += '-';
                            label += a.toFixed(1) + ' f(';
                            if (reflY) label += '-';
                            label += b.toFixed(1) + 'x)';
                            viz.screenText(label, viz.width / 2, 18, viz.colors.blue, 13);
                        }

                        VizEngine.createSlider(controls, 'a (vert scale)', 0.2, 3, a, 0.1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b (horiz scale)', 0.2, 3, b, 0.1, function(v) { b = v; draw(); });
                        VizEngine.createButton(controls, 'Reflect x-axis', function() { reflX = !reflX; draw(); });
                        VizEngine.createButton(controls, 'Reflect y-axis', function() { reflY = !reflY; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch04-sec02-ex01',
                    type: 'short-answer',
                    question: 'Describe the transformation from \\(f(x) = \\sqrt{x}\\) to \\(g(x) = -2\\sqrt{x}\\).',
                    hint: 'Factor the expression: \\(g(x) = -2 \\cdot f(x)\\). What does \\(-2\\) do?',
                    solution: 'The factor \\(2\\) stretches the graph vertically by a factor of 2, and the negative sign reflects it across the x-axis. Every point \\((a, \\sqrt{a})\\) moves to \\((a, -2\\sqrt{a})\\).'
                },
                {
                    id: 'ch04-sec02-ex02',
                    type: 'short-answer',
                    question: 'How does the graph of \\(y = f(3x)\\) compare to \\(y = f(x)\\)?',
                    hint: 'A horizontal factor of 3 inside the function compresses or stretches?',
                    solution: 'The graph of \\(y = f(3x)\\) is <strong>horizontally compressed</strong> by a factor of 3. Every x-coordinate is divided by 3, so the graph is 3 times narrower than the original.'
                },
                {
                    id: 'ch04-sec02-ex03',
                    type: 'short-answer',
                    question: 'If the point \\((4, -2)\\) is on the graph of \\(y = f(x)\\), what point must be on the graph of \\(y = f(-x)\\)?',
                    hint: 'Reflection across the y-axis changes the sign of the x-coordinate.',
                    solution: 'The point \\((-4, -2)\\) is on \\(y = f(-x)\\), since \\(f(-(-4)) = f(4) = -2\\).'
                }
            ]
        },

        // ===================== Section 3: Combining Transformations =====================
        {
            id: 'ch04-sec03',
            title: 'Combining Transformations',
            content: `<h2>Combining Transformations</h2>

                <p>Real-world functions often involve <em>multiple</em> transformations applied at once. The key question is: <strong>in what order do we apply them?</strong></p>

                <div class="env-block theorem">
                    <div class="env-title">Order of Transformations</div>
                    <div class="env-body"><p>For the general form</p>
                    \\[y = a \\cdot f(b(x - h)) + k\\]
                    <p>apply transformations in this order:</p>
                    <ol>
                        <li><strong>Horizontal shift</strong> by \\(h\\) (inside the function)</li>
                        <li><strong>Horizontal scale</strong> by \\(1/|b|\\) (and reflect across y-axis if \\(b &lt; 0\\))</li>
                        <li><strong>Vertical scale</strong> by \\(|a|\\) (and reflect across x-axis if \\(a &lt; 0\\))</li>
                        <li><strong>Vertical shift</strong> by \\(k\\) (outside the function)</li>
                    </ol></div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Why This Order?</div>
                    <div class="env-body"><p>Think of the function as a machine. The input \\(x\\) first gets shifted and scaled (steps 1-2), then passes through \\(f\\), and the output gets scaled and shifted (steps 3-4). Inside operations happen first; outside operations happen last.</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example: Step-by-Step</div>
                    <div class="env-body"><p>Graph \\(y = -2(x + 1)^2 + 3\\) starting from \\(y = x^2\\).</p>
                    <ol>
                        <li><strong>Start:</strong> \\(y = x^2\\) (basic parabola, vertex at origin)</li>
                        <li><strong>Shift left 1:</strong> \\(y = (x + 1)^2\\) (vertex at \\((-1, 0)\\))</li>
                        <li><strong>Stretch by 2 and reflect:</strong> \\(y = -2(x + 1)^2\\) (opens downward, narrower)</li>
                        <li><strong>Shift up 3:</strong> \\(y = -2(x + 1)^2 + 3\\) (vertex at \\((-1, 3)\\))</li>
                    </ol></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-combine-transforms"></div>`,

            visualizations: [
                {
                    id: 'viz-combine-transforms',
                    title: 'Step-by-Step Transformation Builder',
                    description: 'Build \\(y = a \\cdot f(b(x - h)) + k\\) step by step. Click the buttons to see each transformation applied in sequence.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 25});
                        var step = 0;
                        var a = -2, b = 1, h = -1, k = 3;

                        var stepLabels = [
                            'Base: y = x²',
                            'Step 1: Shift left 1 → y = (x+1)²',
                            'Step 2: Stretch ×2, reflect → y = -2(x+1)²',
                            'Step 3: Shift up 3 → y = -2(x+1)² + 3'
                        ];

                        function getFunc(s) {
                            switch(s) {
                                case 0: return function(x) { return x * x; };
                                case 1: return function(x) { return (x + 1) * (x + 1); };
                                case 2: return function(x) { return -2 * (x + 1) * (x + 1); };
                                case 3: return function(x) { return -2 * (x + 1) * (x + 1) + 3; };
                                default: return function(x) { return x * x; };
                            }
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            // Always show base dashed
                            viz.drawFunction(function(x) { return x * x; }, -7, 7, viz.colors.text + '44', 1);
                            // Show previous step in lighter color if beyond step 0
                            if (step > 0) {
                                viz.drawFunction(getFunc(step - 1), -7, 7, viz.colors.teal + '66', 1.5);
                            }
                            // Current step
                            viz.drawFunction(getFunc(step), -7, 7, viz.colors.blue, 2.5);
                            viz.screenText(stepLabels[step], viz.width / 2, 18, viz.colors.orange, 13);
                        }

                        VizEngine.createButton(controls, 'Base', function() { step = 0; draw(); });
                        VizEngine.createButton(controls, 'Step 1: Shift', function() { step = 1; draw(); });
                        VizEngine.createButton(controls, 'Step 2: Scale', function() { step = 2; draw(); });
                        VizEngine.createButton(controls, 'Step 3: Vert shift', function() { step = 3; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch04-sec03-ex01',
                    type: 'short-answer',
                    question: 'List the transformations applied to \\(y = |x|\\) to obtain \\(y = -3|x - 2| + 5\\), in order.',
                    hint: 'Match to the form \\(a \\cdot f(b(x - h)) + k\\) and read off \\(a, b, h, k\\).',
                    solution: '\\(a = -3\\), \\(b = 1\\), \\(h = 2\\), \\(k = 5\\). Steps: (1) Shift right 2; (2) Vertical stretch by 3 and reflect across x-axis; (3) Shift up 5. The vertex moves from \\((0,0)\\) to \\((2,5)\\).'
                },
                {
                    id: 'ch04-sec03-ex02',
                    type: 'short-answer',
                    question: 'The graph of \\(f(x) = \\sqrt{x}\\) is transformed to \\(g(x) = \\sqrt{-(x - 4)}\\). Describe the transformations and state the domain of \\(g\\).',
                    hint: 'Rewrite as \\(f(-(x - 4))\\). There is a reflection and a shift involved.',
                    solution: 'Shift right 4, then reflect across the y-axis (applied to the input). Equivalently, this reflects the graph of \\(\\sqrt{x}\\) across the vertical line \\(x = 4\\). Domain: \\(-(x-4) \\geq 0\\), so \\(x \\leq 4\\). Domain is \\((-\\infty, 4]\\).'
                },
                {
                    id: 'ch04-sec03-ex03',
                    type: 'short-answer',
                    question: 'Starting from \\(f(x) = x^3\\), write the equation of the function obtained by: (1) horizontal compression by factor 2, (2) reflection across the x-axis, (3) shift up 4.',
                    hint: 'Horizontal compression by factor 2 means \\(f(2x)\\). Then negate and shift up.',
                    solution: '\\(g(x) = -(2x)^3 + 4 = -8x^3 + 4\\).'
                }
            ]
        },

        // ===================== Section 4: Even & Odd Functions =====================
        {
            id: 'ch04-sec04',
            title: 'Even & Odd Functions',
            content: `<h2>Even &amp; Odd Functions</h2>

                <p>Some functions have built-in symmetry. Recognizing whether a function is <strong>even</strong> or <strong>odd</strong> simplifies graphing, computation, and later topics like Fourier series.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition (Even and Odd Functions)</div>
                    <div class="env-body">
                    <ul>
                        <li>A function \\(f\\) is <strong>even</strong> if \\(f(-x) = f(x)\\) for all \\(x\\) in its domain. Its graph is symmetric about the <strong>y-axis</strong>.</li>
                        <li>A function \\(f\\) is <strong>odd</strong> if \\(f(-x) = -f(x)\\) for all \\(x\\) in its domain. Its graph is symmetric about the <strong>origin</strong>.</li>
                    </ul></div>
                </div>

                <h3>Algebraic Test</h3>
                <p>To determine whether \\(f\\) is even, odd, or neither:</p>
                <ol>
                    <li>Compute \\(f(-x)\\) by substituting \\(-x\\) for every \\(x\\).</li>
                    <li>Compare the result to \\(f(x)\\) and \\(-f(x)\\).</li>
                    <li>If \\(f(-x) = f(x)\\), the function is <strong>even</strong>.</li>
                    <li>If \\(f(-x) = -f(x)\\), the function is <strong>odd</strong>.</li>
                    <li>If neither holds, the function is <strong>neither even nor odd</strong>.</li>
                </ol>

                <div class="env-block example">
                    <div class="env-title">Example: Testing Algebraically</div>
                    <div class="env-body">
                    <p><strong>Is \\(f(x) = x^4 - 3x^2 + 1\\) even, odd, or neither?</strong></p>
                    <p>Compute \\(f(-x) = (-x)^4 - 3(-x)^2 + 1 = x^4 - 3x^2 + 1 = f(x)\\). Since \\(f(-x) = f(x)\\), the function is <strong>even</strong>.</p>
                    <p><strong>Is \\(g(x) = x^3 - x\\) even, odd, or neither?</strong></p>
                    <p>Compute \\(g(-x) = (-x)^3 - (-x) = -x^3 + x = -(x^3 - x) = -g(x)\\). Since \\(g(-x) = -g(x)\\), the function is <strong>odd</strong>.</p></div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Visual Intuition</div>
                    <div class="env-body"><p><strong>Even:</strong> fold the graph along the y-axis, and the two halves match perfectly. <strong>Odd:</strong> rotate the graph 180 degrees around the origin, and it looks the same. An odd function must pass through the origin (if \\(x = 0\\) is in the domain), because \\(f(0) = -f(0)\\) forces \\(f(0) = 0\\).</p></div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Common Even and Odd Functions</div>
                    <div class="env-body">
                    <ul>
                        <li><strong>Even:</strong> \\(x^2\\), \\(x^4\\), \\(|x|\\), \\(\\cos x\\)</li>
                        <li><strong>Odd:</strong> \\(x\\), \\(x^3\\), \\(x^5\\), \\(\\sin x\\), \\(\\tan x\\)</li>
                        <li><strong>Neither:</strong> \\(x^2 + x\\), \\(e^x\\), \\(\\ln x\\)</li>
                    </ul></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-even-odd"></div>`,

            visualizations: [
                {
                    id: 'viz-even-odd',
                    title: 'Even vs. Odd Symmetry',
                    description: 'Choose a function to see its symmetry. Even functions mirror across the y-axis; odd functions have rotational symmetry about the origin.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 30});
                        var mode = 0; // 0 = even (x^2), 1 = odd (x^3), 2 = neither (x^2+x)

                        var funcNames = ['x² (even)', 'x³ (odd)', 'x²+x (neither)'];
                        var funcs = [
                            function(x) { return x * x; },
                            function(x) { return x * x * x * 0.25; },
                            function(x) { return x * x + x; }
                        ];

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var f = funcs[mode];
                            viz.drawFunction(f, -6, 6, viz.colors.blue, 2.5);

                            // Show symmetry
                            if (mode === 0) {
                                // Even: highlight y-axis symmetry with sample points
                                for (var i = 1; i <= 3; i++) {
                                    var yv = f(i);
                                    viz.drawPoint(i, yv, viz.colors.orange, '', 5);
                                    viz.drawPoint(-i, yv, viz.colors.orange, '', 5);
                                    viz.drawSegment(i, yv, -i, yv, viz.colors.orange + '66', 1, true);
                                }
                                viz.screenText('EVEN: f(-x) = f(x) — y-axis symmetry', viz.width / 2, 18, viz.colors.green, 13);
                            } else if (mode === 1) {
                                // Odd: highlight origin symmetry
                                for (var i = 1; i <= 3; i++) {
                                    var yv = f(i);
                                    viz.drawPoint(i, yv, viz.colors.orange, '', 5);
                                    viz.drawPoint(-i, -yv, viz.colors.orange, '', 5);
                                    viz.drawSegment(i, yv, -i, -yv, viz.colors.orange + '66', 1, true);
                                }
                                viz.drawPoint(0, 0, viz.colors.red, 'origin', 6);
                                viz.screenText('ODD: f(-x) = -f(x) — origin symmetry', viz.width / 2, 18, viz.colors.purple, 13);
                            } else {
                                // Neither: show that symmetry fails
                                var x0 = 1.5;
                                var yPos = f(x0), yNeg = f(-x0);
                                viz.drawPoint(x0, yPos, viz.colors.orange, '(' + x0 + ', ' + yPos.toFixed(1) + ')', 5);
                                viz.drawPoint(-x0, yNeg, viz.colors.red, '(' + (-x0) + ', ' + yNeg.toFixed(1) + ')', 5);
                                viz.screenText('NEITHER: f(-x) ≠ f(x) and f(-x) ≠ -f(x)', viz.width / 2, 18, viz.colors.red, 13);
                            }
                        }

                        VizEngine.createButton(controls, 'x² (even)', function() { mode = 0; draw(); });
                        VizEngine.createButton(controls, 'x³ (odd)', function() { mode = 1; draw(); });
                        VizEngine.createButton(controls, 'x²+x (neither)', function() { mode = 2; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch04-sec04-ex01',
                    type: 'short-answer',
                    question: 'Determine whether \\(f(x) = x^5 + x^3 - x\\) is even, odd, or neither.',
                    hint: 'Substitute \\(-x\\) and simplify. Compare to \\(f(x)\\) and \\(-f(x)\\).',
                    solution: '\\(f(-x) = (-x)^5 + (-x)^3 - (-x) = -x^5 - x^3 + x = -(x^5 + x^3 - x) = -f(x)\\). Since \\(f(-x) = -f(x)\\), the function is <strong>odd</strong>.'
                },
                {
                    id: 'ch04-sec04-ex02',
                    type: 'short-answer',
                    question: 'Prove that the product of two odd functions is an even function.',
                    hint: 'Let \\(f\\) and \\(g\\) be odd. Compute \\((fg)(-x) = f(-x) \\cdot g(-x)\\).',
                    solution: 'If \\(f\\) and \\(g\\) are odd, then \\(f(-x) = -f(x)\\) and \\(g(-x) = -g(x)\\). So \\((fg)(-x) = f(-x) \\cdot g(-x) = (-f(x))(-g(x)) = f(x) \\cdot g(x) = (fg)(x)\\). Since \\((fg)(-x) = (fg)(x)\\), the product is <strong>even</strong>.'
                },
                {
                    id: 'ch04-sec04-ex03',
                    type: 'short-answer',
                    question: 'Is \\(f(x) = \\dfrac{x}{x^2 + 1}\\) even, odd, or neither? Justify algebraically.',
                    hint: 'Compute \\(f(-x)\\) and simplify.',
                    solution: '\\(f(-x) = \\dfrac{-x}{(-x)^2 + 1} = \\dfrac{-x}{x^2 + 1} = -f(x)\\). Since \\(f(-x) = -f(x)\\), the function is <strong>odd</strong>.'
                }
            ]
        }
    ]
});
