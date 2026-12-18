# Prototipo y Guía de Pruebas con Usuarios — Caso 15

## Especificación del prototipo (Parte 5)
- **Tipo:** Pantallas de una app o web móvil (mobile-first).
- **Propuesta de valor:** *AlDía UNAB* es una web móvil ligera que permite a estudiantes que trabajan consultar en menos de dos minutos cambios de fecha, avisos confirmados por compañeros y un resumen de tres puntos por cada clase perdida, sin depender de que el docente cambie su metodología ni revisar cientos de mensajes.
- **Pantallas / partes principales:**
  1. **Inicio ("Tu resumen en 60s"):** tarjetas de urgencia con cambios de fecha próximos y contador de novedades pendientes.
  2. **Modo "Me perdí la clase":** filtro rápido por materia que muestra solo los avisos y el resumen de 3 viñetas de la última sesión, con botón "Marcar como puesto al día".
  3. **Publicar aviso rápido (15s):** formulario mínimo (Materia, Tipo: Cambio de fecha / Aviso / Tema visto, Fecha nueva, Descripción corta) para que cualquier compañero registre lo anunciado en clase.
  4. **Confirmación entre pares:** botón "Confirmar aviso (+1)" que da confiabilidad sin saturar con chat libre.

## Guía para pruebas con usuarios reales (Parte 7 — mínimo 2 personas)
Busca **2 estudiantes universitarios reales** que trabajen medio tiempo o tiempo completo:
1. Pídeles permiso antes de grabar pantalla, audio o tomar notas/fotos (sin exponer datos personales sensibles).
2. Abre el MVP (`mvp/index.html`) en modo móvil o en tu celular/navegador y pídeles realizar **2 tareas concretas sin ayudarles**:
   - **Tarea 1:** "Imagina que trabajaste ayer y no pudiste ir a clase de Interacción Digital. Encuentra qué cambió de fecha y marca que ya te pusiste al día."
   - **Tarea 2:** "Registra un nuevo aviso rápido de que el taller se movió al viernes."
3. Anota qué hicieron, dónde dudaron, qué dijeron textualmente y aplica al menos 2 mejoras en el MVP.
4. Sube las evidencias (capturas o grabación corta) a una carpeta en tu Google Drive (`/u/4/`) compartida con `jbarrios212@unab.edu.co`.
