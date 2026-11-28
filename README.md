# PetCare — Actividad 4

Prototipo académico de servicios para mascotas, desarrollado con HTML, CSS y JavaScript. Permite explorar un catálogo ficticio, registrar mascotas de prueba y recorrer el proceso de solicitud, respuesta del proveedor y seguimiento.

## Uso

La aplicación es estática y no requiere instalar dependencias ni ejecutar una compilación. Desde la raíz del proyecto puede abrirse con un servidor estático, por ejemplo:

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000` en el navegador. Usa **Perfil de prueba** para recorrer los escenarios de propietario, proveedor y administrador. Para borrar los cambios locales, utiliza **Reiniciar datos de demostración**.

La carpeta está preparada para alojarse desde su raíz en un servicio de hosting estático. El archivo `.nojekyll` permite servir los archivos directamente en GitHub Pages.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `index.html` | Página de entrada y estructura de navegación. |
| `styles.css` | Diseño visual y adaptación a pantallas pequeñas. |
| `config.js` | Configuración pública, incluida la URL del video. |
| `assets.js` | Ilustraciones y recursos gráficos del prototipo. |
| `model.js` | Reglas de solicitudes, horarios, mascotas y proveedores. |
| `app.js` | Pantallas, interacción y almacenamiento local. |
| [guia.html](guia.html) | Guía del proyecto, pasos de publicación y guion del video. |
| [petcare_codigo_fuente.zip](petcare_codigo_fuente.zip) | Paquete descargable del código fuente y documentación original. |
| `tests/model.test.cjs` | Pruebas de las reglas del modelo. |

## Pruebas

Con Node.js disponible, ejecuta desde la raíz:

```bash
node tests/model.test.cjs
```

Las pruebas verifican los límites de antelación, vencimiento y cancelación, los cruces de horarios, la compatibilidad de mascotas, los filtros y la conservación del historial.

## Alcance de la demostración

Los servicios, proveedores, mascotas, precios y zonas son ficticios. El cambio de perfil sirve para demostrar las pantallas; no implementa autenticación ni permisos de servidor. Los registros se guardan en el almacenamiento local del navegador y no se sincronizan entre dispositivos. No se realizan reservas, pagos, correos ni comunicaciones reales.

## Video pendiente

El equipo debe grabar su explicación de la creación del sitio y agregar la URL de YouTube en `videoUrl`, dentro de `config.js`. Después debe volver a publicar los archivos. El [apartado de video de la guía](guia.html#video) incluye el guion y los pasos. Actualmente esa URL está vacía; no se incorpora una grabación ficticia.
