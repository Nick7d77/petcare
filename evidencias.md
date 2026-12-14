# PetCare 4.2: registro de evidencia de la etapa ágil

Fecha del registro: 13 de diciembre de 2026, America/Bogota.

## Línea base y alcance

Repositorio: https://github.com/Nick7d77/petcare

Línea base comprobada: `b55820e81a7dd1b427df36864c3649fc1253d2f5` (versión 4.1).

Las mejoras provienen de contrastar los requisitos y el código existente. No se atribuyen a entrevistas o pruebas con participantes que no han sido aportadas. Servicios, perfiles y reservas son ficticios y se guardan en el navegador.

## Pruebas automatizadas ejecutadas

| Área | Resultado | Alcance |
| --- | --- | --- |
| Modelo previo | 15/15 aprobadas | Línea base de negocio |
| Modelo previo con los 12 casos nuevos | 15 aprobadas y 12 fallidas | Reproduce la ausencia de las capacidades nuevas |
| Modelo actualizado | 27/27 aprobadas | 15 de regresión y 12 casos nuevos |
| Políticas del tablero | 8/8 aprobadas | WIP, bloqueos, reapertura, estado válido e inmutabilidad |

Entorno de las pruebas: Node.js v24.24.0. Comandos desde la raíz del repositorio:

```bash
node tests/model.test.cjs
node --test tests/kanban.test.cjs
node --check app.js
node --check kanban.js
```

### Qué demuestra cada mejora

1. **HU07 / issue #1:** fecha opcional combinada con los filtros existentes. Considera duración, capacidad compartida por proveedor, exclusión de oferta suspendida y límite inclusivo de 24 horas. Una fecha inválida o sin franjas devuelve cero servicios.
2. **HU09 / issue #2:** una clave de operación con los mismos datos devuelve el mismo registro. El estado terminal se conserva y no se crea otro evento de alta. Cambiar los datos con la misma clave se rechaza. La versión anterior no tenía esta clave; no se afirma que se hubieran observado duplicados.
3. **HU12 / issue #3:** el proveedor correspondiente puede cancelar con motivo, margen mínimo de dos horas y auditoría del actor. Otros proveedores y roles no admitidos se rechazan en el modelo local.
4. **Issue #4:** cada columna activa admite una tarjeta; el máximo total es dos. Un bloqueo sigue contando y una reapertura necesita capacidad.

La revisión de integración detectó que un borrador anterior podía conservar su fecha al cambiar la búsqueda. Se corrigió invalidando el borrador cuando cambia el filtro de fecha. La revisión del sitio publicado confirmó que una nueva fecha de búsqueda sustituye el borrador anterior.

## Verificación de interfaz y publicación

En Chrome se comprobó búsqueda combinada por fecha, conservación del día al abrir el detalle y cambio de fecha tras un borrador; doble clic con una sola solicitud PENDIENTE; persistencia al recargar; cancelación por el proveedor con motivo y actor visibles; WIP, bloqueo, teclado y persistencia del tablero. Catálogo y tablero no presentaron desbordamiento horizontal en tres marcos: anchos exteriores 360, 768 y 1440 px, con áreas interiores 358, 766 y 1438 px por sus bordes. No se ensayaron dispositivos físicos ni se realizaron sesiones con participantes.

Código funcional comprobado: `6f41e5edd40ea85107cdba3ef10975230074a2a1`. Publicación GitHub Pages `49210954344`, completada correctamente. La entrega posterior actualiza este registro y la semilla del tablero, conservando las funciones verificadas.

Se observó reutilización de JavaScript anterior tras la primera publicación. Se añadieron identificadores de versión a los scripts y después se comprobó el comportamiento nuevo.

Recorrido concreto: filtros Perro + Norte + máximo 50.000 COP + 2026-12-16 devolvieron dos servicios; al cambiar el borrador a 2026-12-17, el detalle mostró ese día. Un doble clic creó una sola solicitud. La opción Conservar mantuvo PENDIENTE; la cancelación posterior por Proveedor Demo A dejó CANCELADA, motivo e identificación del actor. El tablero rechazó exceder WIP y mover una tarjeta bloqueada, y conservó estado y motivo al recargar.

Herramienta de marcos: https://nick7d77.github.io/petcare/verificacion.html

## Evidencia humana pendiente

- **Issue #5:** dos rondas de pruebas con personas del perfil objetivo. Registros de participantes incorporados: 0. Resultados, tiempos y opiniones pendientes.
- **Issue #6:** reuniones diarias del equipo, responsables y plazos acordados. Actas reales incorporadas: 0. La agenda y el plan de diez jornadas son propuestas.

## Límites

El cambio de perfil no autentica a una persona. La idempotencia funciona dentro del estado local conservado; no implementa transacciones ni exclusión concurrente entre pestañas o dispositivos. Reiniciar los datos elimina el historial y sus claves. El tablero es una simulación local, sin sincronización con GitHub; sus movimientos no acreditan trabajo ejecutado ni resultados históricos.
