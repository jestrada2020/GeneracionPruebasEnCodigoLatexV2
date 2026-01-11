#!/usr/bin/env python3
import json
import re

def clean_latex_content(latex_content):
    """
    Limpia el contenido LaTeX removiendo preámbulos y comandos innecesarios.
    """
    # Remover \maketitle
    latex_content = re.sub(r'\\maketitle\s*', '', latex_content)

    # Remover secciones de instrucciones genéricas al inicio
    latex_content = re.sub(
        r'\\section\*\{Instrucciones\}.*?(?=\\section|\\subsection|\\begin\{enumerate\}|\\begin\{itemize\})',
        '', latex_content, flags=re.DOTALL | re.IGNORECASE
    )

    # Remover introducciones muy largas (más de 500 caracteres antes del primer ejercicio)
    intro_match = re.search(r'^(.*?)(?=\\item|\\textbf\{Ejercicio|\\textbf\{Enunciado|\\subsection)',
                            latex_content, re.DOTALL)
    if intro_match and len(intro_match.group(1)) > 500:
        latex_content = latex_content[intro_match.end(1):]

    return latex_content.strip()

def is_valid_question(latex_content):
    """
    Determina si el contenido LaTeX es una pregunta válida.
    """
    if not latex_content or len(latex_content.strip()) < 60:
        return False

    # Limpiar primero
    cleaned = clean_latex_content(latex_content)

    if len(cleaned) < 50:
        return False

    # Patrones que indican contenido NO VÁLIDO (muy restrictivos)
    invalid_patterns = [
        r'^\\foreach\s+\\[a-z]\s+in\s+\{.*\}.*\\foreach',  # Doble foreach = generación automática
        r'^\s*\\begin\{tikzpicture\}.*\\end\{tikzpicture\}\s*$',  # SOLO TikZ sin texto
        r'^\\%.*\\%.*\\%',  # Solo comentarios múltiples
    ]

    for pattern in invalid_patterns:
        if re.search(pattern, cleaned.strip(), re.MULTILINE | re.DOTALL):
            return False

    # Rechazar si es SOLO una explicación metodológica sin ejercicios
    if re.search(r'Para explicar.*procedemos', cleaned, re.IGNORECASE) and not re.search(r'\\item', cleaned):
        return False

    # Patrones que indican contenido VÁLIDO (enunciados de preguntas)
    valid_keywords = [
        r'\\item',  # Cualquier item (más flexible)
        r'\\textbf\{Enunciado',
        r'\\textbf\{Ejercicio',
        r'\\textbf\{Pregunta',
        r'\\subsection\*?\{Ejercicio',
        r'\bCalcul[ea]',
        r'\bDetermin[ea]',
        r'\bResu[ea]lv[ea]',
        r'\bDemuest[ra]',
        r'\bEncuentr[ea]',
        r'\bHall[ea]',
        r'\bGrafiq?u?e',
        r'\bDibuj[ea]',
        r'\bExpliq?u?e',
        r'\bAnalic[ea]',
        r'\bVerifiq?u?e',
        r'\bCompru[ea]b[ea]',
        r'\bSimplific?a',
        r'\bResuelv[ea] (los?|las?|el|la) siguientes?',
        r'\bRealiz[ae] (los?|las?|el|la) siguientes?',
        r'Se tiene que',
        r'Dada? (la|el)',
        r'Dado (el|la)',
        r'Considere',
        r'Sea [A-Z]',
        r'Sean',
        r'Suponga que',
        r'Si .*entonces',
    ]

    has_valid_keyword = any(re.search(pattern, cleaned, re.IGNORECASE) for pattern in valid_keywords)

    return has_valid_keyword

def extract_meaningful_description(latex_content, max_length=150):
    """
    Extrae una descripción significativa del contenido LaTeX.
    """
    # Buscar primero \textbf{Enunciado:}
    enunciado_match = re.search(r'\\textbf\{Enunciado:?\}(.{20,200})', latex_content, re.IGNORECASE | re.DOTALL)
    if enunciado_match:
        desc = enunciado_match.group(1).strip()
        desc = re.sub(r'\\[a-zA-Z]+(\[.*?\])?\{([^}]*)\}', r'\2', desc)
        desc = re.sub(r'[\$\{\}\[\]\\]', '', desc).strip()
        return desc[:max_length]

    # Buscar \item seguido de texto
    item_match = re.search(r'\\item\s+([A-Z][^\\]{20,200})', latex_content)
    if item_match:
        desc = item_match.group(1).strip()
        desc = re.sub(r'[\$\{\}\[\]\\]', '', desc).strip()
        return desc[:max_length]

    # Buscar primer texto sustancial
    lines = latex_content.split('\n')
    for line in lines:
        if len(line.strip()) < 20:
            continue
        if re.match(r'^\s*\\(section|subsection|maketitle|begin|end)', line):
            continue
        desc = re.sub(r'\\[a-zA-Z]+(\[.*?\])?\{([^}]*)\}', r'\2', line)
        desc = re.sub(r'[\$\{\}\[\]\\%]', '', desc).strip()
        if len(desc) > 20:
            return desc[:max_length]

    return "Pregunta matemática"

def clean_questions_database(input_file, output_file):
    """
    Limpia el banco de preguntas eliminando contenido no válido.
    """
    print("📖 Leyendo archivo de preguntas...")

    with open(input_file, 'r', encoding='utf-8') as f:
        content = f.read()
        match = re.search(r'export const localQuestions = (\[.*\]);', content, re.DOTALL)
        if not match:
            print("❌ No se pudo parsear el archivo")
            return

        questions = json.loads(match.group(1))

    print(f"📊 Total de preguntas en el banco: {len(questions)}")

    # Filtrar preguntas válidas
    valid_questions = []
    invalid_questions = []

    for q in questions:
        latex = q.get('latex', '')
        if is_valid_question(latex):
            # Limpiar el LaTeX
            cleaned_latex = clean_latex_content(latex)
            q['latex'] = cleaned_latex
            # Mejorar la descripción
            q['question'] = extract_meaningful_description(cleaned_latex)
            valid_questions.append(q)
        else:
            invalid_questions.append(q)

    print(f"✅ Preguntas válidas: {len(valid_questions)}")
    print(f"❌ Preguntas inválidas eliminadas: {len(invalid_questions)}")

    # Mostrar ejemplos de preguntas eliminadas
    print("\n📋 Ejemplos de preguntas eliminadas:")
    for i, q in enumerate(invalid_questions[:5], 1):
        print(f"\n{i}. ID: {q['id']} - {q.get('filename', 'N/A')}")
        print(f"   Categoría: {q.get('category', 'N/A')}")
        print(f"   Razón: {q.get('latex', '')[:100]}...")

    # Estadísticas por categoría
    category_stats = {}
    for q in valid_questions:
        cat = q.get('category', 'Sin categoría')
        category_stats[cat] = category_stats.get(cat, 0) + 1

    print("\n📊 Distribución de preguntas válidas por categoría:")
    for cat, count in sorted(category_stats.items(), key=lambda x: -x[1]):
        print(f"   {cat}: {count}")

    # Guardar archivo limpio
    js_content = f"export const localQuestions = {json.dumps(valid_questions, indent=4, ensure_ascii=False)};"

    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(js_content)

    print(f"\n✅ Archivo limpio guardado: {output_file}")
    print(f"📈 Total final: {len(valid_questions)} preguntas")

if __name__ == "__main__":
    INPUT_FILE = "questions_local.js"
    OUTPUT_FILE = "questions_local.js"

    # Crear backup primero
    import shutil
    backup_file = "questions_local_backup.js"
    shutil.copy(INPUT_FILE, backup_file)
    print(f"💾 Backup creado: {backup_file}\n")

    clean_questions_database(INPUT_FILE, OUTPUT_FILE)
