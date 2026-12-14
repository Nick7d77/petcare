# PetCare

Prototipo académico de servicios para mascotas desarrollado con HTML, CSS y JavaScript para la actividad 4. Conserva la temática, Arial, la jerarquía y los estados de la actividad 2. El wireframe original usa grises; el acabado verde corresponde a la evolución web existente.

Este repositorio publica los archivos web desde la raíz. El ZIP descargable organiza el código en `dist/` e incluye sus propias instrucciones.

## Abrir el proyecto

Utiliza el sitio público https://nick7d77.github.io/petcare/ o sirve la carpeta raíz por HTTP. Por ejemplo, desde la raíz: `python3 -m http.server 8000 --directory .`. Abre `http://localhost:8000`. No requiere paquetes ni compilación. Abrir con `file://` puede cambiar o limitar la persistencia según el navegador.

Conserva juntos los archivos de la raíz del repositorio. Los enlaces externos y el video alojado requieren conexión a Internet. Los datos se guardan en el navegador utilizado y pueden cambiar al abrir el proyecto desde otro origen, equipo o perfil.

La guía complementaria está en [guia.html](guia.html). También se puede abrir desde la sección **Proyecto** del sitio.

## Funcionamiento

- Catálogo con seis servicios de demostración y filtros combinables.
- Detalle del servicio con condiciones, duración y datos de ejemplo.
- Registro, edición y archivo de mascotas de prueba.
- Solicitud de reserva, revisión de datos y envío con estado pendiente.
- Confirmación o rechazo por el perfil de demostración del proveedor.
- Antelación mínima de 24 horas para solicitar; vencimiento de solicitudes pendientes a las 12 horas.
- Cancelación con motivo cuando faltan al menos 2 horas para el inicio.
- Cierre mediante la acción del proveedor **Marcar realizada**, disponible solo cuando finaliza toda la duración programada del servicio.
- Gestión de proveedores desde el perfil de administración de demostración e historial de eventos locales.

Los precios, proveedores, zonas y disponibilidad son datos ficticios para demostrar el recorrido. Las horas se interpretan en `America/Bogota`.

## Organización y edición

| Archivo | Responsabilidad |
| --- | --- |
| `index.html` | Estructura de la página, navegación y carga de recursos. |
| `styles.css` | Identidad visual, componentes, estados y adaptación de pantalla. |
| `app.js` | Vistas, eventos de interfaz, recorridos y lectura/escritura de `localStorage`. |
| `model.js` | Datos y reglas del negocio, sin depender de la presentación o del almacenamiento. |
| `config.js` | Configuración del video de apoyo y de la futura sustentación del equipo. |
| `assets.js` | Recursos visuales del sitio. |
| `guia.html` | Guía de pruebas, publicación, grabación y entrega. |
| `tests/model.test.cjs` | Pruebas automatizadas de las reglas del modelo. |

La paleta principal utiliza `#0E665C`, `#183B3C` y `#F6F7F5`, con tipografía Arial. Edita el CSS para cambiar la presentación. Modifica los datos y las reglas en `model.js`, y los eventos o las vistas en `app.js`.

Después de editar, recarga el sitio y prueba el recorrido afectado. La sección **Proyecto** permite reiniciar los datos de demostración; esa acción elimina los cambios guardados en ese navegador y restaura los datos iniciales.

## Pruebas

Se ejecutaron **15 pruebas del modelo y todas aprobaron**. Para repetirlas, instala Node.js y ejecuta desde la raíz del código fuente:

```sh
node tests/model.test.cjs
```

No se necesitan paquetes externos. Node.js solo es necesario para estas pruebas; no es un requisito para abrir ni publicar el sitio estático.

Las pruebas cubren:

1. Fechas de Bogotá y validación estricta de fecha y hora.
2. Antelación mínima de 24 horas, incluido el límite exacto.
3. Vencimiento exacto a las 12 horas sin modificar el estado original.
4. Cancelación con al menos 2 horas de margen y motivo obligatorio.
5. Conflictos de horario entre servicios del mismo proveedor.
6. Liberación de disponibilidad al vencer o cancelar.
7. Compatibilidad de mascota, condiciones y horarios admitidos.
8. Combinación de filtros y búsqueda sin diferencias por acentos.
9. Suspensión de proveedores y conservación de citas ya confirmadas.
10. Motivo de rechazo, fin de la duración programada y estados terminales.
11. Archivo de mascotas con conservación del historial.
12. Inmutabilidad y conservación de los datos de una reserva frente a ediciones posteriores.
13. Exclusión de oferta pausada o de proveedores suspendidos.
14. Rechazo administrativo de pendientes, alerta de confirmadas y reactivación sin reabrir historia.
15. Copia independiente de las condiciones aceptadas.

Estas pruebas validan reglas del modelo. Se verificó en navegador el recorrido de solicitud, persistencia, confirmación, suspensión/reactivación y cancelación, además de marcos de 360, 768 y 1440 px. La revisión completa de teclado, accesibilidad, otros navegadores y usabilidad con participantes sigue pendiente.

## Video y documentación

La sección **Proyecto** incluye un video MP4 de **4:24**, con 19 escenas de capturas reales y textos explicativos, sin voz. Expone el recorrido funcional, las decisiones de diseño, la aplicación de Design Thinking y las mejoras técnicas. Se identifica como montaje visual y mantiene pendientes las pruebas con participantes y la sustentación propia del equipo.

`config.js` usa `videoFile` para mostrar este recurso. Si el equipo publica su presentación en YouTube, puede añadir la URL real a `videoUrl`; ese enlace tiene prioridad en el reproductor. El paquete de código usa el MP4 alojado para evitar duplicar el archivo grande. El paquete de publicación sí incluye el MP4.

- [Documentación técnica del MVP](documentacion.html): alcance, flujo, Journey, estilos, backlog y resultados técnicos.
- [Transcripción del video](PetCare_Video_Transcripcion.md): tiempos, textos explicativos y guion ampliado para narración.
- [Plantilla de usabilidad](PetCare_Plantilla_Usabilidad.csv): tareas para cinco propietarios y dos proveedores, sin resultados inventados.

El informe académico completo se entrega por separado en Word y PDF. La guía de entrega explica cómo completar la validación humana y la sustentación.

## Publicación gratuita

Para la entrega al docente, utiliza la URL pública asignada por el alojamiento del equipo y comprueba su acceso desde una ventana privada. GitHub Pages utiliza direcciones bajo `github.io`; Cloudflare Pages utiliza `pages.dev`. Conserva la cuenta del alojamiento para administrar actualizaciones y el enlace del video.

Los paquetes tienen propósitos distintos:

- **`PetCare_Actividad_4.zip`**: paquete de publicación, con `index.html` en la raíz. Se puede cargar mediante **Direct Upload** de Cloudflare Pages o descomprimir y subir su contenido.
- **`petcare_codigo_fuente.zip`**: código organizado con la guía y las pruebas para estudiar, editar y conservar el proyecto.

También puedes publicar el contenido de la raíz del repositorio directamente. No subas solamente `index.html`: necesita sus archivos CSS y JavaScript. La publicación en Cloudflare Pages la realiza el equipo desde su cuenta; no se afirma que ya exista un despliegue allí.

La [guía de publicación](guia.html#hosting) explica Cloudflare Pages y compara GitHub Pages y Netlify. En GitHub Free, Pages requiere un repositorio público. El equipo puede usar ramas y solicitudes de incorporación para conservar evidencia de sus aportes.

Documentación oficial:

- [Cloudflare Pages: Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)
- [Cloudflare Pages: límites](https://developers.cloudflare.com/pages/platform/limits/)
- [GitHub Pages: crear un sitio](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Netlify: planes](https://www.netlify.com/pricing/)
- [YouTube: privacidad](https://support.google.com/youtube/answer/157177?hl=es)
- [YouTube: inserción de videos](https://support.google.com/youtube/answer/171780?hl=es)

## Límites de la demostración

La persistencia está en `localStorage` de cada navegador. No existe base de datos compartida, sincronización entre dispositivos, autenticación de servidor ni control de acceso real. El cambio de rol demuestra los recorridos de cliente, proveedor y administración; no verifica identidades.

No se procesan pagos, no se envían correos o mensajes y no se consulta disponibilidad comercial real. El prototipo no debe utilizarse para gestionar datos personales o reservas de producción. Usa datos ficticios durante la grabación y las pruebas.

## Entrega académica

El equipo debe entregar la URL pública del sitio y la URL de su video, con la grabación integrada dentro de PetCare. Completa los nombres y aportes reales de los integrantes. La bibliografía indicada en el enunciado se conserva en [la guía](guia.html#referencias), sin afirmar que se consultaron los textos íntegros.
