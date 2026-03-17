// === Chapter 13: Systems of Inequalities ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch13',
    number: 13,
    title: 'Systems of Inequalities',
    subtitle: 'Graphing inequalities, feasible regions, linear programming, and nonlinear inequalities',
    sections: [

        // ========== SECTION 1: Graphing Linear Inequalities ==========
        {
            id: 'ch13-sec01',
            title: 'Graphing Linear Inequalities',
            content: `
<h2>13.1 Graphing Linear Inequalities</h2>

<div class="env-block intuition">
<strong>From lines to regions.</strong> In Chapter 12 we solved systems where each condition was an equation, constraining solutions to a single point. Now we relax from "equals" to "less than" or "greater than." Instead of a line, a linear inequality describes an entire <em>half-plane</em>, and the solutions are not isolated points but whole regions of the coordinate plane.
</div>

<div class="env-block definition">
<strong>Definition.</strong> A <em>linear inequality in two variables</em> has one of the forms
\\[
ax + by \\lt c, \\quad ax + by \\le c, \\quad ax + by \\gt c, \\quad ax + by \\ge c.
\\]
Its <em>graph</em> is the set of all points \\((x, y)\\) that satisfy the inequality, called a <strong>half-plane</strong>.
</div>

<h3>Graphing Procedure</h3>
<ol>
  <li><strong>Graph the boundary line</strong> \\(ax + by = c\\).
    <ul>
      <li>Use a <strong>solid line</strong> for \\(\\le\\) or \\(\\ge\\) (the boundary is included).</li>
      <li>Use a <strong>dashed line</strong> for \\(\\lt\\) or \\(\\gt\\) (the boundary is excluded).</li>
    </ul>
  </li>
  <li><strong>Test a point</strong> not on the line (often the origin). If it satisfies the inequality, shade the half-plane containing the test point; otherwise shade the opposite side.</li>
</ol>

<div class="env-block example">
<strong>Example 13.1.1.</strong> Graph \\(2x + 3y \\le 12\\).

The boundary is \\(2x + 3y = 12\\), a solid line (because \\(\\le\\)). Testing \\((0,0)\\): \\(0 \\le 12\\) is true, so we shade the side containing the origin.
</div>

<div class="viz-placeholder" data-viz="ch13-viz01"></div>

<div class="env-block example">
<strong>Example 13.1.2.</strong> Graph \\(y \\gt -x + 2\\).

The boundary \\(y = -x + 2\\) is dashed (strict inequality). Testing \\((0, 0)\\): \\(0 \\gt 2\\) is false, so we shade the side <em>away from</em> the origin (above the line).
</div>

<div class="env-block remark">
<strong>Solid vs. dashed.</strong> This distinction matters. When \\(\\le\\) or \\(\\ge\\), points on the boundary line are solutions. When \\(\\lt\\) or \\(\\gt\\), they are not. In applications (such as "at most" or "at least"), pay close attention to whether the boundary is included.
</div>
`,
            visualizations: [
                {
                    id: 'ch13-viz01',
                    title: 'Linear Inequality with Shaded Region',
                    description: 'Adjust the coefficients and toggle between strict and non-strict inequality. The shaded area is the feasible half-plane.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: 200, originY: 220 });
                        var a = 2, b = 3, c = 12;
                        var strict = false; // false = <=, true = <

                        VizEngine.createSlider(controls, 'a', -5, 5, a, 0.5, function(v) { a = v; });
                        VizEngine.createSlider(controls, 'b', -5, 5, b, 0.5, function(v) { b = v; });
                        VizEngine.createSlider(controls, 'c', -10, 15, c, 0.5, function(v) { c = v; });
                        VizEngine.createButton(controls, 'Toggle Solid/Dashed', function() { strict = !strict; });

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();

                            // Shade the half-plane ax + by <= c (or <)
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.blue + '25';
                            ctx.beginPath();
                            // Determine which side to shade (test origin)
                            var originSide = a * 0 + b * 0 - c; // negative => origin is in <= side
                            var shadeLess = true; // shade the <= side

                            // Build a polygon covering the half-plane
                            var xMin = -8, xMax = 8, yMin = -8, yMax = 8;
                            if (Math.abs(b) > 0.01) {
                                // y = (c - ax) / b
                                var pts = [];
                                var yAtXmin = (c - a * xMin) / b;
                                var yAtXmax = (c - a * xMax) / b;

                                // Clip line segment to viewport
                                pts.push([xMin, Math.max(yMin, Math.min(yMax, yAtXmin))]);
                                pts.push([xMax, Math.max(yMin, Math.min(yMax, yAtXmax))]);

                                // Add corners on the correct side
                                if (b > 0) {
                                    // y <= (c-ax)/b means below the line
                                    pts.push([xMax, yMin]);
                                    pts.push([xMin, yMin]);
                                } else {
                                    pts.push([xMax, yMax]);
                                    pts.push([xMin, yMax]);
                                }
                                viz.drawPolygon(pts, viz.colors.blue + '25', null);
                            } else if (Math.abs(a) > 0.01) {
                                // Vertical line: x = c/a
                                var xLine = c / a;
                                if (a > 0) {
                                    viz.drawPolygon([[xMin, yMin], [xLine, yMin], [xLine, yMax], [xMin, yMax]], viz.colors.blue + '25', null);
                                } else {
                                    viz.drawPolygon([[xLine, yMin], [xMax, yMin], [xMax, yMax], [xLine, yMax]], viz.colors.blue + '25', null);
                                }
                            }

                            // Boundary line
                            if (Math.abs(b) > 0.01) {
                                var ly = function(x) { return (c - a * x) / b; };
                                if (strict) {
                                    // Dashed line
                                    ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                                    ctx.setLineDash([8, 5]);
                                    ctx.beginPath();
                                    var sx1 = viz.toScreen(-8, ly(-8));
                                    var sx2 = viz.toScreen(8, ly(8));
                                    ctx.moveTo(sx1[0], sx1[1]);
                                    ctx.lineTo(sx2[0], sx2[1]);
                                    ctx.stroke();
                                    ctx.setLineDash([]);
                                } else {
                                    viz.drawFunction(ly, -8, 8, viz.colors.blue, 2.5);
                                }
                            } else if (Math.abs(a) > 0.01) {
                                var xLine2 = c / a;
                                viz.drawSegment(xLine2, -8, xLine2, 8, viz.colors.blue, 2.5, strict);
                            }

                            // Info
                            var sym = strict ? ' < ' : ' \u2264 ';
                            viz.screenText(a.toFixed(1) + 'x + ' + b.toFixed(1) + 'y' + sym + c.toFixed(1), viz.width / 2, 16, viz.colors.white, 14);
                            viz.screenText(strict ? 'Dashed boundary (not included)' : 'Solid boundary (included)', viz.width / 2, viz.height - 14, viz.colors.text, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Graph \\(3x - 2y \\ge 6\\). Is the point \\((1, 0)\\) in the solution set?',
                    hint: 'Test \\((1, 0)\\): \\(3(1) - 2(0) = 3\\). Compare with 6.',
                    solution: 'The boundary is \\(3x - 2y = 6\\) (solid line, since \\(\\ge\\)). Testing \\((1, 0)\\): \\(3 \\ge 6\\) is false, so \\((1, 0)\\) is <strong>not</strong> in the solution set. Shade the half-plane on the side of \\((4, 0)\\) or below the line.'
                },
                {
                    question: 'Graph \\(y \\lt 2x + 1\\). Should the boundary be solid or dashed?',
                    hint: 'Look at the inequality symbol: it is \\(\\lt\\), not \\(\\le\\).',
                    solution: 'The boundary \\(y = 2x + 1\\) should be <strong>dashed</strong> because the inequality is strict (\\(\\lt\\)). Points on the line are not included. Shade below the line (test \\((0,0)\\): \\(0 \\lt 1\\) is true).'
                },
                {
                    question: 'Write the inequality whose graph is the region above the line \\(y = -3x + 4\\), with the boundary included.',
                    hint: '"Above the line" means \\(y\\) values are greater than those on the line.',
                    solution: 'The inequality is \\(y \\ge -3x + 4\\) (or equivalently \\(3x + y \\ge 4\\)). The boundary is included because we said "with the boundary included," matching \\(\\ge\\).'
                }
            ]
        },

        // ========== SECTION 2: Systems of Linear Inequalities ==========
        {
            id: 'ch13-sec02',
            title: 'Systems of Linear Inequalities',
            content: `
<h2>13.2 Systems of Linear Inequalities</h2>

<p>A <em>system of linear inequalities</em> is a set of two or more linear inequalities considered simultaneously. The solution set (the <strong>feasible region</strong>) is the intersection of all individual half-planes.</p>

<div class="env-block definition">
<strong>Definition.</strong> The <em>feasible region</em> of a system of linear inequalities is the set of all points \\((x, y)\\) that satisfy every inequality in the system. A feasible region that is enclosed on all sides is called <strong>bounded</strong>; otherwise it is <strong>unbounded</strong>.
</div>

<h3>Finding the Feasible Region</h3>
<ol>
  <li>Graph each inequality on the same coordinate plane.</li>
  <li>Identify the region that is common to all shaded half-planes.</li>
  <li>Find the <strong>corner points</strong> (vertices) where boundary lines intersect.</li>
</ol>

<div class="env-block example">
<strong>Example 13.2.1.</strong> Graph the feasible region for:
\\[
\\begin{cases}
x + y \\le 6 \\\\
x \\ge 0 \\\\
y \\ge 0
\\end{cases}
\\]
This is a triangle with vertices at \\((0,0)\\), \\((6,0)\\), and \\((0,6)\\). The feasible region is the interior and boundary of this triangle.
</div>

<div class="viz-placeholder" data-viz="ch13-viz02"></div>

<div class="env-block example">
<strong>Example 13.2.2.</strong> Find the corner points of:
\\[
\\begin{cases}
2x + y \\le 10 \\\\
x + 3y \\le 15 \\\\
x \\ge 0,\\; y \\ge 0
\\end{cases}
\\]
Boundary intersections:
<ul>
  <li>\\(2x + y = 10\\) and \\(x + 3y = 15\\): solving gives \\((3, 4)\\).</li>
  <li>\\(2x + y = 10\\) and \\(y = 0\\): gives \\((5, 0)\\).</li>
  <li>\\(x + 3y = 15\\) and \\(x = 0\\): gives \\((0, 5)\\).</li>
</ul>
Corner points: \\((0,0)\\), \\((5,0)\\), \\((3,4)\\), \\((0,5)\\).
</div>

<div class="env-block remark">
<strong>Why corner points matter.</strong> As we will see in the next section on linear programming, any optimal value of a linear objective function over a bounded feasible region must occur at a corner point. This fact transforms optimization from an infinite search into a finite comparison.
</div>
`,
            visualizations: [
                {
                    id: 'ch13-viz02',
                    title: 'System of Inequalities: Feasible Region',
                    description: 'Toggle individual constraints on/off. The dark-shaded region satisfies all active inequalities. Corner points are marked.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 35, originX: 80, originY: 310 });
                        var show1 = true, show2 = true, show3 = true, show4 = true;

                        VizEngine.createButton(controls, '2x+y\u226410', function() { show1 = !show1; });
                        VizEngine.createButton(controls, 'x+3y\u226415', function() { show2 = !show2; });
                        VizEngine.createButton(controls, 'x\u22650', function() { show3 = !show3; });
                        VizEngine.createButton(controls, 'y\u22650', function() { show4 = !show4; });

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();

                            // Compute feasible polygon vertices (hardcoded for this system)
                            // Full feasible: (0,0), (5,0), (3,4), (0,5)
                            var corners = [[0, 0], [5, 0], [3, 4], [0, 5]];

                            // Check which constraints are active and draw them
                            if (show1) viz.drawFunction(function(x) { return 10 - 2 * x; }, -1, 7, viz.colors.blue, 2);
                            if (show2) viz.drawFunction(function(x) { return (15 - x) / 3; }, -1, 16, viz.colors.teal, 2);
                            if (show3) viz.drawSegment(0, -1, 0, 9, viz.colors.orange, 2);
                            if (show4) viz.drawSegment(-1, 0, 9, 0, viz.colors.green, 2);

                            // Shade feasible region
                            if (show1 && show2 && show3 && show4) {
                                viz.drawPolygon(corners, viz.colors.purple + '30', viz.colors.purple, 2);
                                // Mark corner points
                                corners.forEach(function(pt) {
                                    viz.drawPoint(pt[0], pt[1], viz.colors.orange, '(' + pt[0] + ', ' + pt[1] + ')', 6);
                                });
                            } else {
                                // Shade individual half-planes
                                if (show1) {
                                    viz.drawPolygon([[-1, -1], [5.5, -1], [5.5, 10 - 2 * 5.5], [-1, 12]], viz.colors.blue + '15', null);
                                }
                                if (show2) {
                                    viz.drawPolygon([[-1, -1], [16, -1], [16, (15 - 16) / 3], [-1, (15 + 1) / 3]], viz.colors.teal + '15', null);
                                }
                            }

                            // Legend
                            viz.screenText('2x + y \u2264 10', viz.width - 90, 16, viz.colors.blue, 11);
                            viz.screenText('x + 3y \u2264 15', viz.width - 90, 32, viz.colors.teal, 11);
                            viz.screenText('x \u2265 0', viz.width - 90, 48, viz.colors.orange, 11);
                            viz.screenText('y \u2265 0', viz.width - 90, 64, viz.colors.green, 11);
                            viz.screenText('Click buttons to toggle constraints', viz.width / 2, viz.height - 14, viz.colors.text, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find all corner points of: \\(\\begin{cases} x + y \\le 8 \\\\ 2x + y \\le 12 \\\\ x \\ge 0,\\; y \\ge 0 \\end{cases}\\)',
                    hint: 'Find where each pair of boundary lines intersects, then keep only the points satisfying all four inequalities.',
                    solution: 'Intersections: \\(x + y = 8\\) and \\(2x + y = 12\\) gives \\((4, 4)\\). \\(2x + y = 12\\) and \\(y = 0\\) gives \\((6, 0)\\). \\(x + y = 8\\) and \\(x = 0\\) gives \\((0, 8)\\). Corner points: \\((0, 0)\\), \\((6, 0)\\), \\((4, 4)\\), \\((0, 8)\\).'
                },
                {
                    question: 'Is the feasible region of \\(\\begin{cases} y \\ge x \\\\ y \\le 5 \\\\ x \\ge 0 \\end{cases}\\) bounded or unbounded?',
                    hint: 'Sketch the region. Does it extend infinitely in any direction?',
                    solution: 'The region is the triangle with vertices \\((0, 0)\\), \\((5, 5)\\), and \\((0, 5)\\). It is enclosed on all sides, so it is <strong>bounded</strong>.'
                },
                {
                    question: 'Graph the feasible region for \\(\\begin{cases} x + y \\ge 4 \\\\ x \\le 6 \\\\ y \\le 5 \\end{cases}\\). Is it bounded?',
                    hint: 'Note that there are no \\(x \\ge 0\\) or \\(y \\ge 0\\) constraints, so the region extends into negative values.',
                    solution: 'The region has corners at \\((-1, 5)\\), \\((6, 5)\\), \\((6, -2)\\), and the line \\(x + y = 4\\) on the lower-left boundary. It is <strong>bounded</strong> since all three constraints close it off. Vertices: \\((-1, 5)\\), \\((6, 5)\\), \\((6, -2)\\).'
                }
            ]
        },

        // ========== SECTION 3: Linear Programming ==========
        {
            id: 'ch13-sec03',
            title: 'Linear Programming',
            content: `
<h2>13.3 Linear Programming</h2>

<div class="env-block intuition">
<strong>The big idea.</strong> Linear programming (LP) is one of the most widely used mathematical tools in business, logistics, and engineering. The question is always: given limited resources (constraints), how do we maximize profit or minimize cost (the objective)?
</div>

<div class="env-block definition">
<strong>Definition.</strong> A <em>linear programming problem</em> consists of:
<ul>
  <li>A <strong>linear objective function</strong> to maximize or minimize: \\(z = ax + by\\).</li>
  <li>A set of <strong>linear constraints</strong> (inequalities) defining a feasible region.</li>
</ul>
</div>

<div class="env-block theorem">
<strong>Corner-Point Theorem.</strong> If a linear programming problem has an optimal solution and the feasible region is bounded, then the optimal value of the objective function occurs at one (or more) of the <strong>corner points</strong> (vertices) of the feasible region.
</div>

<h3>Solution Method</h3>
<ol>
  <li>Graph all constraints and identify the feasible region.</li>
  <li>Find all corner points of the feasible region.</li>
  <li>Evaluate the objective function at each corner point.</li>
  <li>The largest value is the maximum; the smallest is the minimum.</li>
</ol>

<div class="env-block example">
<strong>Example 13.3.1.</strong> Maximize \\(z = 3x + 5y\\) subject to:
\\[
\\begin{cases}
x + 2y \\le 14 \\\\
3x + 2y \\le 18 \\\\
x \\ge 0,\\; y \\ge 0
\\end{cases}
\\]
Corner points and objective values:
<table class="data-table" style="margin:12px auto;border-collapse:collapse;text-align:center;">
<tr style="border-bottom:2px solid #30363d;"><th style="padding:4px 12px;">Vertex</th><th style="padding:4px 12px;">\\(z = 3x + 5y\\)</th></tr>
<tr><td>\\((0, 0)\\)</td><td>0</td></tr>
<tr><td>\\((6, 0)\\)</td><td>18</td></tr>
<tr><td>\\((2, 6)\\)</td><td>36</td></tr>
<tr><td>\\((0, 7)\\)</td><td>35</td></tr>
</table>

Maximum: \\(z = 36\\) at \\((2, 6)\\).
</div>

<div class="viz-placeholder" data-viz="ch13-viz03"></div>

<div class="env-block remark">
<strong>Why corners?</strong> Level curves of \\(z = ax + by\\) are parallel lines. As we slide the line in the direction of increasing \\(z\\), the last point of contact with the feasible polygon must be a vertex (or an entire edge, if the objective is parallel to that edge).
</div>
`,
            visualizations: [
                {
                    id: 'ch13-viz03',
                    title: 'Linear Programming: Drag the Objective Line',
                    description: 'Adjust the objective function coefficients to see how the optimal vertex changes. The dashed lines are level curves of the objective.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: 80, originY: 310 });
                        var objA = 3, objB = 5;

                        VizEngine.createSlider(controls, 'Obj coeff x', 0, 10, objA, 0.5, function(v) { objA = v; });
                        VizEngine.createSlider(controls, 'Obj coeff y', 0, 10, objB, 0.5, function(v) { objB = v; });

                        // Feasible region corners: (0,0), (6,0), (2,6), (0,7)
                        var corners = [[0, 0], [6, 0], [2, 6], [0, 7]];

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();

                            // Draw constraints
                            viz.drawFunction(function(x) { return (14 - x) / 2; }, -1, 15, viz.colors.blue + '88', 1.5);
                            viz.drawFunction(function(x) { return (18 - 3 * x) / 2; }, -1, 8, viz.colors.teal + '88', 1.5);

                            // Feasible polygon
                            viz.drawPolygon(corners, viz.colors.purple + '25', viz.colors.purple, 2);

                            // Evaluate objective at each corner
                            var best = -Infinity, bestPt = corners[0];
                            corners.forEach(function(pt) {
                                var val = objA * pt[0] + objB * pt[1];
                                if (val > best) { best = val; bestPt = pt; }
                            });

                            // Draw level curves
                            if (objB > 0.01) {
                                for (var lv = 0; lv <= best + 10; lv += 5) {
                                    var ctx = viz.ctx;
                                    ctx.strokeStyle = viz.colors.yellow + '22'; ctx.lineWidth = 1;
                                    ctx.setLineDash([4, 4]);
                                    var s1 = viz.toScreen(-2, (lv - objA * (-2)) / objB);
                                    var s2 = viz.toScreen(12, (lv - objA * 12) / objB);
                                    ctx.beginPath(); ctx.moveTo(s1[0], s1[1]); ctx.lineTo(s2[0], s2[1]); ctx.stroke();
                                    ctx.setLineDash([]);
                                }
                                // Optimal level curve (solid yellow)
                                var ctx2 = viz.ctx;
                                ctx2.strokeStyle = viz.colors.yellow; ctx2.lineWidth = 2;
                                var os1 = viz.toScreen(-2, (best - objA * (-2)) / objB);
                                var os2 = viz.toScreen(12, (best - objA * 12) / objB);
                                ctx2.beginPath(); ctx2.moveTo(os1[0], os1[1]); ctx2.lineTo(os2[0], os2[1]); ctx2.stroke();
                            }

                            // Mark corners with values
                            corners.forEach(function(pt) {
                                var val = objA * pt[0] + objB * pt[1];
                                var col = (pt[0] === bestPt[0] && pt[1] === bestPt[1]) ? viz.colors.orange : viz.colors.white;
                                var r = (pt[0] === bestPt[0] && pt[1] === bestPt[1]) ? 8 : 5;
                                viz.drawPoint(pt[0], pt[1], col, 'z=' + val.toFixed(1), r);
                            });

                            // Labels
                            viz.screenText('Maximize z = ' + objA.toFixed(1) + 'x + ' + objB.toFixed(1) + 'y', viz.width / 2, 16, viz.colors.white, 14);
                            viz.screenText('Optimal: z = ' + best.toFixed(1) + ' at (' + bestPt[0] + ', ' + bestPt[1] + ')', viz.width / 2, viz.height - 14, viz.colors.orange, 12);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Maximize \\(z = 4x + 3y\\) subject to \\(\\begin{cases} x + y \\le 10 \\\\ 2x + y \\le 16 \\\\ x \\ge 0,\\; y \\ge 0 \\end{cases}\\)',
                    hint: 'Find corner points: \\((0,0)\\), \\((8,0)\\), \\((6,4)\\), \\((0,10)\\). Evaluate \\(z\\) at each.',
                    solution: 'Corner points: \\((0,0)\\to z=0\\); \\((8,0)\\to z=32\\); \\((6,4)\\to z=36\\); \\((0,10)\\to z=30\\). Maximum is \\(z=36\\) at \\((6,4)\\).'
                },
                {
                    question: 'Minimize \\(z = 2x + 5y\\) subject to \\(\\begin{cases} x + y \\ge 4 \\\\ x + 2y \\ge 6 \\\\ x \\ge 0,\\; y \\ge 0 \\end{cases}\\)',
                    hint: 'Corner points of the feasible region: \\((6,0)\\), \\((2,2)\\), \\((0,4)\\). Evaluate \\(z\\) at each.',
                    solution: 'At \\((6,0)\\): \\(z = 12\\). At \\((2,2)\\): \\(z = 14\\). At \\((0,4)\\): \\(z = 20\\). Minimum is \\(z = 12\\) at \\((6, 0)\\).'
                },
                {
                    question: 'A factory produces chairs and tables. Each chair requires 2 hours of labor and 1 unit of wood. Each table requires 3 hours and 2 units. Available: 120 labor hours, 70 units of wood. Profit is \\$25/chair and \\$40/table. How many of each to maximize profit?',
                    hint: 'Let \\(x\\) = chairs, \\(y\\) = tables. Constraints: \\(2x + 3y \\le 120\\), \\(x + 2y \\le 70\\), \\(x,y \\ge 0\\). Maximize \\(z = 25x + 40y\\).',
                    solution: 'Corner points: \\((0,0)\\), \\((60,0)\\), \\((30,20)\\), \\((0,35)\\). Evaluating: \\(z(0,0)=0\\), \\(z(60,0)=1500\\), \\(z(30,20)=1550\\), \\(z(0,35)=1400\\). Maximum profit \\$1{,}550 at 30 chairs and 20 tables.'
                }
            ]
        },

        // ========== SECTION 4: Nonlinear Inequalities ==========
        {
            id: 'ch13-sec04',
            title: 'Nonlinear Inequalities',
            content: `
<h2>13.4 Nonlinear Inequalities</h2>

<div class="env-block intuition">
<strong>Beyond lines.</strong> Not all constraints are linear. Quadratic inequalities produce regions bounded by parabolas, and absolute-value inequalities produce V-shaped boundaries. The graphing strategy is the same: draw the boundary curve, test a point, shade the correct region.
</div>

<h3>Quadratic Inequalities in Two Variables</h3>

<div class="env-block definition">
<strong>Definition.</strong> A <em>quadratic inequality in two variables</em> has the form \\(y \\le ax^2 + bx + c\\), \\(y \\ge ax^2 + bx + c\\), or similar. The boundary is a parabola, and the solution set is the region above or below it.
</div>

<div class="env-block example">
<strong>Example 13.4.1.</strong> Graph \\(y \\le x^2 - 4\\).

The boundary is the parabola \\(y = x^2 - 4\\), drawn as a solid curve. Testing \\((0, 0)\\): \\(0 \\le -4\\) is false, so we shade <em>below</em> the parabola (and away from the origin).
</div>

<div class="viz-placeholder" data-viz="ch13-viz04"></div>

<h3>Absolute Value Inequalities</h3>

<p>Recall that \\(|x| \\le a\\) means \\(-a \\le x \\le a\\). In two dimensions, \\(y \\le |x|\\) gives the region on and below the V-shaped graph of \\(y = |x|\\).</p>

<div class="env-block example">
<strong>Example 13.4.2.</strong> Graph the system \\(\\begin{cases} y \\ge |x| - 2 \\\\ y \\le 3 \\end{cases}\\).

The boundary \\(y = |x| - 2\\) is a V opening upward with vertex at \\((0, -2)\\). We want the region above this V and below \\(y = 3\\). The result is a trapezoidal shape with corners at \\((-5, 3)\\), \\((5, 3)\\), \\((2, 0)\\) is not quite right, let us find the actual intersections: \\(|x| - 2 = 3\\) gives \\(x = \\pm 5\\). So the bounded region has corners \\((-5, 3)\\), \\((5, 3)\\) at the top, and the vertex \\((0, -2)\\) at the bottom.
</div>

<h3>Systems with Mixed Inequalities</h3>
<p>You can combine linear and nonlinear inequalities. The feasible region is still the intersection of all individual solution sets.</p>

<div class="env-block example">
<strong>Example 13.4.3.</strong> Describe the feasible region for:
\\[
\\begin{cases}
y \\ge x^2 \\\\
y \\le 4
\\end{cases}
\\]
The region consists of points above (or on) the parabola \\(y = x^2\\) and at or below the line \\(y = 4\\). The intersection points are where \\(x^2 = 4\\), i.e., \\(x = \\pm 2\\). The feasible region is a "cap" bounded by the parabola below and the horizontal line above, with corners at \\((-2, 4)\\) and \\((2, 4)\\).
</div>

<div class="env-block remark">
<strong>Testing points still works.</strong> For any inequality, no matter how complicated the boundary curve, you can always determine the correct side to shade by testing a convenient point. The origin \\((0,0)\\) is often the easiest choice.
</div>
`,
            visualizations: [
                {
                    id: 'ch13-viz04',
                    title: 'Quadratic Inequality: Shade Above or Below a Parabola',
                    description: 'Adjust the parabola coefficients and choose whether to shade above or below.',
                    setup(body, controls) {
                        var viz = new VizEngine(body, { scale: 30, originX: 240, originY: 220 });
                        var pa = 1, pb = 0, pc = -4;
                        var above = false; // false = shade below (y <= ax^2+bx+c)

                        VizEngine.createSlider(controls, 'a', -3, 3, pa, 0.25, function(v) { pa = v; });
                        VizEngine.createSlider(controls, 'b', -4, 4, pb, 0.5, function(v) { pb = v; });
                        VizEngine.createSlider(controls, 'c', -6, 6, pc, 0.5, function(v) { pc = v; });
                        VizEngine.createButton(controls, 'Toggle Above/Below', function() { above = !above; });

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();

                            var f = function(x) { return pa * x * x + pb * x + pc; };
                            var xMin = -8, xMax = 8, yBound;

                            // Shade region
                            if (above) {
                                yBound = function() { return 10; };
                                viz.shadeBetween(function() { return 10; }, f, xMin, xMax, viz.colors.teal + '25');
                            } else {
                                viz.shadeBetween(f, function() { return -10; }, xMin, xMax, viz.colors.blue + '25');
                            }

                            // Draw parabola
                            viz.drawFunction(f, xMin, xMax, above ? viz.colors.teal : viz.colors.blue, 2.5);

                            // Info
                            var sign = above ? ' \u2265 ' : ' \u2264 ';
                            var eqStr = 'y' + sign + pa.toFixed(1) + 'x\u00B2';
                            if (pb !== 0) eqStr += (pb > 0 ? ' + ' : ' - ') + Math.abs(pb).toFixed(1) + 'x';
                            if (pc !== 0) eqStr += (pc > 0 ? ' + ' : ' - ') + Math.abs(pc).toFixed(1);
                            viz.screenText(eqStr, viz.width / 2, 16, viz.colors.white, 14);
                            viz.screenText(above ? 'Shading ABOVE the parabola' : 'Shading BELOW the parabola', viz.width / 2, viz.height - 14, viz.colors.text, 11);

                            // Mark vertex
                            var vx = -pb / (2 * pa + 0.001);
                            var vy = f(vx);
                            if (Math.abs(pa) > 0.1 && isFinite(vx) && isFinite(vy)) {
                                viz.drawPoint(vx, vy, viz.colors.orange, 'vertex', 5);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Graph \\(y \\gt x^2 - 2x - 3\\). Is \\((0, 0)\\) in the solution set?',
                    hint: 'Test \\((0,0)\\): is \\(0 \\gt 0 - 0 - 3 = -3\\)?',
                    solution: 'Testing \\((0,0)\\): \\(0 \\gt -3\\) is true, so \\((0,0)\\) <strong>is</strong> in the solution set. The parabola \\(y = x^2 - 2x - 3 = (x-1)^2 - 4\\) has vertex \\((1,-4)\\) and opens upward. The solution is the region above the parabola (dashed boundary since strict \\(\\gt\\)).'
                },
                {
                    question: 'Graph the system \\(\\begin{cases} y \\ge x^2 \\\\ y \\le 2x + 3 \\end{cases}\\). Find the intersection points.',
                    hint: 'Set \\(x^2 = 2x + 3\\) to find where the parabola meets the line.',
                    solution: 'Setting \\(x^2 = 2x + 3\\): \\(x^2 - 2x - 3 = 0\\), so \\((x-3)(x+1) = 0\\), giving \\(x = 3\\) or \\(x = -1\\). Intersection points: \\((-1, 1)\\) and \\((3, 9)\\). The feasible region is between the parabola (below) and the line (above), from \\(x = -1\\) to \\(x = 3\\).'
                },
                {
                    question: 'Describe the solution set of \\(|x| + |y| \\le 4\\) in the coordinate plane.',
                    hint: 'Consider what happens in each quadrant. In quadrant I, \\(|x| + |y| = x + y\\).',
                    solution: 'In each quadrant, the boundary is a line segment: \\(x + y = 4\\) (Q I), \\(-x + y = 4\\) (Q II), \\(-x - y = 4\\) (Q III), \\(x - y = 4\\) (Q IV). The solution set is a <strong>square (diamond)</strong> rotated 45 degrees with vertices at \\((4,0)\\), \\((0,4)\\), \\((-4,0)\\), \\((0,-4)\\).'
                }
            ]
        }
    ]
});
