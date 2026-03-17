// === Chapter 15: Complex Numbers ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch15',
    number: 15,
    title: 'Complex Numbers',
    subtitle: 'Beyond the real line: the number system where every polynomial has roots',
    sections: [
        // ============================================================
        // Section 1: Imaginary Unit & Complex Numbers
        // ============================================================
        {
            id: 'imaginary-unit',
            title: 'Imaginary Unit & Complex Numbers',
            content: `
<h2>Imaginary Unit & Complex Numbers</h2>

<p>Consider the equation \\(x^2 = -1\\). No real number solves it, since the square of any real number is non-negative. Mathematicians invented a new number, called \\(i\\), specifically to fill this gap.</p>

<div class="env-block definition">
<div class="env-label">Definition 15.1 — The Imaginary Unit</div>
<p>The <strong>imaginary unit</strong> \\(i\\) is defined by the property</p>
\\[i^2 = -1.\\]
<p>Equivalently, \\(i = \\sqrt{-1}\\). Note that \\(i\\) is not a real number.</p>
</div>

<p>With \\(i\\) in hand, we can take square roots of any negative number: \\(\\sqrt{-9} = \\sqrt{9} \\cdot \\sqrt{-1} = 3i\\).</p>

<div class="env-block definition">
<div class="env-label">Definition 15.2 — Complex Number</div>
<p>A <strong>complex number</strong> is any expression of the form</p>
\\[z = a + bi,\\]
<p>where \\(a\\) and \\(b\\) are real numbers. We call \\(a = \\text{Re}(z)\\) the <strong>real part</strong> and \\(b = \\text{Im}(z)\\) the <strong>imaginary part</strong>. The set of all complex numbers is denoted \\(\\mathbb{C}\\).</p>
</div>

<p>Special cases:</p>
<ul>
<li>If \\(b = 0\\), then \\(z = a\\) is a real number. So \\(\\mathbb{R} \\subset \\mathbb{C}\\).</li>
<li>If \\(a = 0\\) and \\(b \\neq 0\\), then \\(z = bi\\) is called a <strong>pure imaginary</strong> number.</li>
</ul>

<div class="env-block definition">
<div class="env-label">Definition 15.3 — Complex Plane</div>
<p>The <strong>complex plane</strong> (or Argand diagram) represents each complex number \\(z = a + bi\\) as the point \\((a, b)\\) in a two-dimensional plane. The horizontal axis is the <strong>real axis</strong> and the vertical axis is the <strong>imaginary axis</strong>.</p>
</div>

<p>This geometric view is powerful: complex numbers are not just algebra, they are <em>points in the plane</em>.</p>

<div class="env-block example">
<div class="env-label">Example 15.1 — Powers of i</div>
<p>The powers of \\(i\\) cycle with period 4:</p>
\\[i^1 = i, \\quad i^2 = -1, \\quad i^3 = -i, \\quad i^4 = 1, \\quad i^5 = i, \\ldots\\]
<p>In general, \\(i^n\\) depends only on \\(n \\bmod 4\\).</p>
</div>

<div class="viz-placeholder" data-viz="complex-plane-viz"></div>
`,
            visualizations: [
                {
                    id: 'complex-plane-viz',
                    title: 'The Complex Plane',
                    description: 'Drag the point to explore the complex plane. The real and imaginary components are shown as projections onto the axes.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 50, originX: 280, originY: 200
                        });

                        var pt = viz.addDraggable('z', 3, 2, viz.colors.blue, 8);

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var a = pt.x, b = pt.y;

                            // Projections (dashed lines)
                            viz.drawSegment(a, b, a, 0, viz.colors.teal + '88', 1.5, true);
                            viz.drawSegment(a, b, 0, b, viz.colors.orange + '88', 1.5, true);

                            // Real part highlight on axis
                            var sx0 = viz.toScreen(0, 0), sxa = viz.toScreen(a, 0);
                            ctx.fillStyle = viz.colors.teal + '44';
                            ctx.fillRect(Math.min(sxa[0], sx0[0]), sx0[1] - 3, Math.abs(sxa[0] - sx0[0]), 6);

                            // Imaginary part highlight on axis
                            var syb = viz.toScreen(0, b);
                            ctx.fillStyle = viz.colors.orange + '44';
                            ctx.fillRect(sx0[0] - 3, Math.min(syb[1], sx0[1]), 6, Math.abs(syb[1] - sx0[1]));

                            // Draw the point
                            viz.drawDraggables();

                            // Labels
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
                            var label = 'z = ' + a.toFixed(2) + (b >= 0 ? ' + ' : ' \u2212 ') + Math.abs(b).toFixed(2) + 'i';
                            var sp = viz.toScreen(a, b);
                            ctx.fillText(label, sp[0] + 14, sp[1] - 10);

                            // Axis labels
                            ctx.fillStyle = viz.colors.teal; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Re = ' + a.toFixed(2), sxa[0], sx0[1] + 10);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                            ctx.fillText('Im = ' + b.toFixed(2), sx0[0] + 10, syb[1]);

                            // Axis titles
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Real', viz.width - 30, viz.originY + 10);
                            ctx.textBaseline = 'bottom';
                            ctx.save(); ctx.translate(12, viz.originY); ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Imaginary', 0, 0); ctx.restore();
                        }

                        viz.animate(function() { draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Simplify \\(i^{43}\\).',
                    hint: 'Since the powers of \\(i\\) repeat every 4, compute \\(43 \\bmod 4\\).',
                    solution: '\\(43 \\div 4 = 10\\) remainder \\(3\\), so \\(i^{43} = i^3 = -i\\).'
                },
                {
                    question: 'Simplify \\(\\sqrt{-48}\\).',
                    hint: 'Write \\(\\sqrt{-48} = \\sqrt{48} \\cdot \\sqrt{-1}\\), then simplify \\(\\sqrt{48}\\).',
                    solution: '\\(\\sqrt{-48} = \\sqrt{48} \\cdot i = \\sqrt{16 \\cdot 3} \\cdot i = 4\\sqrt{3}\\, i\\).'
                },
                {
                    question: 'Plot \\(z_1 = 2 + 3i\\), \\(z_2 = -1 + i\\), and \\(z_3 = 4 - 2i\\) on the complex plane. For each, state the real and imaginary parts.',
                    hint: 'The real part is the x-coordinate and the imaginary part is the y-coordinate.',
                    solution: '\\(z_1\\): \\(\\text{Re} = 2\\), \\(\\text{Im} = 3\\), plotted at \\((2, 3)\\). \\(z_2\\): \\(\\text{Re} = -1\\), \\(\\text{Im} = 1\\), plotted at \\((-1, 1)\\). \\(z_3\\): \\(\\text{Re} = 4\\), \\(\\text{Im} = -2\\), plotted at \\((4, -2)\\).'
                }
            ]
        },

        // ============================================================
        // Section 2: Arithmetic of Complex Numbers
        // ============================================================
        {
            id: 'complex-arithmetic',
            title: 'Arithmetic of Complex Numbers',
            content: `
<h2>Arithmetic of Complex Numbers</h2>

<p>Complex numbers follow natural arithmetic rules. Addition and subtraction work component-wise (just like vectors), while multiplication uses the rule \\(i^2 = -1\\) to simplify.</p>

<div class="env-block definition">
<div class="env-label">Definition 15.4 — Complex Arithmetic</div>
<p>Let \\(z_1 = a + bi\\) and \\(z_2 = c + di\\). Then:</p>
<ul>
<li><strong>Addition:</strong> \\(z_1 + z_2 = (a + c) + (b + d)i\\)</li>
<li><strong>Subtraction:</strong> \\(z_1 - z_2 = (a - c) + (b - d)i\\)</li>
<li><strong>Multiplication:</strong> \\(z_1 \\cdot z_2 = (ac - bd) + (ad + bc)i\\)</li>
</ul>
</div>

<p>Multiplication follows from expanding \\((a + bi)(c + di)\\) using FOIL and replacing \\(i^2\\) with \\(-1\\).</p>

<div class="env-block definition">
<div class="env-label">Definition 15.5 — Complex Conjugate</div>
<p>The <strong>conjugate</strong> of \\(z = a + bi\\) is \\(\\bar{z} = a - bi\\). Key property:</p>
\\[z \\cdot \\bar{z} = a^2 + b^2,\\]
<p>which is always a non-negative real number.</p>
</div>

<p>The conjugate is essential for division: to compute \\(\\frac{z_1}{z_2}\\), multiply numerator and denominator by \\(\\bar{z}_2\\).</p>

<div class="env-block definition">
<div class="env-label">Definition 15.6 — Division of Complex Numbers</div>
<p>For \\(z_2 \\neq 0\\):</p>
\\[\\frac{z_1}{z_2} = \\frac{z_1 \\cdot \\bar{z}_2}{z_2 \\cdot \\bar{z}_2} = \\frac{(a+bi)(c-di)}{c^2 + d^2}.\\]
</div>

<div class="env-block example">
<div class="env-label">Example 15.2</div>
<p>Compute \\(\\dfrac{3 + 2i}{1 - 4i}\\).</p>
<p>Multiply by the conjugate: \\(\\dfrac{(3+2i)(1+4i)}{(1-4i)(1+4i)} = \\dfrac{3 + 12i + 2i + 8i^2}{1 + 16} = \\dfrac{3 + 14i - 8}{17} = \\dfrac{-5 + 14i}{17} = -\\dfrac{5}{17} + \\dfrac{14}{17}i\\).</p>
</div>

<div class="viz-placeholder" data-viz="complex-add-viz"></div>
`,
            visualizations: [
                {
                    id: 'complex-add-viz',
                    title: 'Complex Addition as Vector Addition',
                    description: 'Drag \\(z_1\\) and \\(z_2\\) to see their sum \\(z_1 + z_2\\) formed by the parallelogram rule, just like adding 2D vectors.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 400,
                            scale: 40, originX: 280, originY: 200
                        });

                        var z1 = viz.addDraggable('z1', 2, 3, viz.colors.blue, 8);
                        var z2 = viz.addDraggable('z2', 3, -1, viz.colors.orange, 8);

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var sx = z1.x + z2.x, sy = z1.y + z2.y;

                            // Parallelogram
                            viz.drawPolygon(
                                [[0, 0], [z1.x, z1.y], [sx, sy], [z2.x, z2.y]],
                                viz.colors.purple + '15', viz.colors.purple + '44', 1
                            );

                            // z1 vector
                            viz.drawVector(0, 0, z1.x, z1.y, viz.colors.blue, 'z\u2081', 2);
                            // z2 vector
                            viz.drawVector(0, 0, z2.x, z2.y, viz.colors.orange, 'z\u2082', 2);

                            // Translated copies (dashed effect via segments)
                            viz.drawSegment(z1.x, z1.y, sx, sy, viz.colors.orange + '77', 1.5, true);
                            viz.drawSegment(z2.x, z2.y, sx, sy, viz.colors.blue + '77', 1.5, true);

                            // Sum vector
                            viz.drawVector(0, 0, sx, sy, viz.colors.green, 'z\u2081+z\u2082', 2.5);

                            // Sum point
                            viz.drawPoint(sx, sy, viz.colors.green, null, 6);

                            // Draggable points
                            viz.drawDraggables();

                            // Info
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.blue; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('z\u2081 = ' + z1.x.toFixed(1) + ' + ' + z1.y.toFixed(1) + 'i', 10, 10);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('z\u2082 = ' + z2.x.toFixed(1) + ' + ' + z2.y.toFixed(1) + 'i', 10, 28);
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText('z\u2081+z\u2082 = ' + sx.toFixed(1) + ' + ' + sy.toFixed(1) + 'i', 10, 46);
                        }

                        viz.animate(function() { draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute \\((3 - 2i)(4 + 5i)\\).',
                    hint: 'Use FOIL: \\((3)(4) + (3)(5i) + (-2i)(4) + (-2i)(5i)\\).',
                    solution: '\\((3-2i)(4+5i) = 12 + 15i - 8i - 10i^2 = 12 + 7i + 10 = 22 + 7i\\).'
                },
                {
                    question: 'Compute \\(\\dfrac{2 + i}{3 - 2i}\\). Write your answer in the form \\(a + bi\\).',
                    hint: 'Multiply numerator and denominator by the conjugate of the denominator, \\(3 + 2i\\).',
                    solution: '\\(\\dfrac{(2+i)(3+2i)}{(3-2i)(3+2i)} = \\dfrac{6 + 4i + 3i + 2i^2}{9 + 4} = \\dfrac{6 + 7i - 2}{13} = \\dfrac{4 + 7i}{13} = \\dfrac{4}{13} + \\dfrac{7}{13}i\\).'
                },
                {
                    question: 'Show that \\(z + \\bar{z} = 2\\,\\text{Re}(z)\\) and \\(z - \\bar{z} = 2i\\,\\text{Im}(z)\\) for any complex number \\(z = a + bi\\).',
                    hint: 'Just write out \\(z\\) and \\(\\bar{z}\\) and add/subtract.',
                    solution: '\\(z + \\bar{z} = (a + bi) + (a - bi) = 2a = 2\\,\\text{Re}(z)\\). \\(z - \\bar{z} = (a + bi) - (a - bi) = 2bi = 2i\\,\\text{Im}(z)\\).'
                }
            ]
        },

        // ============================================================
        // Section 3: Polar Form
        // ============================================================
        {
            id: 'polar-form',
            title: 'Polar Form',
            content: `
<h2>Polar Form</h2>

<p>Instead of specifying a complex number by its real and imaginary parts (rectangular form), we can describe it by its distance from the origin and its angle. This is the <strong>polar form</strong>, and it makes multiplication and powers wonderfully simple.</p>

<div class="env-block definition">
<div class="env-label">Definition 15.7 — Modulus and Argument</div>
<p>For \\(z = a + bi\\):</p>
<ul>
<li>The <strong>modulus</strong> (or absolute value) is \\(|z| = r = \\sqrt{a^2 + b^2}\\).</li>
<li>The <strong>argument</strong> is the angle \\(\\theta = \\arg(z)\\) such that \\(a = r\\cos\\theta\\) and \\(b = r\\sin\\theta\\).</li>
</ul>
</div>

<div class="env-block definition">
<div class="env-label">Definition 15.8 — Polar (Trigonometric) Form</div>
<p>Every complex number \\(z \\neq 0\\) can be written as</p>
\\[z = r(\\cos\\theta + i\\sin\\theta),\\]
<p>where \\(r = |z|\\) and \\(\\theta = \\arg(z)\\). This is the <strong>polar form</strong> of \\(z\\).</p>
</div>

<div class="env-block theorem">
<div class="env-label">Theorem 15.1 — Multiplication in Polar Form</div>
<p>If \\(z_1 = r_1(\\cos\\theta_1 + i\\sin\\theta_1)\\) and \\(z_2 = r_2(\\cos\\theta_2 + i\\sin\\theta_2)\\), then</p>
\\[z_1 \\cdot z_2 = r_1 r_2 \\bigl[\\cos(\\theta_1 + \\theta_2) + i\\sin(\\theta_1 + \\theta_2)\\bigr].\\]
<p>In words: <em>multiply the moduli, add the arguments</em>.</p>
</div>

<div class="env-block theorem">
<div class="env-label">Theorem 15.2 — De Moivre's Theorem</div>
<p>For any integer \\(n\\):</p>
\\[\\bigl[r(\\cos\\theta + i\\sin\\theta)\\bigr]^n = r^n(\\cos n\\theta + i\\sin n\\theta).\\]
</div>

<div class="env-block example">
<div class="env-label">Example 15.3</div>
<p>Express \\(z = 1 + i\\) in polar form.</p>
<p>\\(r = \\sqrt{1^2 + 1^2} = \\sqrt{2}\\). The angle is \\(\\theta = \\arctan(1/1) = \\pi/4\\) (45 degrees).</p>
<p>So \\(z = \\sqrt{2}\\left(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\right)\\).</p>
</div>

<div class="viz-placeholder" data-viz="polar-form-viz"></div>
`,
            visualizations: [
                {
                    id: 'polar-form-viz',
                    title: 'Rectangular and Polar Form Converter',
                    description: 'Adjust \\(r\\) (modulus) and \\(\\theta\\) (argument) to see the complex number in both rectangular and polar form. The angle arc and projections update in real time.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 55, originX: 280, originY: 220
                        });
                        var r = 2, theta = Math.PI / 4;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var a = r * Math.cos(theta), b = r * Math.sin(theta);

                            // Unit circle (faint)
                            viz.drawCircle(0, 0, 1, null, viz.colors.grid + '66', 1);

                            // Angle arc
                            var arcR = 25;
                            ctx.strokeStyle = viz.colors.yellow; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(viz.originX, viz.originY, arcR, 0, -theta, theta > 0);
                            ctx.stroke();
                            // Angle label
                            var labelAngle = -theta / 2;
                            var lx = viz.originX + (arcR + 12) * Math.cos(labelAngle);
                            var ly = viz.originY + (arcR + 12) * Math.sin(labelAngle);
                            ctx.fillStyle = viz.colors.yellow; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText('\u03B8', lx, ly);

                            // Modulus line (from origin to point)
                            viz.drawSegment(0, 0, a, b, viz.colors.purple, 2.5);

                            // Projections
                            viz.drawSegment(a, b, a, 0, viz.colors.teal + '88', 1.5, true);
                            viz.drawSegment(a, b, 0, b, viz.colors.orange + '88', 1.5, true);

                            // Point
                            viz.drawPoint(a, b, viz.colors.blue, null, 7);

                            // r label on the line
                            var midX = a / 2, midY = b / 2;
                            var perpAngle = theta + Math.PI / 2;
                            var offX = 0.25 * Math.cos(perpAngle), offY = 0.25 * Math.sin(perpAngle);
                            viz.drawText('r = ' + r.toFixed(2), midX + offX, midY + offY, viz.colors.purple, 12);

                            // Real and imaginary projections labels
                            viz.drawText(a.toFixed(2), a, -0.4, viz.colors.teal, 11);
                            viz.drawText(b.toFixed(2) + 'i', -0.6, b, viz.colors.orange, 11);

                            // Info box
                            var deg = (theta * 180 / Math.PI).toFixed(1);
                            ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                            ctx.fillText('z = ' + a.toFixed(2) + (b >= 0 ? ' + ' : ' \u2212 ') + Math.abs(b).toFixed(2) + 'i', 10, 10);
                            ctx.fillStyle = viz.colors.purple;
                            ctx.fillText('r = ' + r.toFixed(2) + ',  \u03B8 = ' + deg + '\u00B0', 10, 28);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('Polar: ' + r.toFixed(2) + '(cos ' + deg + '\u00B0 + i sin ' + deg + '\u00B0)', 10, 46);
                        }

                        VizEngine.createSlider(controls, 'r', 0.2, 4, 2, 0.1, function(v) { r = v; draw(); });
                        VizEngine.createSlider(controls, '\u03B8 (deg)', -180, 180, 45, 5, function(v) { theta = v * Math.PI / 180; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Convert \\(z = -3 + 3i\\) to polar form.',
                    hint: 'Find \\(r = \\sqrt{(-3)^2 + 3^2}\\) and \\(\\theta = \\arctan(3 / (-3))\\), noting that \\(z\\) is in the second quadrant.',
                    solution: '\\(r = \\sqrt{9 + 9} = 3\\sqrt{2}\\). Since \\(z\\) is in Q2, \\(\\theta = \\pi - \\arctan(1) = \\pi - \\pi/4 = 3\\pi/4\\) (135 degrees). So \\(z = 3\\sqrt{2}\\left(\\cos\\frac{3\\pi}{4} + i\\sin\\frac{3\\pi}{4}\\right)\\).'
                },
                {
                    question: 'Use De Moivre\'s Theorem to compute \\((1 + i)^8\\).',
                    hint: 'First write \\(1 + i\\) in polar form: \\(r = \\sqrt{2}\\), \\(\\theta = \\pi/4\\). Then apply the theorem.',
                    solution: '\\((1+i)^8 = [\\sqrt{2}(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4})]^8 = (\\sqrt{2})^8(\\cos 2\\pi + i\\sin 2\\pi) = 16(1 + 0i) = 16\\).'
                },
                {
                    question: 'If \\(z_1 = 2(\\cos 30^\\circ + i\\sin 30^\\circ)\\) and \\(z_2 = 3(\\cos 60^\\circ + i\\sin 60^\\circ)\\), find \\(z_1 z_2\\) in both polar and rectangular form.',
                    hint: 'In polar form, multiply moduli and add angles. Then convert to rectangular.',
                    solution: '\\(z_1 z_2 = 6(\\cos 90^\\circ + i\\sin 90^\\circ) = 6(0 + i) = 6i\\).'
                }
            ]
        },

        // ============================================================
        // Section 4: Complex Roots of Polynomials
        // ============================================================
        {
            id: 'complex-roots',
            title: 'Complex Roots of Polynomials',
            content: `
<h2>Complex Roots of Polynomials</h2>

<p>One of the most beautiful results in all of mathematics is that every polynomial equation has a solution, as long as we allow complex numbers. This is the Fundamental Theorem of Algebra.</p>

<div class="env-block theorem">
<div class="env-label">Theorem 15.3 — Fundamental Theorem of Algebra</div>
<p>Every polynomial of degree \\(n \\ge 1\\) with complex coefficients has exactly \\(n\\) roots in \\(\\mathbb{C}\\), counted with multiplicity. That is, if</p>
\\[p(x) = a_n x^n + a_{n-1}x^{n-1} + \\cdots + a_1 x + a_0, \\quad a_n \\neq 0,\\]
<p>then there exist \\(r_1, r_2, \\ldots, r_n \\in \\mathbb{C}\\) (not necessarily distinct) such that</p>
\\[p(x) = a_n(x - r_1)(x - r_2) \\cdots (x - r_n).\\]
</div>

<p>For polynomials with <em>real</em> coefficients, complex roots have a special structure:</p>

<div class="env-block theorem">
<div class="env-label">Theorem 15.4 — Complex Conjugate Root Theorem</div>
<p>If \\(p(x)\\) is a polynomial with <strong>real</strong> coefficients and \\(z = a + bi\\) (with \\(b \\neq 0\\)) is a root, then its conjugate \\(\\bar{z} = a - bi\\) is also a root.</p>
<p>In other words, <em>non-real complex roots of real polynomials come in conjugate pairs</em>.</p>
</div>

<p>This means a real polynomial of odd degree must have at least one real root (since complex roots pair up, there must be an unpaired real one).</p>

<div class="env-block example">
<div class="env-label">Example 15.4</div>
<p>Solve \\(x^2 + 2x + 5 = 0\\).</p>
<p>Using the quadratic formula: \\(x = \\dfrac{-2 \\pm \\sqrt{4 - 20}}{2} = \\dfrac{-2 \\pm \\sqrt{-16}}{2} = \\dfrac{-2 \\pm 4i}{2} = -1 \\pm 2i\\).</p>
<p>The roots are \\(-1 + 2i\\) and \\(-1 - 2i\\), a conjugate pair.</p>
</div>

<div class="env-block example">
<div class="env-label">Example 15.5</div>
<p>Find all roots of \\(x^3 - 1 = 0\\) (the cube roots of unity).</p>
<p>One real root is \\(x = 1\\). Factor: \\(x^3 - 1 = (x - 1)(x^2 + x + 1)\\).</p>
<p>Solve \\(x^2 + x + 1 = 0\\): \\(x = \\dfrac{-1 \\pm \\sqrt{1 - 4}}{2} = \\dfrac{-1 \\pm i\\sqrt{3}}{2}\\).</p>
<p>The three cube roots of unity are \\(1\\), \\(\\dfrac{-1 + i\\sqrt{3}}{2}\\), and \\(\\dfrac{-1 - i\\sqrt{3}}{2}\\), equally spaced around the unit circle at angles \\(0^\\circ\\), \\(120^\\circ\\), and \\(240^\\circ\\).</p>
</div>

<div class="viz-placeholder" data-viz="complex-roots-viz"></div>
`,
            visualizations: [
                {
                    id: 'complex-roots-viz',
                    title: 'Quadratic Roots on the Complex Plane',
                    description: 'Adjust the coefficients of \\(ax^2 + bx + c = 0\\). When the discriminant is negative, the roots are complex conjugates shown as a pair on the complex plane.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, {
                            width: 560, height: 420,
                            scale: 50, originX: 280, originY: 220
                        });
                        var ca = 1, cb = 2, cc = 5;

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var disc = cb * cb - 4 * ca * cc;

                            // Axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('Real', viz.width - 30, viz.originY + 6);
                            ctx.save(); ctx.translate(12, viz.originY); ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Imaginary', 0, 0); ctx.restore();

                            if (disc >= 0) {
                                // Real roots
                                var r1 = (-cb + Math.sqrt(disc)) / (2 * ca);
                                var r2 = (-cb - Math.sqrt(disc)) / (2 * ca);
                                viz.drawPoint(r1, 0, viz.colors.green, null, 7);
                                viz.drawPoint(r2, 0, viz.colors.green, null, 7);

                                ctx.fillStyle = viz.colors.green; ctx.font = '12px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                                var s1 = viz.toScreen(r1, 0), s2 = viz.toScreen(r2, 0);
                                ctx.fillText('r\u2081 = ' + r1.toFixed(2), s1[0], s1[1] - 12);
                                ctx.fillText('r\u2082 = ' + r2.toFixed(2), s2[0], s2[1] - 28);

                                // Info
                                ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                                ctx.fillText(ca + 'x\u00B2 + ' + cb + 'x + ' + cc + ' = 0', 10, 10);
                                ctx.fillStyle = viz.colors.green;
                                ctx.fillText('\u0394 = ' + disc.toFixed(1) + ' \u2265 0 : Two real roots', 10, 28);
                            } else {
                                // Complex roots
                                var realPart = -cb / (2 * ca);
                                var imagPart = Math.sqrt(-disc) / (2 * ca);

                                // Conjugate symmetry line
                                viz.drawSegment(realPart, imagPart, realPart, -imagPart, viz.colors.purple + '66', 1.5, true);

                                // Roots
                                viz.drawPoint(realPart, imagPart, viz.colors.blue, null, 7);
                                viz.drawPoint(realPart, -imagPart, viz.colors.orange, null, 7);

                                // Labels
                                ctx.font = '12px -apple-system,sans-serif';
                                var s1 = viz.toScreen(realPart, imagPart);
                                var s2 = viz.toScreen(realPart, -imagPart);

                                ctx.fillStyle = viz.colors.blue; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
                                var sign1 = imagPart >= 0 ? '+' : '\u2212';
                                ctx.fillText('r\u2081 = ' + realPart.toFixed(2) + ' ' + sign1 + ' ' + Math.abs(imagPart).toFixed(2) + 'i', s1[0] + 12, s1[1] - 4);

                                ctx.fillStyle = viz.colors.orange; ctx.textBaseline = 'top';
                                var sign2 = -imagPart >= 0 ? '+' : '\u2212';
                                ctx.fillText('r\u2082 = ' + realPart.toFixed(2) + ' ' + sign2 + ' ' + Math.abs(imagPart).toFixed(2) + 'i', s2[0] + 12, s2[1] + 4);

                                // Conjugate pair indicator
                                ctx.fillStyle = viz.colors.purple; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                var midY = viz.toScreen(realPart, 0);
                                ctx.fillText('conjugate pair', midY[0] + 60, midY[1]);

                                // Info
                                ctx.fillStyle = viz.colors.white; ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.textBaseline = 'top';
                                ctx.fillText(ca + 'x\u00B2 + ' + cb + 'x + ' + cc + ' = 0', 10, 10);
                                ctx.fillStyle = viz.colors.red;
                                ctx.fillText('\u0394 = ' + disc.toFixed(1) + ' < 0 : Conjugate pair', 10, 28);
                            }
                        }

                        VizEngine.createSlider(controls, 'a', 0.5, 3, 1, 0.5, function(v) { ca = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -6, 6, 2, 0.5, function(v) { cb = v; draw(); });
                        VizEngine.createSlider(controls, 'c', -5, 10, 5, 0.5, function(v) { cc = v; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find all roots of \\(x^2 - 4x + 13 = 0\\).',
                    hint: 'Compute the discriminant \\(\\Delta = b^2 - 4ac\\). If negative, apply the quadratic formula with \\(\\sqrt{\\Delta} = i\\sqrt{|\\Delta|}\\).',
                    solution: '\\(\\Delta = 16 - 52 = -36\\). \\(x = \\dfrac{4 \\pm \\sqrt{-36}}{2} = \\dfrac{4 \\pm 6i}{2} = 2 \\pm 3i\\). The roots are \\(2 + 3i\\) and \\(2 - 3i\\).'
                },
                {
                    question: 'A polynomial with real coefficients has roots \\(1\\), \\(3 + i\\), and \\(3 - i\\). Find the polynomial (with leading coefficient 1).',
                    hint: 'The polynomial is \\((x - 1)(x - (3+i))(x - (3-i))\\). Expand the conjugate-pair factor first.',
                    solution: '\\((x-(3+i))(x-(3-i)) = (x-3)^2 - (i)^2 = x^2 - 6x + 9 + 1 = x^2 - 6x + 10\\). Then \\(p(x) = (x-1)(x^2 - 6x + 10) = x^3 - 7x^2 + 16x - 10\\).'
                },
                {
                    question: 'Explain why a polynomial of degree 5 with real coefficients must have at least one real root.',
                    hint: 'How do complex roots of real polynomials appear? What does this imply about the count of non-real roots?',
                    solution: 'By the Conjugate Root Theorem, non-real complex roots come in conjugate pairs. A degree-5 polynomial has 5 roots (counted with multiplicity). Since 5 is odd, the roots cannot all be paired as conjugates. At least one root must be unpaired, meaning it equals its own conjugate, so it must be real.'
                }
            ]
        }
    ]
});
