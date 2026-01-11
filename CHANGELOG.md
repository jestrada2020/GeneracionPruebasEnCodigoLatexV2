# 📋 Registro de Cambios

## [2.0.0] - 2026-01-09

### 🎉 Nuevas Funcionalidades

#### 1. ✅ Compilación Automática a PDF
- **Servidor Node.js** (`server.js`) para compilar LaTeX a PDF
- Endpoint `/compile-latex` que ejecuta `pdflatex` en el backend
- Endpoint `/check-latex` para verificar disponibilidad del compilador
- Descarga automática del PDF generado
- Manejo de errores de compilación con logs detallados

**Archivos agregados:**
- `server.js` - Servidor Express para compilación
- `package.json` - Dependencias del proyecto

**Uso:**
```bash
npm start
# Clic en "Compilar a PDF" en la interfaz
```

#### 2. ✅ Persistencia con localStorage
- Guarda automáticamente el estado completo de la aplicación
- Restaura preguntas seleccionadas al recargar
- Mantiene configuración del examen
- Preserva puntos personalizados

**Implementado en:** `app.js:48-84`

**Funciones:**
- `saveToLocalStorage()` - Guarda en cada cambio
- `loadFromLocalStorage()` - Carga al iniciar

#### 3. ✅ Sistema de Categorías Dinámico
- Los filtros se generan automáticamente desde la base de datos
- No requiere hardcodear categorías en HTML
- Se actualiza al agregar nuevas preguntas

**Implementado en:** `app.js:86-108`

**Mejoras:**
- Detecta todas las categorías únicas en `questionsDatabase`
- Crea botones de filtro dinámicamente
- Funciona con cualquier número de categorías

#### 4. ✅ Drag & Drop Real
- Reordena preguntas arrastrando y soltando
- Feedback visual durante el arrastre
- Actualiza automáticamente los números de pregunta
- Guarda el nuevo orden en localStorage

**Implementado en:** `app.js:275-316`

**Características:**
- Atributo `draggable="true"` en tarjetas seleccionadas
- Eventos: `dragstart`, `dragend`, `dragover`, `drop`
- Animaciones CSS para indicar el arrastre
- Reordenamiento del array `selectedQuestions`

#### 5. ✅ Verificación de Sintaxis LaTeX
- Valida el código antes de descargar o compilar
- Detecta errores comunes de LaTeX
- Muestra advertencias en la vista previa de código

**Implementado en:** `app.js:324-390`

**Validaciones:**
- Llaves `{}` desbalanceadas
- Uso de `$$` en lugar de `\[ \]`
- Ambientes sin cerrar (`\begin{...}` sin `\end{...}`)
- Guiones bajos sin escapar
- Preguntas vacías

**Interfaz:**
- Indicador verde ✓ si todo está correcto
- Indicador amarillo ⚠ con lista de advertencias
- Se muestra automáticamente al ver código LaTeX

### 🎨 Mejoras de UI/UX

#### Estilos Mejorados (`style.css`)
- **Puntos editables:** Input numérico estilizado (línea 449-471)
- **Estados de compilación:** Indicadores loading/success/error (línea 473-514)
- **Drag & Drop visual:** Estados `dragging` y `drag-over` (línea 516-534)
- **Validación LaTeX:** Estilos para success/warning/error (línea 536-579)

#### Nuevos Botones
- **"Compilar a PDF":** Botón primario con ícono
- **"Descargar .tex":** Botón secundario
- **Estados de carga:** Indicadores visuales durante compilación

### 📦 Archivos de Documentación

#### README.md (5,881 bytes)
- Documentación completa del proyecto
- Guía de instalación detallada
- Instrucciones de uso
- Solución de problemas
- Tips y mejores prácticas

#### QUICKSTART.md (2,332 bytes)
- Inicio rápido en 3 minutos
- Comandos esenciales
- Flujo de trabajo básico
- Problemas comunes y soluciones

#### CHANGELOG.md (este archivo)
- Registro detallado de todos los cambios
- Referencias a implementaciones específicas
- Guía técnica para desarrolladores

#### .gitignore
- Excluye `node_modules/`
- Ignora archivos temporales de LaTeX
- Protege archivos de configuración

#### install.sh
- Script de instalación automatizada
- Verifica dependencias (Node.js, npm, pdflatex)
- Instala paquetes npm
- Instrucciones post-instalación

### 🔧 Mejoras Técnicas

#### app.js - Refactorización Completa
**Líneas totales:** 587 (antes: 320)

**Nuevos métodos:**
- `saveToLocalStorage()` - Persistencia
- `loadFromLocalStorage()` - Recuperación de estado
- `renderDynamicFilters()` - Filtros automáticos
- `attachDragListeners()` - Drag & drop
- `validateLatex()` - Validación de sintaxis
- `showValidation()` - UI de validación
- `checkServerAvailability()` - Verificar servidor
- `compileToPDF()` - Compilación automática
- `base64ToBlob()` - Conversión de PDF
- `showCompileStatus()` - Feedback de compilación

**Mejoras en métodos existentes:**
- `renderSelected()` - Ahora incluye `draggable="true"`
- `addQuestion()` - Llama a `saveToLocalStorage()`
- `removeQuestion()` - Llama a `saveToLocalStorage()`
- `updateQuestionPoints()` - Guarda cambios automáticamente

#### server.js - Backend Nuevo (3,457 bytes)
**Endpoints:**
- `POST /compile-latex` - Compila .tex a PDF
- `GET /check-latex` - Verifica instalación de pdflatex
- Servidor estático para archivos HTML/CSS/JS

**Características:**
- Compilación con 2 pasadas de pdflatex
- Limpieza automática de archivos temporales
- Respuestas en base64 para el PDF
- Logs de error detallados

#### package.json - Dependencias
```json
{
  "express": "^4.18.2",
  "multer": "^1.4.5-lts.1",
  "cors": "^2.8.5"
}
```

### 🐛 Correcciones

#### Problemas Resueltos
1. **Filtros hardcodeados:** Ahora se generan dinámicamente
2. **Pérdida de datos:** Implementada persistencia con localStorage
3. **Orden de preguntas fijo:** Ahora se pueden reordenar con drag & drop
4. **Sin validación:** Agregada verificación de sintaxis LaTeX
5. **Compilación manual:** Ahora automática desde la interfaz

### 📊 Estadísticas

| Métrica | Antes | Ahora | Cambio |
|---------|-------|-------|--------|
| Líneas de código (app.js) | 320 | 587 | +83% |
| Archivos totales | 6 | 13 | +117% |
| Funcionalidades | 5 | 10 | +100% |
| Documentación | 0 KB | 14 KB | ∞ |

### 🚀 Instrucciones de Actualización

Si tienes una versión anterior:

```bash
# 1. Respaldar preguntas personalizadas
cp questions_local.js questions_local.backup.js

# 2. Descargar nuevos archivos
# (copiar server.js, package.json, install.sh, etc.)

# 3. Instalar dependencias
npm install

# 4. Restaurar preguntas
cp questions_local.backup.js questions_local.js

# 5. Iniciar servidor
npm start
```

### 🎯 Próximas Mejoras (Roadmap)

#### v2.1.0 (Planeado)
- [ ] Exportar a Word/PDF con plantillas personalizadas
- [ ] Múltiples versiones del mismo examen (aleatorización)
- [ ] Base de datos SQLite para preguntas
- [ ] Autenticación y usuarios múltiples
- [ ] Estadísticas de uso de preguntas

#### v2.2.0 (Ideas)
- [ ] Editor de LaTeX integrado con vista previa
- [ ] Importar desde Word/Excel
- [ ] Generación de rúbricas automáticas
- [ ] Integración con sistemas LMS (Moodle, Canvas)
- [ ] API REST para integración externa

### 🙏 Agradecimientos

Desarrollado con Claude Code (Sonnet 4.5) por solicitud del usuario.

### 📞 Soporte

Para reportar bugs o sugerir mejoras:
- Revisa el README.md para solución de problemas
- Consulta QUICKSTART.md para uso básico
- Verifica los logs del servidor y navegador

---

**Versión:** 2.0.0
**Fecha:** 2026-01-09
**Autor:** Usuario + Claude Code
**Licencia:** MIT
