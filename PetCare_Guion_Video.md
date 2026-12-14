# PetCare: guion de video y protocolo de usabilidad

## 1. Alcance y estado de las evidencias

Este guion acompaña el MVP académico de PetCare. La demostración utiliza servicios, mascotas y solicitudes ficticios. El video base entregado, `PetCare_Video_Demostracion.mp4`, es un montaje de capturas reales del MVP con textos explicativos, sin voz, de 4 minutos y 24 segundos. Su contenido se detalla en `PetCare_Video_Transcripcion.md`. Este archivo propone un guion ampliado para una eventual sustentación del equipo, que podrá añadir su voz, nombres y conclusiones sustentadas en sus propias evidencias.

**No se han registrado sesiones con participantes reales en estos archivos.** El protocolo y la plantilla están preparados para realizarlas. Los recorridos del desarrollador, las verificaciones técnicas y el video de demostración se identificarán como tales. No se presentarán como pruebas con usuarios ni como evidencia de una fase empírica de Design Thinking.

La persistencia de esta versión reside en `localStorage`, dentro del navegador y origen utilizados. El recorrido entre las vistas de propietario y proveedor demuestra los estados del MVP; no demuestra autenticación real, sincronización entre dispositivos ni un sistema multiusuario con servidor.

Completar antes de grabar:

- Integrantes y curso: [COMPLETAR].
- Versión del MVP o commit mostrado: [COMPLETAR CON EL IDENTIFICADOR REAL].
- Fecha de grabación y navegador: [COMPLETAR].
- URL o forma de ejecución de esa versión: [COMPLETAR].
- Fecha de la cita del ejemplo: dos días después de la grabación, a las 09:00, zona `America/Bogota`.

No conservar marcadores sin completar en una narración final. Si una función cambia, ajustar el guion a la versión que efectivamente aparece en pantalla.

## 2. Guion de demostración

**Guion ampliado para una grabación posterior del equipo; no es la transcripción del MP4 entregado. Duración objetivo: 5 minutos y 30 segundos**, adaptable entre 4 y 6 minutos. Los tiempos incluyen las acciones en pantalla y pequeñas pausas. Leer únicamente la columna de narración; las acciones son indicaciones para quien graba. Los subtítulos pueden condensar la narración sin cambiar el significado de los estados.

| Tiempo | Qué mostrar | Narración sugerida |
|---|---|---|
| 00:00–00:25 | Portada breve con PetCare, integrantes y versión real. Abrir el inicio del MVP. | “Presentamos PetCare, un MVP académico para buscar servicios para mascotas y gestionar solicitudes de atención. Mostraremos el recorrido de un propietario y la decisión de un proveedor, desde la búsqueda hasta la cancelación. Los datos de esta demostración son ficticios.” |
| 00:25–01:00 | Catálogo de seis servicios ficticios. Aplicar dos filtros compatibles y mostrar que la lista se reduce. Quitar un filtro y observar el cambio. | “El catálogo contiene seis servicios de ejemplo. Los filtros se combinan: cada resultado debe cumplir todas las condiciones seleccionadas. Esto ayuda a acotar la búsqueda. Si una combinación no tiene coincidencias, podemos ajustar o limpiar los filtros y volver a explorar las opciones.” |
| 01:00–01:30 | Abrir el detalle de **Baño y corte**. Enfocar precio y duración. | “Seleccionamos Baño y corte. Su precio de demostración es de cuarenta y cinco mil pesos colombianos y su duración es de sesenta minutos. El detalle permite revisar el servicio antes de iniciar la solicitud, para decidir con información clara.” |
| 01:30–02:20 | Elegir **Nala**. Seleccionar la fecha de dos días después, a las **09:00 en America/Bogota**. Avanzar a revisión y mostrar el resumen antes de enviar. | “La solicitud será para Nala, dos días después de la grabación, a las nueve de la mañana en la zona horaria de Bogotá. Revisamos mascota, servicio, fecha, hora y valor. La pantalla de revisión permite detectar un dato equivocado antes de enviar. En este ejemplo usamos una fecha suficientemente futura para mostrar después la regla de cancelación.” |
| 02:20–02:50 | Enviar una sola vez. Mostrar la solicitud y el estado **PENDIENTE**. | “Al enviar, la solicitud queda pendiente. Esto significa que el propietario ya realizó la petición, pero el proveedor todavía debe decidir si puede atenderla. La interfaz distingue una solicitud enviada de una cita confirmada; no debemos interpretarlas como el mismo estado.” |
| 02:50–03:30 | Cambiar a la vista de proveedor del MVP. Localizar esa misma solicitud, revisar sus datos y aceptarla. Mostrar **CONFIRMADA**. | “Ahora abrimos la vista del proveedor y revisamos la misma solicitud. Al aceptarla, su estado cambia a confirmada. El recorrido muestra la transición que depende de la decisión del proveedor. Usamos las vistas de demostración de esta versión, dentro del mismo navegador.” |
| 03:30–04:20 | Volver a la vista del propietario. Localizar la cita confirmada. Iniciar cancelación, escribir un motivo ficticio —por ejemplo, ‘Cambio de disponibilidad’— y confirmar expresamente. Mostrar **CANCELADA**. | “El propietario puede cancelar cuando faltan al menos dos horas para la cita. En nuestro ejemplo se cumple esa condición. Indicamos el motivo y revisamos la confirmación antes de finalizar. Después de confirmar, el estado cambia a cancelada. Así el cambio queda visible y se evita confundir una cita vigente con una cancelación.” |
| 04:20–04:45 | Recargar la página y volver al listado. Mostrar que la solicitud continúa cancelada, sin volver a crearla. | “Recargamos la página y el cambio permanece. Este MVP guarda la información localmente en el navegador mediante localStorage. La persistencia que mostramos corresponde a este navegador y a este origen; todavía no representa una base de datos compartida entre propietarios y proveedores.” |
| 04:45–05:10 | Mostrar brevemente ERS, backlog y matriz de pruebas realmente incluidos en la entrega. Señalar una relación entre requisito, historia y criterio de aceptación. | “La documentación relaciona los requisitos con las historias de usuario y sus criterios de aceptación. También permite distinguir las funciones implementadas, las verificaciones técnicas realizadas y las actividades pendientes. El historial del repositorio conserva los cambios de la versión mostrada.” |
| 05:10–05:30 | Cierre con el estado real de pruebas y el siguiente paso. | “Las sesiones de usabilidad se planifican con cinco propietarios y dos proveedores. Sus resultados se registrarán cuando se realicen. Esta demostración muestra el funcionamiento del MVP; la evaluación con personas permitirá identificar dificultades y priorizar mejoras con evidencia.” |

### Ajustes para la versión final del equipo

Si las sesiones ya se realizaron al grabar la versión final, sustituir el cierre por resultados verificables: cuántas personas participaron, qué tareas completaron, qué problemas se observaron y qué cambió. Usar las cifras de las fichas reales, sin convertir metas en resultados. Si siguen pendientes, conservar el cierre anterior.

La fecha elegida debe ser dos días después **de la grabación**, no una fecha fija copiada del documento. Al narrar las nueve de la mañana, comprobar que la aplicación y los subtítulos muestran la misma zona horaria. Mantener visibles los estados PENDIENTE, CONFIRMADA y CANCELADA el tiempo suficiente para leerlos.

La locución del equipo es opcional para el video base subtitulado. Si se añade, evitar atribuir una voz sintética a un integrante. Utilizar nombres reales únicamente cuando el equipo decida incorporarlos a su presentación.

## 3. Protocolo de usabilidad pendiente de ejecución

### 3.1. Objetivo, muestra y metas originales

Evaluar si propietarios y proveedores comprenden el flujo principal de PetCare, ejecutan las acciones previstas y reconocen el significado del estado resultante.

La muestra prevista conserva **cinco propietarios, P01–P05, y dos proveedores, PR01–PR02**. Estos códigos son identificadores planificados; no implican que las personas ya hayan sido reclutadas. Registrar únicamente participantes reales que acepten participar y se ajusten al perfil correspondiente. Una misma persona no debe contabilizarse como varias personas para completar la muestra.

Metas del protocolo original y de RNF10 que deben verificarse:

- **Información del servicio:** al menos **4 de los 5 propietarios** identifican correctamente precio y duración en UT-01. Registrar la respuesta observada en `observacion_textual`.

- **Propietarios:** al menos **4 de los 5** completan el flujo de reserva **sin ayuda**, en **180 segundos o menos**, y comprenden el estado de la solicitud.
- **Proveedores:** se evalúan **2 proveedores**. UT-04 observa la aceptación y UT-05 el rechazo de otra solicitud; cada decisión se mide de forma independiente frente a **120 segundos o menos**, registrando si fue correcta. Informar ambos escenarios por participante, sin sumar sus tiempos ni contar dos veces a una misma persona. Registrar también la ayuda proporcionada, sin agregar retrospectivamente una condición que no figure en el requisito.

Para medir el flujo de reserva completo, iniciar el cronómetro al presentar el escenario con el catálogo abierto y finalizar cuando el participante haya enviado la solicitud y explicado correctamente su estado. UT-01 y UT-02 son dos tramos de ese mismo recorrido; **no reiniciar el cronómetro del flujo entre ambos**. Anotar los tiempos por tarea si es posible y registrar el tiempo total de RNF10 en la fila UT-02. La cancelación UT-03 se observa aparte y no se suma a esa duración.

Para UT-04 y UT-05, iniciar un cronómetro independiente con la vista del proveedor preparada, al presentar cada consigna. Finalizar al completar la decisión y comprobar su estado. UT-05 utiliza otra solicitud pendiente y requiere rechazarla con motivo, explicar la disponibilidad posterior y distinguir rechazo de cancelación. No utilizar la solicitud que ya se aceptó en UT-04.

Si el equipo modifica el inicio o el final de una medición, documentarlo antes de las sesiones y explicar su efecto sobre la comparación con RNF10. No cambiar el límite después de ver los resultados.

### 3.2. Consentimiento y datos

Antes de empezar, explicar el objetivo, la duración aproximada, los datos que se registrarán y que se evalúa la aplicación, no a la persona. La participación es voluntaria y se puede detener. Solicitar por separado autorización para grabar pantalla o voz; si no se autoriza, trabajar con notas y los tiempos de la sesión.

Utilizar datos ficticios. En el CSV registrar el código del participante, no su nombre, teléfono ni documento. Conservar el consentimiento y cualquier grabación en el lugar acordado por el equipo; los enlaces de evidencia deben tener acceso adecuado. No adjuntar las grabaciones a una entrega pública sin la autorización correspondiente.

Consigna inicial sugerida:

> “Queremos saber si PetCare permite realizar estas tareas con claridad. No estamos evaluando tus conocimientos. Trabaja como lo harías normalmente y comenta qué esperas que ocurra. Si algo no funciona o no se entiende, indícalo. Puedes detener la sesión cuando quieras.”

### 3.3. Preparación del escenario

1. Fijar y registrar versión o commit, fecha, navegador, dispositivo y tamaño de pantalla.
2. Preparar los datos ficticios: catálogo de seis servicios, mascota Nala y las solicitudes requeridas por cada tarea.
3. Restablecer el mismo punto de partida antes de cada participante. Con localStorage, utilizar un perfil de prueba o el mecanismo de reinicio del MVP, sin borrar datos ajenos al escenario.
4. Seleccionar una fecha dos días después de la sesión, a las 09:00 en America/Bogota. Para UT-01 ajustar la zona al catálogo semilla: Baño y corte corresponde a Norte; dejar anotada esta adaptación. Para UT-03 debe existir una cita confirmada con al menos dos horas de anticipación. Para UT-04 preparar una pendiente que se pueda aceptar; para UT-05 preparar otra pendiente independiente, en una franja elegible distinta, que se pueda rechazar.
5. Hacer una comprobación técnica previa del entorno. Si el sitio no carga o falla un recurso, resolverlo antes de iniciar la medición humana.
6. El moderador entrega las consignas sin explicar qué botones pulsar. Registra cualquier ayuda proporcionada. Las reglas de éxito siguientes son para el observador; no deben leerse como instrucciones de navegación.

### 3.4. Tareas y criterios observables

| ID | Perfil | Consigna para el participante | Qué observa el moderador |
|---|---|---|---|
| UT-01 | Propietario | “Necesitas un servicio de peluquería para Nala. Encuentra una opción y explícame su precio y duración.” | Búsqueda y filtros compatibles. El escenario semilla permite encontrar Baño y corte, zona Norte, 45.000 COP y 60 minutos; registrar la adaptación de zona y si identifica ambos datos. |
| UT-02 | Propietario | “Solicita ese servicio para Nala, dos días después de hoy a las nueve de la mañana. Antes de finalizar, revisa los datos. Al terminar, cuéntame qué significa el resultado que ves y qué ocurrirá ahora.” | Envía una solicitud correcta; reconoce PENDIENTE y que falta la decisión del proveedor. No decirle la respuesta antes de que explique el estado. Registrar una única evaluación de RNF10 por propietario. |
| UT-03 | Propietario | “Localiza esta cita confirmada. Primero revisa la opción de cancelar, pero decide conservarla. Después, al confirmarse tu cambio de planes, cancélala indicando el motivo y comprueba cómo quedó.” | Selecciona la solicitud correcta; conservar no cambia el estado. Después usa motivo y confirmación y reconoce CANCELADA y sus consecuencias. La cita cumple al menos dos horas de anticipación; registrar errores sin cambiar el criterio. |
| UT-04 | Proveedor | “Revisa la solicitud recibida. Puedes atenderla en el horario indicado: registra tu decisión y explica el resultado.” | Selecciona el proveedor y la pendiente correctos, la acepta y explica CONFIRMADA. Registrar proveedor, solicitud, duración, dudas y ayuda. |
| UT-05 | Proveedor | “Revisa esta otra solicitud pendiente. No puedes atenderla: registra tu decisión con un motivo y explica qué ocurre ahora con la solicitud y con esa franja.” | Rechaza otra pendiente con motivo, reconoce RECHAZADA y explica que la franja queda disponible para una nueva solicitud elegible. Distingue rechazo del proveedor de cancelación del propietario. Registrar duración, dudas y ayuda. |

Después de cada tarea preguntar: “¿Qué fue lo más difícil?” y “¿Qué esperabas que ocurriera?”. Se puede recoger facilidad de 1 a 5, donde 1 significa muy difícil y 5 muy fácil. Esta es una escala propia; no denominarla SUS ni atribuirle la validación de un instrumento estandarizado.

### 3.5. Cómo utilizar el CSV

La plantilla contiene **19 filas iniciales**, calculadas así: cinco propietarios por tres tareas, más dos proveedores por dos tareas. Las celdas de resultados están vacías y el estado de ejecución es PENDIENTE. Está codificada en UTF-8 con BOM y usa coma como separador; si Excel no separa las columnas automáticamente, importarla desde Texto/CSV indicando esos valores.

Completar durante la sesión:

- `fecha_hora_inicio`: fecha y hora con zona u offset, por ejemplo una marca ISO 8601 que incluya `-05:00` cuando corresponda a Bogotá.
- `version_mvp` y `dispositivo_navegador`: datos reales del entorno observado.
- `consentimiento_participacion` y `consentimiento_grabacion`: SI o NO según lo efectivamente acordado.
- `resultado`: SIN_AYUDA, CON_AYUDA, NO_COMPLETADA o NO_EVALUADA. Un problema técnico del entorno que impida observar la tarea se registra como NO_EVALUADA, con explicación; no como éxito.
- `tiempo_tarea_segundos`: duración observada de la tarea. `tiempo_flujo_rnf10_segundos`: total del flujo de reserva en UT-02; duración de la decisión independiente del proveedor en UT-04 y UT-05.
- `ayuda_requerida`: SI o NO y, en observaciones, la intervención concreta.
- `respuesta_sobre_estado`: explicación del participante, entrecomillada solo si se transcribió de forma literal. `comprension_estado_correcta`: SI o NO después de observarla; dejar vacía si no se evaluó.
- `facilidad_1_a_5`, incidencia, gravedad, observación y evidencia: solo datos obtenidos en la sesión.
- `estado_ejecucion`: pasar a REALIZADA cuando se haya efectuado la tarea; usar NO_REALIZADA o INTERRUMPIDA si corresponde y documentar el motivo.

Para el resultado global de propietarios, contar una sola vez a cada persona a partir de UT-02 y su flujo completo: sin ayuda, máximo 180 segundos y comprensión correcta. Informar el numerador y denominador reales. Si solo participaron tres personas, escribir “3 participantes evaluados; faltan 2 para completar la muestra prevista”; no afirmar que se verificó la meta de 4 de 5.

Para proveedores, informar el tiempo y la corrección de las decisiones de PR01 y PR02, separando aceptación UT-04 y rechazo UT-05 frente al límite de 120 segundos por decisión. No sumar los dos tiempos ni convertir cuatro tareas en cuatro participantes. Si uno no participó, la evaluación de la muestra está incompleta. Las metas son condiciones por comprobar, no resultados predeterminados.

### 3.6. Incidencias, gravedad y seguimiento

Asignar un identificador de incidencia y distinguir lo observado de su interpretación:

- **CRITICA:** impide completar una acción esencial o produce pérdida de información del escenario.
- **MAYOR:** causa errores relevantes, interpretación incorrecta del estado o necesidad de ayuda.
- **MENOR:** genera una dificultad recuperable sin impedir el objetivo.

Registrar la tarea, la evidencia, el cambio propuesto y el requisito afectado. Si no hubo un problema, no crear uno para rellenar la tabla.

Después de corregir un problema, repetir las tareas afectadas. **No sobrescribir las mediciones iniciales.** Copiar únicamente las filas necesarias al final del CSV, cambiar `ronda` a SEGUIMIENTO, asignar un identificador nuevo —por ejemplo, `R2-P01-UT-02`— y registrar la versión corregida. Las nuevas celdas de resultados deben permanecer vacías hasta realizar la repetición. Identificar si participa la misma persona o una nueva, porque la familiaridad previa puede influir.

No se crean filas de seguimiento de antemano para aparentar sesiones adicionales. Las columnas de corrección y reprueba permiten relacionar el problema inicial con la nueva evidencia.

## 4. Matriz de evidencias para la entrega

| Evidencia | Qué permite afirmar | Cómo documentar su estado |
|---|---|---|
| Recorrido mostrado en el video | Se observan determinadas funciones y transiciones en la versión grabada | Registrar versión y momento del video. |
| Verificaciones técnicas | Se comprobaron condiciones específicas: validación, reglas de estado, recarga, teclado o presentación, según el caso | Enumerar solo las realizadas y conservar el resultado concreto. |
| Sesiones con propietarios y proveedores | Se observaron tareas, tiempos y comprensión de personas reales | Pendientes hasta completar sus fichas y evidencias. |
| Trabajo de Design Thinking | Se documentaron hipótesis, alternativas y decisiones; las actividades empíricas requieren sus propias evidencias | Identificar qué fue elaborado como propuesta y qué fue investigado con personas. |
| Historial ágil | Se pueden rastrear requisitos, historias, cambios y criterios de aceptación | Utilizar backlog y commits reales; no reconstruir una cronología ficticia. |

## 5. Referencias metodológicas y técnicas

Las metas y los escenarios anteriores corresponden al proyecto PetCare. Las fuentes siguientes sustentan el enfoque metodológico y las limitaciones técnicas; no acreditan resultados de esta aplicación.

- Interaction Design Foundation. [Usability Testing](https://www.interaction-design.org/literature/topics/usability-testing). Observación de usuarios representativos realizando tareas y análisis de dificultades.
- Interaction Design Foundation. [The 5 Stages in the Design Thinking Process](https://www.interaction-design.org/literature/article/5-stages-in-the-design-thinking-process). Empatizar, definir, idear, prototipar y probar como actividades iterativas.
- MDN Web Docs. [Window: localStorage property](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage). Persistencia por origen, límites del uso en navegación privada y comportamiento no definido uniformemente con `file:`.
- MDN Web Docs. [Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation). Validación de formularios en el navegador y necesidad de validación del servidor cuando existe backend.
- MDN Web Docs. [HTML: A good basis for accessibility](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML). Elementos semánticos, etiquetas y acceso por teclado.

