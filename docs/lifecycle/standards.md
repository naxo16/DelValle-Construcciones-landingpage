# Estándares de Ciclo de Vida del Software (Software Lifecycle Standards)

Este documento describe las directrices, estándares de calidad y conexiones arquitectónicas del proyecto Del Valle Construcciones.

## 1. Fase de Auditoría y Calidad de Código (Quality & Security Gate)
- **Gestión de Secretos:** Ningún archivo del repositorio debe exponer credenciales, tokens o contraseñas en texto plano.
- **Estructura y Limpieza:** Código modular organizado en `css/`, `js/`, `img/` y documentación en `docs/`.
- **Mantenibilidad:** Preservación de comentarios existentes, convenciones de diseño BEM y tokens CSS.

## 2. Fase de Rendimiento, Accesibilidad y SEO (Lighthouse Standards)
- **Accesibilidad (A11y):**
  - **Jerarquía de Encabezados (Heading Order):** Las etiquetas `<h1>`, `<h2>`, `<h3>` deben seguir un orden secuencial estricto. Los elementos auxiliares (modales, popups, tarjetas flotantes) deben usar etiquetas neutras (`<span>`, `<p>`) para no distorsionar el árbol del documento.
  - **Ratio de Contraste (Color Contrast >= 4.5:1 / 3:1):** Los botones con fondos luminosos como WhatsApp `#25D366` deben combinarse con texto oscuro o de alto contraste (`#0B0F19` o blanco nítido con peso tipográfico adecuado) cumpliendo los estándares WCAG AA/AAA.
  - **Atributos ARIA:** Elementos interactivos deben contar con `aria-label`, `aria-expanded` y roles accesibles (`role="dialog"` para tarjetas flotantes).
- **Rendimiento (Performance):**
  - Carga asíncrona o al final del body para librerías JavaScript auxiliares (`toastify.js`).
  - Animaciones fluidas mediante aceleración por hardware con transformaciones CSS (`transform`, `opacity`).

## 3. Fase de Conversión y Notificaciones (Conversion Lifecycle)
- **Botón Flotante Persistente (WhatsApp FAB):**
  - Ubicado de forma fija (`position: fixed`) en la esquina inferior derecha de todas las páginas del sitio (`index.html`, `proyectos.html`, `legal.html`), garantizando acompañamiento continuo al cliente durante toda su navegación.
  - Incluye indicador visual de mensaje no leído (badge "1") y pulso de atención.
- **Tarjeta Pop-up Interactiva:**
  - Despliegue interactivo automático tras **5 segundos** de permanencia del usuario en el sitio.
  - Encabezado con estado "En línea" y avatar corporativo.
  - Mensaje claro invitando a consultar por proyectos de construcción, ampliación o remodelación con evaluación en terreno.
  - Respeto a la experiencia del usuario mediante persistencia en `sessionStorage` (`delvalle_wa_dismissed`) al cerrar la notificación para evitar molestias reiteradas en la misma sesión.
- **Notificación JavaScript Externa (`toastify-js`):**
  - Despliegue sincronizado a los 5 segundos de una notificación persuasiva interactiva en pantalla de escritorio mediante la librería `toastify-js`.
  - Enlace directo a WhatsApp con mensaje inicial predeterminado.
