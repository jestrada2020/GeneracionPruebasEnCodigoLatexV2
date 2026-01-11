# 🚀 Cómo Usar la Aplicación

## ⚠️ PROBLEMA COMÚN: Error CORS

Si ves este error en la consola:
```
"Solicitud desde otro origen bloqueada: la política de mismo origen impide leer el recurso remoto"
```

**Causa:** Estás abriendo `index.html` directamente desde el explorador de archivos.

**Solución:** Debes acceder a través del servidor HTTP.

---

## ✅ FORMA CORRECTA DE USAR LA APLICACIÓN

### Opción 1: Script Automático (Recomendado)

```bash
cd "/home/john/Descargas/PaginaCreacionAutomaticaQuices y parciales"
./abrir_interfaz.sh
```

Este script:
- ✅ Verifica que el servidor esté corriendo
- ✅ Inicia el servidor si es necesario
- ✅ Abre el navegador automáticamente con la URL correcta

### Opción 2: Manual

1. **Iniciar el servidor** (si no está corriendo):
```bash
cd "/home/john/Descargas/PaginaCreacionAutomaticaQuices y parciales"
node server.js
```

2. **Abrir el navegador** y acceder a:
```
http://localhost:3000
```

---

## ❌ NO HAGAS ESTO

**INCORRECTO:**
- ❌ Hacer doble clic en `index.html`
- ❌ Abrir `index.html` desde el explorador de archivos
- ❌ Usar rutas como `file:///home/john/...`

**CORRECTO:**
- ✅ Acceder a `http://localhost:3000`
- ✅ Usar el script `./abrir_interfaz.sh`

---

## 🔧 Comandos Útiles

### Ver si el servidor está corriendo
```bash
ps aux | grep "node server.js"
```

### Detener el servidor
```bash
pkill -f "node server.js"
```

### Reiniciar el servidor
```bash
pkill -f "node server.js"
cd "/home/john/Descargas/PaginaCreacionAutomaticaQuices y parciales"
node server.js
```

---

## 📊 Verificar que Todo Funciona

Una vez que abras http://localhost:3000:

1. **Presiona F12** para abrir la consola del navegador
2. Ve a la pestaña **Console**
3. Deberías ver logs como:
   ```
   📊 Renderizando filtros...
   📦 Total de preguntas en database: 283
   📂 Categorías encontradas: [...]
   ```

4. **Verifica las categorías:**
   - Deberías ver botones con nombres como "Todos (283)", "Aritmética (96)", etc.
   - Si los ves, todo está funcionando ✅

5. **Prueba hacer clic en una categoría:**
   - Verás en consola: `🖱️ Click en filtro: Aritmética`
   - Las preguntas deberían cambiar

6. **Prueba hacer clic en una pregunta:**
   - Verás en consola: `➕ Agregando pregunta con ID: ...`
   - La pregunta se agregará a "Vista Previa del Examen"

---

## 🐛 Solución de Problemas

### Error: "Cannot GET /"
**Causa:** El servidor no está corriendo
**Solución:** Ejecuta `node server.js`

### Error: "Address already in use"
**Causa:** Ya hay un servidor corriendo en el puerto 3000
**Solución:**
```bash
pkill -f "node server.js"
# Espera 2 segundos
node server.js
```

### No veo las categorías
**Causa 1:** Error de carga de datos
**Solución:** Revisa la consola del navegador (F12) para ver errores

**Causa 2:** Estás usando file:// en lugar de http://
**Solución:** Cierra el navegador y accede a http://localhost:3000

### Las preguntas no se seleccionan
**Revisa la consola (F12):**
- Si ves `➕ Agregando pregunta con ID: ...` → El código funciona
- Si no ves logs → Refresca la página (Ctrl+Shift+R)

---

## 📱 Acceso desde Otros Dispositivos

Si quieres acceder desde otro dispositivo en la misma red:

1. Obtén tu IP local:
```bash
hostname -I | awk '{print $1}'
```

2. En el otro dispositivo, accede a:
```
http://TU_IP_LOCAL:3000
```

Ejemplo: `http://192.168.1.100:3000`

---

## 📋 Resumen Rápido

```bash
# 1. Ir al directorio
cd "/home/john/Descargas/PaginaCreacionAutomaticaQuices y parciales"

# 2. Opción A: Usar script (recomendado)
./abrir_interfaz.sh

# 2. Opción B: Manual
node server.js &
# Luego abrir http://localhost:3000 en el navegador
```

🎯 **Recuerda:** Siempre usa `http://localhost:3000`, nunca abras el archivo HTML directamente.
