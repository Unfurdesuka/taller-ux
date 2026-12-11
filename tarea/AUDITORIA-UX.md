# Auditoría UX y Rediseño — Aplicación `app-notas`

## 1. Evaluación Heurística (Antes vs. Después)

Se auditó la versión inicial de **app-notas** (Laboratorio 05) identificando fallas de usabilidad, prevención de errores y accesibilidad, aplicando mejoras inspiradas en estándares WCAG 2.1 AA.

| # | Heurística de Usabilidad | Problema en la pantalla original (`Antes`) | Solución aplicada en el rediseño (`Después`) |
|---|---|---|---|
| **1** | **Visibilidad del estado del sistema** | Al agregar o eliminar una nota no aparecía ningún aviso textual; el usuario no sabía si la acción se guardó o cuántos elementos tenía en total. | Se incorporó una región dinámica con `role="status"` y `aria-live="polite"` que informa cada acción (*"Nota agregada"*, *"Nota eliminada"*, *"Lista limpiada"*) y un contador visible de notas activas. |
| **2** | **Correspondencia entre el sistema y el mundo real** | Uso de etiquetas técnicas o genéricas (`Input`, `Submit`, `Clear`) y falta de jerarquía visual entre el título de la nota y su contenido. | Se rediseñaron los textos con lenguaje natural y orientado a la tarea (*"Título de la nota"*, *"Guardar nota"*, *"Vaciar todas"*), agrupando los campos dentro de un `<fieldset>` con `<legend>`. |
| **3** | **Control y libertad del usuario** | Al hacer clic en eliminar una nota o vaciar la lista, se borraba inmediatamente sin opción de arrepentirse ni confirmación. | Se implementó una confirmación explícita antes de cualquier acción destructiva (`confirm()`) y una barra de notificación con botón **"Deshacer"** temporal tras eliminar una nota individual. |
| **4** | **Consistencia y estándares** | Colores escritos directamente en hexadecimal sin sistema, múltiples etiquetas `<h1>` y botones con alturas menores a 32px difíciles de pulsar en móvil. | Se centralizó la paleta en variables CSS dentro de `:root`, se dejó un único `<h1>` principal, se estandarizó el espaciado (`--espacio: 16px`) y todos los controles tienen `min-height: 44px`. |
| **5** | **Prevención de errores** | El formulario permitía enviar notas en blanco o llenas de espacios y mostraba una alerta molesta recién después de hacer clic. | Se previene el error antes de que ocurra: el botón **"Guardar nota"** permanece deshabilitado (`disabled`) mientras los campos obligatorios estén vacíos o solo contengan espacios (`trim()`), mostrando una pista clara en tiempo real. |

---

## 2. Justificación mediante Leyes de UX

* **Ley de Fitts:** *El tiempo para alcanzar un objetivo depende de su tamaño y distancia.*
  * **Cambio aplicado:** Todos los botones (`Guardar nota`, `Eliminar`, `Deshacer`, `Vaciar lista`) y campos de entrada (`input`, `textarea`) tienen una altura mínima garantizada de **`44px`** (`min-height: 44px`) y separación de al menos `12px` a `16px` entre controles. Además, el botón principal ocupa todo el ancho disponible (`flex: 1`) cerca del campo de texto para reducir el recorrido del cursor o pulgar.
* **Ley de Hick:** *El tiempo para tomar una decisión aumenta con el número y complejidad de las opciones.*
  * **Cambio aplicado:** Se eliminaron botones redundantes y configuraciones secundarias innecesarias en la vista principal, dejando únicamente **2 campos esenciales** (Título y Detalle) y **2 acciones principales** claramente diferenciadas por jerarquía visual (primaria sólida y secundaria con borde).
* **Ley de Miller:** *La memoria de trabajo humana retiene alrededor de $7 \pm 2$ elementos simultáneamente.*
  * **Cambio aplicado:** Se agrupó la interfaz en **3 bloques cognitivos claros** (1. Formulario de creación, 2. Resumen/Contador de estado, 3. Lista de tarjetas de notas). Cada tarjeta muestra como máximo 3 datos (título, contenido breve y botón de acción), evitando sobrecarga visual.

---

## 3. Verificación de Accesibilidad y Lighthouse

* **Semántica y teclado:** Uso de `<label for="...">` asociado a cada `input`/`textarea`, único `<h1>`, navegación completa mediante `Tab` y `Enter`, e indicador de foco de alto contraste (`:focus-visible` con contorno ámbar de `3px`).
* **Contraste:** Relación de contraste superior a **4.5:1** en todos los textos (`#1f2933` sobre `#ffffff` = 14.6:1; `#ffffff` sobre `#0b5cad` = 6.7:1).

### Capturas de Auditoría Lighthouse (Accesibilidad)

> **Nota:** Reemplazar las rutas con las capturas tomadas desde Chrome DevTools (`F12` → Pestaña `Lighthouse` → Categoría `Accessibility`).

* **Antes del rediseño:**
  ![Lighthouse Antes](img/lighthouse-antes.png)

* **Después del rediseño (Puntaje >= 90):**
  ![Lighthouse Después](img/lighthouse-despues.png)