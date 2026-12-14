# PetCare · Versión 4.2

MVP académico de servicios para mascotas desarrollado con HTML, CSS y JavaScript. Esta etapa aplica **Kanban a la mejora del sitio existente**: búsqueda por fecha, reintentos idempotentes locales y cancelación desde el proveedor de demostración. Conserva la temática, Arial, la jerarquía y los estados de la Actividad 2. El wireframe original usa grises; el acabado verde corresponde a la evolución web existente.

- [Sitio web](https://nick7d77.github.io/petcare/)
- [Tablero Kanban local](agilidad.html)
- [GitHub Issues: incidencias y evidencias compartidas](https://github.com/Nick7d77/petcare/issues)
- [Repositorio con el código vigente](https://github.com/Nick7d77/petcare)
- [Documentación del MVP](documentacion.html)

## Abrir el proyecto

Este repositorio publica los archivos web desde la raíz. Usa el sitio público o sirve la carpeta por HTTP; por ejemplo, desde la raíz: `python3 -m http.server 8000 --directory .`. Abre `http://localhost:8000`. No requiere paquetes ni compilación.

Conserva juntos los HTML, CSS, JavaScript y recursos visuales. Abrir mediante `file://` puede limitar o cambiar la persistencia; véase [MDN: localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage). Los enlaces externos y el video alojado requieren Internet. Los datos pertenecen al origen y perfil del navegador utilizado.

## Mejoras de la versión 4.2

| Mejora | Comportamiento y alcance | Seguimiento |
| --- | --- | --- |
| Buscar por fecha | Combina la fecha con los demás filtros mediante AND y muestra servicios con alguna franja elegible. Considera duración, ocupación, proveedor activo y anticipación mínima de 24 horas. La fecha pasa al detalle; cambiarla en la búsqueda descarta un borrador anterior. | [#1](https://github.com/Nick7d77/petcare/issues/1) |
| Reintentar una solicitud | El borrador conserva su operación mientras sus datos no cambian. El modelo devuelve la misma reserva y su estado actual al repetir una operación idéntica, sin otro registro ni evento de creación. Una operación con datos diferentes se rechaza; el botón se deshabilita durante el envío. | [#2](https://github.com/Nick7d77/petcare/issues/2) |
| Cancelar desde el proveedor | El proveedor seleccionado puede cancelar una pendiente o confirmada de su propia agenda, con confirmación, motivo y al menos 2 horas de anticipación. Se conserva quién canceló, el motivo y la transición. | [#3](https://github.com/Nick7d77/petcare/issues/3) |
| Visualizar el trabajo | El tablero local permite practicar estados, límites de trabajo y bloqueos, con enlaces a las incidencias compartidas. | [#4](https://github.com/Nick7d77/petcare/issues/4) |

Una fecha inválida o sin disponibilidad no produce coincidencias. La operación idempotente se guarda junto con la reserva; los registros anteriores sin `operationId` son compatibles. Esta garantía depende del estado local conservado: borrar datos elimina esa relación. No implementa exclusión concurrente entre pestañas, dispositivos o servidores. La sincronización visual entre pestañas no constituye una transacción.

## Funcionamiento conservado

- Seis servicios ficticios; precio en COP, duración, condiciones, especies y tamaños visibles.
- Registro, edición y archivo de mascotas; compatibilidad de especie y tamaño.
- Revisión antes de enviar; el envío crea `PENDIENTE`, nunca una confirmación automática.
- Anticipación mínima de 24 horas; el proveedor debe decidir antes de cumplir 12 horas desde el envío.
- Una cita por proveedor, considerando solapamientos entre sus servicios. Rechazo, cancelación y vencimiento liberan capacidad.
- Cancelación del propietario y del proveedor correspondiente con al menos 2 horas de margen, incluido el límite exacto.
- Cierre `REALIZADA` únicamente desde una confirmada y después de terminar toda su duración.
- Historial, datos acordados y condiciones aceptadas conservados en cada reserva.

Las horas se interpretan en `America/Bogota`. El vencimiento se evalúa al cargar, interactuar y revisar periódicamente la página abierta; no hay un proceso de servidor con el navegador cerrado.

### Antecedente: versión 4.1

La 4.1 ya excluía oferta pausada o de proveedores suspendidos, rechazaba pendientes durante la suspensión y conservaba confirmadas con alerta; además, guardaba una copia independiente de las condiciones aceptadas. **Son mejoras anteriores mantenidas como regresión**, no entregas nuevas de esta etapa. La base documentada tenía 15 pruebas del modelo aprobadas.

## Aplicación de Kanban

La planificación original propuso Scrum para el MVP completo. Esta etapa elige Kanban para mejoras acotadas del sitio existente, con criterios explícitos y verificación antes de cerrar. Esta adaptación no acredita la ejecución de sprints anteriores.

El [tablero](agilidad.html) usa **Por hacer → Lista → En desarrollo → Verificación → Hecho**. Sus límites iniciales son **1 en desarrollo, 1 en verificación y 2 en total iniciado**. Una tarjeta bloqueada sigue contando y debe desbloquearse antes de moverla. Son políticas del proyecto, revisables según capacidad, no límites universales. La referencia metodológica es [The Kanban Guide, edición 2025.5](https://kanbanguides.org/the-kanban-guide/2025.5/).

El tablero guarda movimientos solo en este navegador. No está sincronizado con GitHub ni cambia sus incidencias. Su semilla no representa reuniones, tiempos de ciclo o transiciones históricas. [GitHub Issues](https://github.com/Nick7d77/petcare/issues) conserva el registro compartido de cada cambio y su evidencia.

- [#5 · Pruebas con usuarios](https://github.com/Nick7d77/petcare/issues/5): **pendiente**; faltan sesiones reales, observaciones y mejoras basadas en ellas.
- [#6 · Reuniones del equipo](https://github.com/Nick7d77/petcare/issues/6): **pendiente**; faltan encuentros realizados y actas con participantes, decisiones y tarjetas revisadas.

Una plantilla, una prueba automática o mover una tarjeta no acredita esas actividades. La revisión diaria propuesta debe registrar lo que realmente acuerde el equipo.

## Organización y edición

| Archivo | Responsabilidad |
| --- | --- |
| `index.html`, `styles.css` | Estructura, navegación, presentación y adaptación del MVP. |
| `app.js` | Vistas, eventos, borrador y lectura/escritura de `localStorage`. |
| `model.js` | Catálogo y reglas independientes de la interfaz. |
| `agilidad.html`, `agilidad.css`, `kanban.js` | Tablero local, controles y políticas de WIP. |
| `documentacion.html` | Alcance, flujos, Journey, versiones y validación. |
| `config.js`, `assets.js` | Configuración del video y recursos visuales. |
| `tests/model.test.cjs` | Regresión automatizada del modelo de reservas. |
| `tests/kanban.test.cjs` | Casos automatizados del tablero; resultados documentados por separado. |
| `guia.html` | Guía histórica de la versión 4.1. |

La paleta utiliza `#0E665C`, `#183B3C` y `#F6F7F5`, con Arial. **Reiniciar datos de demostración** elimina las reservas y mascotas locales; restablecer las tarjetas afecta solo la simulación Kanban.

## Pruebas y evidencia

### Modelo de reservas: resultado actual

**27 de 27 pruebas aprobadas, 0 fallos**, ejecutadas con Node.js **v24.24.0**. Se conservan las 15 anteriores y se añaden 12 escenarios. Antes de implementar las mejoras, los 12 nuevos escenarios fallaron; después, la ejecución completa aprobó.

```sh
node tests/model.test.cjs
```

Las nuevas pruebas cubren fecha y filtros AND, límite exacto de 24 horas, ocupación total y duración, liberación de capacidad, reintentos después de serializar, cambios de datos, reservas terminales, validación del identificador y cancelación por actor. También comprueban el límite exacto de 2 horas, motivos obligatorios, rechazo de proveedores ajenos e inmutabilidad. Node.js solo se necesita para estas pruebas; el sitio estático funciona sin instalarlo.

### Interfaz 4.2: verificación realizada

En Chrome se comprobó búsqueda combinada por fecha, conservación del día al abrir el detalle y cambio de fecha tras un borrador; doble clic con una sola solicitud PENDIENTE; persistencia al recargar; cancelación por el proveedor con motivo y actor visibles; WIP, bloqueo, teclado y persistencia del tablero. Catálogo y tablero no presentaron desbordamiento horizontal en tres marcos: anchos exteriores 360, 768 y 1440 px, con áreas interiores 358, 766 y 1438 px por sus bordes. No se ensayaron dispositivos físicos ni se realizaron sesiones con participantes.

El tablero tiene **8/8 pruebas aprobadas**; junto con las 27 del modelo son **35/35**. Consulta [el registro de evidencias](evidencias.md). Los casos técnicos no sustituyen la validación con usuarios.

Como antecedente, la **4.1** registró el recorrido de solicitud, persistencia, confirmación, suspensión/reactivación y cancelación, además de marcos de 360, 768 y 1440 px. Esa evidencia histórica no sustituye la comprobación de las nuevas pantallas ni una evaluación completa de accesibilidad.

### Validación con personas: pendiente

La [plantilla de usabilidad de la 4.1](PetCare_Plantilla_Usabilidad.csv) propone tareas para cinco propietarios y dos proveedores; sus resultados siguen vacíos. Se debe incorporar la búsqueda por fecha y la cancelación del proveedor, ejecutar las sesiones y enlazar observaciones, incidencias, cambios y repetición en [#5](https://github.com/Nick7d77/petcare/issues/5).

## Video, guía y publicación

La sección **Proyecto** conserva el MP4 de **4:24 de la versión 4.1**, un montaje con capturas y textos, sin voz. Su [transcripción](PetCare_Video_Transcripcion.md) y la [guía](guia.html) son antecedentes. No muestran las mejoras de la 4.2 ni acreditan la sustentación o las pruebas humanas del equipo.

`config.js` permite indicar una presentación real mediante `videoUrl`, con prioridad sobre `videoFile`. La sustentación actualizada debe mostrar la versión vigente y explicar sus decisiones y resultados reales.

Para consultar o publicar esta versión, utiliza el [repositorio vigente](https://github.com/Nick7d77/petcare) y sus archivos de raíz. Los ZIP de la Actividad 4 corresponden a material anterior y no son la fuente de esta actualización. La URL de entrega es [https://nick7d77.github.io/petcare/](https://nick7d77.github.io/petcare/); comprueba acceso y versión publicada antes de entregar. Consulta la [documentación oficial de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) para publicar.

## Límites y entrega académica

La persistencia está en `localStorage`. No hay base de datos compartida, autenticación de servidor, control de acceso real, pagos, correos ni reservas comerciales. El selector de roles representa recorridos de demostración. Se usan datos ficticios y no se contacta a proveedores reales.

La entrega reúne el sitio mejorado, el documento académico de aplicación de Kanban y sus enlaces de evidencia. Deben completarse integrantes y aportes reales, actas y resultados humanos pendientes. El informe conserva referencias APA; las lecturas sugeridas que no se hayan consultado íntegramente no deben presentarse como fuentes analizadas.
