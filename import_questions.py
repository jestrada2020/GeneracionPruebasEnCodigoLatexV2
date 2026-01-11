import os
import json
import re

SOURCE_DIR = "/home/john/Documentos/FACULTADCnuevo2023Abril/"
OUTPUT_FILE = "/home/john/Descargas/PaginaCreacionAutomaticaQuices y parciales/questions_local.js"
MAX_QUESTIONS = 450  # Límite de preguntas a importar (350 existentes + 100 de aritmética)

# Librerías LaTeX necesarias para diferentes tipos de contenido
LATEX_LIBRARIES = {
    'tikz': r'\usepackage{tikz}',
    'pgfplots': r'\usepackage{pgfplots}',
    'graphicx': r'\usepackage{graphicx}',
    'amsmath': r'\usepackage{amsmath}',
    'amssymb': r'\usepackage{amssymb}',
    'geometry': r'\usepackage{geometry}',
    'xcolor': r'\usepackage{xcolor}',
    'calc': r'\usetikzlibrary{calc}',
    'arrows': r'\usetikzlibrary{arrows}',
    'shapes': r'\usetikzlibrary{shapes}',
    'patterns': r'\usetikzlibrary{patterns}',
}

def detect_required_libraries(latex_content):
    """Detecta qué librerías LaTeX son necesarias basándose en el contenido"""
    required_libs = set()

    # Detectar TikZ
    if re.search(r'\\begin\{tikzpicture\}', latex_content, re.IGNORECASE):
        required_libs.add('tikz')
        # TikZ libraries adicionales
        if re.search(r'\\draw.*arc', latex_content):
            required_libs.add('arrows')
        if re.search(r'(rectangle|circle|ellipse)', latex_content):
            required_libs.add('shapes')
        if 'calc' in latex_content or '$(' in latex_content:
            required_libs.add('calc')
        if 'pattern' in latex_content:
            required_libs.add('patterns')

    # Detectar pgfplots
    if re.search(r'\\begin\{axis\}', latex_content, re.IGNORECASE):
        required_libs.add('pgfplots')
        required_libs.add('tikz')

    # Detectar graphicx (imágenes)
    if re.search(r'\\includegraphics', latex_content, re.IGNORECASE):
        required_libs.add('graphicx')

    # Detectar matemáticas avanzadas
    if re.search(r'\\(frac|sum|int|prod|lim|sqrt)', latex_content):
        required_libs.add('amsmath')

    # Detectar símbolos matemáticos especiales
    if re.search(r'\\(mathbb|mathcal|mathfrak)', latex_content):
        required_libs.add('amssymb')
        required_libs.add('amsmath')

    # Detectar colores
    if re.search(r'(\\color|\\textcolor|\\definecolor|color=)', latex_content):
        required_libs.add('xcolor')

    return required_libs

def add_latex_headers(latex_content):
    """Agrega los headers LaTeX necesarios si no están presentes"""
    required_libs = detect_required_libraries(latex_content)

    if not required_libs:
        return latex_content

    # Crear el preámbulo con las librerías necesarias
    preamble_lines = []

    # Agregar usepackages principales
    main_packages = ['tikz', 'pgfplots', 'graphicx', 'amsmath', 'amssymb', 'xcolor', 'geometry']
    for pkg in main_packages:
        if pkg in required_libs:
            preamble_lines.append(LATEX_LIBRARIES[pkg])

    # Agregar tikzlibraries
    tikz_libs = ['calc', 'arrows', 'shapes', 'patterns']
    tikz_lib_commands = []
    for lib in tikz_libs:
        if lib in required_libs:
            tikz_lib_commands.append(lib)

    if tikz_lib_commands:
        preamble_lines.append(f"\\usetikzlibrary{{{','.join(tikz_lib_commands)}}}")

    # Agregar pgfplots settings si es necesario
    if 'pgfplots' in required_libs:
        preamble_lines.append(r'\pgfplotsset{compat=1.18}')

    # Crear el contenido completo con encabezado
    preamble = '\n'.join(preamble_lines)

    # Agregar comentario indicativo
    header_comment = "% Librerías LaTeX agregadas automáticamente\n"

    return f"{header_comment}{preamble}\n\n{latex_content}"

def parse_latex_files():
    questions = []
    id_counter = 1000 # Start IDs from 1000 to avoid conflicts with static DB

    if not os.path.exists(SOURCE_DIR):
        print(f"Error: Directory {SOURCE_DIR} not found.")
        return

    # Get all .tex files
    all_files = [f for f in os.listdir(SOURCE_DIR) if f.endswith(".tex")]

    # Filter out unwanted files
    filtered_files = []
    skip_keywords = ['principal', 'main', 'cartilla', 'bibliografia',
                     'capitulo', 'clase', 'calendario', 'competencia']

    # Keep certain taller files if they contain important topics
    important_topics = ['lineal', 'matriz', 'diferencial', 'integral', 'numerico',
                        'ecuacion', 'vector', 'estadist', 'probabilidad', 'sistema',
                        'derivada', 'limite', 'trigono', 'geometr', 'aritme', 'fraccion',
                        'decimal', 'multiplic', 'division', 'suma', 'resta']

    for filename in all_files:
        lower_name = filename.lower()

        # Skip if contains unwanted keywords, unless it has important topics
        has_skip = any(keyword in lower_name for keyword in skip_keywords)
        has_important = any(topic in lower_name for topic in important_topics)

        if has_skip and not has_important:
            continue

        filtered_files.append(filename)

    # PRIORIZAR archivos de Aritmética: ordenar para que archivos con "aritme" aparezcan primero
    def priority_sort(filename):
        lower = filename.lower()
        # Prioridad 0 (más alta): contiene "aritme"
        if 'aritme' in lower:
            return 0
        # Prioridad 1: contiene otros temas importantes de aritmética
        elif any(word in lower for word in ['fraccion', 'decimal', 'mcd', 'mcm', 'porcentaje']):
            return 1
        # Prioridad 2: resto de archivos
        else:
            return 2

    filtered_files.sort(key=priority_sort)

    print(f"Total archivos .tex encontrados: {len(all_files)}")
    print(f"Archivos después de filtrar: {len(filtered_files)}")
    print(f"Priorizando archivos de Aritmética...")
    print(f"Importando hasta {MAX_QUESTIONS} preguntas...")

    count = 0
    for filename in filtered_files:
        if count >= MAX_QUESTIONS:
            break

        filepath = os.path.join(SOURCE_DIR, filename)
        
        try:
            with open(filepath, 'r', encoding='utf-8', errors='replace') as f:
                content = f.read().strip()
                
                # Extract content inside \begin{document} ... \end{document}
                doc_pattern = re.compile(r'\\begin\{document\}(.*?)\\end\{document\}', re.DOTALL)
                match = doc_pattern.search(content)
                if match:
                    latex_body = match.group(1).strip()
                else:
                    # If no document environment, assume snippet (unless it starts with \documentclass)
                    if "\\documentclass" in content:
                        # Skip files that are full documents but matching failed (safety)
                        print(f"Skipping {filename}: contains \\documentclass but parse failed.")
                        continue
                    latex_body = content

                # Enhanced categorization based on filename keywords
                category = "Matemáticas"  # Default category
                tags = []

                lower_name = filename.lower()

                # Aritmética (PRIORIDAD ALTA - debe evaluarse primero)
                if any(word in lower_name for word in ['aritme', 'fraccion', 'decimal', 'porcentaje', 'mcd', 'mcm', 'divisibilidad', 'primo', 'multiplo']):
                    category = "Aritmética"
                    if 'fraccion' in lower_name:
                        tags.append("Fracciones")
                    if 'decimal' in lower_name:
                        tags.append("Decimales")
                    if 'division' in lower_name:
                        tags.append("División")
                    if 'multiplic' in lower_name or 'producto' in lower_name:
                        tags.append("Multiplicación")
                    if 'suma' in lower_name or 'adicion' in lower_name:
                        tags.append("Suma")
                    if 'resta' in lower_name or 'sustraccion' in lower_name:
                        tags.append("Resta")
                    if 'mcd' in lower_name or 'mcm' in lower_name:
                        tags.append("MCD y MCM")
                    if 'porcentaje' in lower_name or 'percent' in lower_name:
                        tags.append("Porcentajes")

                # Ecuaciones Diferenciales
                elif any(word in lower_name for word in ['diferencial', 'edif', 'edo', 'edp']):
                    category = "Ecuaciones Diferenciales"
                    if 'ordinaria' in lower_name:
                        tags.append("EDO")
                    elif 'parcial' in lower_name:
                        tags.append("EDP")

                # Cálculo en Varias Variables
                elif any(word in lower_name for word in ['multivariable', 'variasvar', 'variasvariable', 'parciales']):
                    category = "Cálculo en Varias Variables"
                    tags.append("Multivariable")

                # Cálculo Integral
                elif any(word in lower_name for word in ['integral', 'integracion', 'antiderivada']):
                    category = "Cálculo Integral"
                    tags.append("Integración")

                # Cálculo (general/diferencial)
                elif any(word in lower_name for word in ['derivada', 'limite', 'continuidad', 'calculo1', 'calculoi']):
                    category = "Cálculo"
                    tags.append("Cálculo Diferencial")

                # Álgebra Lineal
                elif any(word in lower_name for word in ['matriz', 'matrices', 'vector', 'lineal', 'determinante', 'eigenval', 'autovalor', 'sistema2por2', 'sistema3por3', 'sistemaslineales']):
                    category = "Álgebra Lineal"
                    if 'matriz' in lower_name or 'matrices' in lower_name:
                        tags.append("Matrices")
                    if 'vector' in lower_name:
                        tags.append("Vectores")
                    if 'sistema' in lower_name or '2por2' in lower_name or '3por3' in lower_name:
                        tags.append("Sistemas de Ecuaciones")

                # Análisis Numérico
                elif any(word in lower_name for word in ['numerico', 'numerica', 'metodosnumericos', 'aproximacion', 'error']):
                    category = "Análisis Numérico"
                    tags.append("Métodos Numéricos")

                # Álgebra (básica)
                elif any(word in lower_name for word in ['factorizar', 'factor', 'polinomio']):
                    category = "Álgebra"
                    tags.append("Factorización")
                elif any(word in lower_name for word in ['potencia', 'exponente']):
                    category = "Álgebra"
                    tags.append("Potenciación")
                elif any(word in lower_name for word in ['ecuacion', 'ecuac']):
                    category = "Álgebra"
                    tags.append("Ecuaciones")
                elif any(word in lower_name for word in ['raiz', 'radical']):
                    category = "Álgebra"
                    tags.append("Radicales")

                # Trigonometría
                elif any(word in lower_name for word in ['trigo', 'seno', 'coseno', 'tangente', 'sen', 'cos', 'tan']):
                    category = "Trigonometría"
                    tags.append("Funciones Trigonométricas")

                # Geometría
                elif any(word in lower_name for word in ['circul', 'triangul', 'geometr', 'poligono', 'area', 'perimetro']):
                    category = "Geometría"
                    tags.append("Figuras Geométricas")

                # Estadística
                elif any(word in lower_name for word in ['bioest', 'estadist', 'probabilidad', 'distribucion', 'muestral', 'hipotesis']):
                    category = "Estadística"
                    if 'bioest' in lower_name:
                        tags.append("Bioestadística")
                    if 'probabilidad' in lower_name:
                        tags.append("Probabilidad")

                # Programación
                elif any(word in lower_name for word in ['python', 'prog', 'codigo', 'algoritmo', 'java', 'cpp']):
                    category = "Programación"
                    if 'python' in lower_name:
                        tags.append("Python")
                    elif 'java' in lower_name:
                        tags.append("Java")

                # Matemáticas generales
                elif any(word in lower_name for word in ['producto', 'division', 'suma', 'resta']):
                    category = "Matemáticas"
                    tags.append("Operaciones Básicas")

                # Graficación y funciones
                elif any(word in lower_name for word in ['grafica', 'funcion', 'plot']):
                    if 'varias' in lower_name or 'multi' in lower_name:
                        category = "Cálculo en Varias Variables"
                    else:
                        category = "Cálculo"
                    tags.append("Gráficas")

                # Parciales/Quiz
                if 'parcial' in lower_name:
                    tags.append("Parcial")
                elif 'quiz' in lower_name:
                    tags.append("Quiz")

                # Difficulty guess
                difficulty = "Medio"
                if "solucion" in lower_name:
                     tags.append("Solucionario")
                     difficulty = "N/A"

                # Default points based on category
                points = 10
                if category in ["Ecuaciones Diferenciales", "Cálculo en Varias Variables"]:
                    points = 20
                elif category in ["Cálculo Integral", "Álgebra Lineal", "Análisis Numérico"]:
                    points = 15
                elif category == "Cálculo":
                    points = 12.5
                elif category == "Estadística":
                    points = 12.5
                elif category == "Programación":
                    points = 10
                elif category in ["Trigonometría", "Geometría"]:
                    points = 8
                elif category == "Álgebra":
                    points = 8
                elif category == "Aritmética":
                    points = 6

                # Extract first line or meaningful description
                first_lines = latex_body.strip().split('\n')[:3]
                description = ' '.join(first_lines).strip()[:100]
                if not description:
                    description = f"Pregunta importada de {filename}"

                # Detectar si la pregunta tiene gráficas (pero NO agregar headers)
                # Los headers ya están en el documento principal (app.js)
                has_graphics = bool(detect_required_libraries(latex_body))
                if has_graphics:
                    if "Gráficas" not in tags:
                        tags.append("Gráficas")

                # Usar latex_body SIN headers adicionales (evita duplicación)
                questions.append({
                    "id": id_counter,
                    "filename": filename,
                    "category": category,
                    "tags": tags,
                    "difficulty": difficulty,
                    "points": points,
                    "question": description,
                    "latex": latex_body,  # Sin headers - el documento principal los tiene
                    "has_graphics": has_graphics
                })

                id_counter += 1
                count += 1
                
        except Exception as e:
            print(f"Error reading {filename}: {e}")

    # Write to JS file
    js_content = f"export const localQuestions = {json.dumps(questions, indent=4, ensure_ascii=False)};"

    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        f.write(js_content)

    # Estadísticas sobre gráficas
    questions_with_graphics = sum(1 for q in questions if q.get('has_graphics', False))

    print(f"\n{'='*60}")
    print(f"Successfully exported {len(questions)} questions to {OUTPUT_FILE}")
    print(f"{'='*60}")
    print(f"📊 Estadísticas:")
    print(f"   - Preguntas con gráficas/imágenes: {questions_with_graphics}")
    print(f"   - Preguntas sin gráficas: {len(questions) - questions_with_graphics}")
    print(f"   - Porcentaje con gráficas: {(questions_with_graphics/len(questions)*100):.1f}%")
    print(f"{'='*60}")

if __name__ == "__main__":
    parse_latex_files()
