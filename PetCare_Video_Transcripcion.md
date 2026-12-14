# PetCare — Video de demostración del MVP

**Formato:** montaje editorial de capturas reales, con textos en pantalla y sin voz. No es una grabación continua ni una prueba con participantes.

**Proyecto:** PetCare. **Versión mostrada:** revisión del MVP, 13 de diciembre de 2026 (America/Bogota).
**Duración:** 04:24. **Resolución:** 1920 × 1080. **Contenido:** datos, proveedores y reservas ficticios.

Este archivo transcribe los textos explicativos principales en pantalla y aporta un guion ampliado para una eventual narración del equipo. El video entregado no tiene voz. Los textos menores dentro de las capturas se documentan mediante sus archivos de evidencia.

## Transcripción y guion ampliado

### 00:00–00:12 · PetCare: del prototipo al MVP

**Subtítulo:** Servicios para mascotas · Implementación académica

**Textos explicativos en pantalla:**

- EL RECORRIDO FUNCIONAL
- Explorar un servicio.
- Enviar una solicitud y seguir su estado.
- Responder, conservar o cancelar.
- MVP funcional

**Guion ampliado para el equipo — no hay voz en el MP4:**

PetCare materializa el prototipo de servicios para mascotas en un MVP funcional. Este video de apoyo es un montaje de capturas reales del recorrido ejecutado. Tiene textos explicativos, no incluye voz y no es una grabación continua.

Capturas utilizadas: `01_inicio.jpg`.

### 00:12–00:26 · El problema: saber qué ocurre después

**Subtítulo:** La información debe acompañar al propietario durante todo el proceso.

**Textos explicativos en pantalla:**

- CLARIDAD EN CADA ESTADO
- Consultar precio y condiciones.
- Distinguir una solicitud de una cita.
- Reconocer la siguiente acción.
- Solicitar ≠ confirmar

**Guion ampliado para el equipo — no hay voz en el MP4:**

El problema propuesto es la incertidumbre al coordinar servicios para una mascota. El MVP reúne información del servicio, revisión de datos y seguimiento. La distinción principal es explícita: enviar una solicitud no confirma una cita.

Capturas utilizadas: `07_pendiente.jpg`.

### 00:26–00:40 · Qué implementa esta versión

**Subtítulo:** HTML, CSS y JavaScript con persistencia en el navegador.

**Textos explicativos en pantalla:**

- ALCANCE DE LA DEMOSTRACIÓN
- Los datos se guardan localmente.
- Los perfiles permiten probar escenarios.
- Proveedores y reservas son ficticios.
- Sin pagos reales

**Guion ampliado para el equipo — no hay voz en el MP4:**

La versión utiliza HTML, CSS y JavaScript. Guarda los registros en localStorage del mismo navegador y origen. Los roles son perfiles de demostración: no hay autenticación de servidor, sincronización entre personas, pagos ni reservas comerciales reales.

Capturas utilizadas: `01_inicio.jpg`.

### 00:40–00:52 · 1. Explorar el catálogo

**Subtítulo:** La estructura conserva la navegación y la identidad visual de PetCare.

**Textos explicativos en pantalla:**

- INFORMACIÓN PARA ELEGIR
- Seis servicios de demostración.
- Precio, duración y zona visibles.
- Acceso al detalle de cada oferta.
- Explorar servicios

**Guion ampliado para el equipo — no hay voz en el MP4:**

El recorrido comienza en el catálogo. La interfaz presenta seis servicios ficticios y muestra los datos necesarios para compararlos. Los filtros y las tarjetas trasladan el planteamiento del prototipo a controles operativos.

Capturas utilizadas: `02_catalogo.jpg`.

### 00:52–01:04 · 2. Buscar un servicio compatible

**Subtítulo:** Búsqueda ejecutada: «bano» y mascota «Perro».

**Textos explicativos en pantalla:**

- FILTROS COMBINADOS
- La búsqueda admite texto sin tilde.
- El filtro de mascota restringe la oferta.
- El resultado observado fue un servicio.
- 1 coincidencia

**Guion ampliado para el equipo — no hay voz en el MP4:**

En la comprobación se escribió bano, sin tilde, y se seleccionó Perro. Los filtros se aplicaron conjuntamente y devolvieron una coincidencia: Baño y corte. El usuario puede limpiar los criterios si necesita ampliar la búsqueda.

Capturas utilizadas: `03_filtro.jpg`.

### 01:04–01:18 · 3. Revisar el servicio antes de solicitar

**Subtítulo:** Baño y corte · Proveedor Demo A · Zona Norte

**Textos explicativos en pantalla:**

- CONDICIONES EXPLÍCITAS
- Precio fijo: $45.000 COP.
- Duración: 60 minutos.
- La solicitud requiere aceptación del proveedor.
- $45.000 COP

**Guion ampliado para el equipo — no hay voz en el MP4:**

El detalle de Baño y corte presenta el precio de cuarenta y cinco mil pesos colombianos, la duración de sesenta minutos, el proveedor y las condiciones. La advertencia junto al formulario explica que el envío quedará pendiente de respuesta.

Capturas utilizadas: `04_detalle.jpg`.

### 01:18–01:32 · 4. Elegir mascota, fecha y horario

**Subtítulo:** Datos de prueba utilizados en el recorrido.

**Textos explicativos en pantalla:**

- UNA SOLICITUD CONCRETA
- Mascota: Nala, perro mediano.
- Fecha: 15 de diciembre de 2026.
- Horario: 09:00 a 10:00, Bogotá.
- Antelación: 24 h

**Guion ampliado para el equipo — no hay voz en el MP4:**

Se utilizó Nala, una mascota de demostración, para el quince de diciembre de dos mil veintiséis, de nueve a diez de la mañana en America/Bogota. El modelo exige al menos veinticuatro horas de anticipación y la aceptación de las condiciones.

Capturas utilizadas: `05_formulario.jpg`.

### 01:32–01:46 · 5. Comprobar los datos antes de enviar

**Subtítulo:** La revisión permite regresar y corregir la selección.

**Textos explicativos en pantalla:**

- PREVENIR ERRORES
- Resumen de mascota y proveedor.
- Fecha, franja, duración y precio.
- Acciones para enviar o volver a los datos.
- Elegir · Revisar · Enviar

**Guion ampliado para el equipo — no hay voz en el MP4:**

Antes de crear la solicitud, una pantalla resume mascota, proveedor, fecha, horario, duración y precio. Este paso permite corregir datos antes de enviarlos. La interfaz vuelve a explicar que el proveedor todavía debe responder.

Capturas utilizadas: `06_revision.jpg`.

### 01:46–02:00 · 6. Enviar: la solicitud queda pendiente

**Subtítulo:** El estado coincide con la regla de negocio del proyecto.

**Textos explicativos en pantalla:**

- ESTADO OBSERVADO
- Se crea un código de solicitud.
- Se conservan precio y condiciones.
- El proveedor dispone de 12 horas para responder.
- PENDIENTE

**Guion ampliado para el equipo — no hay voz en el MP4:**

Al enviar se creó una solicitud con código y estado PENDIENTE. El registro conserva los datos acordados, incluidas las condiciones aceptadas. La pantalla indica el plazo de respuesta del proveedor: doce horas desde la creación.

Capturas utilizadas: `07_pendiente.jpg`.

### 02:00–02:12 · 7. Comprobar la persistencia

**Subtítulo:** La solicitud se mantuvo al recargar el mismo navegador.

**Textos explicativos en pantalla:**

- DATOS LOCALES
- El recorrido incluyó una recarga.
- El registro siguió disponible.
- Otro dispositivo no comparte estos datos.
- Mismo navegador

**Guion ampliado para el equipo — no hay voz en el MP4:**

Durante la comprobación técnica se recargó la página y la solicitud siguió disponible. Esta persistencia pertenece al almacenamiento local del navegador y origen utilizados. No demuestra un backend compartido ni sincronización entre dispositivos.

Capturas utilizadas: `07_pendiente.jpg`.

### 02:12–02:26 · 8. El proveedor responde la solicitud

**Subtítulo:** Cambio al perfil de demostración «Proveedor».

**Textos explicativos en pantalla:**

- DECISIÓN EXPLÍCITA
- La agenda muestra la solicitud pendiente.
- El proveedor puede confirmar o rechazar.
- El rechazo requiere un motivo.
- Perfil de prueba

**Guion ampliado para el equipo — no hay voz en el MP4:**

El perfil de demostración del proveedor permite observar la otra parte del flujo. La agenda muestra la solicitud pendiente y las acciones de confirmación y rechazo. En este recorrido se seleccionó Confirmar cita.

Capturas utilizadas: `08_proveedor.jpg`.

### 02:26–02:38 · 9. La cita ahora está confirmada

**Subtítulo:** Una decisión del proveedor cambia el estado visible.

**Textos explicativos en pantalla:**

- SEGUIMIENTO COMPRENSIBLE
- La reserva conserva sus datos.
- El mensaje explica la aceptación.
- La etiqueta distingue el nuevo estado.
- CONFIRMADA

**Guion ampliado para el equipo — no hay voz en el MP4:**

Después de la decisión del proveedor, la reserva pasó a CONFIRMADA. El mensaje explica que fue aceptada dentro del escenario de demostración. La transición mantiene los datos originales de la cita.

Capturas utilizadas: `09_confirmada.jpg`.

### 02:38–02:52 · 10. Suspensión sin borrar una cita confirmada

**Subtítulo:** La administración de prueba conserva el historial y añade una alerta.

**Textos explicativos en pantalla:**

- UNA MEJORA VERIFICADA
- La cita confirmada se conserva.
- El motivo de suspensión queda visible.
- La alerta solicita seguimiento.
- CONFIRMADA + alerta

**Guion ampliado para el equipo — no hay voz en el MP4:**

Se suspendió al proveedor desde el perfil de administración. La cita ya confirmada permaneció en su estado y apareció una alerta con el motivo. La regla corregida también rechaza pendientes por suspensión y oculta la oferta inactiva del catálogo.

Capturas utilizadas: `10_alerta.jpg`.

### 02:52–03:08 · 11. Cancelar con motivo y confirmación

**Subtítulo:** El diálogo permite conservar la solicitud o confirmar la cancelación.

**Textos explicativos en pantalla:**

- CONTROL DEL USUARIO
- «Conservar solicitud» no cambia el estado.
- «Sí, cancelar solicitud» exige un motivo.
- El resultado observado fue CANCELADA.
- El historial permanece

**Guion ampliado para el equipo — no hay voz en el MP4:**

La cancelación abre un diálogo con motivo y dos alternativas. En el recorrido técnico se comprobó que Conservar solicitud no modificó la reserva. Al confirmar Sí, cancelar solicitud con un motivo, el estado pasó a CANCELADA y el historial permaneció disponible.

Capturas utilizadas: `11_cancelacion_dialogo.jpg`, `12_cancelada.jpg`.

### 03:08–03:24 · 12. Revisar la adaptación de la interfaz

**Subtítulo:** Comprobación técnica en marcos del navegador; no ensayo en un teléfono real.

**Textos explicativos en pantalla:**

- ANCHOS REVISADOS
- 360, 768 y 1.440 píxeles.
- Navegación y formulario adaptables.
- Sin desborde horizontal en las mediciones.
- Verificación técnica

**Guion ampliado para el equipo — no hay voz en el MP4:**

Se revisó la interfaz en marcos de trescientos sesenta, setecientos sesenta y ocho, y mil cuatrocientos cuarenta píxeles. Las mediciones no mostraron desborde horizontal. Estas comprobaciones técnicas no equivalen a pruebas en Android real ni a validación completa de accesibilidad.

Capturas utilizadas: `15_movil_formulario.jpg`, `17_marco_768.jpg`.

### 03:24–03:40 · 13. Design Thinking orienta las decisiones

**Subtítulo:** Los artefactos previos son hipótesis documentadas, pendientes de contrastar con personas.

**Textos explicativos en pantalla:**

- Proto-personas y empatía: hipótesis, el propietario necesita información clara para decidir.
- Customer Journey Map: hipótesis, revisar antes de enviar puede reducir dudas y errores.
- User Flow actualizado: implementación, pendiente, confirmada y cancelada tienen mensajes y acciones distintas.
- Del artefacto a la interfaz: etiquetas claras, revisión de datos, motivos visibles y seguimiento del estado.
- Hipótesis documentales. Investigación con personas pendiente.

**Guion ampliado para el equipo — no hay voz en el MP4:**

Las proto-personas, la empatía y el Customer Journey documentan hipótesis sobre necesidades del propietario y proveedor. Estas hipótesis orientan etiquetas claras, una revisión previa y la explicación de los motivos. El User Flow actualizado refleja los estados del MVP. No se atribuyen entrevistas ni hallazgos de campo inexistentes.

### 03:40–03:54 · 14. Iterar, corregir y volver a verificar

**Subtítulo:** Registro de trabajo técnico de esta revisión; sin atribuir ceremonias al equipo.

**Textos explicativos en pantalla:**

- Hallazgo 1, oferta suspendida: ocultar en catálogo los servicios y proveedores inactivos.
- Hallazgo 2, manejo de la suspensión: rechazar pendientes y conservar confirmadas con alerta.
- Hallazgo 3, condiciones históricas: guardar las condiciones aceptadas dentro de cada nueva reserva.
- Verificación del modelo: 15/15 pruebas automatizadas aprobadas.
- Este resultado corresponde a reglas de negocio. No mide satisfacción ni facilidad de uso humana.

**Guion ampliado para el equipo — no hay voz en el MP4:**

La revisión técnica identificó tres diferencias frente a los requisitos: oferta suspendida aún visible, manejo incompleto de la suspensión y falta de copia histórica de condiciones. Se corrigieron y verificaron con quince pruebas del modelo, todas aprobadas. El backlog y la retrospectiva distinguen este trabajo de las sesiones del equipo aún pendientes.

### 03:54–04:10 · 15. La validación humana sigue pendiente

**Subtítulo:** Las pruebas técnicas no sustituyen sesiones de usabilidad.

**Textos explicativos en pantalla:**

- 5 propietarios. Meta: al menos 4 completan búsqueda y solicitud sin ayuda en ≤180 s y distinguen el estado.
- 2 proveedores. Meta: ambos gestionan una decisión correctamente en ≤120 s.
- Registrar dificultades, tiempos, ayudas y cambios; repetir las tareas afectadas.
- Metas, no resultados. Falta reclutar participantes, ejecutar las sesiones y conservar evidencia de los hallazgos.
- Sin porcentajes de éxito humano inventados.

**Guion ampliado para el equipo — no hay voz en el MP4:**

El protocolo original propone cinco propietarios y dos proveedores. La meta es que al menos cuatro de cinco propietarios completen búsqueda y solicitud sin ayuda en ciento ochenta segundos y comprendan el estado. Ambos proveedores deben gestionar una decisión en ciento veinte segundos. Son metas; no resultados obtenidos. Falta reclutar, observar, registrar y aplicar mejoras.

### 04:10–04:24 · PetCare hace visible el siguiente paso

**Subtítulo:** Un MVP para demostrar y evaluar la coordinación de servicios para mascotas.

**Textos explicativos en pantalla:**

- Información clara. Revisión previa. Seguimiento de la solicitud.
- Pruebas de usabilidad con participantes: pendientes.
- Video de apoyo subtitulado; completar sustentación del equipo.
- Siguiente paso: validar con personas, registrar mejoras y completar los aportes del grupo.

**Guion ampliado para el equipo — no hay voz en el MP4:**

El valor propuesto es reunir información clara, revisión previa y seguimiento de estados en un mismo recorrido. El equipo debe completar la validación con participantes, sus aportes y la sustentación. Pruebas de usabilidad con participantes: pendientes. Video de apoyo subtitulado; completar sustentación del equipo.

## Alcance de la evidencia

- Las pantallas proceden del recorrido técnico ejecutado en el navegador. Se reencuadran y escalan para facilitar la lectura; no se inventan controles ni resultados dentro de las capturas.
- La escena de persistencia reutiliza la captura del estado pendiente y describe la recarga comprobada durante el recorrido; no pretende mostrar una animación continua de la recarga.
- Los marcos de 360, 768 y 1.440 píxeles son comprobaciones técnicas de adaptación. No se afirma una prueba en un dispositivo Android real ni conformidad integral de accesibilidad.
- Las quince pruebas automatizadas aprobadas corresponden al modelo de negocio. No son sesiones de usabilidad.
- Las proto-personas, empatía y Customer Journey de los documentos anteriores se tratan como hipótesis. No se atribuyen entrevistas ni hallazgos de campo.
- Las sesiones con cinco propietarios y dos proveedores, sus resultados y las mejoras derivadas siguen pendientes. Las cifras de 180 y 120 segundos son metas del protocolo original.
- Este video de apoyo no incluye voz, presentación personal ni intervenciones de integrantes. El grupo debe completar su sustentación y sus aportes reales.

## Reproducir este montaje

El script `build_video.py` utiliza Python 3, Pillow, las tipografías DejaVu Sans y ffmpeg. Las capturas originales deben conservarse con sus nombres.

```sh
python3 build_video.py --source /ruta/a/petcare-evidence --output /ruta/a/entrega
```

No hay audio externo, imágenes generadas por IA ni música de terceros. Las pantallas son del proyecto PetCare.
