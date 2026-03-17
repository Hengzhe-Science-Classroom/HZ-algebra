window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch05',
    number: 5,
    title: 'Combining Functions',
    subtitle: 'Arithmetic, composition, and inverses: building complex functions from simple pieces',
    sections: [
        // ===================== Section 1: Arithmetic of Functions =====================
        {
            id: 'ch05-sec01',
            title: 'Arithmetic of Functions',
            content: `<h2>Arithmetic of Functions</h2>

                <div class="env-block intuition">
                    <div class="env-title">Functions as Building Blocks</div>
                    <div class="env-body"><p>Just as you can add, subtract, multiply, and divide numbers, you can do the same with functions. The result is a new function whose value at each \\(x\\) is computed by combining the values of the original functions at that same \\(x\\). This lets you build complicated functions from simpler parts.</p></div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition (Function Arithmetic)</div>
                    <div class="env-body"><p>Given functions \\(f\\) and \\(g\\), we define:</p>
                    <ul>
                        <li><strong>Sum:</strong> \\((f + g)(x) = f(x) + g(x)\\)</li>
                        <li><strong>Difference:</strong> \\((f - g)(x) = f(x) - g(x)\\)</li>
                        <li><strong>Product:</strong> \\((f \\cdot g)(x) = f(x) \\cdot g(x)\\)</li>
                        <li><strong>Quotient:</strong> \\(\\left(\\dfrac{f}{g}\\right)(x) = \\dfrac{f(x)}{g(x)}, \\quad g(x) \\neq 0\\)</li>
                    </ul>
                    <p>The domain of each combined function is the intersection of the domains of \\(f\\) and \\(g\\) (with the additional restriction \\(g(x) \\neq 0\\) for the quotient).</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>Let \\(f(x) = x^2\\) and \\(g(x) = 2x + 1\\). Then:</p>
                    <ul>
                        <li>\\((f + g)(x) = x^2 + 2x + 1 = (x + 1)^2\\)</li>
                        <li>\\((f - g)(x) = x^2 - 2x - 1\\)</li>
                        <li>\\((f \\cdot g)(x) = x^2(2x + 1) = 2x^3 + x^2\\)</li>
                        <li>\\(\\left(\\dfrac{f}{g}\\right)(x) = \\dfrac{x^2}{2x + 1}, \\quad x \\neq -\\tfrac{1}{2}\\)</li>
                    </ul></div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Domain Matters</div>
                    <div class="env-body"><p>If \\(f(x) = \\sqrt{x}\\) (domain \\([0, \\infty)\\)) and \\(g(x) = \\sqrt{4 - x}\\) (domain \\((-\\infty, 4]\\)), then the domain of \\(f + g\\) is \\([0, 4]\\), the overlap of both domains.</p></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-func-arithmetic"></div>`,

            visualizations: [
                {
                    id: 'viz-func-arithmetic',
                    title: 'Function Arithmetic Visualizer',
                    description: 'See how \\(f(x) = x^2\\) and \\(g(x) = \\sin(x)\\) combine. Toggle between sum, difference, product, and quotient.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 30});
                        var mode = 0; // 0=sum, 1=diff, 2=prod, 3=quot

                        var f = function(x) { return 0.3 * x * x; };
                        var g = function(x) { return 2 * Math.sin(x); };
                        var modeNames = ['(f + g)(x)', '(f - g)(x)', '(f · g)(x)', '(f / g)(x)'];
                        var combos = [
                            function(x) { return f(x) + g(x); },
                            function(x) { return f(x) - g(x); },
                            function(x) { return f(x) * g(x); },
                            function(x) { var gv = g(x); return Math.abs(gv) < 0.05 ? NaN : f(x) / gv; }
                        ];

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            viz.drawFunction(f, -7, 7, viz.colors.teal, 1.5);
                            viz.drawFunction(g, -7, 7, viz.colors.orange, 1.5);
                            viz.drawFunction(combos[mode], -7, 7, viz.colors.blue, 2.5);
                            // Labels
                            viz.screenText('f(x) = 0.3x²', 70, 18, viz.colors.teal, 11, 'left');
                            viz.screenText('g(x) = 2sin(x)', 70, 34, viz.colors.orange, 11, 'left');
                            viz.screenText(modeNames[mode], viz.width / 2, 18, viz.colors.blue, 13);
                        }

                        VizEngine.createButton(controls, 'f + g', function() { mode = 0; draw(); });
                        VizEngine.createButton(controls, 'f - g', function() { mode = 1; draw(); });
                        VizEngine.createButton(controls, 'f · g', function() { mode = 2; draw(); });
                        VizEngine.createButton(controls, 'f / g', function() { mode = 3; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch05-sec01-ex01',
                    type: 'short-answer',
                    question: 'Let \\(f(x) = 3x + 1\\) and \\(g(x) = x^2 - 4\\). Find \\((f \\cdot g)(2)\\).',
                    hint: 'Compute \\(f(2)\\) and \\(g(2)\\) separately, then multiply.',
                    solution: '\\(f(2) = 7\\), \\(g(2) = 0\\). So \\((f \\cdot g)(2) = 7 \\times 0 = 0\\).'
                },
                {
                    id: 'ch05-sec01-ex02',
                    type: 'short-answer',
                    question: 'If \\(f(x) = \\sqrt{x + 3}\\) and \\(g(x) = \\sqrt{5 - x}\\), find the domain of \\((f + g)(x)\\).',
                    hint: 'Find the domain of each function and take the intersection.',
                    solution: 'Domain of \\(f\\): \\(x + 3 \\geq 0 \\Rightarrow x \\geq -3\\). Domain of \\(g\\): \\(5 - x \\geq 0 \\Rightarrow x \\leq 5\\). Intersection: \\([-3, 5]\\).'
                },
                {
                    id: 'ch05-sec01-ex03',
                    type: 'short-answer',
                    question: 'Find \\(\\left(\\dfrac{f}{g}\\right)(x)\\) and its domain, where \\(f(x) = x^2 - 9\\) and \\(g(x) = x + 3\\).',
                    hint: 'Simplify the fraction by factoring.',
                    solution: '\\(\\dfrac{f(x)}{g(x)} = \\dfrac{x^2 - 9}{x + 3} = \\dfrac{(x-3)(x+3)}{x+3} = x - 3\\) for \\(x \\neq -3\\). Domain: all real numbers except \\(x = -3\\).'
                }
            ]
        },

        // ===================== Section 2: Composition of Functions =====================
        {
            id: 'ch05-sec02',
            title: 'Composition of Functions',
            content: `<h2>Composition of Functions</h2>

                <p>Function composition is fundamentally different from arithmetic. Instead of combining outputs at the same \\(x\\), we <strong>feed the output of one function into another</strong>.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition (Composition)</div>
                    <div class="env-body"><p>Given functions \\(f\\) and \\(g\\), the <strong>composition</strong> \\(f \\circ g\\) is defined by</p>
                    \\[(f \\circ g)(x) = f(g(x))\\]
                    <p>Read this as "\\(f\\) of \\(g\\) of \\(x\\)." First apply \\(g\\) to \\(x\\), then apply \\(f\\) to the result.</p>
                    <p>The domain of \\(f \\circ g\\) consists of all \\(x\\) in the domain of \\(g\\) such that \\(g(x)\\) is in the domain of \\(f\\).</p></div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Order Matters!</div>
                    <div class="env-body"><p>In general, \\(f \\circ g \\neq g \\circ f\\). Composition is <strong>not commutative</strong>. For example, if \\(f(x) = x^2\\) and \\(g(x) = x + 1\\):</p>
                    <ul>
                        <li>\\((f \\circ g)(x) = (x + 1)^2 = x^2 + 2x + 1\\)</li>
                        <li>\\((g \\circ f)(x) = x^2 + 1\\)</li>
                    </ul>
                    <p>These are different functions.</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example: Domain of a Composition</div>
                    <div class="env-body"><p>Let \\(f(x) = \\sqrt{x}\\) and \\(g(x) = 4 - x^2\\). Find the domain of \\(f \\circ g\\).</p>
                    <p>We need \\(g(x) \\geq 0\\), i.e., \\(4 - x^2 \\geq 0\\), so \\(x^2 \\leq 4\\), giving \\(-2 \\leq x \\leq 2\\).</p>
                    <p>Domain of \\(f \\circ g\\): \\([-2, 2]\\).</p></div>
                </div>

                <h3>Decomposing Functions</h3>
                <p>A useful skill is recognizing a complicated function as a composition of simpler ones. For instance, \\(h(x) = \\sqrt{x^2 + 1}\\) can be decomposed as \\(h = f \\circ g\\) where \\(g(x) = x^2 + 1\\) (the "inside") and \\(f(u) = \\sqrt{u}\\) (the "outside"). This decomposition is essential for the Chain Rule in calculus.</p>

                <div class="viz-placeholder" data-viz="viz-composition"></div>`,

            visualizations: [
                {
                    id: 'viz-composition',
                    title: 'Function Composition Pipeline',
                    description: 'See how an input \\(x\\) flows through \\(g\\), producing an intermediate value, which then flows through \\(f\\) to produce the final output \\(f(g(x))\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 25});
                        var xVal = 1.5;

                        var f = function(u) { return Math.sqrt(Math.abs(u)); };
                        var g = function(x) { return x * x; };

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();

                            // Draw g(x) = x^2
                            viz.drawFunction(g, -6, 6, viz.colors.teal, 2);
                            // Draw f(u) = sqrt(|u|)
                            viz.drawFunction(function(x) { return f(x); }, -6, 6, viz.colors.orange, 2);
                            // Draw f(g(x)) = sqrt(x^2) = |x|
                            viz.drawFunction(function(x) { return f(g(x)); }, -6, 6, viz.colors.blue, 2.5);

                            // Show the pipeline for current xVal
                            var gx = g(xVal);
                            var fgx = f(gx);

                            // Input point on x-axis
                            viz.drawPoint(xVal, 0, viz.colors.white, 'x=' + xVal.toFixed(1), 6);
                            // g(x) value
                            viz.drawPoint(xVal, gx, viz.colors.teal, '', 5);
                            viz.drawSegment(xVal, 0, xVal, gx, viz.colors.teal + '88', 1, true);
                            // Show intermediate value
                            viz.drawSegment(xVal, gx, 0, gx, viz.colors.yellow + '88', 1, true);
                            viz.drawPoint(0, gx, viz.colors.yellow, 'g(x)=' + gx.toFixed(1), 5);
                            // Final value
                            viz.drawPoint(xVal, fgx, viz.colors.blue, 'f(g(x))=' + fgx.toFixed(2), 6);

                            // Legend
                            viz.screenText('g(x) = x²', 70, 18, viz.colors.teal, 11, 'left');
                            viz.screenText('f(u) = √|u|', 70, 34, viz.colors.orange, 11, 'left');
                            viz.screenText('f(g(x)) = |x|', 70, 50, viz.colors.blue, 11, 'left');
                        }

                        VizEngine.createSlider(controls, 'x value', -4, 4, xVal, 0.1, function(v) { xVal = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch05-sec02-ex01',
                    type: 'short-answer',
                    question: 'Let \\(f(x) = 2x - 3\\) and \\(g(x) = x^2 + 1\\). Find \\((f \\circ g)(x)\\) and \\((g \\circ f)(x)\\).',
                    hint: 'For \\(f \\circ g\\), substitute \\(g(x)\\) into \\(f\\). For \\(g \\circ f\\), substitute \\(f(x)\\) into \\(g\\).',
                    solution: '\\((f \\circ g)(x) = f(g(x)) = 2(x^2 + 1) - 3 = 2x^2 - 1\\). \\((g \\circ f)(x) = g(f(x)) = (2x - 3)^2 + 1 = 4x^2 - 12x + 10\\). They are different, confirming composition is not commutative.'
                },
                {
                    id: 'ch05-sec02-ex02',
                    type: 'short-answer',
                    question: 'Write \\(h(x) = (3x + 5)^4\\) as a composition \\(h = f \\circ g\\). Identify \\(f\\) and \\(g\\).',
                    hint: 'What is the "inside" function and the "outside" function?',
                    solution: 'Let \\(g(x) = 3x + 5\\) (inside) and \\(f(u) = u^4\\) (outside). Then \\((f \\circ g)(x) = f(3x + 5) = (3x + 5)^4 = h(x)\\).'
                },
                {
                    id: 'ch05-sec02-ex03',
                    type: 'short-answer',
                    question: 'Find the domain of \\((f \\circ g)(x)\\) where \\(f(x) = \\dfrac{1}{x - 2}\\) and \\(g(x) = \\sqrt{x}\\).',
                    hint: 'First find where \\(g\\) is defined. Then require \\(g(x) \\neq 2\\) so that \\(f(g(x))\\) is defined.',
                    solution: 'Domain of \\(g\\): \\(x \\geq 0\\). We also need \\(g(x) \\neq 2\\), i.e., \\(\\sqrt{x} \\neq 2\\), so \\(x \\neq 4\\). Domain of \\(f \\circ g\\): \\([0, \\infty) \\setminus \\{4\\}\\), that is, \\(x \\geq 0\\) and \\(x \\neq 4\\).'
                }
            ]
        },

        // ===================== Section 3: Inverse Functions =====================
        {
            id: 'ch05-sec03',
            title: 'Inverse Functions',
            content: `<h2>Inverse Functions</h2>

                <p>An <strong>inverse function</strong> "undoes" what the original function does. If \\(f\\) converts Celsius to Fahrenheit, then \\(f^{-1}\\) converts Fahrenheit back to Celsius.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition (One-to-One Function)</div>
                    <div class="env-body"><p>A function \\(f\\) is <strong>one-to-one</strong> (injective) if no two different inputs produce the same output:</p>
                    \\[f(a) = f(b) \\implies a = b\\]
                    <p>Equivalently, different inputs always give different outputs.</p></div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition (Inverse Function)</div>
                    <div class="env-body"><p>If \\(f\\) is one-to-one, then its <strong>inverse function</strong> \\(f^{-1}\\) satisfies</p>
                    \\[f^{-1}(y) = x \\quad \\text{whenever} \\quad f(x) = y\\]
                    <p>The domain of \\(f^{-1}\\) is the range of \\(f\\), and the range of \\(f^{-1}\\) is the domain of \\(f\\).</p></div>
                </div>

                <h3>The Horizontal Line Test</h3>
                <p>A function is one-to-one if and only if every horizontal line crosses its graph <strong>at most once</strong>. If any horizontal line crosses the graph twice, the function is not one-to-one and does not have an inverse (on its full domain).</p>

                <h3>Finding Inverses Algebraically</h3>
                <ol>
                    <li>Replace \\(f(x)\\) with \\(y\\).</li>
                    <li>Swap \\(x\\) and \\(y\\).</li>
                    <li>Solve for \\(y\\).</li>
                    <li>Write \\(f^{-1}(x) = \\) [your result].</li>
                </ol>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>Find the inverse of \\(f(x) = 2x + 5\\).</p>
                    <ol>
                        <li>Write \\(y = 2x + 5\\).</li>
                        <li>Swap: \\(x = 2y + 5\\).</li>
                        <li>Solve: \\(x - 5 = 2y\\), so \\(y = \\dfrac{x - 5}{2}\\).</li>
                    </ol>
                    <p>Therefore \\(f^{-1}(x) = \\dfrac{x - 5}{2}\\).</p></div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Graphical Interpretation</div>
                    <div class="env-body"><p>The graph of \\(f^{-1}\\) is the <strong>reflection</strong> of the graph of \\(f\\) across the line \\(y = x\\). This is because swapping \\(x\\) and \\(y\\) in the equation is the same as reflecting across \\(y = x\\). Every point \\((a, b)\\) on \\(f\\) corresponds to the point \\((b, a)\\) on \\(f^{-1}\\).</p></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-inverse"></div>`,

            visualizations: [
                {
                    id: 'viz-inverse',
                    title: 'Function and Its Inverse',
                    description: 'See a function and its inverse reflected over the line \\(y = x\\). Adjust the parameter to change the function.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 30});
                        var mode = 0; // 0 = linear, 1 = cubic root, 2 = exponential/log

                        var funcPairs = [
                            {
                                name: 'f(x) = 2x + 1',
                                invName: 'f⁻¹(x) = (x-1)/2',
                                f: function(x) { return 2 * x + 1; },
                                finv: function(x) { return (x - 1) / 2; },
                                xMin: -5, xMax: 5
                            },
                            {
                                name: 'f(x) = x³',
                                invName: 'f⁻¹(x) = ∛x',
                                f: function(x) { return x * x * x * 0.2; },
                                finv: function(x) { return Math.sign(x) * Math.pow(Math.abs(x / 0.2), 1/3); },
                                xMin: -5, xMax: 5
                            },
                            {
                                name: 'f(x) = eˣ',
                                invName: 'f⁻¹(x) = ln(x)',
                                f: function(x) { return Math.exp(x); },
                                finv: function(x) { return x > 0 ? Math.log(x) : NaN; },
                                xMin: -3, xMax: 5
                            }
                        ];

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var pair = funcPairs[mode];

                            // y = x line
                            viz.drawFunction(function(x) { return x; }, -7, 7, viz.colors.text + '44', 1);

                            // f
                            viz.drawFunction(pair.f, pair.xMin, pair.xMax, viz.colors.blue, 2.5);
                            // f inverse
                            viz.drawFunction(pair.finv, pair.xMin, pair.xMax, viz.colors.orange, 2.5);

                            // Mirror points
                            var pts = [-2, -1, 0, 1, 2];
                            for (var i = 0; i < pts.length; i++) {
                                var x0 = pts[i];
                                var y0 = pair.f(x0);
                                if (isFinite(y0) && Math.abs(y0) < 7) {
                                    viz.drawPoint(x0, y0, viz.colors.blue, '', 3);
                                    viz.drawPoint(y0, x0, viz.colors.orange, '', 3);
                                    viz.drawSegment(x0, y0, y0, x0, viz.colors.purple + '44', 0.5, true);
                                }
                            }

                            viz.screenText(pair.name, viz.width * 0.3, 18, viz.colors.blue, 12);
                            viz.screenText(pair.invName, viz.width * 0.7, 18, viz.colors.orange, 12);
                            viz.screenText('y = x', viz.width - 50, viz.height - 20, viz.colors.text + '88', 11);
                        }

                        VizEngine.createButton(controls, 'Linear', function() { mode = 0; draw(); });
                        VizEngine.createButton(controls, 'Cubic', function() { mode = 1; draw(); });
                        VizEngine.createButton(controls, 'Exp/Log', function() { mode = 2; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch05-sec03-ex01',
                    type: 'short-answer',
                    question: 'Find the inverse of \\(f(x) = \\dfrac{3x - 7}{4}\\).',
                    hint: 'Set \\(y = \\dfrac{3x-7}{4}\\), swap \\(x\\) and \\(y\\), solve for \\(y\\).',
                    solution: 'Swap: \\(x = \\dfrac{3y - 7}{4}\\). Solve: \\(4x = 3y - 7\\), so \\(3y = 4x + 7\\), giving \\(f^{-1}(x) = \\dfrac{4x + 7}{3}\\).'
                },
                {
                    id: 'ch05-sec03-ex02',
                    type: 'short-answer',
                    question: 'Does \\(f(x) = x^2 + 1\\) (with domain \\(\\mathbb{R}\\)) have an inverse? Explain. How could you restrict the domain so that it does?',
                    hint: 'Apply the horizontal line test. Is the function one-to-one on all of \\(\\mathbb{R}\\)?',
                    solution: 'No. For instance, \\(f(2) = f(-2) = 5\\), so it fails the horizontal line test. Restricting the domain to \\([0, \\infty)\\) (or \\((-\\infty, 0]\\)) makes it one-to-one, and the inverse on \\([0, \\infty)\\) is \\(f^{-1}(x) = \\sqrt{x - 1}\\).'
                },
                {
                    id: 'ch05-sec03-ex03',
                    type: 'short-answer',
                    question: 'Find the inverse of \\(f(x) = \\dfrac{x}{x + 2}\\) and state its domain.',
                    hint: 'Swap \\(x\\) and \\(y\\), then multiply both sides by \\((y + 2)\\) and solve.',
                    solution: 'Swap: \\(x = \\dfrac{y}{y+2}\\). Multiply: \\(x(y+2) = y\\), so \\(xy + 2x = y\\), giving \\(xy - y = -2x\\), hence \\(y(x - 1) = -2x\\). Therefore \\(f^{-1}(x) = \\dfrac{-2x}{x - 1} = \\dfrac{2x}{1 - x}\\). Domain: all \\(x \\neq 1\\).'
                }
            ]
        },

        // ===================== Section 4: Verifying Inverses =====================
        {
            id: 'ch05-sec04',
            title: 'Verifying Inverses',
            content: `<h2>Verifying Inverses</h2>

                <p>How can you be sure that two functions are truly inverses of each other? The answer is a clean algebraic test.</p>

                <div class="env-block theorem">
                    <div class="env-title">Theorem (Inverse Verification)</div>
                    <div class="env-body"><p>Functions \\(f\\) and \\(g\\) are inverses of each other if and only if <strong>both</strong> of the following hold:</p>
                    \\[f(g(x)) = x \\quad \\text{for every } x \\text{ in the domain of } g\\]
                    \\[g(f(x)) = x \\quad \\text{for every } x \\text{ in the domain of } f\\]
                    <p>In other words, composing the two functions in either order gives the identity function.</p></div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Check Both Directions</div>
                    <div class="env-body"><p>You must verify <em>both</em> \\(f(g(x)) = x\\) and \\(g(f(x)) = x\\). Checking only one direction is not sufficient in general. For restricted domains, one direction might work while the other fails.</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example: Complete Verification</div>
                    <div class="env-body"><p>Verify that \\(f(x) = 5x - 3\\) and \\(g(x) = \\dfrac{x + 3}{5}\\) are inverses.</p>
                    <p><strong>Check 1:</strong> \\(f(g(x)) = f\\!\\left(\\dfrac{x+3}{5}\\right) = 5 \\cdot \\dfrac{x+3}{5} - 3 = (x + 3) - 3 = x\\). \\(\\checkmark\\)</p>
                    <p><strong>Check 2:</strong> \\(g(f(x)) = g(5x - 3) = \\dfrac{(5x - 3) + 3}{5} = \\dfrac{5x}{5} = x\\). \\(\\checkmark\\)</p>
                    <p>Both compositions give \\(x\\), so \\(g = f^{-1}\\).</p></div>
                </div>

                <h3>Graphical Verification</h3>
                <p>If \\(f\\) and \\(g\\) are inverses, then:</p>
                <ul>
                    <li>Their graphs are reflections of each other across the line \\(y = x\\).</li>
                    <li>The graph of \\(y = f(g(x))\\) is the line \\(y = x\\) (wherever both are defined).</li>
                </ul>

                <div class="env-block example">
                    <div class="env-title">Example: A Non-Inverse Pair</div>
                    <div class="env-body"><p>Are \\(f(x) = x^2\\) and \\(g(x) = \\sqrt{x}\\) inverses on \\(\\mathbb{R}\\)?</p>
                    <p>\\(f(g(x)) = (\\sqrt{x})^2 = x\\) for \\(x \\geq 0\\). \\(\\checkmark\\)</p>
                    <p>\\(g(f(x)) = \\sqrt{x^2} = |x|\\), which equals \\(x\\) only when \\(x \\geq 0\\). \\(\\times\\)</p>
                    <p>They are inverses only on the restricted domain \\([0, \\infty)\\), not on all of \\(\\mathbb{R}\\).</p></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-verify-inverse"></div>`,

            visualizations: [
                {
                    id: 'viz-verify-inverse',
                    title: 'Verifying Inverses by Composition',
                    description: 'Watch the composition \\(f(g(x))\\) computed step by step. When \\(f\\) and \\(g\\) are true inverses, the result is always \\(y = x\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {scale: 30});
                        var mode = 0; // 0 = true inverse, 1 = false pair
                        var xVal = 2;

                        var pairs = [
                            {
                                name: 'f(x)=2x+1, g(x)=(x-1)/2',
                                f: function(x) { return 2 * x + 1; },
                                g: function(x) { return (x - 1) / 2; },
                                isInverse: true
                            },
                            {
                                name: 'f(x)=x², g(x)=√x (x unrestricted)',
                                f: function(x) { return x * x; },
                                g: function(x) { return x >= 0 ? Math.sqrt(x) : NaN; },
                                isInverse: false
                            }
                        ];

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var pair = pairs[mode];

                            // y = x reference line
                            viz.drawFunction(function(x) { return x; }, -7, 7, viz.colors.yellow + '55', 1);

                            // f(g(x)) curve
                            var comp = function(x) { var gx = pair.g(x); return isFinite(gx) ? pair.f(gx) : NaN; };
                            viz.drawFunction(comp, -6, 6, viz.colors.blue, 2.5);

                            // Step-by-step trace for current xVal
                            var gx = pair.g(xVal);
                            if (isFinite(gx)) {
                                var fgx = pair.f(gx);
                                viz.drawPoint(xVal, 0, viz.colors.white, 'x=' + xVal.toFixed(1), 5);
                                viz.screenText('g(' + xVal.toFixed(1) + ') = ' + gx.toFixed(2), viz.width - 15, viz.height - 60, viz.colors.teal, 12, 'right');
                                viz.screenText('f(g(' + xVal.toFixed(1) + ')) = ' + fgx.toFixed(2), viz.width - 15, viz.height - 40, viz.colors.blue, 12, 'right');

                                viz.drawPoint(xVal, fgx, viz.colors.blue, '', 6);
                                // If true inverse, result = x; if not, show discrepancy
                                if (!pair.isInverse && xVal < 0) {
                                    viz.screenText('Not defined for x < 0!', viz.width / 2, viz.height - 20, viz.colors.red, 12);
                                }
                            }

                            var status = pair.isInverse ? 'TRUE inverses: f(g(x)) = x always' : 'NOT inverses on all R: g(f(x)) = |x| ≠ x for x < 0';
                            viz.screenText(status, viz.width / 2, 18, pair.isInverse ? viz.colors.green : viz.colors.red, 12);
                            viz.screenText(pair.name, viz.width / 2, 36, viz.colors.text, 11);
                        }

                        VizEngine.createButton(controls, 'True Inverse Pair', function() { mode = 0; draw(); });
                        VizEngine.createButton(controls, 'Non-Inverse Pair', function() { mode = 1; draw(); });
                        VizEngine.createSlider(controls, 'x value', -4, 4, xVal, 0.1, function(v) { xVal = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch05-sec04-ex01',
                    type: 'short-answer',
                    question: 'Verify algebraically that \\(f(x) = \\dfrac{x + 4}{3}\\) and \\(g(x) = 3x - 4\\) are inverses.',
                    hint: 'Compute both \\(f(g(x))\\) and \\(g(f(x))\\). Both should simplify to \\(x\\).',
                    solution: '\\(f(g(x)) = f(3x-4) = \\dfrac{(3x-4)+4}{3} = \\dfrac{3x}{3} = x\\). \\(g(f(x)) = g\\!\\left(\\dfrac{x+4}{3}\\right) = 3 \\cdot \\dfrac{x+4}{3} - 4 = (x+4) - 4 = x\\). Both yield \\(x\\), confirming they are inverses.'
                },
                {
                    id: 'ch05-sec04-ex02',
                    type: 'short-answer',
                    question: 'Find \\(f^{-1}(x)\\) for \\(f(x) = x^3 + 2\\) and verify using the composition test.',
                    hint: 'Solve \\(x = y^3 + 2\\) for \\(y\\). Then check both compositions.',
                    solution: 'Solve: \\(y^3 = x - 2\\), so \\(f^{-1}(x) = \\sqrt[3]{x - 2}\\). Check: \\(f(f^{-1}(x)) = (\\sqrt[3]{x-2})^3 + 2 = (x-2) + 2 = x\\). \\(f^{-1}(f(x)) = \\sqrt[3]{(x^3+2) - 2} = \\sqrt[3]{x^3} = x\\). Both give \\(x\\). \\(\\checkmark\\)'
                },
                {
                    id: 'ch05-sec04-ex03',
                    type: 'short-answer',
                    question: 'Explain why the graph of \\(f(f^{-1}(x))\\) is always a straight line through the origin with slope 1 (on the appropriate domain).',
                    hint: 'What does \\(f(f^{-1}(x)) = x\\) mean as an equation in \\(x\\) and \\(y\\)?',
                    solution: 'By definition, \\(f(f^{-1}(x)) = x\\) for all \\(x\\) in the domain of \\(f^{-1}\\). Letting \\(y = f(f^{-1}(x))\\), this says \\(y = x\\), which is the equation of a line through the origin with slope 1. The graph of the composition is exactly the identity line \\(y = x\\).'
                }
            ]
        }
    ]
});
