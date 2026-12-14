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

La revisión de integración detectó que un borrador anterior podía conservar su fecha al cambiar la búsqueda. Se corrigió invalidando el borrador cuando cambia el filtro de fecha. La revisión visual se registrará después de comprobar la publicación.

## Verificación de interfaz y publicación

Estado de este registro inicial: pendiente de comprobación de la versión publicada. El resultado se actualizará con el recorrido realmente observado, sin equipararlo con sesiones de usabilidad.

Herramienta de marcos: https://nick7d77.github.io/petcare/verificacion.html

## Evidencia humana pendiente

- **Issue #5:** dos rondas de pruebas con personas del perfil objetivo. Registros de participantes incorporados: 0. Resultados, tiempos y opiniones pendientes.
- **Issue #6:** reuniones diarias del equipo, responsables y plazos acordados. Actas reales incorporadas: 0. La agenda y el plan de diez jornadas son propuestas.

## Límites

El cambio de perfil no autentica a una persona. La idempotencia funciona dentro del estado local conservado; no implementa transacciones ni exclusión concurrente entre pestañas o dispositivos. Reiniciar los datos elimina el historial y sus claves. El tablero es una simulación local, sin sincronización con GitHub; sus movimientos no acreditan trabajo ejecutado ni resultados históricos.
