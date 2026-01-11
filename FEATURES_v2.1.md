# 🎯 Nuevas Funcionalidades v2.1 - Sistema de Puntos

## ✨ Cambios Principales

### 1. Sistema de Puntos Obligatorio (50 puntos)

La aplicación ahora **requiere** que todas las evaluaciones sumen exactamente **50 puntos**.

#### Características:
- ✅ **Validación en tiempo real**: Muestra cuántos puntos has asignado y cuántos te faltan
- ✅ **Barra de progreso visual**: Indica qué porcentaje de los 50 puntos has asignado
- ✅ **Alertas contextuales**: Te avisa cuando te faltan pocos puntos o te pasas
- ✅ **Bloqueo de compilación**: No puedes compilar hasta tener exactamente 50 puntos

#### Indicadores Visuales:

| Puntos | Color | Estado |
|--------|-------|--------|
| 0-40 | Azul | Necesitas más preguntas |
| 40-49 | Amarillo ⚠️ | Casi listo, te faltan pocos |
| 50 | Verde ✅ | ¡Perfecto! Puedes compilar |
| >50 | Rojo ❌ | Te pasaste, reduce puntos |

---

## 🎨 Panel de Distribución de Puntos

### Ubicación
Sidebar izquierdo, sección "Distribución de Puntos"

### Elementos:
1. **Puntos Asignados**: Suma actual de puntos
2. **Barra de Progreso**: Visualización del porcentaje
3. **Puntos Restantes**: Cuántos puntos faltan para 50
4. **Botones de acción**:
   - "Distribuir Equitativamente"
   - "Usar Plantilla"

---

## 🔄 Distribución Automática de Puntos

### ¿Cómo funciona?

1. Selecciona las preguntas que desees (cualquier cantidad)
2. Haz clic en **"Distribuir Equitativamente"**
3. La app distribuye los 50 puntos de forma equitativa

### Ejemplo:
```
5 preguntas seleccionadas → 10 puntos cada una = 50 puntos
7 preguntas seleccionadas → 7pts, 7pts, 7pts, 7pts, 7pts, 7pts, 8pts = 50 puntos
```

El algoritmo:
- Calcula: `base = 50 ÷ cantidad_preguntas`
- Asigna el base a todas
- Distribuye el residuo en las primeras preguntas

---

## 📋 Plantillas Predefinidas

### ¿Qué son?
Estructuras de evaluación preconfiguradas que suman exactamente 50 puntos.

### Plantillas Disponibles:

#### 1. **Quiz Simple**
- 5 preguntas × 10 puntos
- **Total**: 50 puntos
- **Uso**: Evaluaciones cortas y equilibradas

#### 2. **Quiz Variado**
- 3 preguntas fáciles × 5 puntos = 15
- 2 preguntas medias × 10 puntos = 20
- 1 pregunta difícil × 15 puntos = 15
- **Total**: 50 puntos
- **Uso**: Evaluar diferentes niveles de dificultad

#### 3. **Parcial**
- 2 preguntas × 25 puntos
- **Total**: 50 puntos
- **Uso**: Exámenes de medio término con preguntas extensas

#### 4. **Examen Completo**
- 10 preguntas × 5 puntos
- **Total**: 50 puntos
- **Uso**: Evaluaciones con muchas preguntas cortas

#### 5. **Mixto**
- 4 preguntas cortas × 5 puntos = 20
- 2 preguntas largas × 15 puntos = 30
- **Total**: 50 puntos
- **Uso**: Combinación de preguntas cortas y desarrollo

#### 6. **Personalizado**
- Selecciona tú mismo las preguntas
- Usa "Distribuir Equitativamente" o asigna puntos manualmente

### ¿Cómo usar las plantillas?

1. Haz clic en **"Usar Plantilla"**
2. Aparece un modal con las 6 opciones
3. Haz clic en la plantilla que desees
4. La app:
   - Limpia tu selección actual
   - Selecciona preguntas aleatorias
   - Asigna los puntos según la plantilla
   - Te muestra el resultado con exactamente 50 puntos

---

## 🚦 Validaciones y Restricciones

### Compilación Bloqueada
Los botones **"Compilar a PDF"** y **"Descargar .tex"** están deshabilitados hasta que tengas exactamente 50 puntos.

**Razón**: Evitar generar evaluaciones con puntos incorrectos.

### Alertas Automáticas

#### Falta poco (40-49 puntos):
```
⚠️ Te faltan X puntos para completar los 50.
```

#### Puntos exactos (50 puntos):
```
✅ ¡Perfecto! Tienes exactamente 50 puntos asignados.
```

#### Puntos de más (>50 puntos):
```
❌ Tienes X puntos de más. Reduce los puntos.
```

---

## 🎮 Flujo de Trabajo Recomendado

### Opción A: Usar Plantilla
```
1. Clic en "Usar Plantilla"
2. Seleccionar "Quiz Simple" (por ejemplo)
3. ¡Listo! 5 preguntas × 10 pts = 50 pts
4. Revisar y reordenar si es necesario
5. Compilar a PDF
```

### Opción B: Selección Manual
```
1. Buscar y seleccionar preguntas del banco
2. Agregar al examen (clic en las tarjetas)
3. Editar puntos manualmente en cada pregunta
4. O usar "Distribuir Equitativamente"
5. Cuando sume 50 pts → Compilar
```

### Opción C: Híbrido
```
1. Usar plantilla base (ej: "Mixto")
2. Eliminar preguntas que no te gusten
3. Agregar otras del banco
4. Ajustar puntos manualmente
5. Verificar que sumen 50
6. Compilar
```

---

## 🔢 Edición de Puntos

### Individual
Cada pregunta tiene un input numérico que puedes editar directamente:

```
[Pregunta 1]  [ 10 ] pts   ← Editable
```

- **Mínimo**: 0 puntos (aunque no tiene sentido)
- **Máximo**: No hay límite técnico, pero el total debe ser 50
- **Decimales**: Soportados (ej: 12.5 puntos)

### Consejos:
- Usa valores redondos cuando sea posible (5, 10, 15, 20, 25)
- Para 5 preguntas: 10 puntos cada una es ideal
- Para preguntas de diferente dificultad: Varía entre 5 y 25

---

## 📊 Ejemplos Prácticos

### Caso 1: Quiz de Álgebra
```
Preguntas: 5
Plantilla: "Quiz Simple"
Resultado:
  1. Factorización (10 pts)
  2. Potenciación (10 pts)
  3. Ecuaciones (10 pts)
  4. Radicales (10 pts)
  5. Productos notables (10 pts)
Total: 50 pts ✅
```

### Caso 2: Parcial Mixto
```
Preguntas: 6
Plantilla: "Mixto"
Resultado:
  1. Verdadero/Falso (5 pts)
  2. Opción múltiple (5 pts)
  3. Completar (5 pts)
  4. Problema corto (5 pts)
  5. Desarrollo largo (15 pts)
  6. Demostración (15 pts)
Total: 50 pts ✅
```

### Caso 3: Examen Final Personalizado
```
Preguntas: 8 (selección manual)
Distribución:
  1-4. Ejercicios básicos (5 pts c/u) = 20 pts
  5-6. Problemas aplicados (10 pts c/u) = 20 pts
  7. Proyecto integrador (10 pts) = 10 pts
Total: 50 pts ✅
```

---

## 🛠️ Solución de Problemas

### Problema: No puedo compilar

**Causa**: No tienes exactamente 50 puntos

**Solución**:
1. Revisa el panel "Distribución de Puntos"
2. Mira cuántos puntos faltan o sobran
3. Ajusta los puntos en las preguntas
4. O usa "Distribuir Equitativamente"

### Problema: La barra está en amarillo

**Causa**: Te faltan entre 1 y 10 puntos

**Solución**:
1. Agrega otra pregunta pequeña
2. O aumenta los puntos de preguntas existentes
3. Ejemplo: Si tienes 45 pts, agrega una pregunta de 5 pts

### Problema: La barra está en rojo

**Causa**: Tienes más de 50 puntos

**Solución**:
1. Reduce puntos en algunas preguntas
2. O elimina una pregunta
3. Ejemplo: Si tienes 55 pts, reduce 5 pts en alguna pregunta

### Problema: No aparece el modal de plantillas

**Causa**: Error de JavaScript

**Solución**:
1. Abre la consola del navegador (F12)
2. Recarga la página (Ctrl+R)
3. Verifica que no haya errores en rojo

---

## 💡 Tips Pro

1. **Plantillas como base**: Usa una plantilla y personaliza
2. **Números redondos**: Facilitan el cálculo mental (5, 10, 15)
3. **Dificultad progresiva**: Asigna más puntos a preguntas difíciles
4. **Distribución equitativa**: Ideal para quizzes cortos
5. **Guarda frecuentemente**: La app guarda automáticamente, pero recarga para restaurar

---

## 🎯 Mejores Prácticas

### Para Quizzes Cortos (10-20 min)
- Usa "Quiz Simple" o "Examen Completo"
- 5-10 preguntas
- Puntos equitativos

### Para Parciales (45-60 min)
- Usa "Quiz Variado" o "Mixto"
- 4-6 preguntas
- Varía la dificultad

### Para Exámenes Finales (90-120 min)
- Usa "Personalizado"
- 8-12 preguntas
- Combina tipos (selección múltiple + desarrollo)

---

## 🔄 Comparación con v2.0

| Característica | v2.0 | v2.1 |
|----------------|------|------|
| Puntos totales | Cualquier valor | **Exactamente 50** |
| Validación | Opcional | **Obligatoria** |
| Distribución automática | ❌ | ✅ |
| Plantillas | ❌ | ✅ 6 plantillas |
| Alertas visuales | Básicas | **Avanzadas con colores** |
| Bloqueo de compilación | ❌ | ✅ |

---

## 📝 Notas Técnicas

### Algoritmo de Distribución
```javascript
basePoints = Math.floor(50 / numPreguntas)
remainder = 50 % numPreguntas

// Primeras preguntas reciben remainder+1
// Resto recibe basePoints
```

### Validación
- Se ejecuta en cada cambio de puntos
- Actualiza UI en tiempo real
- Guarda en localStorage automáticamente

---

¿Dudas o sugerencias? Revisa el README.md o QUICKSTART.md para más info.
