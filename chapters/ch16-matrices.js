// === Chapter 16: Matrices & Determinants ===
window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch16',
    number: 16,
    title: 'Matrices & Determinants',
    subtitle: 'Organizing data in rectangular arrays, multiplying matrices, computing determinants, and solving systems with inverses',
    sections: [
        // ===== SECTION 1: Matrix Basics =====
        {
            id: 'sec-matrix-basics',
            title: 'Matrix Basics',
            content: `
<h2>Matrix Basics</h2>

<div class="env-block intuition">
<div class="env-title">Why Matrices?</div>
<div class="env-body">
<p>In Chapter 12, we solved systems of equations by substitution and elimination. Those methods work, but they get unwieldy for large systems. Matrices give us a compact notation for systems of equations and a systematic toolkit for manipulating them. A matrix is simply a rectangular array of numbers, but the operations we define on matrices turn out to be extraordinarily powerful.</p>
</div>
</div>

<div class="env-block definition">
<div class="env-title">Definition 16.1 -- Matrix</div>
<p>A <strong>matrix</strong> is a rectangular array of numbers arranged in rows and columns. An \\(m \\times n\\) matrix has \\(m\\) rows and \\(n\\) columns. We write</p>
\\[
A = \\begin{bmatrix} a_{11} & a_{12} & \\cdots & a_{1n} \\\\ a_{21} & a_{22} & \\cdots & a_{2n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{m1} & a_{m2} & \\cdots & a_{mn} \\end{bmatrix}.
\\]
<p>The entry in row \\(i\\), column \\(j\\) is denoted \\(a_{ij}\\). We call \\(m \\times n\\) the <strong>dimensions</strong> (or size) of the matrix.</p>
</div>

<div class="env-block example">
<div class="env-title">Example 16.2</div>
<p>The matrix \\(A = \\begin{bmatrix} 1 & 3 \\\\ 2 & 5 \\\\ 0 & -1 \\end{bmatrix}\\) is a \\(3 \\times 2\\) matrix (3 rows, 2 columns). Here \\(a_{11} = 1\\), \\(a_{12} = 3\\), \\(a_{21} = 2\\), and so on.</p>
</div>

<h3>Matrix Addition and Subtraction</h3>

<p>Two matrices can be added or subtracted only if they have the <strong>same dimensions</strong>. The operation is performed <em>element by element</em>:</p>

<div class="env-block definition">
<div class="env-title">Definition 16.3 -- Matrix Addition</div>
<p>If \\(A\\) and \\(B\\) are both \\(m \\times n\\) matrices, their sum \\(A + B\\) is the \\(m \\times n\\) matrix whose \\((i,j)\\)-entry is \\(a_{ij} + b_{ij}\\).</p>
</div>

<div class="env-block example">
<div class="env-title">Example 16.4</div>
<p>\\(\\begin{bmatrix} 1 & 4 \\\\ 2 & -3 \\end{bmatrix} + \\begin{bmatrix} 5 & 0 \\\\ -1 & 7 \\end{bmatrix} = \\begin{bmatrix} 6 & 4 \\\\ 1 & 4 \\end{bmatrix}\\).</p>
</div>

<h3>Scalar Multiplication</h3>

<div class="env-block definition">
<div class="env-title">Definition 16.5 -- Scalar Multiplication</div>
<p>If \\(c\\) is a real number and \\(A\\) is an \\(m \\times n\\) matrix, then \\(cA\\) is the \\(m \\times n\\) matrix whose \\((i,j)\\)-entry is \\(c \\cdot a_{ij}\\).</p>
</div>

<div class="env-block example">
<div class="env-title">Example 16.6</div>
<p>\\(3 \\begin{bmatrix} 2 & -1 \\\\ 0 & 4 \\end{bmatrix} = \\begin{bmatrix} 6 & -3 \\\\ 0 & 12 \\end{bmatrix}\\).</p>
</div>

<div class="viz-placeholder" data-viz="viz-matrix-add"></div>
`,
            visualizations: [
                {
                    id: 'viz-matrix-add',
                    title: 'Matrix Addition & Subtraction',
                    description: 'Watch element-wise addition step by step. Use the buttons to switch between addition and subtraction.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { width: 560, height: 360, scale: 1, originX: 0, originY: 0 });
                        const ctx = viz.ctx;
                        let A = [[2, 5], [-1, 3]];
                        let B = [[4, -2], [7, 1]];
                        let mode = 'add'; // 'add' or 'sub'
                        let step = 4; // 0..3 highlight each entry, 4 = all done
                        let animT = 0;

                        VizEngine.createButton(controls, 'Add (A + B)', () => { mode = 'add'; step = 0; animT = 0; });
                        VizEngine.createButton(controls, 'Subtract (A - B)', () => { mode = 'sub'; step = 0; animT = 0; });
                        VizEngine.createButton(controls, 'Randomize', () => {
                            for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
                                A[i][j] = Math.floor(Math.random() * 13) - 6;
                                B[i][j] = Math.floor(Math.random() * 13) - 6;
                            }
                            step = 0; animT = 0;
                        });

                        function drawMatrix(mat, x, y, w, h, label, highlight) {
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            // brackets
                            ctx.beginPath();
                            ctx.moveTo(x + 8, y); ctx.lineTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + 8, y + h);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(x + w - 8, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w - 8, y + h);
                            ctx.stroke();
                            // entries
                            const cw = w / 2, ch = h / 2;
                            for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
                                const ex = x + j * cw + cw / 2;
                                const ey = y + i * ch + ch / 2;
                                const idx = i * 2 + j;
                                if (highlight !== undefined && highlight === idx) {
                                    ctx.fillStyle = viz.colors.yellow + '44';
                                    ctx.fillRect(x + j * cw + 4, y + i * ch + 4, cw - 8, ch - 8);
                                }
                                ctx.fillStyle = (highlight !== undefined && highlight === idx) ? viz.colors.yellow : viz.colors.white;
                                ctx.font = 'bold 18px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText(mat[i][j].toString(), ex, ey);
                            }
                            if (label) {
                                ctx.fillStyle = viz.colors.text; ctx.font = '14px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.fillText(label, x + w / 2, y - 14);
                            }
                        }

                        function draw() {
                            viz.clear();
                            const mw = 100, mh = 80;
                            const yOff = 140;
                            const hl = step < 4 ? step : undefined;

                            drawMatrix(A, 30, yOff, mw, mh, 'A', hl);

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 22px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText(mode === 'add' ? '+' : '\u2212', 155, yOff + mh / 2);

                            drawMatrix(B, 180, yOff, mw, mh, 'B', hl);

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 22px -apple-system,sans-serif';
                            ctx.fillText('=', 305, yOff + mh / 2);

                            const R = A.map((row, i) => row.map((v, j) => mode === 'add' ? v + B[i][j] : v - B[i][j]));
                            drawMatrix(R, 330, yOff, mw, mh, mode === 'add' ? 'A + B' : 'A \u2212 B', hl);

                            // Step explanation
                            if (step < 4) {
                                const si = Math.floor(step / 2), sj = step % 2;
                                const aVal = A[si][sj], bVal = B[si][sj], rVal = R[si][sj];
                                const op = mode === 'add' ? '+' : '\u2212';
                                ctx.fillStyle = viz.colors.yellow; ctx.font = '15px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.fillText(`Entry (${si + 1},${sj + 1}): ${aVal} ${op} ${bVal} = ${rVal}`, 280, yOff + mh + 40);
                            }

                            // Auto-advance
                            animT++;
                            if (animT > 60 && step < 4) { step++; animT = 0; }

                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Each entry is computed independently: element by element', 280, 330);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute \\(\\begin{bmatrix} 3 & -1 \\\\ 0 & 4 \\end{bmatrix} + \\begin{bmatrix} -2 & 5 \\\\ 1 & -4 \\end{bmatrix}\\).',
                    hint: 'Add the corresponding entries: top-left with top-left, top-right with top-right, etc.',
                    solution: '\\(\\begin{bmatrix} 3+(-2) & -1+5 \\\\ 0+1 & 4+(-4) \\end{bmatrix} = \\begin{bmatrix} 1 & 4 \\\\ 1 & 0 \\end{bmatrix}\\).'
                },
                {
                    question: 'If \\(A\\) is a \\(3 \\times 4\\) matrix and \\(B\\) is a \\(4 \\times 3\\) matrix, can you compute \\(A + B\\)? Explain.',
                    hint: 'What must be true about the dimensions of two matrices for addition to be defined?',
                    solution: 'No. Matrix addition requires both matrices to have the <em>same</em> dimensions. Here \\(A\\) is \\(3 \\times 4\\) and \\(B\\) is \\(4 \\times 3\\), so \\(A + B\\) is not defined.'
                },
                {
                    question: 'Compute \\(-2\\begin{bmatrix} 4 & 0 \\\\ -3 & 5 \\\\ 1 & -2 \\end{bmatrix}\\).',
                    hint: 'Multiply every entry by \\(-2\\).',
                    solution: '\\(-2\\begin{bmatrix} 4 & 0 \\\\ -3 & 5 \\\\ 1 & -2 \\end{bmatrix} = \\begin{bmatrix} -8 & 0 \\\\ 6 & -10 \\\\ -2 & 4 \\end{bmatrix}\\).'
                }
            ]
        },

        // ===== SECTION 2: Matrix Multiplication =====
        {
            id: 'sec-matrix-mult',
            title: 'Matrix Multiplication',
            content: `
<h2>Matrix Multiplication</h2>

<div class="env-block intuition">
<div class="env-title">The Key Idea</div>
<div class="env-body">
<p>Unlike addition, matrix multiplication is <em>not</em> done entry by entry. Instead, we combine each <strong>row</strong> of the first matrix with each <strong>column</strong> of the second. The result is a dot product. This rule arises naturally from composing linear transformations, but for now, focus on learning the mechanics: "row times column."</p>
</div>
</div>

<div class="env-block definition">
<div class="env-title">Definition 16.7 -- Matrix Multiplication</div>
<p>Let \\(A\\) be an \\(m \\times n\\) matrix and \\(B\\) an \\(n \\times p\\) matrix. The product \\(AB\\) is the \\(m \\times p\\) matrix whose \\((i,j)\\)-entry is</p>
\\[
(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} \\, b_{kj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \\cdots + a_{in}b_{nj}.
\\]
<p><strong>Important:</strong> The number of columns of \\(A\\) must equal the number of rows of \\(B\\).</p>
</div>

<div class="env-block example">
<div class="env-title">Example 16.8</div>
<p>\\(\\begin{bmatrix} 1 & 3 \\\\ 2 & 0 \\end{bmatrix} \\begin{bmatrix} 4 & 1 \\\\ 5 & 2 \\end{bmatrix} = \\begin{bmatrix} 1{\\cdot}4 + 3{\\cdot}5 & 1{\\cdot}1 + 3{\\cdot}2 \\\\ 2{\\cdot}4 + 0{\\cdot}5 & 2{\\cdot}1 + 0{\\cdot}2 \\end{bmatrix} = \\begin{bmatrix} 19 & 7 \\\\ 8 & 2 \\end{bmatrix}\\).</p>
</div>

<h3>Matrix Multiplication is NOT Commutative</h3>

<div class="env-block theorem">
<div class="env-title">Fact 16.9 -- Non-Commutativity</div>
<p>In general, \\(AB \\neq BA\\). Even when both products are defined, they usually give different results.</p>
</div>

<div class="env-block example">
<div class="env-title">Example 16.10</div>
<p>Let \\(A = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}\\). Then
\\(AB = \\begin{bmatrix} 2 & 1 \\\\ 1 & 0 \\end{bmatrix}\\) but \\(BA = \\begin{bmatrix} 0 & 1 \\\\ 1 & 2 \\end{bmatrix}\\). Since \\(AB \\neq BA\\), matrix multiplication does not commute.</p>
</div>

<div class="viz-placeholder" data-viz="viz-matrix-mult"></div>
`,
            visualizations: [
                {
                    id: 'viz-matrix-mult',
                    title: 'Step-by-Step Matrix Multiplication',
                    description: 'Watch how each entry of the product is computed. The active row (blue) and column (orange) are highlighted. Click "Step" to advance.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { width: 560, height: 380, scale: 1, originX: 0, originY: 0 });
                        const ctx = viz.ctx;
                        let A = [[1, 3], [2, 0]];
                        let B = [[4, 1], [5, 2]];
                        let step = 0; // 0..3
                        let autoPlay = false;
                        let tickCount = 0;

                        VizEngine.createButton(controls, 'Step', () => { step = (step + 1) % 4; autoPlay = false; });
                        VizEngine.createButton(controls, 'Auto Play', () => { autoPlay = true; step = 0; tickCount = 0; });
                        VizEngine.createButton(controls, 'Randomize', () => {
                            for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
                                A[i][j] = Math.floor(Math.random() * 9) - 4;
                                B[i][j] = Math.floor(Math.random() * 9) - 4;
                            }
                            step = 0; autoPlay = false;
                        });

                        function drawMat(mat, x, y, w, h, rowHl, colHl, label) {
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(x + 8, y); ctx.lineTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + 8, y + h);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(x + w - 8, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w - 8, y + h);
                            ctx.stroke();
                            const rows = mat.length, cols = mat[0].length;
                            const cw = w / cols, ch = h / rows;
                            for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
                                const ex = x + j * cw + cw / 2, ey = y + i * ch + ch / 2;
                                let color = viz.colors.white;
                                if (rowHl !== undefined && rowHl === i) {
                                    ctx.fillStyle = viz.colors.blue + '33';
                                    ctx.fillRect(x + j * cw + 2, y + i * ch + 2, cw - 4, ch - 4);
                                    color = viz.colors.blue;
                                }
                                if (colHl !== undefined && colHl === j) {
                                    ctx.fillStyle = viz.colors.orange + '33';
                                    ctx.fillRect(x + j * cw + 2, y + i * ch + 2, cw - 4, ch - 4);
                                    color = viz.colors.orange;
                                }
                                if (rowHl !== undefined && colHl !== undefined && rowHl === i && colHl === j) color = viz.colors.yellow;
                                ctx.fillStyle = color;
                                ctx.font = 'bold 17px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText(mat[i][j].toString(), ex, ey);
                            }
                            if (label) {
                                ctx.fillStyle = viz.colors.text; ctx.font = '13px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.fillText(label, x + w / 2, y - 12);
                            }
                        }

                        function draw() {
                            viz.clear();
                            const mw = 100, mh = 80, yOff = 120;
                            const ri = Math.floor(step / 2), ci = step % 2;

                            drawMat(A, 20, yOff, mw, mh, ri, undefined, 'A');
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 20px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText('\u00D7', 140, yOff + mh / 2);
                            drawMat(B, 160, yOff, mw, mh, undefined, ci, 'B');
                            ctx.fillText('=', 280, yOff + mh / 2);

                            // Build result so far
                            const R = [[0,0],[0,0]];
                            for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
                                R[i][j] = A[i][0] * B[0][j] + A[i][1] * B[1][j];
                            }
                            // Show result matrix, only filled in for completed steps
                            const Rshow = [['?','?'],['?','?']];
                            for (let s = 0; s <= step; s++) {
                                const si = Math.floor(s / 2), sj = s % 2;
                                Rshow[si][sj] = R[si][sj];
                            }

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 2;
                            const rx = 300, ry = yOff;
                            ctx.beginPath();
                            ctx.moveTo(rx + 8, ry); ctx.lineTo(rx, ry); ctx.lineTo(rx, ry + mh); ctx.lineTo(rx + 8, ry + mh);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(rx + mw - 8, ry); ctx.lineTo(rx + mw, ry); ctx.lineTo(rx + mw, ry + mh); ctx.lineTo(rx + mw - 8, ry + mh);
                            ctx.stroke();
                            for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
                                const ex = rx + j * 50 + 25, ey = ry + i * 40 + 20;
                                const isActive = i === ri && j === ci;
                                ctx.fillStyle = isActive ? viz.colors.green : viz.colors.white;
                                ctx.font = 'bold 17px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText(Rshow[i][j].toString(), ex, ey);
                            }
                            ctx.fillStyle = viz.colors.text; ctx.font = '13px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('AB', rx + mw / 2, ry - 12);

                            // Computation detail
                            const comp = `Row ${ri + 1} \u00B7 Col ${ci + 1}: ${A[ri][0]}\u00D7${B[0][ci]} + ${A[ri][1]}\u00D7${B[1][ci]} = ${R[ri][ci]}`;
                            ctx.fillStyle = viz.colors.green; ctx.font = '15px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText(comp, 280, yOff + mh + 45);

                            // Legend
                            ctx.fillStyle = viz.colors.blue; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.fillText('\u25A0 Active row of A', 420, yOff + 10);
                            ctx.fillStyle = viz.colors.orange; ctx.fillText('\u25A0 Active column of B', 420, yOff + 30);

                            if (autoPlay) {
                                tickCount++;
                                if (tickCount > 90) { step = (step + 1) % 4; tickCount = 0; }
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute \\(\\begin{bmatrix} 2 & 1 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 5 & -1 \\\\ 0 & 2 \\end{bmatrix}\\).',
                    hint: 'Use "row times column." For entry \\((1,1)\\): \\(2 \\cdot 5 + 1 \\cdot 0\\). Repeat for each position.',
                    solution: '\\(\\begin{bmatrix} 2(5)+1(0) & 2(-1)+1(2) \\\\ 3(5)+4(0) & 3(-1)+4(2) \\end{bmatrix} = \\begin{bmatrix} 10 & 0 \\\\ 15 & 5 \\end{bmatrix}\\).'
                },
                {
                    question: 'Can you multiply a \\(2 \\times 3\\) matrix by a \\(2 \\times 3\\) matrix? What about a \\(2 \\times 3\\) by a \\(3 \\times 4\\)?',
                    hint: 'For \\(AB\\) to exist, the number of columns of \\(A\\) must equal the number of rows of \\(B\\).',
                    solution: 'A \\(2 \\times 3\\) times a \\(2 \\times 3\\) is <em>not defined</em> (3 columns vs 2 rows). A \\(2 \\times 3\\) times a \\(3 \\times 4\\) is defined, and the result is \\(2 \\times 4\\).'
                },
                {
                    question: 'Let \\(A = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}\\). Compute \\(A^2 = A \\cdot A\\). What do you notice?',
                    hint: 'Multiply \\(A\\) by itself using the row-by-column rule.',
                    solution: '\\(A^2 = \\begin{bmatrix} 0(0)+1(1) & 0(1)+1(0) \\\\ 1(0)+0(1) & 1(1)+0(0) \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I\\). The matrix \\(A\\) is its own inverse!'
                }
            ]
        },

        // ===== SECTION 3: Determinants =====
        {
            id: 'sec-determinants',
            title: 'Determinants',
            content: `
<h2>Determinants</h2>

<div class="env-block intuition">
<div class="env-title">What Does a Determinant Measure?</div>
<div class="env-body">
<p>Every square matrix has a single number associated with it called the <strong>determinant</strong>. Geometrically, the determinant of a \\(2 \\times 2\\) matrix measures the <em>signed area</em> of the parallelogram formed by its column vectors. If the determinant is zero, the columns are parallel and the matrix "squishes" space down to a lower dimension.</p>
</div>
</div>

<h3>The \\(2 \\times 2\\) Determinant</h3>

<div class="env-block definition">
<div class="env-title">Definition 16.11 -- 2\\(\\times\\)2 Determinant</div>
<p>For a \\(2 \\times 2\\) matrix \\(A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}\\), the <strong>determinant</strong> is</p>
\\[
\\det(A) = |A| = ad - bc.
\\]
</div>

<div class="env-block example">
<div class="env-title">Example 16.12</div>
<p>\\(\\det\\begin{bmatrix} 3 & 1 \\\\ 2 & 5 \\end{bmatrix} = 3(5) - 1(2) = 13\\).</p>
</div>

<h3>The \\(3 \\times 3\\) Determinant</h3>

<div class="env-block definition">
<div class="env-title">Definition 16.13 -- 3\\(\\times\\)3 Determinant (Cofactor Expansion along Row 1)</div>
<p>For \\(A = \\begin{bmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{bmatrix}\\),</p>
\\[
\\det(A) = a_1(b_2 c_3 - b_3 c_2) - b_1(a_2 c_3 - a_3 c_2) + c_1(a_2 b_3 - a_3 b_2).
\\]
<p>Each term uses a \\(2 \\times 2\\) determinant formed by deleting a row and column.</p>
</div>

<div class="env-block example">
<div class="env-title">Example 16.14</div>
<p>\\(\\det\\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 5 & 6 & 0 \\end{bmatrix} = 1(0 - 24) - 2(0 - 20) + 3(0 - 5) = -24 + 40 - 15 = 1\\).</p>
</div>

<h3>Area Interpretation</h3>

<div class="env-block theorem">
<div class="env-title">Theorem 16.15 -- Determinant as Area</div>
<p>If the columns of a \\(2 \\times 2\\) matrix \\(A\\) are the vectors \\(\\mathbf{u}\\) and \\(\\mathbf{v}\\), then \\(|\\det(A)|\\) equals the area of the parallelogram spanned by \\(\\mathbf{u}\\) and \\(\\mathbf{v}\\). The sign of \\(\\det(A)\\) indicates orientation: positive means counterclockwise, negative means clockwise.</p>
</div>

<div class="viz-placeholder" data-viz="viz-det-area"></div>
`,
            visualizations: [
                {
                    id: 'viz-det-area',
                    title: 'Determinant as Parallelogram Area',
                    description: 'Drag the tips of the two vectors to change them. The shaded parallelogram has area = |det(A)|.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { scale: 40, originX: 200, originY: 240 });

                        const du = viz.addDraggable('u', 3, 1, viz.colors.blue, 8);
                        const dv = viz.addDraggable('v', 1, 3, viz.colors.orange, 8);

                        function draw() {
                            viz.clear();
                            viz.drawGrid();
                            viz.drawAxes();

                            const ux = du.x, uy = du.y, vx = dv.x, vy = dv.y;
                            const det = ux * vy - uy * vx;
                            const area = Math.abs(det);

                            // Parallelogram
                            const fillColor = det >= 0 ? viz.colors.teal + '33' : viz.colors.red + '33';
                            const strokeColor = det >= 0 ? viz.colors.teal : viz.colors.red;
                            viz.drawPolygon([[0,0],[ux,uy],[ux+vx,uy+vy],[vx,vy]], fillColor, strokeColor, 1.5);

                            // Vectors
                            viz.drawVector(0, 0, ux, uy, viz.colors.blue, 'u');
                            viz.drawVector(0, 0, vx, vy, viz.colors.orange, 'v');

                            // Info
                            viz.screenText(`u = (${ux.toFixed(1)}, ${uy.toFixed(1)})`, viz.width - 140, 25, viz.colors.blue, 13);
                            viz.screenText(`v = (${vx.toFixed(1)}, ${vy.toFixed(1)})`, viz.width - 140, 45, viz.colors.orange, 13);
                            viz.screenText(`det = ${ux.toFixed(1)}\u00D7${vy.toFixed(1)} \u2212 ${uy.toFixed(1)}\u00D7${vx.toFixed(1)} = ${det.toFixed(2)}`, viz.width - 180, 70, viz.colors.white, 13);
                            viz.screenText(`Area = |det| = ${area.toFixed(2)}`, viz.width - 140, 95, viz.colors.green, 14);
                            const orient = det > 0.01 ? 'CCW (+)' : (det < -0.01 ? 'CW (\u2212)' : 'Degenerate');
                            viz.screenText('Orientation: ' + orient, viz.width - 140, 115, viz.colors.text, 12);

                            viz.drawDraggables();
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute \\(\\det\\begin{bmatrix} 4 & 7 \\\\ 2 & 3 \\end{bmatrix}\\).',
                    hint: 'Use the formula \\(ad - bc\\) with \\(a = 4, b = 7, c = 2, d = 3\\).',
                    solution: '\\(\\det = 4(3) - 7(2) = 12 - 14 = -2\\).'
                },
                {
                    question: 'The columns of a matrix are \\(\\mathbf{u} = (3, 0)\\) and \\(\\mathbf{v} = (0, 5)\\). What is the area of the parallelogram they form?',
                    hint: 'The matrix is \\(\\begin{bmatrix} 3 & 0 \\\\ 0 & 5 \\end{bmatrix}\\). Compute the absolute value of the determinant.',
                    solution: '\\(|\\det| = |3 \\cdot 5 - 0 \\cdot 0| = 15\\). The parallelogram is actually a \\(3 \\times 5\\) rectangle with area 15.'
                },
                {
                    question: 'Compute \\(\\det\\begin{bmatrix} 2 & 0 & 1 \\\\ 3 & 1 & 0 \\\\ -1 & 2 & 3 \\end{bmatrix}\\) using cofactor expansion along the first row.',
                    hint: 'Expand: \\(2 \\det\\begin{bmatrix} 1 & 0 \\\\ 2 & 3 \\end{bmatrix} - 0 \\det\\begin{bmatrix} 3 & 0 \\\\ -1 & 3 \\end{bmatrix} + 1 \\det\\begin{bmatrix} 3 & 1 \\\\ -1 & 2 \\end{bmatrix}\\).',
                    solution: '\\(2(1 \\cdot 3 - 0 \\cdot 2) - 0(\\cdots) + 1(3 \\cdot 2 - 1 \\cdot (-1)) = 2(3) + 1(7) = 6 + 7 = 13\\).'
                }
            ]
        },

        // ===== SECTION 4: Inverse Matrices & Cramer's Rule =====
        {
            id: 'sec-inverse-cramer',
            title: "Inverse Matrices & Cramer's Rule",
            content: `
<h2>Inverse Matrices & Cramer's Rule</h2>

<div class="env-block intuition">
<div class="env-title">Undoing Matrix Multiplication</div>
<div class="env-body">
<p>For real numbers, if \\(ax = b\\) and \\(a \\neq 0\\), we solve by dividing: \\(x = b/a\\). For matrices, we cannot "divide," but we can multiply by the <strong>inverse</strong>: if \\(A\\mathbf{x} = \\mathbf{b}\\) and \\(A\\) has an inverse \\(A^{-1}\\), then \\(\\mathbf{x} = A^{-1}\\mathbf{b}\\). The inverse exists precisely when \\(\\det(A) \\neq 0\\).</p>
</div>
</div>

<h3>The Identity Matrix</h3>

<div class="env-block definition">
<div class="env-title">Definition 16.16 -- Identity Matrix</div>
<p>The \\(n \\times n\\) <strong>identity matrix</strong> \\(I_n\\) has 1s on the diagonal and 0s elsewhere. For any \\(n \\times n\\) matrix \\(A\\),</p>
\\[
AI = IA = A.
\\]
<p>For example, \\(I_2 = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}\\).</p>
</div>

<h3>The Inverse of a \\(2 \\times 2\\) Matrix</h3>

<div class="env-block theorem">
<div class="env-title">Theorem 16.17 -- Inverse of a 2\\(\\times\\)2 Matrix</div>
<p>If \\(A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}\\) and \\(\\det(A) = ad - bc \\neq 0\\), then</p>
\\[
A^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}.
\\]
</div>

<div class="env-block example">
<div class="env-title">Example 16.18</div>
<p>For \\(A = \\begin{bmatrix} 2 & 1 \\\\ 5 & 3 \\end{bmatrix}\\), \\(\\det(A) = 6 - 5 = 1\\), so
\\(A^{-1} = \\begin{bmatrix} 3 & -1 \\\\ -5 & 2 \\end{bmatrix}\\).
Check: \\(AA^{-1} = \\begin{bmatrix} 6-5 & -2+2 \\\\ 15-15 & -5+6 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}\\). \\(\\checkmark\\)</p>
</div>

<h3>Cramer's Rule</h3>

<div class="env-block theorem">
<div class="env-title">Theorem 16.19 -- Cramer's Rule (2\\(\\times\\)2 System)</div>
<p>The system \\(\\begin{cases} ax + by = e \\\\ cx + dy = f \\end{cases}\\) with \\(\\det(A) = ad - bc \\neq 0\\) has the unique solution</p>
\\[
x = \\frac{\\det\\begin{bmatrix} e & b \\\\ f & d \\end{bmatrix}}{\\det(A)} = \\frac{ed - bf}{ad - bc}, \\qquad y = \\frac{\\det\\begin{bmatrix} a & e \\\\ c & f \\end{bmatrix}}{\\det(A)} = \\frac{af - ec}{ad - bc}.
\\]
</div>

<div class="env-block example">
<div class="env-title">Example 16.20</div>
<p>Solve \\(\\begin{cases} 2x + 3y = 7 \\\\ x - y = 1 \\end{cases}\\).</p>
<p>Here \\(\\det(A) = 2(-1) - 3(1) = -5\\). Then
\\(x = \\frac{7(-1) - 3(1)}{-5} = \\frac{-10}{-5} = 2\\) and
\\(y = \\frac{2(1) - 7(1)}{-5} = \\frac{-5}{-5} = 1\\).</p>
</div>

<div class="viz-placeholder" data-viz="viz-cramer"></div>
`,
            visualizations: [
                {
                    id: 'viz-cramer',
                    title: "Cramer's Rule Step by Step",
                    description: 'Enter coefficients for a 2x2 system. The visualization shows each determinant computation and the final solution.',
                    setup(body, controls) {
                        const viz = new VizEngine(body, { width: 560, height: 400, scale: 1, originX: 0, originY: 0 });
                        const ctx = viz.ctx;

                        let sys = { a: 2, b: 3, c: 1, d: -1, e: 7, f: 1 };
                        let phase = 0; // 0: show system, 1: det(A), 2: det(A_x), 3: det(A_y), 4: solution

                        VizEngine.createButton(controls, 'Next Step', () => { phase = Math.min(phase + 1, 4); });
                        VizEngine.createButton(controls, 'Reset', () => { phase = 0; });
                        VizEngine.createButton(controls, 'New System', () => {
                            sys.a = Math.floor(Math.random() * 7) - 3;
                            sys.b = Math.floor(Math.random() * 7) - 3;
                            sys.c = Math.floor(Math.random() * 7) - 3;
                            sys.d = Math.floor(Math.random() * 7) - 3;
                            const detA = sys.a * sys.d - sys.b * sys.c;
                            if (detA === 0) { sys.d = sys.d + 1; }
                            const xx = Math.floor(Math.random() * 5) - 2;
                            const yy = Math.floor(Math.random() * 5) - 2;
                            sys.e = sys.a * xx + sys.b * yy;
                            sys.f = sys.c * xx + sys.d * yy;
                            phase = 0;
                        });

                        function signed(n) { return n >= 0 ? '+' + n : '' + n; }

                        function draw() {
                            viz.clear();
                            const {a, b, c, d, e, f} = sys;
                            const detA = a * d - b * c;

                            // Title
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText("Cramer's Rule", 280, 28);

                            // System display
                            ctx.font = '15px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.white;
                            const bSign = b >= 0 ? ' + ' : ' \u2212 ';
                            const dSign = d >= 0 ? ' + ' : ' \u2212 ';
                            ctx.fillText(`${a}x${bSign}${Math.abs(b)}y = ${e}`, 30, 70);
                            ctx.fillText(`${c}x${dSign}${Math.abs(d)}y = ${f}`, 30, 95);

                            let yPos = 140;

                            if (phase >= 1) {
                                ctx.fillStyle = viz.colors.blue; ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('Step 1: det(A) = ad \u2212 bc', 30, yPos);
                                ctx.fillStyle = viz.colors.white; ctx.font = '14px -apple-system,sans-serif';
                                ctx.fillText(`= (${a})(${d}) \u2212 (${b})(${c}) = ${a*d} \u2212 ${b*c} = ${detA}`, 50, yPos + 22);
                                if (detA === 0) {
                                    ctx.fillStyle = viz.colors.red;
                                    ctx.fillText('det(A) = 0, so the system has no unique solution.', 50, yPos + 44);
                                    return;
                                }
                                yPos += 55;
                            }

                            if (phase >= 2) {
                                const detAx = e * d - b * f;
                                ctx.fillStyle = viz.colors.orange; ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('Step 2: Replace column 1 with [e, f]', 30, yPos);
                                ctx.fillStyle = viz.colors.white; ctx.font = '14px -apple-system,sans-serif';
                                ctx.fillText(`det(A_x) = (${e})(${d}) \u2212 (${b})(${f}) = ${e*d} \u2212 ${b*f} = ${detAx}`, 50, yPos + 22);
                                yPos += 50;
                            }

                            if (phase >= 3) {
                                const detAy = a * f - e * c;
                                ctx.fillStyle = viz.colors.teal; ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('Step 3: Replace column 2 with [e, f]', 30, yPos);
                                ctx.fillStyle = viz.colors.white; ctx.font = '14px -apple-system,sans-serif';
                                ctx.fillText(`det(A_y) = (${a})(${f}) \u2212 (${e})(${c}) = ${a*f} \u2212 ${e*c} = ${a*f - e*c}`, 50, yPos + 22);
                                yPos += 50;
                            }

                            if (phase >= 4 && detA !== 0) {
                                const detAx = e * d - b * f;
                                const detAy = a * f - e * c;
                                const xVal = detAx / detA;
                                const yVal = detAy / detA;
                                ctx.fillStyle = viz.colors.green; ctx.font = 'bold 15px -apple-system,sans-serif';
                                ctx.fillText('Solution:', 30, yPos);
                                ctx.font = '15px -apple-system,sans-serif';
                                ctx.fillText(`x = det(A_x)/det(A) = ${detAx}/${detA} = ${Number.isInteger(xVal) ? xVal : xVal.toFixed(3)}`, 50, yPos + 24);
                                ctx.fillText(`y = det(A_y)/det(A) = ${detAy}/${detA} = ${Number.isInteger(yVal) ? yVal : yVal.toFixed(3)}`, 50, yPos + 48);
                            }

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Click "Next Step" to advance through the computation', 280, 385);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the inverse of \\(A = \\begin{bmatrix} 4 & 3 \\\\ 5 & 4 \\end{bmatrix}\\).',
                    hint: 'First compute \\(\\det(A) = 4(4) - 3(5)\\). Then swap the diagonal, negate the off-diagonal, and divide by the determinant.',
                    solution: '\\(\\det(A) = 16 - 15 = 1\\). So \\(A^{-1} = \\begin{bmatrix} 4 & -3 \\\\ -5 & 4 \\end{bmatrix}\\).'
                },
                {
                    question: 'Use Cramer\'s rule to solve \\(\\begin{cases} 3x + 2y = 5 \\\\ x - y = 5 \\end{cases}\\).',
                    hint: '\\(\\det(A) = 3(-1) - 2(1) = -5\\). Replace columns to form \\(\\det(A_x)\\) and \\(\\det(A_y)\\).',
                    solution: '\\(\\det(A) = -5\\). \\(\\det(A_x) = 5(-1) - 2(5) = -15\\), so \\(x = -15/(-5) = 3\\). \\(\\det(A_y) = 3(5) - 5(1) = 10\\), so \\(y = 10/(-5) = -2\\). Solution: \\((3, -2)\\).'
                },
                {
                    question: 'Show that the matrix \\(A = \\begin{bmatrix} 2 & 4 \\\\ 1 & 2 \\end{bmatrix}\\) does not have an inverse.',
                    hint: 'A matrix has an inverse if and only if its determinant is nonzero.',
                    solution: '\\(\\det(A) = 2(2) - 4(1) = 4 - 4 = 0\\). Since \\(\\det(A) = 0\\), the matrix is <strong>singular</strong> and has no inverse.'
                }
            ]
        }
    ]
});
