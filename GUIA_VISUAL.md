# 🎨 Guía Visual - Nueva Interfaz v2.1

## 🚀 ACCESO RÁPIDO

**URL de la aplicación:**
```
http://localhost:3000/index.html
```

El servidor ya está corriendo. Abre esa URL en tu navegador.

---

## 📍 Ubicación de las Nuevas Funcionalidades

### SIDEBAR IZQUIERDO (Nuevas Secciones)

```
┌─────────────────────────────────────────┐
│  TeX Gen Pro                            │
├─────────────────────────────────────────┤
│  📋 Configuración General               │
│    • Institución                        │
│    • Programa                           │
│    • Curso                              │
│    • Tipo de Evaluación                 │
│    • Fecha                              │
├─────────────────────────────────────────┤
│  📝 Instrucciones                       │
│    [Textarea...]                        │
├─────────────────────────────────────────┤
│  🆕 🧮 Distribución de Puntos           │  ← NUEVA SECCIÓN
│                                         │
│    Puntos Asignados:              0     │
│    ▓▓▓▓▓░░░░░░░░░░░░░░░░          0%    │
│    Puntos Restantes:             50     │
│                                         │
│    [⚡ Distribuir Equitativamente]      │  ← BOTÓN NUEVO
│    [📋 Usar Plantilla]                  │  ← BOTÓN NUEVO
├─────────────────────────────────────────┤
│  [📄 Compilar a PDF]                    │
│  [💾 Descargar .tex]                    │
└─────────────────────────────────────────┘
```

---

## 🎯 CARACTERÍSTICAS VISUALES

### 1. Barra de Progreso de Puntos

La barra cambia de color según el estado:

```
0-39 puntos:  ▓▓░░░░░░░░ (Azul)     - Necesitas más
40-49 puntos: ▓▓▓▓▓▓▓▓▓░ (Amarillo) - Casi listo ⚠️
50 puntos:    ▓▓▓▓▓▓▓▓▓▓ (Verde)    - ¡Perfecto! ✅
>50 puntos:   ▓▓▓▓▓▓▓▓▓▓ (Rojo)     - Te pasaste ❌
```

### 2. Alertas Contextuales

En la parte superior del panel de preguntas seleccionadas:

```
┌─────────────────────────────────────────────┐
│ ✅ ¡Perfecto! Tienes exactamente 50 puntos  │  ← Verde (50 pts)
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ ⚠️  Te faltan 5 puntos para completar los 50│  ← Amarillo (45 pts)
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ ❌ Tienes 5 puntos de más. Reduce los puntos│  ← Rojo (55 pts)
└─────────────────────────────────────────────┘
```

### 3. Botones Bloqueados

Cuando NO tienes 50 puntos exactos:

```
[📄 Compilar a PDF]     ← Deshabilitado (gris)
[💾 Descargar .tex]     ← Deshabilitado (gris)

Tooltip: "Debes asignar exactamente 50 puntos"
```

Cuando SÍ tienes 50 puntos:

```
[📄 Compilar a PDF]     ← Activo (azul brillante)
[💾 Descargar .tex]     ← Activo (blanco)
```

---

## 🎬 DEMO DE USO

### OPCIÓN 1: Usar Plantilla (Más Rápido)

1. **Haz clic en el botón "Usar Plantilla"**

   Aparece un modal con 6 opciones:

   ```
   ┌──────────────────────────────────────────────┐
   │  Plantillas de Evaluación                 ✕  │
   ├──────────────────────────────────────────────┤
   │                                              │
   │  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
   │  │ 📄       │  │ ✓        │  │ 📃       │  │
   │  │ Quiz     │  │ Quiz     │  │ Parcial  │  │
   │  │ Simple   │  │ Variado  │  │          │  │
   │  │ 5×10 pts │  │ 3+2+1    │  │ 2×25 pts │  │
   │  │ Total:50 │  │ Total:50 │  │ Total:50 │  │
   │  └──────────┘  └──────────┘  └──────────┘  │
   │                                              │
   │  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
   │  │ 📚       │  │ 📊       │  │ ⚙️       │  │
   │  │ Examen   │  │ Mixto    │  │ Person.  │  │
   │  │ Completo │  │ 4+2      │  │ Custom   │  │
   │  │ 10×5 pts │  │ Total:50 │  │ Total:50 │  │
   │  └──────────┘  └──────────┘  └──────────┘  │
   └──────────────────────────────────────────────┘
   ```

2. **Haz clic en la plantilla que desees** (ej: "Quiz Simple")

3. **¡Listo!**
   - Se seleccionan automáticamente 5 preguntas aleatorias
   - Cada una con 10 puntos
   - Total: 50 puntos ✅
   - Botones de compilación habilitados

### OPCIÓN 2: Selección Manual + Distribución Automática

1. **Busca y selecciona preguntas del banco** (ej: 7 preguntas)

2. **Haz clic en "Distribuir Equitativamente"**

3. **Resultado automático:**
   ```
   Pregunta 1:  8 pts   (sobra 1 punto, se reparte)
   Pregunta 2:  7 pts
   Pregunta 3:  7 pts
   Pregunta 4:  7 pts
   Pregunta 5:  7 pts
   Pregunta 6:  7 pts
   Pregunta 7:  7 pts
   ─────────────────
   Total:      50 pts ✅
   ```

### OPCIÓN 3: Edición Manual Completa

1. **Selecciona preguntas del banco**

2. **Edita los puntos individualmente:**

   Cada pregunta tiene un input:
   ```
   ┌────────────────────────────────────────┐
   │  ❌ Álgebra | Pregunta 1               │
   │                                        │
   │  Resolver: x² + 5x + 6 = 0             │
   │                                        │
   │  \[ x^2 + 5x + 6 = 0 \]                │
   │                                        │
   │                        [ 15 ] pts      │  ← Editable
   └────────────────────────────────────────┘
   ```

3. **Observa en tiempo real:**
   - Barra de progreso se actualiza
   - "Puntos Restantes" cambia
   - Alerta aparece cuando sume 50

---

## 🖱️ INTERACCIONES CLAVE

### Editar Puntos de una Pregunta

```
Clic en el número → Escribe nuevo valor → Enter
```

La barra se actualiza instantáneamente.

### Reordenar Preguntas

```
Arrastra y suelta las preguntas
```

Los números de pregunta se actualizan automáticamente.

### Eliminar Pregunta

```
Clic en el botón ❌ de la pregunta
```

Los puntos se recalculan automáticamente.

---

## 📊 EJEMPLOS VISUALES

### Estado Inicial (Sin preguntas)

```
┌─────────────────────────────────────┐
│ 🧮 Distribución de Puntos          │
│                                     │
│ Puntos Asignados:              0   │
│ ░░░░░░░░░░░░░░░░░░░░░░░░      0%   │
│ Puntos Restantes:             50   │
│                                     │
│ [⚡ Distribuir Equitativamente]     │
│ [📋 Usar Plantilla]                 │
└─────────────────────────────────────┘

Botones: ❌ Deshabilitados
```

### Con 3 preguntas × 10 pts = 30 pts

```
┌─────────────────────────────────────┐
│ 🧮 Distribución de Puntos          │
│                                     │
│ Puntos Asignados:             30   │
│ ▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░░░     60%   │
│ Puntos Restantes:             20   │
│                                     │
│ [⚡ Distribuir Equitativamente]     │
│ [📋 Usar Plantilla]                 │
└─────────────────────────────────────┘

Botones: ❌ Deshabilitados
```

### Con 5 preguntas × 10 pts = 50 pts ✅

```
┌─────────────────────────────────────┐
│ 🧮 Distribución de Puntos          │
│                                     │
│ Puntos Asignados:             50   │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   100%   │ ← Verde
│ Puntos Restantes:              0   │ ← Verde
│                                     │
│ [⚡ Distribuir Equitativamente]     │
│ [📋 Usar Plantilla]                 │
└─────────────────────────────────────┘

Alerta: ✅ ¡Perfecto! Tienes exactamente 50 puntos

Botones: ✅ Habilitados (puedes compilar)
```

### Con 6 preguntas (manual) = 55 pts ❌

```
┌─────────────────────────────────────┐
│ 🧮 Distribución de Puntos          │
│                                     │
│ Puntos Asignados:             55   │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓   100%   │ ← Rojo
│ Puntos Restantes:             -5   │ ← Rojo
│                                     │
│ [⚡ Distribuir Equitativamente]     │
│ [📋 Usar Plantilla]                 │
└─────────────────────────────────────┘

Alerta: ❌ Tienes 5 puntos de más. Reduce los puntos.

Botones: ❌ Deshabilitados
```

---

## 🔍 CÓMO VERIFICAR QUE FUNCIONA

### Paso 1: Abre la aplicación
```bash
Navegador → http://localhost:3000/index.html
```

### Paso 2: Verifica que veas la nueva sección

**Busca en el sidebar izquierdo:**
- ✅ "🧮 Distribución de Puntos" (debajo de Instrucciones)
- ✅ Barra de progreso horizontal
- ✅ "Puntos Asignados: 0"
- ✅ "Puntos Restantes: 50"
- ✅ Dos botones nuevos

### Paso 3: Prueba el botón "Usar Plantilla"

1. Clic en "Usar Plantilla"
2. ¿Aparece un modal con 6 tarjetas? → ✅ Funciona
3. Clic en "Quiz Simple"
4. ¿Se seleccionan 5 preguntas automáticamente? → ✅ Funciona
5. ¿Los puntos suman 50? → ✅ Funciona
6. ¿Aparece alerta verde "¡Perfecto!"? → ✅ Funciona

### Paso 4: Prueba "Distribuir Equitativamente"

1. Limpia todo (botón "Limpiar Todo")
2. Selecciona 7 preguntas del banco
3. Clic en "Distribuir Equitativamente"
4. ¿Los puntos se distribuyen automáticamente sumando 50? → ✅ Funciona

### Paso 5: Prueba la validación

1. Selecciona 3 preguntas con 10 pts cada una = 30 pts
2. ¿Botones de compilar/descargar están deshabilitados? → ✅ Funciona
3. ¿Muestra "Puntos Restantes: 20"? → ✅ Funciona
4. Agrega 2 preguntas más con 10 pts = 50 pts total
5. ¿Botones se habilitan? → ✅ Funciona
6. ¿Aparece alerta verde? → ✅ Funciona

---

## 🐛 SI NO VES LOS CAMBIOS

### Solución 1: Recargar la página
```
Ctrl + Shift + R (recarga forzada)
```

### Solución 2: Limpiar caché
```
1. Abre DevTools (F12)
2. Click derecho en el botón de recarga
3. Selecciona "Vaciar caché y recargar forzadamente"
```

### Solución 3: Verificar servidor
```bash
# Detener servidor actual
Ctrl + C en la terminal donde corre npm start

# Iniciar nuevamente
npm start

# Abrir navegador
http://localhost:3000/index.html
```

### Solución 4: Verificar consola del navegador
```
F12 → Pestaña "Console"
¿Hay errores en rojo? → Copia y reporta
```

---

## ✅ CHECKLIST DE FUNCIONALIDADES

Marca lo que puedes ver/hacer:

- [ ] Panel "Distribución de Puntos" visible
- [ ] Barra de progreso animada
- [ ] Contador de "Puntos Asignados" actualiza en tiempo real
- [ ] Contador de "Puntos Restantes" cambia al editar
- [ ] Botón "Distribuir Equitativamente" funciona
- [ ] Botón "Usar Plantilla" abre modal
- [ ] Modal muestra 6 plantillas
- [ ] Plantillas funcionan y asignan 50 pts
- [ ] Alertas aparecen según puntos (verde/amarillo/rojo)
- [ ] Botones de compilar se deshabilitan si no hay 50 pts
- [ ] Editar puntos actualiza todo en tiempo real
- [ ] La barra cambia de color según el estado

---

## 📞 SOPORTE VISUAL

### ¿Dónde está cada cosa?

```
SIDEBAR IZQUIERDO:
├── Logo "TeX Gen Pro"
├── Configuración General
├── Instrucciones
├── 🆕 DISTRIBUCIÓN DE PUNTOS ← AQUÍ
│   ├── Puntos Asignados
│   ├── Barra de progreso
│   ├── Puntos Restantes
│   ├── Botón: Distribuir Equitativamente
│   └── Botón: Usar Plantilla
└── Botones de acción
    ├── Compilar a PDF
    └── Descargar .tex

ÁREA PRINCIPAL:
├── Barra de búsqueda
├── Banco de Preguntas (izquierda)
└── Vista Previa del Examen (derecha)
    ├── 🆕 ALERTAS (arriba) ← AQUÍ
    └── Preguntas seleccionadas
        └── Input de puntos editable
```

---

🎉 **¡Disfruta la nueva interfaz mejorada!**

Ahora crear evaluaciones de 50 puntos es súper fácil y visual.
