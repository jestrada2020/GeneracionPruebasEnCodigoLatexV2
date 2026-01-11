import os
import json
import re

SOURCE_DIR = "/home/john/Documentos/FACULTADCnuevo2023Abril/"
CURRENT_QUESTIONS_FILE = "/home/john/Descargas/PaginaCreacionAutomaticaQuices y parciales/questions_local.js"
OUTPUT_FILE = "/home/john/Descargas/PaginaCreacionAutomaticaQuices y parciales/questions_local.js"

# Archivos principales solicitados por el usuario
PRINCIPAL_FILES = [
    "principalTallerMateUnoMod2.tex",
    "principalTallerMateTresMod2.tex",
    "principalCusoPython14Feb2024Mod1.tex",
    "principalTallerBioEstadísticaUnoMod2.tex",
    "principalTallerMateDosMod1.tex"
]

# Importar funciones del script original
import sys
sys.path.insert(0, os.path.dirname(__file__))
from import_questions import detect_required_libraries

def load_existing_questions():
    """Carga las preguntas existentes para evitar duplicados"""
    try:
        with open(CURRENT_QUESTIONS_FILE, 'r', encoding='utf-8') as f:
            content = f.read()
            # Extraer el array JSON
            match = re.search(r'export const localQuestions = (\[.*\]);', content, re.DOTALL)
            if match:
                questions = json.loads(match.group(1))
                # Crear set de filenames para verificación rápida
                existing_filenames = {q['filename'] for q in questions}
                return questions, existing_filenames
    except Exception as e:
        print(f"Error cargando preguntas existentes: {e}")

    return [], set()

def extract_included_files(principal_file):
    """Extrae la lista de archivos incluidos en un archivo principal"""
    included_files = []
    filepath = os.path.join(SOURCE_DIR, principal_file)

    try:
        with open(filepath, 'r', encoding='utf-8', errors='replace') as f:
            content = f.read()

        # Buscar \input{archivo} y \include{archivo}
        pattern = r'\\(?:input|include)\{([^}]+)\}'
        matches = re.findall(pattern, content)

        for match in matches:
            # Agregar .tex si no lo tiene
            if not match.endswith('.tex'):
                match += '.tex'
            included_files.append(match)

    except Exception as e:
        print(f"Error leyendo {principal_file}: {e}")

    return included_files

def parse_principal_files(max_per_principal=100):
    """Procesa archivos principales y extrae preguntas únicas"""

    # Cargar preguntas existentes
    existing_questions, existing_filenames = load_existing_questions()

    print(f"Preguntas existentes: {len(existing_questions)}")
    print(f"Archivos existentes: {len(existing_filenames)}")
    print()

    new_questions = []
    id_counter = 1000 + len(existing_questions)  # Continuar desde el último ID

    for principal_file in PRINCIPAL_FILES:
        print(f"\n📁 Procesando: {principal_file}")

        # Obtener archivos incluidos
        included_files = extract_included_files(principal_file)
        print(f"   Archivos incluidos encontrados: {len(included_files)}")

        count_this_principal = 0

        for included_file in included_files:
            if count_this_principal >= max_per_principal:
                break

            # Saltar si ya tenemos este archivo
            if included_file in existing_filenames:
                continue

            filepath = os.path.join(SOURCE_DIR, included_file)

            if not os.path.exists(filepath):
                continue

            try:
                with open(filepath, 'r', encoding='utf-8', errors='replace') as f:
                    content = f.read().strip()

                # Extraer contenido
                doc_pattern = re.compile(r'\\begin\{document\}(.*?)\\end\{document\}', re.DOTALL)
                match = doc_pattern.search(content)
                if match:
                    latex_body = match.group(1).strip()
                else:
                    if "\\documentclass" in content:
                        continue
                    latex_body = content

                if not latex_body or len(latex_body) < 50:
                    continue

                # Categorización (simple basada en nombre de archivo)
                category = categorize_file(included_file, principal_file)
                tags = []

                # Detectar gráficas
                has_graphics = bool(detect_required_libraries(latex_body))
                if has_graphics:
                    tags.append("Gráficas")

                # Puntos por categoría
                points = assign_points(category)

                # Descripción
                first_lines = latex_body.strip().split('\n')[:3]
                description = ' '.join(first_lines).strip()[:100]
                if not description:
                    description = f"Pregunta de {principal_file}"

                new_questions.append({
                    "id": id_counter,
                    "filename": included_file,
                    "category": category,
                    "tags": tags,
                    "difficulty": "Medio",
                    "points": points,
                    "question": description,
                    "latex": latex_body,
                    "has_graphics": has_graphics,
                    "source": principal_file  # Rastrear origen
                })

                id_counter += 1
                count_this_principal += 1
                existing_filenames.add(included_file)  # Evitar duplicados en este run

            except Exception as e:
                pass

        print(f"   ✅ Preguntas nuevas agregadas: {count_this_principal}")

    # Combinar preguntas existentes con nuevas
    all_questions = existing_questions + new_questions

    # Guardar
    js_content = f"export const localQuestions = {json.dumps(all_questions, indent=4, ensure_ascii=False)};"

    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        f.write(js_content)

    print(f"\n{'='*60}")
    print(f"✅ Preguntas existentes: {len(existing_questions)}")
    print(f"✅ Preguntas nuevas agregadas: {len(new_questions)}")
    print(f"✅ TOTAL: {len(all_questions)}")
    print(f"{'='*60}")

    # Estadísticas por categoría de las nuevas
    category_stats = {}
    for q in new_questions:
        cat = q['category']
        category_stats[cat] = category_stats.get(cat, 0) + 1

    print("\n📊 Distribución de nuevas preguntas por categoría:")
    for cat, count in sorted(category_stats.items(), key=lambda x: -x[1]):
        print(f"   {cat}: {count}")

def categorize_file(filename, principal_file):
    """Categoriza un archivo basándose en su nombre y archivo principal"""
    lower_name = filename.lower()
    principal_lower = principal_file.lower()

    # Por archivo principal
    if 'bioestadistica' in principal_lower or 'bioest' in lower_name:
        return "Estadística"
    elif 'python' in principal_lower or 'python' in lower_name:
        return "Programación"
    elif 'matematres' in principal_lower:
        return "Cálculo"
    elif 'matedos' in principal_lower:
        return "Cálculo Integral"
    elif 'mateuno' in principal_lower:
        # Matemáticas básicas - categorizar por contenido
        if any(word in lower_name for word in ['trigo', 'seno', 'coseno', 'angulo']):
            return "Trigonometría"
        elif any(word in lower_name for word in ['geometr', 'triangul', 'circul']):
            return "Geometría"
        elif any(word in lower_name for word in ['ecuacion', 'algebra']):
            return "Álgebra"
        elif any(word in lower_name for word in ['funcion', 'graf', 'dominio']):
            return "Cálculo"
        else:
            return "Matemáticas"

    # Por contenido del nombre
    if any(word in lower_name for word in ['diferencial', 'edo']):
        return "Ecuaciones Diferenciales"
    elif any(word in lower_name for word in ['integral', 'antiderivada']):
        return "Cálculo Integral"
    elif any(word in lower_name for word in ['derivada', 'limite']):
        return "Cálculo"
    elif any(word in lower_name for word in ['matriz', 'vector', 'lineal']):
        return "Álgebra Lineal"
    elif any(word in lower_name for word in ['estadist', 'probabilidad']):
        return "Estadística"

    return "Matemáticas"

def assign_points(category):
    """Asigna puntos según la categoría"""
    points_map = {
        "Ecuaciones Diferenciales": 20,
        "Cálculo en Varias Variables": 20,
        "Cálculo Integral": 15,
        "Álgebra Lineal": 15,
        "Análisis Numérico": 15,
        "Cálculo": 12.5,
        "Estadística": 12.5,
        "Programación": 10,
        "Matemáticas": 10,
        "Trigonometría": 8,
        "Geometría": 8,
        "Álgebra": 8,
        "Aritmética": 6
    }
    return points_map.get(category, 10)

if __name__ == "__main__":
    parse_principal_files(max_per_principal=100)
