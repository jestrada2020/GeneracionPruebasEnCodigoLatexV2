const express = require('express');
const multer = require('multer');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const upload = multer({ dest: 'temp/' });

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Endpoint para compilar LaTeX
app.post('/compile-latex', express.json({ limit: '10mb' }), (req, res) => {
    const { latexContent, filename } = req.body;

    if (!latexContent) {
        return res.status(400).json({ error: 'No LaTeX content provided' });
    }

    const tempDir = path.join(__dirname, 'temp');
    if (!fs.existsSync(tempDir)) {
        fs.mkdirSync(tempDir);
    }

    const timestamp = Date.now();
    const baseName = `exam_${timestamp}`;
    const texPath = path.join(tempDir, `${baseName}.tex`);
    const pdfPath = path.join(tempDir, `${baseName}.pdf`);

    // Escribir archivo .tex
    fs.writeFileSync(texPath, latexContent, 'utf8');

    // Compilar con pdflatex (2 pasadas para referencias)
    const compileCommand = `cd "${tempDir}" && pdflatex -interaction=nonstopmode "${baseName}.tex" && pdflatex -interaction=nonstopmode "${baseName}.tex"`;

    exec(compileCommand, (error, stdout, stderr) => {
        // Leer el log para errores
        const logPath = path.join(tempDir, `${baseName}.log`);
        let logContent = '';

        if (fs.existsSync(logPath)) {
            logContent = fs.readFileSync(logPath, 'utf8');
        }

        // Verificar si el PDF fue generado
        if (fs.existsSync(pdfPath)) {
            // Leer el PDF como buffer
            const pdfBuffer = fs.readFileSync(pdfPath);

            // Limpiar archivos temporales (excepto PDF)
            const extensions = ['.tex', '.aux', '.log', '.out'];
            extensions.forEach(ext => {
                const file = path.join(tempDir, `${baseName}${ext}`);
                if (fs.existsSync(file)) {
                    fs.unlinkSync(file);
                }
            });

            // Enviar PDF como base64
            res.json({
                success: true,
                pdf: pdfBuffer.toString('base64'),
                filename: `${filename || 'examen'}.pdf`,
                log: logContent
            });

            // Limpiar PDF después de enviarlo
            setTimeout(() => {
                if (fs.existsSync(pdfPath)) {
                    fs.unlinkSync(pdfPath);
                }
            }, 5000);

        } else {
            // Compilación falló
            res.status(500).json({
                success: false,
                error: 'PDF compilation failed',
                log: logContent,
                stdout: stdout,
                stderr: stderr
            });
        }
    });
});

// Endpoint para verificar si pdflatex está instalado
app.get('/check-latex', (req, res) => {
    exec('pdflatex --version', (error, stdout) => {
        if (error) {
            res.json({
                available: false,
                message: 'pdflatex not found. Please install TeXLive or MiKTeX.'
            });
        } else {
            res.json({
                available: true,
                version: stdout.split('\n')[0]
            });
        }
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log(`📄 Open index.html in your browser`);
});
