# 🚀 Inicio Rápido - 3 minutos

## Instalación Express

```bash
# 1. Instalar todo automáticamente
./install.sh

# O manualmente:
npm install
```

## Usar la Aplicación

### Paso 1: Iniciar servidor
```bash
npm start
```

### Paso 2: Abrir en navegador
```
http://localhost:3000/index.html
```

### Paso 3: Crear tu examen

1. **Busca preguntas** usando la barra de búsqueda o filtros
2. **Haz clic** en las preguntas para añadirlas
3. **Arrastra** para reordenar
4. **Edita puntos** en cada pregunta
5. **Configura** la información del examen (sidebar izquierdo)
6. **Compila a PDF** o descarga el .tex

## 📋 Comandos Útiles

```bash
# Iniciar servidor
npm start

# Importar preguntas nuevas
python3 import_questions.py

# Verificar que LaTeX esté instalado
pdflatex --version
```

## 🎯 Funciones Principales

### ✅ Funciona sin configuración adicional
- ✓ Persistencia automática (guarda tu progreso)
- ✓ Filtros dinámicos por categoría
- ✓ Búsqueda en tiempo real
- ✓ Drag & drop para reordenar
- ✓ Descarga .tex

### 🔧 Requiere configuración
- **Compilar a PDF**: Necesitas `pdflatex` instalado
  ```bash
  sudo apt-get install texlive-full
  ```

- **Importar preguntas**: Edita la ruta en `import_questions.py`
  ```python
  SOURCE_DIR = "/tu/carpeta/con/archivos/tex/"
  ```

## ⚡ Ejemplo de Flujo Completo

```bash
# Terminal 1 - Iniciar servidor
cd "PaginaCreacionAutomaticaQuices y parciales"
npm start

# Terminal 2 - Importar preguntas (opcional)
python3 import_questions.py
```

**En el navegador:**
1. Abre `http://localhost:3000/index.html`
2. Selecciona 5 preguntas de Álgebra
3. Configura: "Quiz-01" | "15 de Enero 2026"
4. Clic en "Compilar a PDF"
5. ¡Listo! Tu examen se descarga automáticamente

## 🐛 Problemas Comunes

| Problema | Solución |
|----------|----------|
| Botón PDF deshabilitado | `sudo apt-get install texlive-full` |
| Puerto 3000 ocupado | Cambia el puerto en `server.js` línea 80 |
| No hay preguntas | Ejecuta `python3 import_questions.py` |

## 💡 Tips Pro

- **Ctrl+F** en el navegador para buscar preguntas
- **Arrastra varias preguntas** rápidamente
- **El trabajo se guarda automáticamente** en localStorage
- **Recarga la página** para restaurar tu último examen

---

**¿Todo listo?** Disfruta creando exámenes en segundos 🎉
