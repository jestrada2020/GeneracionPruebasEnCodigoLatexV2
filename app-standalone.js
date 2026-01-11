// ==================== ESTE ARCHIVO FUNCIONA SIN SERVIDOR ====================
// Versión standalone que no requiere módulos ES6

// Se cargará questions_local.js y database.js como scripts separados antes de este archivo
// Esos archivos definirán las variables globales que necesitamos

// Verificar si estamos en modo standalone (file://)
const isStandalone = window.location.protocol === 'file:';

// Las variables questionsDatabase y localQuestions se cargarán desde database-standalone.js

class App {
    constructor() {
        this.selectedQuestions = [];
        this.currentFilter = 'all';
        this.serverUrl = 'http://localhost:3000';
        this.draggedElement = null;
        this.draggedIndex = null;
        this.TARGET_POINTS = 50; // Total points required

        // DOM Elements
        this.databaseList = document.getElementById('databaseList');
        this.selectedList = document.getElementById('selectedList');
        this.searchBox = document.getElementById('searchBox');
        this.filterContainer = document.getElementById('filterContainer');
        this.questionCountSpan = document.getElementById('questionCount');
        this.totalPointsSpan = document.getElementById('totalPoints');
        this.currentPointsSpan = document.getElementById('currentPoints');
        this.remainingPointsSpan = document.getElementById('remainingPoints');
        this.pointsProgressBar = document.getElementById('pointsProgressBar');
        this.generateBtn = document.getElementById('generateBtn');
        this.compileBtn = document.getElementById('compileBtn');
        this.compileStatus = document.getElementById('compileStatus');
        this.clearBtn = document.getElementById('clearBtn');
        this.toggleCodeBtn = document.getElementById('toggleCodeBtn');
        this.latexCodeContainer = document.getElementById('latexCodeContainer');
        this.latexOutput = document.getElementById('latexOutput');
        this.autoDistributeBtn = document.getElementById('autoDistributeBtn');
        this.quickAssignBtn = document.getElementById('quickAssignBtn');
        this.templateBtn = document.getElementById('templateBtn');
        this.quickAssignModal = document.getElementById('quickAssignModal');
        this.templateModal = document.getElementById('templateModal');
        this.closeQuickAssignModalBtn = document.getElementById('closeQuickAssignModal');
        this.closeTemplateModalBtn = document.getElementById('closeTemplateModal');
        this.customPointsInput = document.getElementById('customPointsInput');
        this.applyCustomPoints = document.getElementById('applyCustomPoints');

        // PDF Preview Modal
        this.pdfPreviewModal = document.getElementById('pdfPreviewModal');
        this.pdfPreviewFrame = document.getElementById('pdfPreviewFrame');
        this.closePdfPreviewModal = document.getElementById('closePdfPreviewModal');
        this.closePdfPreviewBtn = document.getElementById('closePdfPreviewBtn');
        this.downloadPdfBtn = document.getElementById('downloadPdfBtn');

        this.currentPdfBlob = null;
        this.currentPdfFilename = null;

        // Inputs
        this.inputs = {
            faculty: document.getElementById('faculty'),
            program: document.getElementById('program'),
            course: document.getElementById('course'),
            examType: document.getElementById('examType'),
            date: document.getElementById('date'),
            instructions: document.getElementById('instructions'),
            examIntro: document.getElementById('examIntro'),
            marginTop: document.getElementById('marginTop'),
            marginBottom: document.getElementById('marginBottom'),
            marginLeft: document.getElementById('marginLeft'),
            marginRight: document.getElementById('marginRight')
        };

        this.init();
    }

    init() {
        this.loadFromLocalStorage();
        this.renderDynamicFilters();
        this.renderDatabase();
        this.addEventListeners();

        this.checkServerAvailability();
    }



    // ==================== PERSISTENCIA ====================
    saveToLocalStorage() {
        const state = {
            selectedQuestions: this.selectedQuestions,
            config: {
                faculty: this.inputs.faculty.value,
                program: this.inputs.program.value,
                course: this.inputs.course.value,
                examType: this.inputs.examType.value,
                date: this.inputs.date.value,
                instructions: this.inputs.instructions.value,
                examIntro: this.inputs.examIntro.value
            }
        };
        localStorage.setItem('examGeneratorState', JSON.stringify(state));
    }

    loadFromLocalStorage() {
        const saved = localStorage.getItem('examGeneratorState');
        if (saved) {
            try {
                const state = JSON.parse(saved);
                this.selectedQuestions = state.selectedQuestions || [];

                if (state.config) {
                    Object.keys(state.config).forEach(key => {
                        if (this.inputs[key]) {
                            this.inputs[key].value = state.config[key];
                        }
                    });
                }

                this.renderSelected();
                this.updateStats();
            } catch (e) {
                console.error('Error loading from localStorage:', e);
            }
        }
    }

    // ==================== FILTROS DINÁMICOS ====================
    renderDynamicFilters() {
        const categories = new Set();
        window.questionsDatabase.forEach(q => {
            if (q.category) {
                categories.add(q.category);
            }
        });

        this.filterContainer.innerHTML = `
            <button class="filter-tag active" data-filter="all">Todos (${window.questionsDatabase.length})</button>
            ${Array.from(categories).sort().map(cat => {
            const count = window.questionsDatabase.filter(q => q.category === cat).length;
            return `<button class="filter-tag" data-filter="${cat}">${cat} (${count})</button>`;
        }).join('')}
        `;

        // Re-attach event listeners
        this.filterButtons = this.filterContainer.querySelectorAll('.filter-tag');

        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.filter;
                this.renderDatabase();
            });
        });
    }

    addEventListeners() {
        // Search
        this.searchBox.addEventListener('input', () => this.renderDatabase());

        // Generate & Compile
        this.generateBtn.addEventListener('click', () => this.downloadTex());
        this.compileBtn.addEventListener('click', () => this.compileToPDF());

        // Points Management
        this.autoDistributeBtn.addEventListener('click', () => this.autoDistributePoints());
        this.quickAssignBtn.addEventListener('click', () => this.openQuickAssignModal());
        this.templateBtn.addEventListener('click', () => this.openTemplateModal());
        this.closeQuickAssignModalBtn.addEventListener('click', () => this.closeQuickAssignModal());
        this.closeTemplateModalBtn.addEventListener('click', () => this.closeModal());

        // Quick assign buttons
        this.quickAssignModal.addEventListener('click', (e) => {
            const btn = e.target.closest('.quick-point-btn');
            if (btn) {
                const points = parseFloat(btn.dataset.points);
                this.assignPointsToAll(points);
            }
        });

        // Custom points
        this.applyCustomPoints.addEventListener('click', () => {
            const points = parseFloat(this.customPointsInput.value);
            if (!isNaN(points) && points > 0) {
                this.assignPointsToAll(points);
            } else {
                alert('Por favor ingresa un valor válido mayor a 0');
            }
        });

        // Template selection
        this.templateModal.addEventListener('click', (e) => {
            const card = e.target.closest('.template-card');
            if (card) {
                const template = card.dataset.template;
                this.applyTemplate(template);
            }
        });

        // PDF Preview Modal
        this.closePdfPreviewModal.addEventListener('click', () => this.closePdfPreview());
        this.closePdfPreviewBtn.addEventListener('click', () => this.closePdfPreview());
        this.downloadPdfBtn.addEventListener('click', () => this.downloadCurrentPdf());

        // Clear Selection
        this.clearBtn.addEventListener('click', () => {
            this.selectedQuestions = [];
            this.renderSelected();
            this.updateStats();
            this.saveToLocalStorage();
        });

        // Toggle Code View
        this.toggleCodeBtn.addEventListener('click', () => {
            this.latexCodeContainer.classList.toggle('hidden');
            this.updateLatexPreview();
        });

        // Auto-update LaTeX preview and save state
        Object.values(this.inputs).forEach(input => {
            input.addEventListener('input', () => {
                if (!this.latexCodeContainer.classList.contains('hidden')) {
                    this.updateLatexPreview();
                }
                this.saveToLocalStorage();
            });
        });

        // DELEGATION: Add Question (Database List)
        this.databaseList.addEventListener('click', (e) => {
            const card = e.target.closest('.question-card');
            if (card) {
                const id = parseInt(card.dataset.id);
                this.addQuestion(id);
            }
        });

        // DELEGATION: Remove Question & Edit Points (Selected List)
        this.selectedList.addEventListener('click', (e) => {
            const removeBtn = e.target.closest('.remove-btn');
            if (removeBtn) {
                e.stopPropagation();
                const card = removeBtn.closest('.question-card');
                const index = parseInt(card.dataset.index);
                this.removeQuestion(index);
            }
        });

        this.selectedList.addEventListener('input', (e) => {
            if (e.target.classList.contains('points-input')) {
                const card = e.target.closest('.question-card');
                const index = parseInt(card.dataset.index);
                const val = parseFloat(e.target.value);
                this.updateQuestionPoints(index, val);
            }
        });

        // DELEGATION: Number Controls (Margins)
        document.body.addEventListener('click', (e) => {
            const btn = e.target.closest('.nc-btn');
            if (btn) {
                const action = btn.dataset.action;
                const targetId = btn.dataset.target;
                const input = document.getElementById(targetId);

                if (input) {
                    let val = parseFloat(input.value) || 0;
                    const step = parseFloat(input.step) || 0.1;

                    if (action === 'increase') {
                        val += step;
                    } else {
                        val -= step;
                    }

                    // Round to 1 decimal to avoid floating point errors
                    input.value = Math.round(val * 10) / 10;

                    // Trigger input event for live preview
                    input.dispatchEvent(new Event('input'));
                }
            }
        });
    }

    renderDatabase() {
        const searchText = this.searchBox.value.toLowerCase();

        const filtered = window.questionsDatabase.filter(q => {
            const matchesSearch =
                q.question.toLowerCase().includes(searchText) ||
                (q.tags && q.tags.some(t => t.toLowerCase().includes(searchText)));

            const matchesFilter = this.currentFilter === 'all' || q.category === this.currentFilter;

            return matchesSearch && matchesFilter;
        });

        const limited = filtered.slice(0, 50);

        if (limited.length === 0) {
            this.databaseList.innerHTML = '<div class="empty-state"><p>No se encontraron preguntas con los filtros actuales.</p></div>';
        } else {
            this.databaseList.innerHTML = limited.map(q => this.createQuestionCard(q)).join('');
        }
    }

    createQuestionCard(q, isSelected = false) {
        return `
            <div class="question-card" data-id="${q.id}">
                ${isSelected ? '<button class="remove-btn"><i class="ri-close-line"></i></button>' : ''}
                <div class="question-header">
                    <div class="question-meta">
                        <span class="meta-tag">${q.category}</span>
                        ${q.tags.map(t => `<span class="meta-tag" style="background: rgba(255,255,255,0.1); color: #94a3b8;">${t}</span>`).join('')}
                    </div>
                    <span class="points-badge">${q.points} pts</span>
                </div>
                <div class="question-body">${q.question}</div>
                <div class="latex-preview">${q.latex.length > 200 ? q.latex.substring(0, 200) + '...' : q.latex}</div>
            </div>
        `;
    }

    addQuestion(id) {
        const original = window.questionsDatabase.find(q => q.id === id);
        if (!original) return;

        const question = { ...original };
        this.selectedQuestions.push(question);
        this.renderSelected();
        this.updateStats();
        this.saveToLocalStorage();
    }

    updateQuestionPoints(index, points) {
        if (this.selectedQuestions[index]) {
            this.selectedQuestions[index].points = points || 0;
            this.updateStats();
            this.saveToLocalStorage();
            if (!this.latexCodeContainer.classList.contains('hidden')) {
                this.updateLatexPreview();
            }
        }
    }

    removeQuestion(index) {
        this.selectedQuestions.splice(index, 1);
        this.renderSelected();
        this.updateStats();
        this.saveToLocalStorage();
    }

    // ==================== DRAG & DROP ====================
    renderSelected() {
        if (this.selectedQuestions.length === 0) {
            this.selectedList.innerHTML = `
                <div class="empty-state">
                    <i class="ri-drag-drop-line"></i>
                    <p>Arrastra preguntas aquí o haz clic en "+" para añadirlas al examen.</p>
                </div>
            `;
            return;
        }

        this.selectedList.innerHTML = this.selectedQuestions.map((q, index) => {
            return `
                <div class="question-card" data-index="${index}" draggable="true">
                    <button class="remove-btn"><i class="ri-close-line"></i></button>
                    <div class="question-header">
                        <div class="question-meta">
                            <span class="meta-tag">${q.category}</span>
                            <span class="meta-tag" style="background: #ef4444; color: white;">Pregunta ${index + 1}</span>
                        </div>
                        <div class="points-editor">
                            <input type="number" class="points-input" value="${q.points}" min="0"> <span>pts</span>
                        </div>
                    </div>
                    <div class="question-body">${q.question}</div>
                    <div class="latex-preview">${q.latex.length > 200 ? q.latex.substring(0, 200) + '...' : q.latex}</div>
                </div>
            `;
        }).join('');

        // Add drag & drop event listeners
        this.attachDragListeners();

        if (!this.latexCodeContainer.classList.contains('hidden')) {
            this.updateLatexPreview();
        }
    }

    attachDragListeners() {
        const cards = this.selectedList.querySelectorAll('.question-card');

        cards.forEach(card => {
            card.addEventListener('dragstart', (e) => {
                this.draggedElement = card;
                this.draggedIndex = parseInt(card.dataset.index);
                card.classList.add('dragging');
            });

            card.addEventListener('dragend', (e) => {
                card.classList.remove('dragging');
                this.draggedElement = null;
            });

            card.addEventListener('dragover', (e) => {
                e.preventDefault();
                card.classList.add('drag-over');
            });

            card.addEventListener('dragleave', () => {
                card.classList.remove('drag-over');
            });

            card.addEventListener('drop', (e) => {
                e.preventDefault();
                card.classList.remove('drag-over');

                const targetIndex = parseInt(card.dataset.index);

                if (this.draggedIndex !== null && this.draggedIndex !== targetIndex) {
                    // Reorder array
                    const [removed] = this.selectedQuestions.splice(this.draggedIndex, 1);
                    this.selectedQuestions.splice(targetIndex, 0, removed);

                    this.renderSelected();
                    this.updateStats();
                    this.saveToLocalStorage();
                }
            });
        });
    }

    updateStats() {
        this.questionCountSpan.textContent = this.selectedQuestions.length;
        const total = this.selectedQuestions.reduce((sum, q) => sum + q.points, 0);
        const remaining = this.TARGET_POINTS - total;

        // Update displays
        this.totalPointsSpan.textContent = total;
        this.currentPointsSpan.textContent = total;
        this.remainingPointsSpan.textContent = remaining;

        // Update progress bar
        const percentage = Math.min((total / this.TARGET_POINTS) * 100, 100);
        this.pointsProgressBar.style.width = `${percentage}%`;

        // Update colors based on status
        this.remainingPointsSpan.classList.remove('warning', 'error');
        this.pointsProgressBar.classList.remove('warning', 'error', 'complete');

        if (total === this.TARGET_POINTS) {
            // Perfect!
            this.pointsProgressBar.classList.add('complete');
            this.showPointsAlert('success', '¡Perfecto! Tienes exactamente 50 puntos asignados.');
        } else if (total > this.TARGET_POINTS) {
            // Over budget
            this.remainingPointsSpan.classList.add('error');
            this.pointsProgressBar.classList.add('error');
            this.showPointsAlert('error', `Tienes ${total - this.TARGET_POINTS} puntos de más. Reduce los puntos.`);
        } else if (total > 0 && remaining <= 10) {
            // Close to target
            this.remainingPointsSpan.classList.add('warning');
            this.pointsProgressBar.classList.add('warning');
            this.showPointsAlert('warning', `Te faltan ${remaining} puntos para completar los 50.`);
        } else {
            // Just remove any existing alert
            this.hidePointsAlert();
        }

        // Validate compile/generate buttons
        if (total === this.TARGET_POINTS) {
            this.compileBtn.disabled = false;
            this.generateBtn.disabled = false;
            this.compileBtn.title = "Generar PDF";
            this.generateBtn.title = "Generar código LaTeX";
        } else {
            this.compileBtn.disabled = true;
            this.generateBtn.disabled = true;
            this.compileBtn.title = 'Debes asignar exactamente 50 puntos';
            this.generateBtn.title = 'Debes asignar exactamente 50 puntos';
        }
    }

    showPointsAlert(type, message) {
        // Remove existing alert
        const existing = this.selectedList.querySelector('.alert-box');
        if (existing) existing.remove();

        // Create new alert at the top
        const alert = document.createElement('div');
        alert.className = `alert-box ${type}`;

        const icon = type === 'success' ? 'ri-checkbox-circle-line' :
            type === 'error' ? 'ri-error-warning-line' :
                'ri-information-line';

        alert.innerHTML = `<i class="${icon}"></i><span>${message}</span>`;

        this.selectedList.insertBefore(alert, this.selectedList.firstChild);
    }

    hidePointsAlert() {
        const existing = this.selectedList.querySelector('.alert-box');
        if (existing) existing.remove();
    }

    // ==================== VERIFICACIÓN LATEX ====================
    validateLatex() {
        const issues = [];

        if (this.selectedQuestions.length === 0) {
            issues.push('No hay preguntas seleccionadas');
        }

        // Check total points
        const total = this.selectedQuestions.reduce((sum, q) => sum + q.points, 0);
        if (total !== this.TARGET_POINTS) {
            issues.push(`Los puntos totales deben sumar ${this.TARGET_POINTS} (actualmente: ${total})`);
        }

        // Check for unmatched braces
        const latex = this.generateLatex();
        const openBraces = (latex.match(/\{/g) || []).length;
        const closeBraces = (latex.match(/\}/g) || []).length;

        if (openBraces !== closeBraces) {
            issues.push(`Llaves desbalanceadas: ${openBraces} abiertas, ${closeBraces} cerradas`);
        }

        // Check for common LaTeX errors
        const commonErrors = [
            { pattern: /\$\$/g, message: 'Usa \\[ \\] en lugar de $$' },
            { pattern: /\\_(?![a-zA-Z])/g, message: 'Guiones bajos sin escapar' },
            { pattern: /\\begin\{[^}]+\}(?![\s\S]*\\end\{[^}]+\})/g, message: 'Ambiente sin cerrar' }
        ];

        commonErrors.forEach(({ pattern, message }) => {
            if (pattern.test(latex)) {
                issues.push(message);
            }
        });

        return {
            valid: issues.length === 0,
            issues: issues
        };
    }

    showValidation() {
        const validation = this.validateLatex();
        const container = this.latexCodeContainer;

        // Remove existing validation
        const existing = container.querySelector('.latex-validation');
        if (existing) existing.remove();

        const validationDiv = document.createElement('div');
        validationDiv.className = `latex-validation ${validation.valid ? 'success' : 'warning'}`;

        if (validation.valid) {
            validationDiv.innerHTML = `
                <div class="validation-title">
                    <i class="ri-checkbox-circle-line"></i> Validación exitosa
                </div>
                <p>No se encontraron problemas aparentes en el código LaTeX.</p>
            `;
        } else {
            validationDiv.innerHTML = `
                <div class="validation-title">
                    <i class="ri-error-warning-line"></i> Advertencias encontradas
                </div>
                <ul class="validation-list">
                    ${validation.issues.map(issue => `<li>${issue}</li>`).join('')}
                </ul>
            `;
        }

        container.insertBefore(validationDiv, container.firstChild);
    }

    // ==================== GENERACIÓN LATEX ====================
    generateLatex() {
        const config = {
            faculty: this.inputs.faculty.value,
            program: this.inputs.program.value,
            course: this.inputs.course.value,
            examType: this.inputs.examType.value,
            date: this.inputs.date.value,
            instructions: this.inputs.instructions.value.replace(/\n/g, '\\\\ '),
            examIntro: this.inputs.examIntro.value
        };

        const questionsLatex = this.selectedQuestions.map(q => `
\t\\item [{\\bfseries (${q.points} puntos)}]
\t${q.question}
\t
\t${q.latex}
`).join('\n');

        const marginTop = this.inputs.marginTop.value || '0.5';
        const marginBottom = this.inputs.marginBottom.value || '1.0';
        const marginLeft = this.inputs.marginLeft.value || '2.5';
        const marginRight = this.inputs.marginRight.value || '1.8';

        return `\\documentclass[11pt]{exam}
\\usepackage[utf8]{inputenc}		% Caracteres latinos
\\usepackage[activeacute,spanish]{babel}
\\usepackage{graphicx}
\\graphicspath{{/home/john/Documentos/FACULTADCnuevo2023Abril/FIGURASFNC2017/}}
\\usepackage{amsmath}
\\usepackage{amsfonts}
\\usepackage{amssymb}
\\usepackage{mathtools}
\\usepackage{geometry}
\\usepackage{makecell}			% Para personalizar las celdas de una tabla
\\usepackage[nohdr]{mathexam}	% Añadimos el paquete mathexam (sin header)

% Librerías para gráficas y visualización
\\usepackage{tikz}
\\usetikzlibrary{calc,arrows,shapes,patterns,positioning,decorations.pathreplacing}
\\usepackage{pgfplots}
\\pgfplotsset{compat=1.18}
\\usepackage{xcolor}
\\usepackage{colortbl}

% Configuración adicional para TikZ
\\tikzset{>=stealth}

\\geometry{
	a4paper,                    % Tamaño del documento
	hmargin = {${marginLeft}cm, ${marginRight}cm}, 	% Margen horizontal izquierdo, derecho
	vmargin = {${marginTop}cm, ${marginBottom}cm},	    % Margen vertical superior, inferior
	headsep = 4mm,				% Separación entre el encabezado y el texto
	head = 2.5cm,				% Tamaño del encabezado
	includeall,                 % incluye el encabezado, footer y notas dentro del tamaño del documento
	nomarginpar,	            % Elimina las notas
	foot = 1cm,                 % Tamaño del footer
	twoside,                	% Habilita el modo de impresión a doble cara
}

\\selectlanguage{spanish}        % Selecciona el idioma

\\pagestyle{headandfoot}         % Nuestro examen tendrá encabezado y pié

% DEFINIMOS EL ENCABEZADO
\\header{
	\\begin{tabular}{l c l}
		\\makecell{\\includegraphics[height=1.5cm]{LOGOUCES2023V22}} &
		\\makecell[l]{
			{\\bf Apellidos y Nombres:}\\enspace\\makebox[3.4in]{\\hrulefill}\\\\
			{\\bf ${config.course}} \\enspace\\makebox[0.2in]{-} {\\bf Fecha: ${config.date}}
			\\enspace\\makebox[0.2in]{-}{{\\bf ${config.examType}}}\\\\
	{\\bf Programa:}\\enspace\\makebox[1.1in]{\\hrulefill} {\\bf ${config.faculty}}\\\\
{\\bf ID ó C.C.}\\enspace\\makebox[1.4in]{\\hrulefill}}
\\end{tabular}}{}{}

% DEFINIMOS EL PIE
\\rfoot{Página \\thepage\\ de \\numpages}

% DOCUMENTO
\\begin{document}

\\ExamInstrBox{\\centering ${config.instructions}}

\\vspace{0.15cm}

${config.examIntro}

\\begin{enumerate}
${questionsLatex}
\\end{enumerate}

\\end{document}`;
    }

    updateLatexPreview() {
        this.latexOutput.textContent = this.generateLatex();
        this.showValidation();
    }

    // ==================== DESCARGA & COMPILACIÓN ====================
    downloadTex() {
        const latexContent = this.generateLatex();
        const blob = new Blob([latexContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `examen_${this.inputs.examType.value.replace(/\s+/g, '_')}.tex`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showCompileStatus('success', '✓ Archivo .tex descargado correctamente');
    }

    async checkServerAvailability() {
        try {
            const response = await fetch(`${this.serverUrl}/check-latex`);
            const data = await response.json();

            if (data.available) {
                this.compileBtn.disabled = false;
                console.log('✓ LaTeX compiler available:', data.version);
            } else {
                this.compileBtn.disabled = true;
                this.compileBtn.title = 'pdflatex no está instalado';
                console.warn('LaTeX compiler not found');
            }
        } catch (error) {
            this.compileBtn.disabled = true;
            this.compileBtn.title = 'Servidor no disponible. Ejecuta: npm start';
            console.warn('Server not available. Run: npm install && npm start');
        }
    }

    async compileToPDF() {


        const validation = this.validateLatex();

        if (!validation.valid) {
            this.showCompileStatus('error', '⚠ Corrige las advertencias antes de compilar');
            this.updateLatexPreview(); // Show validation
            this.latexCodeContainer.classList.remove('hidden');
            return;
        }

        this.showCompileStatus('loading', '⏳ Compilando LaTeX a PDF...');
        this.compileBtn.disabled = true;

        try {
            const latexContent = this.generateLatex();
            const filename = this.inputs.examType.value.replace(/\s+/g, '_');

            const response = await fetch(`${this.serverUrl}/compile-latex`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ latexContent, filename })
            });

            const data = await response.json();

            if (data.success) {
                // Create PDF Blob
                const pdfBlob = this.base64ToBlob(data.pdf, 'application/pdf');

                // Store for download
                this.currentPdfBlob = pdfBlob;
                this.currentPdfFilename = data.filename;

                // Show preview
                this.showPdfPreview(pdfBlob);

                this.showCompileStatus('success', '✓ PDF generado correctamente. Vista previa disponible.');
            } else {
                this.showCompileStatus('error', `✗ Error de compilación. Revisa el log.`);
                console.error('Compilation error:', data.log);
            }
        } catch (error) {
            this.showCompileStatus('error', '✗ Error de conexión con el servidor');
            console.error('Server error:', error);
        } finally {
            this.compileBtn.disabled = false;
        }
    }

    showPdfPreview(pdfBlob) {
        // Create blob URL
        const url = URL.createObjectURL(pdfBlob);

        // Set iframe source
        this.pdfPreviewFrame.src = url;

        // Show modal
        this.pdfPreviewModal.classList.remove('hidden');

        // Clean up old URL when modal is closed
        this.pdfPreviewModal.addEventListener('transitionend', () => {
            if (this.pdfPreviewModal.classList.contains('hidden')) {
                URL.revokeObjectURL(url);
            }
        }, { once: true });
    }

    closePdfPreview() {
        this.pdfPreviewModal.classList.add('hidden');
        this.pdfPreviewFrame.src = '';
    }

    downloadCurrentPdf() {
        if (!this.currentPdfBlob || !this.currentPdfFilename) {
            alert('No hay PDF disponible para descargar');
            return;
        }

        const url = URL.createObjectURL(this.currentPdfBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = this.currentPdfFilename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showCompileStatus('success', '✓ PDF descargado correctamente');
    }

    base64ToBlob(base64, type) {
        const binaryString = window.atob(base64);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
        }
        return new Blob([bytes], { type: type });
    }

    showCompileStatus(type, message) {
        this.compileStatus.className = `compile-status show ${type}`;
        this.compileStatus.textContent = message;

        setTimeout(() => {
            this.compileStatus.classList.remove('show');
        }, 5000);
    }

    // ==================== PLANTILLAS & DISTRIBUCIÓN ====================
    autoDistributePoints() {
        if (this.selectedQuestions.length === 0) {
            alert('Primero selecciona algunas preguntas');
            return;
        }

        const count = this.selectedQuestions.length;
        const basePoints = Math.floor(this.TARGET_POINTS / count);
        const remainder = this.TARGET_POINTS % count;

        // Distribute base points
        this.selectedQuestions.forEach((q, index) => {
            // First questions get the extra points from remainder
            q.points = basePoints + (index < remainder ? 1 : 0);
        });

        this.renderSelected();
        this.updateStats();
        this.saveToLocalStorage();
    }

    openQuickAssignModal() {
        if (this.selectedQuestions.length === 0) {
            alert('Primero selecciona algunas preguntas');
            return;
        }
        this.quickAssignModal.classList.remove('hidden');
        this.customPointsInput.value = '';
    }

    closeQuickAssignModal() {
        this.quickAssignModal.classList.add('hidden');
    }

    assignPointsToAll(points) {
        if (this.selectedQuestions.length === 0) {
            alert('No hay preguntas seleccionadas');
            return;
        }

        // Assign the same points to all questions
        this.selectedQuestions.forEach(q => {
            q.points = points;
        });

        const total = points * this.selectedQuestions.length;

        // Show preview
        const previewDiv = document.getElementById('assignmentPreview');
        const previewText = document.getElementById('previewText');
        previewDiv.style.display = 'block';
        previewText.textContent = `${this.selectedQuestions.length} preguntas × ${points} pts = ${total} puntos totales`;

        // Update UI
        this.renderSelected();
        this.updateStats();
        this.saveToLocalStorage();

        // Close modal after a moment
        setTimeout(() => {
            this.closeQuickAssignModal();
        }, 1500);
    }

    openTemplateModal() {
        this.templateModal.classList.remove('hidden');
    }

    closeModal() {
        this.templateModal.classList.add('hidden');
    }

    applyTemplate(templateName) {
        const templates = {
            'quiz-simple': {
                count: 5,
                points: [10, 10, 10, 10, 10]
            },
            'quiz-variado': {
                count: 6,
                points: [5, 5, 5, 10, 10, 15]
            },
            'parcial': {
                count: 2,
                points: [25, 25]
            },
            'examen-completo': {
                count: 10,
                points: [5, 5, 5, 5, 5, 5, 5, 5, 5, 5]
            },
            'mixto': {
                count: 6,
                points: [5, 5, 5, 5, 15, 15]
            },
            'personalizado': {
                count: 0,
                points: []
            }
        };

        const template = templates[templateName];
        if (!template) return;

        if (templateName === 'personalizado') {
            this.closeModal();
            alert('Selecciona manualmente tus preguntas y usa "Distribuir Equitativamente" o edita los puntos manualmente.');
            return;
        }

        // Check if we have enough questions in database
        if (window.questionsDatabase.length < template.count) {
            alert(`Necesitas al menos ${template.count} preguntas en la base de datos.`);
            return;
        }

        // Clear current selection
        this.selectedQuestions = [];

        // Pick random questions and assign points
        const shuffled = [...window.questionsDatabase].sort(() => Math.random() - 0.5);
        for (let i = 0; i < template.count; i++) {
            const question = { ...shuffled[i], points: template.points[i] };
            this.selectedQuestions.push(question);
        }

        this.renderSelected();
        this.updateStats();
        this.saveToLocalStorage();
        this.closeModal();

        this.showCompileStatus('success', `Plantilla "${templateName}" aplicada correctamente`);
    }
}

// Initialize App when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.app = new App();
    });
} else {
    window.app = new App();
}
