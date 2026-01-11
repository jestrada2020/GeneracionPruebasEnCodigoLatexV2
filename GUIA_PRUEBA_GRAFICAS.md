# 🧪 Guía de Prueba de Gráficas

## 📋 Objetivo

Verificar que las preguntas con gráficas TikZ, PGFPlots e imágenes se compilen correctamente a PDF.

---

## 📊 Análisis del Banco de Preguntas

### Estadísticas:
```
Total de preguntas con gráficas: 133 (47% del banco)

Distribución por tipo:
├─ TikZ:        5 preguntas
├─ PGFPlots:    2 preguntas
├─ Imágenes:   21 preguntas
└─ Otras:     105 preguntas
```

---

## ✅ Paquetes LaTeX Incluidos en el Template

El template de la aplicación ya incluye todos los paquetes necesarios:

```latex
% Paquetes básicos
\usepackage{graphicx}
\usepackage{amsmath}
\usepackage{amssymb}
\usepackage{xcolor}

% TikZ y sus librerías
\usepackage{tikz}
\usetikzlibrary{calc,arrows,shapes,patterns,positioning,decorations.pathreplacing}

% PGFPlots
\usepackage{pgfplots}
\pgfplotsset{compat=1.18}

% Configuración TikZ
\tikzset{>=stealth}
```

**Conclusión:** ✅ El template está completo y bien configurado.

---

## 🧪 Página de Prueba Interactiva

### Acceso:
```
http://localhost:3000/test_graphics.html
```

### Funcionalidades:

#### 1. **Estadísticas en Tiempo Real**
- Muestra el total de preguntas con gráficas
- Desglosa por tipo (TikZ, PGFPlots, Imágenes)

#### 2. **Visualización de Preguntas**
- Lista todas las preguntas con gráficas
- Muestra ID, categoría y tipo
- Preview del código LaTeX

#### 3. **Selección Flexible**
- ✓ **Selección individual:** Clic en cada tarjeta
- ✓ **Seleccionar todas las TikZ:** Botón dedicado
- ✓ **Selección aleatoria:** 3 preguntas al azar

#### 4. **Compilación Directa**
- Compila las preguntas seleccionadas
- Genera PDF de prueba
- Descarga automática

---

## 📖 Cómo Usar la Página de Prueba

### Paso 1: Abrir la Página
```bash
# Opción 1: Navegador
http://localhost:3000/test_graphics.html

# Opción 2: Desde terminal
xdg-open http://localhost:3000/test_graphics.html
```

### Paso 2: Revisar Estadísticas
En la parte superior verás:
- Total de preguntas con gráficas
- Cantidad de TikZ
- Cantidad de PGFPlots
- Cantidad de imágenes

### Paso 3: Seleccionar Preguntas
Tienes 3 opciones:

**A) Selección Manual:**
- Haz clic en las tarjetas individuales
- Se marcarán en verde cuando estén seleccionadas

**B) Todas las TikZ:**
- Botón "✓ Seleccionar Todas las TikZ"
- Selecciona automáticamente las 5 preguntas TikZ

**C) Aleatorias:**
- Botón "🎲 Seleccionar 3 Aleatorias"
- Selecciona 3 preguntas al azar

### Paso 4: Compilar
1. Haz clic en **"🚀 Compilar PDF de Prueba"**
2. Verás el mensaje: "⏳ Compilando X pregunta(s)..."
3. Espera 5-10 segundos
4. El PDF se descargará automáticamente

### Paso 5: Verificar el PDF
1. Abre el PDF descargado
2. Revisa que cada gráfica se vea correctamente:
   - ✅ Gráficos TikZ renderizados
   - ✅ Gráficas PGFPlots con ejes y datos
   - ✅ Imágenes cargadas (si las rutas son correctas)
   - ✅ Colores correctos
   - ✅ Tamaños apropiados
   - ✅ Textos legibles

---

## 🔍 Qué Verificar en el PDF

### Para Gráficas TikZ:
- [ ] Los nodos se ven correctamente
- [ ] Las flechas están dibujadas
- [ ] Los colores son apropiados
- [ ] El texto dentro del gráfico es legible
- [ ] Las líneas tienen el grosor correcto

### Para Gráficas PGFPlots:
- [ ] Los ejes están etiquetados
- [ ] Los datos se grafican correctamente
- [ ] La leyenda es visible
- [ ] La cuadrícula (grid) aparece si está definida
- [ ] Los colores son distintos para cada serie

### Para Imágenes:
- [ ] Las imágenes se cargan (si las rutas existen)
- [ ] El tamaño es apropiado
- [ ] No hay mensajes de "imagen no encontrada"

---

## ⚠️ Requisitos del Sistema

### 1. LaTeX Instalado

#### Verificar instalación:
```bash
pdflatex --version
```

Deberías ver algo como:
```
pdfTeX 3.141592653-2.6-1.40.24 (TeX Live 2022/Debian)
```

#### Si NO está instalado:

**Ubuntu/Debian:**
```bash
# Instalación completa (recomendada)
sudo apt install texlive-full

# O instalación mínima (más rápida)
sudo apt install texlive texlive-latex-extra texlive-pictures
```

**Arch Linux:**
```bash
sudo pacman -S texlive-most
```

**Fedora:**
```bash
sudo dnf install texlive-scheme-full
```

### 2. Paquetes Específicos para Gráficas

Si instalaste la versión mínima, asegúrate de tener:

```bash
sudo apt install texlive-pictures texlive-science
```

Esto incluye:
- TikZ y PGFPlots
- Librerías de gráficas
- Paquetes de matemáticas

---

## 🐛 Solución de Problemas

### Problema 1: "pdflatex: command not found"

**Causa:** LaTeX no está instalado

**Solución:**
```bash
sudo apt install texlive-full
```

### Problema 2: Error de compilación con TikZ

**Causa:** Falta una librería específica

**Solución:**
1. Revisa el log de compilación en la consola (F12)
2. Busca líneas como: `Package tikz Error: Unknown library 'xxx'`
3. Agrega la librería al template en app.js:
```javascript
\usetikzlibrary{calc,arrows,shapes,patterns,positioning,decorations.pathreplacing,xxx}
```

### Problema 3: Imágenes no se cargan

**Causa:** Las rutas de imágenes son absolutas o no existen

**Síntoma:** Verás recuadros vacíos o mensajes de error

**Solución:**
- Las preguntas con `\includegraphics` requieren que las imágenes existan
- Revisa la ruta: `\graphicspath{{./FIGURASFNC2017/}}`
- Asegúrate de que el directorio existe o comenta esas preguntas

### Problema 4: Caracteres especiales causan error

**Causa:** Caracteres UTF-8 no escapados

**Solución:**
- El template ya incluye: `\usepackage[utf8]{inputenc}`
- Si persiste, busca caracteres como: `_`, `&`, `%`, `$`, `#` sin `\`

### Problema 5: Compilación muy lenta

**Causa:** Gráficas complejas o muchas preguntas

**Solución:**
- Selecciona menos preguntas para las pruebas
- Las gráficas TikZ complejas pueden tomar varios segundos

---

## 📊 Casos de Prueba Recomendados

### Prueba 1: Solo TikZ
```
Preguntas: 5 (todas las TikZ)
Objetivo: Verificar renderizado básico de TikZ
Tiempo estimado: ~10 segundos
```

### Prueba 2: Solo PGFPlots
```
Preguntas: 2 (todas las PGFPlots)
Objetivo: Verificar gráficas con ejes y datos
Tiempo estimado: ~8 segundos
```

### Prueba 3: Mixta
```
Preguntas: 3 aleatorias
Objetivo: Verificar compatibilidad entre tipos
Tiempo estimado: ~10 segundos
```

### Prueba 4: Todas las Gráficas
```
Preguntas: Las 133 preguntas
Objetivo: Prueba exhaustiva
Tiempo estimado: ~60-90 segundos
⚠️ ADVERTENCIA: Generará PDF muy grande
```

---

## ✅ Checklist de Verificación

Después de compilar un PDF de prueba, verifica:

- [ ] El PDF se descargó correctamente
- [ ] Se puede abrir sin errores
- [ ] Todas las gráficas son visibles
- [ ] No hay cuadros rojos de error en el PDF
- [ ] Los textos matemáticos se ven correctamente
- [ ] Los colores son apropiados
- [ ] El formato general es profesional
- [ ] No hay warnings sobre paquetes faltantes

---

## 🎯 Resultados Esperados

### ✅ Compilación Exitosa:
- PDF generado sin errores
- Todas las gráficas visibles
- Formato profesional
- Descarga automática

### ⚠️ Compilación con Advertencias:
- PDF generado pero con warnings
- Algunas características pueden no verse perfectas
- Revisar log para detalles

### ❌ Compilación Fallida:
- No se genera PDF
- Error en consola
- Revisar log de LaTeX
- Verificar paquetes instalados

---

## 📝 Notas Adicionales

### Sobre las Imágenes:
Las preguntas con `\includegraphics` intentarán cargar imágenes desde:
```
./FIGURASFNC2017/
```

Si este directorio no existe o las imágenes no están ahí, verás advertencias pero el PDF se compilará igual (con espacios vacíos donde deberían estar las imágenes).

### Sobre la Compatibilidad:
El template usa:
```latex
\pgfplotsset{compat=1.18}
```

Si tu versión de PGFPlots es más antigua, puedes cambiar a `compat=1.16` o `compat=1.15`.

### Sobre el Rendimiento:
- Gráficas TikZ simples: ~1 segundo cada una
- Gráficas PGFPlots: ~2-3 segundos cada una
- Gráficas muy complejas: hasta 10 segundos

---

## 🚀 Siguiente Paso

Una vez verificado que las gráficas se compilan correctamente en la página de prueba, puedes usar con confianza cualquier pregunta con gráficas en la aplicación principal.

**URL de la aplicación principal:**
```
http://localhost:3000
```

---

**Última actualización:** $(date +"%d/%m/%Y")
**Estado:** ✅ Documentación completa
**Herramienta de prueba:** test_graphics.html
