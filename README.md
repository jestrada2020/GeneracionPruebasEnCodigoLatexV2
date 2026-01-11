# 📝 Generador de Exámenes LaTeX - Edición Pro

Aplicación web moderna para crear exámenes y quizzes en formato LaTeX con compilación automática a PDF.

## ✨ Características

### 🆕 Nuevas Funcionalidades

1. **Compilación Automática a PDF**
   - Compila archivos `.tex` directamente a PDF sin salir de la aplicación
   - Validación de sintaxis LaTeX antes de compilar
   - Mensajes de error detallados

2. **Persistencia con LocalStorage**
   - Guarda automáticamente tu trabajo
   - Restaura la configuración y preguntas seleccionadas al recargar

3. **Filtros Dinámicos**
   - Las categorías se generan automáticamente según el banco de preguntas
   - Búsqueda en tiempo real por texto y tags

4. **Drag & Drop Real**
   - Reordena las preguntas arrastrándolas
   - Indicadores visuales durante el arrastre

5. **Verificación de Sintaxis LaTeX**
   - Detecta llaves desbalanceadas
   - Identifica errores comunes de LaTeX
   - Advertencias antes de compilar

## 🚀 Instalación

### Requisitos

1. **Node.js** (v14 o superior)
2. **LaTeX** (TexLive en Linux, MiKTeX en Windows, MacTeX en macOS)

### Instalar LaTeX en Ubuntu/Debian:

```bash
sudo apt-get update
sudo apt-get install texlive-full
```

### Instalar dependencias de Node.js:

```bash
cd "PaginaCreacionAutomaticaQuices y parciales"
npm install
```

## 📦 Uso

### 1. Iniciar el servidor

```bash
npm start
```

El servidor se ejecutará en `http://localhost:3000`

### 2. Abrir la aplicación

Abre tu navegador y ve a:
```
http://localhost:3000/index.html
```

### 3. Flujo de trabajo

1. **Selecciona preguntas** del banco haciendo clic en ellas
2. **Configura** los detalles del examen (institución, curso, fecha)
3. **Reordena** las preguntas arrastrándolas
4. **Edita puntos** directamente en cada pregunta
5. **Compila a PDF** con un solo clic o **descarga el .tex**

## 🔧 Importar Preguntas

Para agregar preguntas desde archivos `.tex`:

```bash
python3 import_questions.py
```

Este script:
- Lee archivos `.tex` desde `/home/john/Documentos/FACULTADCnuevo2023Abril/`
- Extrae el contenido de `\begin{document}...\end{document}`
- Categoriza automáticamente por nombre de archivo
- Genera `questions_local.js`

### Personalizar la ruta:

Edita `import_questions.py` línea 5:

```python
SOURCE_DIR = "/ruta/a/tus/archivos/latex/"
```

## 📁 Estructura del Proyecto

```
├── index.html          # Interfaz principal
├── app.js             # Lógica de la aplicación (mejorada)
├── database.js        # Base de datos de preguntas
├── questions_local.js # Preguntas importadas (auto-generado)
├── style.css          # Estilos modernos
├── server.js          # Servidor Node.js para compilación
├── package.json       # Dependencias
├── import_questions.py # Script de importación
└── temp/              # Archivos temporales de compilación
```

## ⚙️ Características Técnicas

### Persistencia Automática

Cada cambio se guarda automáticamente en `localStorage`:
- Preguntas seleccionadas
- Configuración del examen
- Puntos personalizados

### Validación LaTeX

Detecta automáticamente:
- ✓ Llaves desbalanceadas `{ }`
- ✓ Uso de `$$` en lugar de `\[ \]`
- ✓ Ambientes sin cerrar
- ✓ Guiones bajos sin escapar

### Compilación

El servidor utiliza `pdflatex` con dos pasadas para:
- Resolver referencias cruzadas
- Generar tabla de contenidos
- Compilar ecuaciones correctamente

## 🎨 Atajos de Teclado

| Acción | Método |
|--------|--------|
| Añadir pregunta | Clic en tarjeta |
| Eliminar pregunta | Botón ❌ |
| Reordenar | Arrastrar y soltar |
| Buscar | Escribir en barra de búsqueda |

## 🐛 Solución de Problemas

### El botón "Compilar a PDF" está deshabilitado

**Causa:** pdflatex no está instalado o el servidor no está corriendo

**Solución:**
```bash
# Verificar si pdflatex está instalado
pdflatex --version

# Si no está instalado
sudo apt-get install texlive-full

# Reiniciar el servidor
npm start
```

### Error: "Servidor no disponible"

**Solución:**
```bash
# Instalar dependencias
npm install

# Iniciar servidor
npm start
```

### Las imágenes no aparecen en el PDF

**Causa:** La ruta `./FIGURASFNC2017/` no existe

**Solución:**
- Crea la carpeta en el mismo directorio del `.tex`
- O edita la ruta en `app.js` línea 414:

```javascript
\\graphicspath{{./TU_CARPETA_DE_IMAGENES/}}
```

### Error de compilación LaTeX

1. Haz clic en "Ver Código LaTeX Generado"
2. Revisa las advertencias de validación
3. Consulta la consola del navegador (F12) para ver el log completo

## 🔄 Actualizar el Banco de Preguntas

1. Agrega nuevos archivos `.tex` en tu carpeta de preguntas
2. Ejecuta:
   ```bash
   python3 import_questions.py
   ```
3. Recarga la página en el navegador

## 📝 Personalizar el Template LaTeX

Edita `app.js` método `generateLatex()` (línea 393-469) para:
- Cambiar el encabezado
- Modificar márgenes
- Agregar nuevos paquetes LaTeX
- Personalizar el formato

## 🤝 Contribuciones

Para agregar nuevas categorías, edita `database.js`:

```javascript
{
    id: 5,
    category: "Geometría",  // Nueva categoría
    tags: ["Círculos", "Áreas"],
    difficulty: "Medio",
    points: 20,
    question: "Tu pregunta aquí",
    latex: "\\[ tu \\ latex \\ aquí \\]"
}
```

Los filtros se actualizarán automáticamente.

## 📄 Licencia

MIT License - Libre para uso académico y personal.

## 💡 Tips

- **Guarda el progreso:** La app guarda automáticamente, pero puedes hacer backup exportando el `.tex`
- **Prueba la compilación:** Usa "Ver Código LaTeX" para revisar antes de compilar
- **Organiza por tags:** Usa tags descriptivos para facilitar la búsqueda
- **Puntos flexibles:** Puedes usar decimales (ej: 12.5 puntos)

---

**¿Problemas o sugerencias?** Abre un issue o contacta al desarrollador.
