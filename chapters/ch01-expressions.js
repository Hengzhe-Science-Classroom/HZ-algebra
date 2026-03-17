window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch01',
    number: 1,
    title: 'Expressions & Simplification',
    subtitle: 'Terms, exponents, polynomials, and factoring: the language of algebra',
    sections: [
        // ============================================================
        // SECTION 1: Algebraic Expressions
        // ============================================================
        {
            id: 'ch01-sec01',
            title: 'Algebraic Expressions',
            content: `<h2>Algebraic Expressions</h2>

                <div class="env-block intuition">
                    <div class="env-title">From Numbers to Expressions</div>
                    <div class="env-body"><p>In arithmetic, you work with specific numbers: \\(3 + 5 = 8\\). In algebra, you work with <strong>expressions</strong> that contain <em>variables</em>, symbols standing for unknown or changing quantities. Learning to read, write, and simplify expressions is like learning the grammar of algebra; everything else builds on it.</p></div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition (Algebraic Expression)</div>
                    <div class="env-body"><p>An <strong>algebraic expression</strong> is a combination of numbers, variables, and operations (addition, subtraction, multiplication, division, exponentiation). Examples: \\(3x + 7\\), \\(2a^2 - 5ab + b\\), \\(\\frac{x+1}{x-2}\\).</p></div>
                </div>

                <h3>Anatomy of an Expression</h3>
                <p>Every expression is built from <strong>terms</strong>, which are separated by \\(+\\) or \\(-\\) signs:</p>
                <ul>
                    <li>In \\(4x^2 - 3x + 7\\), there are three terms: \\(4x^2\\), \\(-3x\\), and \\(7\\)</li>
                    <li>Each term has a <strong>coefficient</strong> (the numerical part) and a <strong>variable part</strong></li>
                    <li>The coefficient of \\(4x^2\\) is 4; the coefficient of \\(-3x\\) is \\(-3\\)</li>
                    <li>A term with no variable (like \\(7\\)) is called a <strong>constant term</strong></li>
                </ul>

                <div class="env-block definition">
                    <div class="env-title">Definition (Like Terms)</div>
                    <div class="env-body"><p><strong>Like terms</strong> are terms with exactly the same variable part (same variables raised to the same powers). We can add or subtract like terms by combining their coefficients.</p>
                    <p>Examples: \\(3x^2\\) and \\(-5x^2\\) are like terms. But \\(3x^2\\) and \\(3x\\) are <em>not</em> like terms (different powers).</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>Simplify \\(5x^2 + 3x - 2x^2 + 7 - x + 4\\). Group: \\((5x^2 - 2x^2) + (3x - x) + (7 + 4) = 3x^2 + 2x + 11\\).</p></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-like-terms"></div>`,

            visualizations: [
                {
                    id: 'viz-like-terms',
                    title: 'Like Terms Combiner',
                    description: 'See how like terms are grouped by color and combined. Use the buttons to generate new expressions.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0, height: 340 });

                        var termSets = [
                            { terms: [{ c: 5, v: 'x^2' }, { c: 3, v: 'x' }, { c: -2, v: 'x^2' }, { c: 7, v: '' }, { c: -1, v: 'x' }, { c: 4, v: '' }] },
                            { terms: [{ c: 2, v: 'a' }, { c: -3, v: 'b' }, { c: 4, v: 'a' }, { c: 1, v: 'b' }, { c: -5, v: '' }] },
                            { terms: [{ c: 3, v: 'y^2' }, { c: -1, v: 'y' }, { c: 2, v: 'y^2' }, { c: 6, v: 'y' }, { c: -4, v: 'y^2' }, { c: 1, v: '' }] }
                        ];
                        var currentSet = 0;

                        VizEngine.createButton(controls, 'Next Expression', function() {
                            currentSet = (currentSet + 1) % termSets.length;
                            draw();
                        });

                        function termStr(t) {
                            var s = '';
                            if (t.v === '') return (t.c >= 0 ? '+' + t.c : '' + t.c);
                            if (t.c === 1) s = '+';
                            else if (t.c === -1) s = '-';
                            else s = (t.c >= 0 ? '+' : '') + t.c;
                            return s + t.v;
                        }

                        function getGroupColor(varPart) {
                            var map = { 'x^2': viz.colors.blue, 'x': viz.colors.teal, '': viz.colors.orange,
                                        'a': viz.colors.blue, 'b': viz.colors.teal,
                                        'y^2': viz.colors.blue, 'y': viz.colors.teal };
                            return map[varPart] || viz.colors.purple;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var terms = termSets[currentSet].terms;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText('Original Expression', viz.width / 2, 22);

                            // Draw original expression with colored terms
                            var exprY = 55;
                            ctx.font = 'bold 18px -apple-system,monospace';
                            var totalW = 0;
                            var pieces = [];
                            for (var i = 0; i < terms.length; i++) {
                                var ts = termStr(terms[i]);
                                if (i === 0 && ts.charAt(0) === '+') ts = ts.substring(1);
                                var w = ctx.measureText(ts + ' ').width;
                                pieces.push({ text: ts + ' ', width: w, color: getGroupColor(terms[i].v) });
                                totalW += w;
                            }
                            var startX = (viz.width - totalW) / 2;
                            for (var p = 0; p < pieces.length; p++) {
                                ctx.fillStyle = pieces[p].color;
                                ctx.textAlign = 'left';
                                ctx.fillText(pieces[p].text, startX, exprY);
                                startX += pieces[p].width;
                            }

                            // Group like terms
                            var groups = {};
                            var groupOrder = [];
                            for (var j = 0; j < terms.length; j++) {
                                var v = terms[j].v;
                                if (!groups[v]) { groups[v] = []; groupOrder.push(v); }
                                groups[v].push(terms[j]);
                            }

                            // Arrow down
                            ctx.strokeStyle = viz.colors.text; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(viz.width/2, exprY+20); ctx.lineTo(viz.width/2, exprY+45); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.width/2-5, exprY+40); ctx.lineTo(viz.width/2, exprY+45); ctx.lineTo(viz.width/2+5, exprY+40); ctx.stroke();
                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('Group like terms', viz.width / 2, exprY + 36);

                            // Draw groups
                            var groupY = exprY + 70;
                            var groupW = Math.min(180, (viz.width - 40) / groupOrder.length - 10);
                            var gStartX = (viz.width - (groupOrder.length * (groupW + 10) - 10)) / 2;

                            for (var gi = 0; gi < groupOrder.length; gi++) {
                                var gv = groupOrder[gi];
                                var gTerms = groups[gv];
                                var gColor = getGroupColor(gv);
                                var gx = gStartX + gi * (groupW + 10);

                                // Group box
                                ctx.fillStyle = gColor + '1a';
                                ctx.strokeStyle = gColor + '66';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                ctx.roundRect(gx, groupY, groupW, 80, 8);
                                ctx.fill(); ctx.stroke();

                                // Group label
                                ctx.fillStyle = gColor;
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(gv === '' ? 'constants' : gv + ' terms', gx + groupW / 2, groupY + 18);

                                // Individual terms
                                ctx.font = '15px -apple-system,monospace';
                                var termsLine = '';
                                for (var ti = 0; ti < gTerms.length; ti++) {
                                    var ts2 = termStr(gTerms[ti]);
                                    if (ti === 0 && ts2.charAt(0) === '+') ts2 = ts2.substring(1);
                                    termsLine += (ti > 0 ? ' ' : '') + ts2;
                                }
                                ctx.fillText(termsLine, gx + groupW / 2, groupY + 45);

                                // Combined result
                                var sum = 0;
                                for (var si = 0; si < gTerms.length; si++) sum += gTerms[si].c;
                                var resultStr = '';
                                if (gv === '') resultStr = '' + sum;
                                else if (sum === 1) resultStr = gv;
                                else if (sum === -1) resultStr = '-' + gv;
                                else resultStr = sum + gv;

                                ctx.font = 'bold 16px -apple-system,monospace';
                                ctx.fillText('= ' + resultStr, gx + groupW / 2, groupY + 68);
                            }

                            // Final arrow
                            var finalArrowY = groupY + 90;
                            ctx.strokeStyle = viz.colors.text; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(viz.width/2, finalArrowY); ctx.lineTo(viz.width/2, finalArrowY+25); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.width/2-5, finalArrowY+20); ctx.lineTo(viz.width/2, finalArrowY+25); ctx.lineTo(viz.width/2+5, finalArrowY+20); ctx.stroke();
                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            ctx.fillText('Combine', viz.width / 2, finalArrowY + 13);
                            var resultY = finalArrowY + 45;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.fillText('Simplified', viz.width / 2, resultY);

                            var finalParts = [];
                            for (var fi = 0; fi < groupOrder.length; fi++) {
                                var fv = groupOrder[fi];
                                var fSum = 0;
                                for (var fj = 0; fj < groups[fv].length; fj++) fSum += groups[fv][fj].c;
                                if (fSum === 0) continue;
                                finalParts.push({ c: fSum, v: fv });
                            }

                            var finalStr = '';
                            for (var fk = 0; fk < finalParts.length; fk++) {
                                var fp = finalParts[fk];
                                var fts = '';
                                if (fp.v === '') fts = (fp.c >= 0 && fk > 0 ? '+' : '') + fp.c;
                                else if (fp.c === 1) fts = (fk > 0 ? '+' : '') + fp.v;
                                else if (fp.c === -1) fts = '-' + fp.v;
                                else fts = (fp.c >= 0 && fk > 0 ? '+' : '') + fp.c + fp.v;
                                finalStr += fts + ' ';
                            }

                            ctx.font = 'bold 20px -apple-system,monospace';
                            ctx.fillStyle = viz.colors.green;
                            ctx.fillText(finalStr.trim(), viz.width / 2, resultY + 25);
                        }

                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Identify the terms, coefficients, and constant term in \\(7x^3 - 2x + 9\\).',
                    hint: 'Break the expression at the \\(+\\) and \\(-\\) signs.',
                    solution: 'Terms: \\(7x^3\\), \\(-2x\\), \\(9\\). Coefficients: 7 (of \\(x^3\\)), \\(-2\\) (of \\(x\\)). Constant term: 9.'
                },
                {
                    question: 'Simplify \\(4a + 3b - 2a + 5b - 7\\).',
                    hint: 'Group the \\(a\\) terms, the \\(b\\) terms, and the constants.',
                    solution: '\\((4a - 2a) + (3b + 5b) + (-7) = 2a + 8b - 7\\).'
                },
                {
                    question: 'Are \\(6xy\\) and \\(3yx\\) like terms? What about \\(6xy\\) and \\(6x^2y\\)?',
                    hint: 'Like terms must have the exact same variables with the exact same exponents.',
                    solution: '\\(6xy\\) and \\(3yx\\) are like terms, because \\(xy = yx\\) (commutative property), so they share the same variable part. \\(6xy\\) and \\(6x^2y\\) are NOT like terms, because the power of \\(x\\) differs (1 vs. 2).'
                }
            ]
        },

        // ============================================================
        // SECTION 2: Laws of Exponents
        // ============================================================
        {
            id: 'ch01-sec02',
            title: 'Laws of Exponents',
            content: `<h2>Laws of Exponents</h2>

                <div class="env-block intuition">
                    <div class="env-title">What Are Exponents?</div>
                    <div class="env-body"><p>Exponents are shorthand for repeated multiplication: \\(x^4 = x \\cdot x \\cdot x \\cdot x\\). But exponents also follow elegant rules that let us simplify complicated expressions without expanding everything out. Mastering these rules is essential for working with polynomials, scientific notation, and later, exponential functions.</p></div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">The Exponent Laws</div>
                    <div class="env-body">
                    <p>For real numbers \\(a, b\\) and integers \\(m, n\\):</p>
                    <ol>
                        <li><strong>Product Rule:</strong> \\(a^m \\cdot a^n = a^{m+n}\\)</li>
                        <li><strong>Quotient Rule:</strong> \\(\\dfrac{a^m}{a^n} = a^{m-n}\\) (where \\(a \\neq 0\\))</li>
                        <li><strong>Power Rule:</strong> \\((a^m)^n = a^{mn}\\)</li>
                        <li><strong>Product to Power:</strong> \\((ab)^n = a^n b^n\\)</li>
                        <li><strong>Quotient to Power:</strong> \\(\\left(\\dfrac{a}{b}\\right)^n = \\dfrac{a^n}{b^n}\\) (where \\(b \\neq 0\\))</li>
                    </ol>
                    </div>
                </div>

                <h3>Zero and Negative Exponents</h3>
                <p>The quotient rule forces two important definitions:</p>
                <ul>
                    <li><strong>Zero exponent:</strong> \\(a^0 = \\dfrac{a^n}{a^n} = 1\\) for any \\(a \\neq 0\\)</li>
                    <li><strong>Negative exponent:</strong> \\(a^{-n} = \\dfrac{1}{a^n}\\) for any \\(a \\neq 0\\)</li>
                </ul>

                <div class="env-block warning">
                    <div class="env-title">Common Mistake</div>
                    <div class="env-body"><p>A negative exponent does <em>not</em> make the result negative! \\(2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}\\), which is positive. The negative sign means "reciprocal," not "negative number."</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>Simplify \\(\\dfrac{x^5 \\cdot x^{-2}}{x^2}\\).</p>
                    <p>Numerator: \\(x^5 \\cdot x^{-2} = x^{5+(-2)} = x^3\\). Then: \\(\\dfrac{x^3}{x^2} = x^{3-2} = x\\).</p></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-exponent-rules"></div>`,

            visualizations: [
                {
                    id: 'viz-exponent-rules',
                    title: 'Exponent Rule Visualizer',
                    description: 'Adjust base and exponents to see the expanded form of each exponent law.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0, height: 340 });
                        var base = 2, m = 3, n = 2;
                        var ruleIdx = 0;
                        var ruleNames = ['Product Rule', 'Quotient Rule', 'Power Rule', 'Zero Exponent', 'Negative Exponent'];

                        VizEngine.createSlider(controls, 'base', 2, 5, base, 1, function(v) { base = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'm', 1, 5, m, 1, function(v) { m = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'n', 1, 4, n, 1, function(v) { n = Math.round(v); draw(); });
                        VizEngine.createButton(controls, 'Next Rule', function() { ruleIdx = (ruleIdx + 1) % ruleNames.length; draw(); });

                        function repeat(s, count) { var r = ''; for (var i = 0; i < count; i++) { r += (i > 0 ? ' * ' : '') + s; } return r; }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Rule title
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText(ruleNames[ruleIdx], viz.width / 2, 25);

                            var cy = viz.height / 2 - 10;
                            var a = base;

                            var hw = viz.width / 2;
                            if (ruleIdx === 0) {
                                ctx.fillStyle = viz.colors.white; ctx.font = 'bold 18px -apple-system,monospace';
                                ctx.fillText(a+'^'+m+'  *  '+a+'^'+n+'  =  '+a+'^'+(m+n), hw, cy-40);
                                ctx.font = '14px -apple-system,monospace';
                                ctx.fillStyle = viz.colors.blue; ctx.fillText('('+repeat(''+a,m)+')', hw-80, cy);
                                ctx.fillStyle = viz.colors.white; ctx.fillText('*', hw, cy);
                                ctx.fillStyle = viz.colors.teal; ctx.fillText('('+repeat(''+a,n)+')', hw+80, cy);
                                ctx.fillStyle = viz.colors.green; ctx.fillText(repeat(''+a,m+n), hw, cy+40);
                                ctx.fillStyle = viz.colors.orange; ctx.font = 'bold 16px -apple-system,monospace';
                                ctx.fillText('= '+Math.pow(a,m+n), hw, cy+70);
                                ctx.fillStyle = viz.colors.text; ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText(m+' factors + '+n+' factors = '+(m+n)+' factors', hw, cy+95);
                            } else if (ruleIdx === 1) {
                                var mq = Math.max(m, n+1);
                                ctx.fillStyle = viz.colors.white; ctx.font = 'bold 18px -apple-system,monospace';
                                ctx.fillText(a+'^'+mq+'  /  '+a+'^'+n+'  =  '+a+'^'+(mq-n), hw, cy-45);
                                ctx.font = '14px -apple-system,monospace';
                                var topStr = repeat(''+a,mq), botStr = repeat(''+a,n);
                                var fracW = Math.max(ctx.measureText(topStr).width, ctx.measureText(botStr).width)+20;
                                ctx.fillStyle = viz.colors.blue; ctx.fillText(topStr, hw, cy-10);
                                ctx.strokeStyle = viz.colors.white; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(hw-fracW/2, cy+5); ctx.lineTo(hw+fracW/2, cy+5); ctx.stroke();
                                ctx.fillStyle = viz.colors.teal; ctx.fillText(botStr, hw, cy+25);
                                ctx.fillStyle = viz.colors.text; ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText('Cancel '+n+' pairs, leaving '+(mq-n)+' on top', hw, cy+60);
                                ctx.fillStyle = viz.colors.green; ctx.font = '14px -apple-system,monospace';
                                ctx.fillText(repeat(''+a,mq-n)+' = '+Math.pow(a,mq-n), hw, cy+85);
                            } else if (ruleIdx === 2) {
                                ctx.fillStyle = viz.colors.white; ctx.font = 'bold 18px -apple-system,monospace';
                                ctx.fillText('('+a+'^'+m+')^'+n+'  =  '+a+'^'+(m*n), hw, cy-45);
                                ctx.font = '14px -apple-system,monospace';
                                var copies = []; for (var ci=0;ci<n;ci++) copies.push(a+'^'+m);
                                ctx.fillStyle = viz.colors.blue; ctx.fillText(copies.join('  *  '), hw, cy-5);
                                ctx.fillStyle = viz.colors.text; ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText(n+' copies of '+a+'^'+m+', each with '+m+' factors', hw, cy+25);
                                ctx.fillStyle = viz.colors.teal; ctx.font = '14px -apple-system,monospace';
                                ctx.fillText('Total: '+m+' * '+n+' = '+(m*n)+' factors of '+a, hw, cy+55);
                                ctx.fillStyle = viz.colors.green; ctx.font = 'bold 16px -apple-system,monospace';
                                ctx.fillText('= '+Math.pow(a,m*n), hw, cy+85);
                            } else if (ruleIdx === 3) {
                                ctx.fillStyle = viz.colors.white; ctx.font = 'bold 18px -apple-system,monospace';
                                ctx.fillText(a+'^0  =  1', hw, cy-50);
                                ctx.font = '14px -apple-system,sans-serif'; ctx.fillStyle = viz.colors.text;
                                ctx.fillText('Why? Use the quotient rule:', hw, cy-15);
                                ctx.font = '16px -apple-system,monospace'; ctx.fillStyle = viz.colors.blue;
                                ctx.fillText(a+'^'+m+' / '+a+'^'+m+'  =  '+a+'^('+m+'-'+m+')  =  '+a+'^0', hw, cy+15);
                                ctx.fillStyle = viz.colors.teal; ctx.font = '14px -apple-system,sans-serif';
                                ctx.fillText('But anything divided by itself is 1:', hw, cy+45);
                                ctx.fillStyle = viz.colors.green; ctx.font = 'bold 16px -apple-system,monospace';
                                ctx.fillText(Math.pow(a,m)+' / '+Math.pow(a,m)+'  =  1', hw, cy+75);
                            } else {
                                ctx.fillStyle = viz.colors.white; ctx.font = 'bold 18px -apple-system,monospace';
                                ctx.fillText(a+'^(-'+n+')  =  1/'+a+'^'+n+'  =  1/'+Math.pow(a,n), hw, cy-50);
                                ctx.font = '14px -apple-system,sans-serif'; ctx.fillStyle = viz.colors.text;
                                ctx.fillText('Why? Use the quotient rule:', hw, cy-15);
                                ctx.font = '16px -apple-system,monospace'; ctx.fillStyle = viz.colors.blue;
                                ctx.fillText(a+'^0 / '+a+'^'+n+'  =  '+a+'^(0-'+n+')  =  '+a+'^(-'+n+')', hw, cy+15);
                                ctx.fillStyle = viz.colors.teal; ctx.font = '14px -apple-system,sans-serif';
                                ctx.fillText('And '+a+'^0 = 1, so:', hw, cy+45);
                                ctx.fillStyle = viz.colors.green; ctx.font = 'bold 16px -apple-system,monospace';
                                ctx.fillText('1 / '+Math.pow(a,n)+'  =  '+(1/Math.pow(a,n)).toFixed(4), hw, cy+75);
                            }
                        }

                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Simplify each expression: (a) \\(x^3 \\cdot x^5\\), (b) \\(\\dfrac{y^7}{y^4}\\), (c) \\((z^2)^3\\).',
                    hint: 'Apply the product rule, quotient rule, and power rule respectively.',
                    solution: '(a) \\(x^3 \\cdot x^5 = x^{3+5} = x^8\\). (b) \\(\\dfrac{y^7}{y^4} = y^{7-4} = y^3\\). (c) \\((z^2)^3 = z^{2 \\cdot 3} = z^6\\).'
                },
                {
                    question: 'Evaluate: (a) \\(5^0\\), (b) \\(3^{-2}\\), (c) \\(\\left(\\dfrac{2}{3}\\right)^{-1}\\).',
                    hint: 'Remember: \\(a^0 = 1\\) and \\(a^{-n} = \\frac{1}{a^n}\\). For (c), the reciprocal of a fraction flips numerator and denominator.',
                    solution: '(a) \\(5^0 = 1\\). (b) \\(3^{-2} = \\frac{1}{3^2} = \\frac{1}{9}\\). (c) \\(\\left(\\frac{2}{3}\\right)^{-1} = \\frac{3}{2}\\).'
                },
                {
                    question: 'Simplify \\(\\dfrac{(2x^3)^2}{4x^2}\\) completely.',
                    hint: 'First expand the numerator using the product-to-power and power rules.',
                    solution: 'Numerator: \\((2x^3)^2 = 2^2 \\cdot (x^3)^2 = 4x^6\\). Then: \\(\\dfrac{4x^6}{4x^2} = x^{6-2} = x^4\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 3: Polynomial Operations
        // ============================================================
        {
            id: 'ch01-sec03',
            title: 'Polynomial Operations',
            content: `<h2>Polynomial Operations</h2>

                <div class="env-block intuition">
                    <div class="env-title">Building with Polynomials</div>
                    <div class="env-body"><p>Now that you can identify terms and use exponent rules, it is time to learn how to <strong>add</strong>, <strong>subtract</strong>, and <strong>multiply</strong> polynomials. These operations are the daily bread-and-butter of algebra. Polynomial multiplication, in particular, connects to the area model you saw in Chapter 0.</p></div>
                </div>

                <h3>Addition and Subtraction</h3>
                <p>To add or subtract polynomials, simply <strong>combine like terms</strong>:</p>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>\\((3x^2 + 5x - 2) + (x^2 - 3x + 7) = 4x^2 + 2x + 5\\)</p>
                    <p>\\((3x^2 + 5x - 2) - (x^2 - 3x + 7) = 3x^2 + 5x - 2 - x^2 + 3x - 7 = 2x^2 + 8x - 9\\)</p></div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Watch the Signs!</div>
                    <div class="env-body"><p>When subtracting, distribute the negative sign to <em>every</em> term in the second polynomial: \\(-(x^2 - 3x + 7) = -x^2 + 3x - 7\\).</p></div>
                </div>

                <h3>Multiplication: The Distributive Property at Work</h3>
                <p>To multiply two polynomials, multiply <strong>each term</strong> in the first by <strong>each term</strong> in the second, then combine like terms. For two binomials, the mnemonic <strong>FOIL</strong> helps:</p>
                \\[(a + b)(c + d) = \\underbrace{ac}_{\\text{First}} + \\underbrace{ad}_{\\text{Outer}} + \\underbrace{bc}_{\\text{Inner}} + \\underbrace{bd}_{\\text{Last}}\\]

                <div class="env-block example">
                    <div class="env-title">Example (FOIL)</div>
                    <div class="env-body"><p>\\((2x + 3)(x - 5)\\): F: \\(2x^2\\), O: \\(-10x\\), I: \\(3x\\), L: \\(-15\\). Sum: \\(2x^2 - 7x - 15\\).</p></div>
                </div>

                <h3>Special Products</h3>
                <ul>
                    <li>\\((a + b)^2 = a^2 + 2ab + b^2\\)</li>
                    <li>\\((a - b)^2 = a^2 - 2ab + b^2\\)</li>
                    <li>\\((a + b)(a - b) = a^2 - b^2\\)</li>
                </ul>

                <div class="viz-placeholder" data-viz="viz-foil-area"></div>`,

            visualizations: [
                {
                    id: 'viz-foil-area',
                    title: 'Area Model for (a + b)(c + d)',
                    description: 'Adjust a, b, c, d to see how polynomial multiplication works as a rectangle split into four parts.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0, height: 360 });
                        var aV = 3, bV = 2, cV = 4, dV = 1;

                        VizEngine.createSlider(controls, 'a', 1, 5, aV, 1, function(v) { aV = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'b', 1, 5, bV, 1, function(v) { bV = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'c', 1, 5, cV, 1, function(v) { cV = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'd', 1, 5, dV, 1, function(v) { dV = Math.round(v); draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var pad = 70;
                            var maxH = aV + bV, maxW = cV + dV;
                            var unitPx = Math.min((viz.width - pad * 2) / maxW, (viz.height - pad * 2 - 50) / maxH);
                            unitPx = Math.min(unitPx, 40);

                            var x0 = pad;
                            var y0 = pad;
                            var wC = cV * unitPx, wD = dV * unitPx;
                            var hA = aV * unitPx, hB = bV * unitPx;

                            var colors = [
                                { fill: viz.colors.blue + '44', stroke: viz.colors.blue, label: 'ac' },
                                { fill: viz.colors.teal + '44', stroke: viz.colors.teal, label: 'ad' },
                                { fill: viz.colors.orange + '44', stroke: viz.colors.orange, label: 'bc' },
                                { fill: viz.colors.purple + '44', stroke: viz.colors.purple, label: 'bd' }
                            ];

                            // Four rectangles
                            var rects = [
                                { x: x0, y: y0, w: wC, h: hA, val: aV * cV, c: colors[0], lbl: 'F' },
                                { x: x0 + wC, y: y0, w: wD, h: hA, val: aV * dV, c: colors[1], lbl: 'O' },
                                { x: x0, y: y0 + hA, w: wC, h: hB, val: bV * cV, c: colors[2], lbl: 'I' },
                                { x: x0 + wC, y: y0 + hA, w: wD, h: hB, val: bV * dV, c: colors[3], lbl: 'L' }
                            ];

                            for (var i = 0; i < rects.length; i++) {
                                var r = rects[i];
                                ctx.fillStyle = r.c.fill;
                                ctx.fillRect(r.x, r.y, r.w, r.h);
                                ctx.strokeStyle = r.c.stroke;
                                ctx.lineWidth = 2;
                                ctx.strokeRect(r.x, r.y, r.w, r.h);

                                // Label inside
                                ctx.fillStyle = r.c.stroke;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText(r.c.label + ' = ' + r.val, r.x + r.w / 2, r.y + r.h / 2 - 8);
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.fillStyle = viz.colors.text;
                                ctx.fillText('(' + r.lbl + ')', r.x + r.w / 2, r.y + r.h / 2 + 10);
                            }

                            // Dimension labels on top
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
                            ctx.fillText('c = ' + cV, x0 + wC / 2, y0 - 8);
                            ctx.fillText('d = ' + dV, x0 + wC + wD / 2, y0 - 8);

                            // Bracket for c + d
                            ctx.strokeStyle = viz.colors.white; ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(x0, y0 - 25); ctx.lineTo(x0, y0 - 30);
                            ctx.lineTo(x0 + wC + wD, y0 - 30); ctx.lineTo(x0 + wC + wD, y0 - 25);
                            ctx.stroke();
                            ctx.fillText('c + d = ' + (cV + dV), x0 + (wC + wD) / 2, y0 - 33);

                            // Dimension labels on left
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText('a = ' + aV, x0 - 8, y0 + hA / 2);
                            ctx.fillText('b = ' + bV, x0 - 8, y0 + hA + hB / 2);

                            // Bracket for a + b
                            ctx.strokeStyle = viz.colors.white;
                            ctx.beginPath();
                            ctx.moveTo(x0 - 30, y0); ctx.lineTo(x0 - 35, y0);
                            ctx.lineTo(x0 - 35, y0 + hA + hB); ctx.lineTo(x0 - 30, y0 + hA + hB);
                            ctx.stroke();
                            ctx.save();
                            ctx.translate(x0 - 45, y0 + (hA + hB) / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.textAlign = 'center';
                            ctx.fillText('a + b = ' + (aV + bV), 0, 0);
                            ctx.restore();

                            // Equation at bottom
                            var eqY = y0 + hA + hB + 35;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';

                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('(a + b)(c + d)  =  ', viz.width / 2 - 140, eqY);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText('ac', viz.width / 2 - 42, eqY);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('+', viz.width / 2 - 22, eqY);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('ad', viz.width / 2 - 2, eqY);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('+', viz.width / 2 + 18, eqY);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('bc', viz.width / 2 + 38, eqY);
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillText('+', viz.width / 2 + 58, eqY);
                            ctx.fillStyle = viz.colors.purple;
                            ctx.fillText('bd', viz.width / 2 + 78, eqY);

                            // Numerical result
                            var total = (aV + bV) * (cV + dV);
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.fillText('(' + aV + ' + ' + bV + ')(' + cV + ' + ' + dV + ') = ' +
                                (aV*cV) + ' + ' + (aV*dV) + ' + ' + (bV*cV) + ' + ' + (bV*dV) + ' = ' + total,
                                viz.width / 2, eqY + 25);
                        }

                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Compute \\((x^2 + 3x - 1) + (2x^2 - x + 4)\\).',
                    hint: 'Combine like terms: \\(x^2\\) terms, \\(x\\) terms, and constants.',
                    solution: '\\((1 + 2)x^2 + (3 - 1)x + (-1 + 4) = 3x^2 + 2x + 3\\).'
                },
                {
                    question: 'Use FOIL to expand \\((3x - 2)(x + 4)\\).',
                    hint: 'F: first times first. O: first times last. I: last times first. L: last times last.',
                    solution: 'F: \\(3x \\cdot x = 3x^2\\). O: \\(3x \\cdot 4 = 12x\\). I: \\(-2 \\cdot x = -2x\\). L: \\(-2 \\cdot 4 = -8\\). Sum: \\(3x^2 + 12x - 2x - 8 = 3x^2 + 10x - 8\\).'
                },
                {
                    question: 'Expand \\((2x + 5)^2\\) using the square-of-a-sum formula.',
                    hint: 'Use \\((a + b)^2 = a^2 + 2ab + b^2\\) with \\(a = 2x\\) and \\(b = 5\\).',
                    solution: '\\((2x + 5)^2 = (2x)^2 + 2(2x)(5) + 5^2 = 4x^2 + 20x + 25\\).'
                }
            ]
        },

        // ============================================================
        // SECTION 4: Factoring
        // ============================================================
        {
            id: 'ch01-sec04',
            title: 'Factoring',
            content: `<h2>Factoring</h2>

                <div class="env-block intuition">
                    <div class="env-title">Multiplication in Reverse</div>
                    <div class="env-body"><p>Expanding \\((x + 3)(x - 2)\\) gives \\(x^2 + x - 6\\). <strong>Factoring</strong> is the reverse: given \\(x^2 + x - 6\\), find that it equals \\((x + 3)(x - 2)\\). Factoring is one of the most powerful tools in algebra because it lets you solve equations, simplify fractions, and find zeros of functions.</p></div>
                </div>

                <h3>Step 1: Always Look for a Common Factor First</h3>
                <div class="env-block definition">
                    <div class="env-title">Greatest Common Factor (GCF)</div>
                    <div class="env-body"><p>Factor out the largest expression that divides every term. For example:
                    \\[6x^3 + 9x^2 = 3x^2(2x + 3)\\]
                    Here \\(3x^2\\) is the GCF of \\(6x^3\\) and \\(9x^2\\).</p></div>
                </div>

                <h3>Step 2: Recognize Special Patterns</h3>
                <div class="env-block definition">
                    <div class="env-title">Difference of Squares</div>
                    <div class="env-body"><p>\\[a^2 - b^2 = (a + b)(a - b)\\]
                    Examples: \\(x^2 - 9 = (x + 3)(x - 3)\\), and \\(4x^2 - 25 = (2x + 5)(2x - 5)\\).</p></div>
                </div>

                <div class="env-block warning">
                    <div class="env-title">Sum of Squares Does Not Factor!</div>
                    <div class="env-body"><p>\\(a^2 + b^2\\) cannot be factored over the real numbers. Do not write \\(x^2 + 4 = (x + 2)(x - 2)\\); that is wrong (check: the right side gives \\(x^2 - 4\\), not \\(x^2 + 4\\)).</p></div>
                </div>

                <h3>Step 3: Factoring Trinomials \\(x^2 + bx + c\\)</h3>
                <p>Look for two numbers \\(r\\) and \\(s\\) such that:</p>
                \\[r + s = b \\quad \\text{and} \\quad r \\cdot s = c\\]
                <p>Then \\(x^2 + bx + c = (x + r)(x + s)\\).</p>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>Factor \\(x^2 + 5x + 6\\).</p>
                    <p>Need: \\(r + s = 5\\) and \\(r \\cdot s = 6\\). Try: \\(r = 2, s = 3\\). Check: \\(2 + 3 = 5\\), \\(2 \\times 3 = 6\\). So \\(x^2 + 5x + 6 = (x + 2)(x + 3)\\).</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>Factor \\(x^2 - 7x + 12\\). Need \\(r + s = -7\\), \\(rs = 12\\). Try \\(r=-3,s=-4\\): works. So \\(x^2 - 7x + 12 = (x-3)(x-4)\\).</p></div>
                </div>

                <div class="viz-placeholder" data-viz="viz-factor-puzzle"></div>`,

            visualizations: [
                {
                    id: 'viz-factor-puzzle',
                    title: 'Factor Puzzle',
                    description: 'Given a trinomial x^2 + bx + c, find r and s so that r + s = b and r * s = c. Adjust the sliders to match!',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 1, originX: 0, originY: 0, height: 360 });

                        var puzzles = [
                            { b: 5, c: 6 },
                            { b: -1, c: -6 },
                            { b: 7, c: 12 },
                            { b: -3, c: -10 },
                            { b: -2, c: -15 },
                            { b: 1, c: -12 }
                        ];
                        var pIdx = 0;
                        var rGuess = 0, sGuess = 0;

                        VizEngine.createSlider(controls, 'r', -10, 10, rGuess, 1, function(v) { rGuess = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 's', -10, 10, sGuess, 1, function(v) { sGuess = Math.round(v); draw(); });
                        VizEngine.createButton(controls, 'New Puzzle', function() {
                            pIdx = (pIdx + 1) % puzzles.length;
                            rGuess = 0; sGuess = 0;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var p = puzzles[pIdx];
                            var b = p.b, c = p.c;

                            // Title
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText('Factor this trinomial:', viz.width / 2, 25);

                            // Trinomial display
                            var bSign = b >= 0 ? ' + ' : ' - ';
                            var cSign = c >= 0 ? ' + ' : ' - ';
                            var trinomial = 'x^2' + bSign + Math.abs(b) + 'x' + cSign + Math.abs(c);
                            ctx.font = 'bold 24px -apple-system,monospace';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillText(trinomial, viz.width / 2, 60);

                            // X-puzzle box
                            var cx = viz.width / 2, cy = 170;
                            var boxR = 65;

                            // Draw X shape
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(cx - boxR, cy - boxR); ctx.lineTo(cx + boxR, cy + boxR); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(cx + boxR, cy - boxR); ctx.lineTo(cx - boxR, cy + boxR); ctx.stroke();

                            // Draw border circle
                            ctx.beginPath(); ctx.arc(cx, cy, boxR, 0, Math.PI * 2);
                            ctx.strokeStyle = viz.colors.axis + '66'; ctx.lineWidth = 2; ctx.stroke();

                            // Labels in X quadrants: top = product (c), bottom = sum (b), left = r, right = s
                            ctx.font = 'bold 16px -apple-system,sans-serif';

                            // Top: product target
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('product', cx, cy - boxR + 20);
                            ctx.font = 'bold 20px -apple-system,monospace';
                            ctx.fillText('' + c, cx, cy - boxR + 42);

                            // Bottom: sum target
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillText('sum', cx, cy + boxR - 38);
                            ctx.font = 'bold 20px -apple-system,monospace';
                            ctx.fillText('' + b, cx, cy + boxR - 18);

                            // Left: r guess
                            ctx.font = 'bold 22px -apple-system,monospace';
                            ctx.fillStyle = viz.colors.purple;
                            ctx.fillText('r = ' + rGuess, cx - boxR + 5, cy);

                            // Right: s guess
                            ctx.fillStyle = viz.colors.pink;
                            ctx.fillText('s = ' + sGuess, cx + boxR - 5, cy);

                            // Check
                            var sumOk = (rGuess + sGuess) === b;
                            var prodOk = (rGuess * sGuess) === c;

                            var checkY = cy + boxR + 30;
                            ctx.font = '14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            var checkX = viz.width / 2 - 130;

                            ctx.fillStyle = sumOk ? viz.colors.green : viz.colors.red;
                            ctx.fillText((sumOk ? 'OK' : 'X') + '  r + s = ' + rGuess + ' + ' + sGuess + ' = ' + (rGuess + sGuess) + '  (need ' + b + ')', checkX, checkY);

                            ctx.fillStyle = prodOk ? viz.colors.green : viz.colors.red;
                            ctx.fillText((prodOk ? 'OK' : 'X') + '  r * s = ' + rGuess + ' * ' + sGuess + ' = ' + (rGuess * sGuess) + '  (need ' + c + ')', checkX, checkY + 22);

                            // Show result if both correct
                            if (sumOk && prodOk) {
                                ctx.textAlign = 'center';
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 20px -apple-system,monospace';
                                var rSign = rGuess >= 0 ? ' + ' + rGuess : ' - ' + Math.abs(rGuess);
                                var sSign = sGuess >= 0 ? ' + ' + sGuess : ' - ' + Math.abs(sGuess);
                                ctx.fillText('(x' + rSign + ')(x' + sSign + ')', viz.width / 2, checkY + 55);

                                ctx.font = '14px -apple-system,sans-serif';
                                ctx.fillText('Correct! Well done!', viz.width / 2, checkY + 78);
                            }
                        }

                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    question: 'Factor completely: (a) \\(8x^2 + 12x\\), (b) \\(x^2 - 16\\), (c) \\(x^2 + 7x + 10\\).',
                    hint: '(a) Find the GCF. (b) Recognize a difference of squares. (c) Find two numbers that add to 7 and multiply to 10.',
                    solution: '(a) GCF is \\(4x\\): \\(8x^2 + 12x = 4x(2x + 3)\\). (b) Difference of squares: \\(x^2 - 16 = (x + 4)(x - 4)\\). (c) \\(2 + 5 = 7\\) and \\(2 \\times 5 = 10\\), so \\(x^2 + 7x + 10 = (x + 2)(x + 5)\\).'
                },
                {
                    question: 'Factor \\(x^2 - x - 12\\).',
                    hint: 'Find \\(r + s = -1\\) and \\(r \\cdot s = -12\\). Since the product is negative, one factor is positive and the other is negative.',
                    solution: 'Need \\(r + s = -1\\) and \\(rs = -12\\). Try \\(r = 3, s = -4\\): \\(3 + (-4) = -1\\) and \\(3(-4) = -12\\). So \\(x^2 - x - 12 = (x + 3)(x - 4)\\).'
                },
                {
                    question: 'Factor \\(2x^3 - 18x\\) completely.',
                    hint: 'First pull out the GCF, then check if what remains has a special pattern.',
                    solution: 'GCF: \\(2x(x^2 - 9)\\). Then \\(x^2 - 9\\) is a difference of squares: \\(x^2 - 9 = (x + 3)(x - 3)\\). Final answer: \\(2x(x + 3)(x - 3)\\).'
                }
            ]
        }
    ]
});
