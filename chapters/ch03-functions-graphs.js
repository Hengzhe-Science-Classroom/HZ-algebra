// === Chapter 3: Functions & Their Graphs ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch03',
    number: 3,
    title: 'Functions & Their Graphs',
    subtitle: 'Definitions, notation, graphing, linear functions, and reading domain and range',
    sections: [
        // ========== SECTION 1: What is a Function? ==========
        {
            id: 'sec01-what-is-function',
            title: 'What is a Function?',
            content: `
<h2>3.1 What is a Function?</h2>

<div class="env-block intuition">
<strong>The Central Object of Algebra.</strong> A function is a rule that assigns each input exactly one output. This "exactly one" requirement separates functions from more general relations.
</div>

<div class="env-block definition">
<strong>Definition 3.1.1.</strong> A <em>function</em> \\(f\\) from set \\(A\\) to set \\(B\\) assigns to each \\(x \\in A\\) exactly one element \\(f(x) \\in B\\).
<ul>
<li>\\(A\\) is the <em>domain</em> (all valid inputs).</li>
<li>The set \\(\\{f(x) : x \\in A\\}\\) is the <em>range</em> (all outputs).</li>
</ul>
</div>

<p>Think of a function as a machine: feed in \\(x\\), get out \\(f(x)\\). The same input always produces the same output.</p>

<h3>Relations vs. Functions</h3>

<p>A <em>relation</em> is any set of ordered pairs. A function is a relation where no input maps to two different outputs.</p>

<div class="env-block example">
<strong>Example 3.1.2.</strong>
<ul>
<li>\\(\\{(1,3),(2,5),(3,7)\\}\\) is a function.</li>
<li>\\(\\{(1,3),(1,5),(2,7)\\}\\) is <strong>not</strong> a function (input 1 maps to both 3 and 5).</li>
</ul>
</div>

<h3>The Vertical Line Test</h3>

<div class="env-block theorem">
<strong>Vertical Line Test.</strong> A curve in the \\(xy\\)-plane is the graph of a function if and only if every vertical line intersects it in at most one point.
</div>

<div class="env-block example">
<strong>Example 3.1.3.</strong> \\(y = x^2\\) passes the test (function). The circle \\(x^2 + y^2 = 4\\) fails (not a function).
</div>

<div class="viz-placeholder" data-viz="viz-vertical-line-test"></div>
`,
            visualizations: [{
                id: 'viz-vertical-line-test',
                title: 'Vertical Line Test',
                description: 'Drag the vertical line across each curve. If it crosses the curve more than once, the relation is not a function.',
                setup(body, controls) {
                    const viz = new VizEngine(body, { width: 560, height: 340, scale: 40, originX: 280, originY: 190 });
                    const ctx = viz.ctx;
                    let xLine = 1, curveType = 'parabola';
                    const probe = viz.addDraggable('vl', xLine, 0, viz.colors.yellow, 8, (wx) => {
                        probe.x = Math.max(-6, Math.min(6, wx)); probe.y = 0; xLine = probe.x;
                    });
                    function getYs() {
                        if (curveType === 'parabola') return Math.abs(xLine) <= 5 ? [xLine * xLine] : [];
                        if (curveType === 'circle') {
                            if (Math.abs(xLine) > 2) return [];
                            const y = Math.sqrt(4 - xLine * xLine); return [y, -y];
                        }
                        if (xLine < -1) return []; const y = Math.sqrt(xLine + 1); return y < 0.01 ? [0] : [y, -y];
                    }
                    function draw() {
                        viz.clear(); viz.drawGrid(); viz.drawAxes();
                        ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5; ctx.beginPath();
                        if (curveType === 'parabola') {
                            for (let px = 20; px <= 540; px++) {
                                const mx = (px - viz.originX) / viz.scale, my = mx * mx;
                                const sy = viz.originY - my * viz.scale;
                                if (sy < -20) continue;
                                px === 20 ? ctx.moveTo(px, sy) : ctx.lineTo(px, sy);
                            }
                        } else if (curveType === 'circle') {
                            for (let a = 0; a <= 6.35; a += 0.05) {
                                const [sx, sy] = viz.toScreen(2 * Math.cos(a), 2 * Math.sin(a));
                                a === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            }
                        } else {
                            for (let py = 0; py <= 340; py++) {
                                const my = (viz.originY - py) / viz.scale, mx = my * my - 1;
                                const sx = viz.originX + mx * viz.scale;
                                if (sx < 20 || sx > 540) continue;
                                py === 0 ? ctx.moveTo(sx, py) : ctx.lineTo(sx, py);
                            }
                        }
                        ctx.stroke();
                        const [sx] = viz.toScreen(xLine, 0);
                        ctx.strokeStyle = viz.colors.yellow + '88'; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
                        ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, 340); ctx.stroke(); ctx.setLineDash([]);
                        const ys = getYs();
                        for (const y of ys) { const [ix, iy] = viz.toScreen(xLine, y);
                            ctx.fillStyle = ys.length > 1 ? viz.colors.red : viz.colors.green;
                            ctx.beginPath(); ctx.arc(ix, iy, 6, 0, Math.PI * 2); ctx.fill(); }
                        ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif'; ctx.textAlign = 'center';
                        const lb = curveType === 'parabola' ? 'y = x\u00B2' : curveType === 'circle' ? 'x\u00B2 + y\u00B2 = 4' : 'x = y\u00B2 \u2212 1';
                        ctx.fillText(lb, 280, 18);
                        ctx.fillStyle = ys.length <= 1 ? viz.colors.green : viz.colors.red; ctx.font = 'bold 13px -apple-system,sans-serif';
                        ctx.fillText(ys.length > 1 ? ys.length + ' hits \u2014 NOT a function' : 'Passes test', 280, 332);
                        viz.drawDraggables();
                    }
                    viz.animate(() => draw());
                    VizEngine.createButton(controls, 'y=x\u00B2', () => { curveType = 'parabola'; });
                    VizEngine.createButton(controls, 'Circle', () => { curveType = 'circle'; });
                    VizEngine.createButton(controls, 'x=y\u00B2\u22121', () => { curveType = 'sideways'; });
                    return viz;
                }
            }],
            exercises: [
                { question: 'Which are functions? (a) \\(\\{(2,4),(3,6),(2,8)\\}\\) (b) \\(y = 3x-1\\) (c) \\(x = |y|\\).', hint: 'Check whether each input maps to exactly one output.', solution: '(a) Not a function (input 2 maps to 4 and 8). (b) Function. (c) Not a function (\\(x=1\\) gives \\(y=1\\) or \\(y=-1\\)).' },
                { question: 'Find the domain of \\(f(x) = \\dfrac{1}{x-3}\\).', hint: 'Exclude values making the denominator zero.', solution: 'Domain: \\((-\\infty,3)\\cup(3,\\infty)\\).' },
                { question: 'Find the domain and range of \\(f(x)=\\sqrt{x-2}\\).', hint: 'Require \\(x-2\\ge 0\\). Square roots are nonneg.', solution: 'Domain: \\([2,\\infty)\\). Range: \\([0,\\infty)\\).' }
            ]
        },

        // ========== SECTION 2: Function Notation ==========
        {
            id: 'sec02-function-notation',
            title: 'Function Notation',
            content: `
<h2>3.2 Function Notation</h2>

<div class="env-block intuition">
<strong>Why Notation Matters.</strong> Writing \\(f(x)\\) names the function (\\(f\\)), specifies the input (\\(x\\)), and lets you refer to specific outputs like \\(f(3)\\) or \\(f(a+1)\\).
</div>

<h3>Evaluating Functions</h3>

<p>To evaluate \\(f(a)\\), replace every \\(x\\) in the formula with \\(a\\).</p>

<div class="env-block example">
<strong>Example 3.2.1.</strong> \\(f(x) = 2x^2 - 3x + 1\\). Then \\(f(4) = 32 - 12 + 1 = 21\\) and \\(f(-1) = 2 + 3 + 1 = 6\\).
</div>

<h3>The Difference Quotient</h3>

<div class="env-block definition">
<strong>Definition 3.2.2.</strong> The <em>difference quotient</em> \\(\\dfrac{f(x+h)-f(x)}{h}\\) (\\(h\\neq 0\\)) measures the average rate of change over \\([x,x+h]\\). It is the foundation of the derivative.
</div>

<div class="env-block example">
<strong>Example 3.2.3.</strong> For \\(f(x)=3x-2\\): \\(\\dfrac{(3(x+h)-2)-(3x-2)}{h}=\\dfrac{3h}{h}=3\\).
</div>

<h3>Piecewise Functions</h3>

<div class="env-block definition">
<strong>Definition 3.2.4.</strong> A <em>piecewise function</em> uses different formulas on different parts of its domain.
</div>

<div class="env-block example">
<strong>Example 3.2.5.</strong> \\(f(x)=\\begin{cases}x+3 & x \\lt 1,\\\\5 & x=1,\\\\x^2 & x \\gt 1.\\end{cases}\\) Then \\(f(0)=3\\), \\(f(1)=5\\), \\(f(2)=4\\).
</div>

<div class="viz-placeholder" data-viz="viz-function-machine"></div>
`,
            visualizations: [{
                id: 'viz-function-machine',
                title: 'Function Machine',
                description: 'Choose a function and adjust the input. Watch the input enter and the output emerge.',
                setup(body, controls) {
                    const viz = new VizEngine(body, { width: 560, height: 280, scale: 1, originX: 280, originY: 140 });
                    const ctx = viz.ctx;
                    let inputVal = 3, funcType = 'quadratic';
                    function ev(x) {
                        if (funcType === 'quadratic') return 2 * x * x - 1;
                        if (funcType === 'linear') return 3 * x + 5;
                        return x < 0 ? -x : x * x;
                    }
                    function label() { return funcType === 'quadratic' ? 'f(x)=2x\u00B2\u22121' : funcType === 'linear' ? 'f(x)=3x+5' : 'f(x)={\u2212x if x<0, x\u00B2 if x\u22650}'; }
                    function draw() {
                        ctx.fillStyle = viz.colors.bg; ctx.fillRect(0, 0, 560, 280);
                        ctx.fillStyle = viz.colors.white; ctx.font = 'bold 15px -apple-system,sans-serif'; ctx.textAlign = 'center';
                        ctx.fillText(label(), 280, 22);
                        // Machine
                        ctx.fillStyle = '#1a1a40'; ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                        ctx.fillRect(190, 70, 180, 90); ctx.strokeRect(190, 70, 180, 90);
                        ctx.fillStyle = viz.colors.teal; ctx.font = 'bold 16px -apple-system,sans-serif'; ctx.fillText('f', 280, 115);
                        // Input
                        ctx.fillStyle = viz.colors.blue; ctx.font = 'bold 18px -apple-system,sans-serif'; ctx.textAlign = 'right';
                        ctx.fillText('x = ' + inputVal, 175, 120);
                        ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                        ctx.beginPath(); ctx.moveTo(178, 115); ctx.lineTo(190, 115); ctx.stroke();
                        // Output
                        const out = ev(inputVal);
                        ctx.fillStyle = viz.colors.orange; ctx.font = 'bold 18px -apple-system,sans-serif'; ctx.textAlign = 'left';
                        ctx.fillText('f(' + inputVal + ') = ' + out, 385, 120);
                        ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                        ctx.beginPath(); ctx.moveTo(370, 115); ctx.lineTo(382, 115); ctx.stroke();
                        // Table
                        ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'center';
                        [-2,-1,0,1,2,3].forEach((v, i) => {
                            const px = 150 + i * 55;
                            ctx.fillStyle = v === inputVal ? viz.colors.orange : viz.colors.text;
                            ctx.fillText(v, px, 210); ctx.fillText(ev(v), px, 228);
                        });
                        ctx.fillStyle = viz.colors.text; ctx.fillText('x:', 100, 210); ctx.fillText('f(x):', 100, 228);
                    }
                    draw();
                    VizEngine.createSlider(controls, 'x', -5, 5, inputVal, 1, v => { inputVal = v; draw(); });
                    VizEngine.createButton(controls, '2x\u00B2\u22121', () => { funcType = 'quadratic'; draw(); });
                    VizEngine.createButton(controls, '3x+5', () => { funcType = 'linear'; draw(); });
                    VizEngine.createButton(controls, 'Piecewise', () => { funcType = 'piecewise'; draw(); });
                    return viz;
                }
            }],
            exercises: [
                { question: 'Let \\(f(x)=x^2-4x+7\\). Evaluate \\(f(3)\\) and \\(f(-2)\\).', hint: 'Substitute each value.', solution: '\\(f(3)=9-12+7=4\\). \\(f(-2)=4+8+7=19\\).' },
                { question: 'Find the difference quotient for \\(f(x)=x^2+2x\\).', hint: 'Expand \\(f(x+h)=(x+h)^2+2(x+h)\\), subtract \\(f(x)\\), divide by \\(h\\).', solution: '\\(f(x+h)-f(x)=2xh+h^2+2h\\). Dividing by \\(h\\): \\(2x+h+2\\).' },
                { question: 'Let \\(g(x)=\\begin{cases}2x+1 & x\\le 3,\\\\x^2-2 & x \\gt 3.\\end{cases}\\) Find \\(g(3)\\) and \\(g(5)\\).', hint: 'Use the appropriate piece for each input.', solution: '\\(g(3)=7\\). \\(g(5)=23\\).' }
            ]
        },

        // ========== SECTION 3: Graphing Functions ==========
        {
            id: 'sec03-graphing',
            title: 'Graphing Functions',
            content: `
<h2>3.3 Graphing Functions</h2>

<div class="env-block intuition">
<strong>Pictures from Formulas.</strong> The graph of \\(y=f(x)\\) is the set of all points \\((x,f(x))\\). It shows where the function increases, decreases, and crosses the axes.
</div>

<h3>Plotting Points</h3>

<p>Choose \\(x\\)-values, compute \\(y\\)-values, plot, and connect smoothly.</p>

<div class="env-block example">
<strong>Example 3.3.1.</strong> Graph \\(f(x)=x^2-2x-3\\).

<table class="data-table" style="margin:12px auto;border-collapse:collapse;text-align:center;">
<tr style="border-bottom:2px solid #30363d;"><th style="padding:4px 12px;">\\(x\\)</th><th>\\(-2\\)</th><th>\\(-1\\)</th><th>\\(0\\)</th><th>\\(1\\)</th><th>\\(2\\)</th><th>\\(3\\)</th><th>\\(4\\)</th></tr>
<tr><td>\\(f(x)\\)</td><td>5</td><td>0</td><td>\\(-3\\)</td><td>\\(-4\\)</td><td>\\(-3\\)</td><td>0</td><td>5</td></tr>
</table>
</div>

<h3>Intercepts</h3>

<div class="env-block definition">
<strong>Definition 3.3.2.</strong> The <em>y-intercept</em> is \\(f(0)\\). The <em>x-intercepts</em> (zeros) satisfy \\(f(x)=0\\).
</div>

<h3>Symmetry</h3>

<div class="env-block definition">
<strong>Definition 3.3.3.</strong> \\(f\\) is <em>even</em> if \\(f(-x)=f(x)\\) (y-axis symmetry). \\(f\\) is <em>odd</em> if \\(f(-x)=-f(x)\\) (origin symmetry).
</div>

<div class="env-block example">
<strong>Example 3.3.4.</strong> \\(x^2\\) is even. \\(x^3\\) is odd. \\(x^2+x\\) is neither.
</div>

<div class="viz-placeholder" data-viz="viz-plot-points"></div>
`,
            visualizations: [{
                id: 'viz-plot-points',
                title: 'Interactive Graphing',
                description: 'Press "Plot Next" to add key points one by one. Once all are placed, the full curve appears. Switch between functions to explore.',
                setup(body, controls) {
                    const viz = new VizEngine(body, { width: 560, height: 360, scale: 35, originX: 280, originY: 210 });
                    const ctx = viz.ctx;
                    let funcType = 'parabola', showCurve = false, plotted = [];
                    function f(x) {
                        if (funcType === 'parabola') return x * x - 2 * x - 3;
                        if (funcType === 'cubic') return 0.5 * x * x * x - 2 * x;
                        return Math.abs(x - 1) - 2;
                    }
                    function lbl() { return funcType === 'parabola' ? 'f(x)=x\u00B2\u22122x\u22123' : funcType === 'cubic' ? 'f(x)=0.5x\u00B3\u22122x' : 'f(x)=|x\u22121|\u22122'; }
                    function keyPts() { const p = []; for (let x = -3; x <= 5; x++) { const y = f(x); if (Math.abs(y) <= 7) p.push([x, y]); } return p; }
                    function draw() {
                        viz.clear(); viz.drawGrid(); viz.drawAxes();
                        ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif'; ctx.textAlign = 'center';
                        ctx.fillText(lbl(), 280, 16);
                        if (showCurve) {
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2; ctx.beginPath(); let st = false;
                            for (let px = 20; px <= 540; px++) {
                                const mx = (px - viz.originX) / viz.scale, my = f(mx);
                                const sy = viz.originY - my * viz.scale;
                                if (sy < -20 || sy > 380) { st = false; continue; }
                                st ? ctx.lineTo(px, sy) : (ctx.moveTo(px, sy), st = true);
                            } ctx.stroke();
                        }
                        // y-intercept
                        const yi = f(0); if (Math.abs(yi) <= 7) { viz.drawPoint(0, yi, viz.colors.green, '(0,' + yi.toFixed(0) + ')', 5); }
                        for (const [x, y] of keyPts()) {
                            if (plotted.includes(x)) viz.drawPoint(x, y, viz.colors.orange, '(' + x + ',' + y.toFixed(1) + ')', 5);
                        }
                    }
                    draw();
                    VizEngine.createButton(controls, 'Plot Next', () => {
                        const kp = keyPts(), nx = kp.find(([x]) => !plotted.includes(x));
                        if (nx) plotted.push(nx[0]); if (plotted.length >= kp.length) showCurve = true; draw();
                    });
                    VizEngine.createButton(controls, 'Show Curve', () => { showCurve = true; draw(); });
                    VizEngine.createButton(controls, 'x\u00B2\u22122x\u22123', () => { funcType = 'parabola'; plotted = []; showCurve = false; draw(); });
                    VizEngine.createButton(controls, '0.5x\u00B3\u22122x', () => { funcType = 'cubic'; plotted = []; showCurve = false; draw(); });
                    VizEngine.createButton(controls, '|x\u22121|\u22122', () => { funcType = 'abs'; plotted = []; showCurve = false; draw(); });
                    return viz;
                }
            }],
            exercises: [
                { question: 'Find the x-intercepts and y-intercept of \\(f(x)=2x^2+x-6\\).', hint: 'Factor: \\((2x-3)(x+2)=0\\).', solution: 'y-int: \\((0,-6)\\). x-int: \\(x=3/2\\) and \\(x=-2\\).' },
                { question: 'Is \\(f(x)=x^4-x^2\\) even, odd, or neither?', hint: 'Compute \\(f(-x)\\).', solution: '\\(f(-x)=x^4-x^2=f(x)\\). Even.' },
                { question: 'Is \\(f(x)=x^3-x\\) even, odd, or neither? Find all x-intercepts.', hint: 'Factor: \\(x(x-1)(x+1)=0\\).', solution: '\\(f(-x)=-f(x)\\), so odd. Zeros at \\(x=0,\\pm 1\\).' }
            ]
        },

        // ========== SECTION 4: Linear Functions ==========
        {
            id: 'sec04-linear-functions',
            title: 'Linear Functions',
            content: `
<h2>3.4 Linear Functions</h2>

<div class="env-block intuition">
<strong>The Simplest Functions.</strong> Linear functions have constant rate of change. Their graphs are straight lines, determined by slope and a point.
</div>

<div class="env-block definition">
<strong>Definition 3.4.1 (Slope).</strong> The slope through \\((x_1,y_1)\\) and \\((x_2,y_2)\\) is
\\[m = \\frac{y_2-y_1}{x_2-x_1} = \\frac{\\text{rise}}{\\text{run}}.\\]
</div>

<div class="env-block remark">
<strong>Interpreting Slope.</strong> \\(m \\gt 0\\): rises. \\(m \\lt 0\\): falls. \\(m=0\\): horizontal. Undefined: vertical.
</div>

<h3>Forms of Linear Equations</h3>

<div class="env-block definition">
<strong>Definition 3.4.2.</strong>
<ul>
<li><strong>Slope-intercept:</strong> \\(y=mx+b\\).</li>
<li><strong>Point-slope:</strong> \\(y-y_1=m(x-x_1)\\).</li>
<li><strong>Standard:</strong> \\(Ax+By=C\\).</li>
</ul>
</div>

<div class="env-block example">
<strong>Example 3.4.3.</strong> Line through \\((1,3)\\) and \\((4,9)\\): \\(m=2\\), so \\(y=2x+1\\).
</div>

<div class="env-block example">
<strong>Example 3.4.4.</strong> <strong>Parallel</strong> lines share slopes. <strong>Perpendicular</strong> lines have slopes that are negative reciprocals: if \\(m_1=3\\), then \\(m_2=-1/3\\).
</div>

<div class="viz-placeholder" data-viz="viz-drag-line"></div>
`,
            visualizations: [{
                id: 'viz-drag-line',
                title: 'Define a Line by Two Points',
                description: 'Drag the two points to change the line. Slope, y-intercept, and equation update live. The rise/run triangle is shown.',
                setup(body, controls) {
                    const viz = new VizEngine(body, { width: 560, height: 360, scale: 35, originX: 280, originY: 200 });
                    const ctx = viz.ctx;
                    const p1 = viz.addDraggable('p1', -2, -1, viz.colors.blue, 8);
                    const p2 = viz.addDraggable('p2', 3, 4, viz.colors.orange, 8);
                    function draw() {
                        viz.clear(); viz.drawGrid(); viz.drawAxes();
                        const x1 = Math.round(p1.x * 2) / 2, y1 = Math.round(p1.y * 2) / 2;
                        const x2 = Math.round(p2.x * 2) / 2, y2 = Math.round(p2.y * 2) / 2;
                        if (Math.abs(x2 - x1) > 0.01 || Math.abs(y2 - y1) > 0.01)
                            viz.drawLine(x1, y1, x2, y2, viz.colors.teal, 2);
                        // Rise/run
                        if (Math.abs(x2 - x1) > 0.2) {
                            viz.drawSegment(x1, y1, x2, y1, viz.colors.yellow + '88', 1.5, true);
                            viz.drawSegment(x2, y1, x2, y2, viz.colors.red + '88', 1.5, true);
                            viz.drawText('run=' + (x2 - x1).toFixed(1), (x1 + x2) / 2, y1 - 0.4, viz.colors.yellow, 11);
                            viz.drawText('rise=' + (y2 - y1).toFixed(1), x2 + 0.7, (y1 + y2) / 2, viz.colors.red, 11);
                        }
                        viz.drawPoint(x1, y1, viz.colors.blue, '(' + x1.toFixed(1) + ',' + y1.toFixed(1) + ')', 6);
                        viz.drawPoint(x2, y2, viz.colors.orange, '(' + x2.toFixed(1) + ',' + y2.toFixed(1) + ')', 6);
                        let eqStr;
                        if (Math.abs(x2 - x1) < 0.05) { eqStr = 'x = ' + x1.toFixed(1) + ' (vertical)'; }
                        else {
                            const m = (y2 - y1) / (x2 - x1), b = y1 - m * x1;
                            const bs = b >= 0 ? '+ ' + b.toFixed(2) : '\u2212 ' + Math.abs(b).toFixed(2);
                            eqStr = 'y = ' + m.toFixed(2) + 'x ' + bs;
                        }
                        ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif'; ctx.textAlign = 'center';
                        ctx.fillText(eqStr, 280, 18);
                        if (Math.abs(x2 - x1) >= 0.05) {
                            ctx.fillStyle = viz.colors.teal; ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('m = ' + ((y2 - y1) / (x2 - x1)).toFixed(2), 280, 352);
                        }
                        viz.drawDraggables();
                    }
                    viz.animate(() => draw());
                    return viz;
                }
            }],
            exercises: [
                { question: 'Find slope and y-intercept of \\(3x-2y=8\\).', hint: 'Solve for \\(y\\).', solution: '\\(y=\\frac{3}{2}x-4\\). Slope \\(3/2\\), y-int \\(-4\\).' },
                { question: 'Equation of line through \\((-1,4)\\) with slope \\(-3\\).', hint: 'Point-slope form.', solution: '\\(y-4=-3(x+1)\\implies y=-3x+1\\).' },
                { question: 'Find the line perpendicular to \\(y=\\frac{2}{5}x+3\\) through \\((4,1)\\).', hint: 'Perpendicular slope: \\(-5/2\\).', solution: '\\(y-1=-\\frac{5}{2}(x-4)\\implies y=-\\frac{5}{2}x+11\\).' }
            ]
        },

        // ========== SECTION 5: Domain & Range from Graphs ==========
        {
            id: 'sec05-domain-range-graphs',
            title: 'Domain & Range from Graphs',
            content: `
<h2>3.5 Domain & Range from Graphs</h2>

<div class="env-block intuition">
<strong>Reading a Graph.</strong> The domain is the graph's "shadow" on the x-axis (how far left and right it extends). The range is its "shadow" on the y-axis (how high and low it reaches).
</div>

<div class="env-block definition">
<strong>Definition 3.5.1.</strong> Given \\(y=f(x)\\):
<ul>
<li><em>Domain</em>: project the graph onto the x-axis.</li>
<li><em>Range</em>: project the graph onto the y-axis.</li>
</ul>
</div>

<div class="env-block example">
<strong>Example 3.5.2.</strong> \\(f(x)=\\sqrt{x}\\): domain \\([0,\\infty)\\), range \\([0,\\infty)\\).
</div>

<div class="env-block example">
<strong>Example 3.5.3.</strong> \\(f(x)=-x^2+4\\): domain \\((-\\infty,\\infty)\\), range \\((-\\infty,4]\\) (vertex at \\((0,4)\\)).
</div>

<h3>Restricted Domains</h3>

<div class="env-block example">
<strong>Example 3.5.4.</strong> \\(f(x)=\\frac{1}{(x-3)(x+3)}\\). Domain: \\((-\\infty,-3)\\cup(-3,3)\\cup(3,\\infty)\\).
</div>

<p>Endpoint conventions: closed dot = included (\\([\\) or \\(]\\)); open dot = excluded (\\((\\) or \\()\\)); arrow = continues forever.</p>

<div class="viz-placeholder" data-viz="viz-domain-range"></div>
`,
            visualizations: [{
                id: 'viz-domain-range',
                title: 'Domain & Range Highlighter',
                description: 'Select a function. The domain is highlighted on the x-axis (blue) and range on the y-axis (orange).',
                setup(body, controls) {
                    const viz = new VizEngine(body, { width: 560, height: 380, scale: 35, originX: 280, originY: 220 });
                    const ctx = viz.ctx;
                    let funcType = 'sqrt';
                    function draw() {
                        viz.clear(); viz.drawGrid(); viz.drawAxes();
                        let label, domStr, ranStr;
                        // Draw curve
                        ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5; ctx.beginPath();
                        let dMinPx = 20, dMaxPx = 540, rTopPy = 0, rBotPy = 380;
                        if (funcType === 'sqrt') {
                            label = 'f(x) = \u221Ax'; domStr = '[0, \u221E)'; ranStr = '[0, \u221E)';
                            for (let px = viz.originX; px <= 540; px++) {
                                const mx = (px - viz.originX) / viz.scale; if (mx < 0) continue;
                                const sy = viz.originY - Math.sqrt(mx) * viz.scale;
                                px <= viz.originX ? ctx.moveTo(px, sy) : ctx.lineTo(px, sy);
                            }
                            dMinPx = viz.originX; rBotPy = viz.originY; rTopPy = viz.originY - Math.sqrt(7) * viz.scale;
                        } else if (funcType === 'parabola') {
                            label = 'f(x) = \u2212x\u00B2 + 4'; domStr = '(\u2212\u221E, \u221E)'; ranStr = '(\u2212\u221E, 4]';
                            let st = false;
                            for (let px = 20; px <= 540; px++) {
                                const mx = (px - viz.originX) / viz.scale, my = -mx * mx + 4;
                                const sy = viz.originY - my * viz.scale;
                                if (sy > 400) { st = false; continue; }
                                st ? ctx.lineTo(px, sy) : (ctx.moveTo(px, sy), st = true);
                            }
                            rTopPy = viz.originY - 4 * viz.scale; rBotPy = 380;
                            viz.drawPoint(0, 4, viz.colors.green, 'vertex', 4);
                        } else if (funcType === 'rational') {
                            label = 'f(x) = 1/(x\u22122)'; domStr = '(\u2212\u221E,2)\u222A(2,\u221E)'; ranStr = '(\u2212\u221E,0)\u222A(0,\u221E)';
                            let st = false;
                            for (let px = 20; px <= 540; px++) {
                                const mx = (px - viz.originX) / viz.scale;
                                if (Math.abs(mx - 2) < 0.08) { st = false; continue; }
                                const my = 1 / (mx - 2), sy = viz.originY - my * viz.scale;
                                if (sy < -20 || sy > 400) { st = false; continue; }
                                st ? ctx.lineTo(px, sy) : (ctx.moveTo(px, sy), st = true);
                            }
                            // Asymptote
                            const [asx] = viz.toScreen(2, 0);
                            ctx.stroke(); ctx.strokeStyle = viz.colors.red + '55'; ctx.lineWidth = 1; ctx.setLineDash([5, 4]);
                            ctx.beginPath(); ctx.moveTo(asx, 0); ctx.lineTo(asx, 380); ctx.stroke(); ctx.setLineDash([]);
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5; ctx.beginPath(); // reset
                        } else {
                            label = 'f(x) = \u221A(9\u2212x\u00B2)'; domStr = '[\u22123, 3]'; ranStr = '[0, 3]';
                            for (let a = 0; a <= Math.PI; a += 0.02) {
                                const mx = 3 * Math.cos(Math.PI - a), my = 3 * Math.sin(Math.PI - a);
                                const [sx, sy] = viz.toScreen(mx, my);
                                a === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            }
                            dMinPx = viz.toScreen(-3, 0)[0]; dMaxPx = viz.toScreen(3, 0)[0];
                            rTopPy = viz.originY - 3 * viz.scale; rBotPy = viz.originY;
                        }
                        ctx.stroke();
                        // Domain bar
                        ctx.fillStyle = viz.colors.blue + '33';
                        ctx.fillRect(dMinPx, viz.originY - 2, dMaxPx - dMinPx, 8);
                        ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 3;
                        ctx.beginPath(); ctx.moveTo(dMinPx, viz.originY + 4); ctx.lineTo(dMaxPx, viz.originY + 4); ctx.stroke();
                        // Range bar
                        ctx.fillStyle = viz.colors.orange + '33';
                        ctx.fillRect(viz.originX - 6, rTopPy, 8, rBotPy - rTopPy);
                        ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 3;
                        ctx.beginPath(); ctx.moveTo(viz.originX - 2, rTopPy); ctx.lineTo(viz.originX - 2, rBotPy); ctx.stroke();
                        // Labels
                        ctx.fillStyle = viz.colors.white; ctx.font = 'bold 14px -apple-system,sans-serif'; ctx.textAlign = 'center';
                        ctx.fillText(label, 280, 16);
                        ctx.fillStyle = viz.colors.blue; ctx.font = 'bold 12px -apple-system,sans-serif';
                        ctx.fillText('Domain: ' + domStr, 400, 370);
                        ctx.fillStyle = viz.colors.orange;
                        ctx.fillText('Range: ' + ranStr, 140, 370);
                    }
                    draw();
                    VizEngine.createButton(controls, '\u221Ax', () => { funcType = 'sqrt'; draw(); });
                    VizEngine.createButton(controls, '\u2212x\u00B2+4', () => { funcType = 'parabola'; draw(); });
                    VizEngine.createButton(controls, '1/(x\u22122)', () => { funcType = 'rational'; draw(); });
                    VizEngine.createButton(controls, 'Semicircle', () => { funcType = 'semicircle'; draw(); });
                    return viz;
                }
            }],
            exercises: [
                { question: 'Determine the domain and range of \\(f(x)=|x-1|+2\\) from its graph.', hint: 'Absolute value is defined everywhere. The minimum of \\(|x-1|\\) is 0.', solution: 'Domain: \\((-\\infty,\\infty)\\). Range: \\([2,\\infty)\\).' },
                { question: 'Find domain and range of \\(f(x)=\\sqrt{6-2x}\\).', hint: 'Require \\(6-2x\\ge 0\\).', solution: 'Domain: \\((-\\infty,3]\\). Range: \\([0,\\infty)\\).' },
                { question: 'A graph on \\([-2,5)\\) has minimum \\(-3\\) (attained) and approaches but never reaches \\(y=4\\). State domain and range.', hint: 'Closed for included, open for excluded.', solution: 'Domain: \\([-2,5)\\). Range: \\([-3,4)\\).' }
            ]
        }
    ]
});
