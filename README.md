# Del Valle Construcciones — Sitio Web Corporativo

Sitio web oficial en producción ([delvalleconstrucciones.cl](https://delvalleconstrucciones.cl)) desarrollado para **Del Valle Construcciones**, empresa constructora con más de 30 años de trayectoria en obras, ampliaciones y remodelaciones.

Diseñado sin frameworks pesados, priorizando velocidad de carga, accesibilidad WCAG, arquitectura CSS BEM y conversión directa a contacto comercial.

---

## Arquitectura y Estándares

- **HTML5 Semántico:** Tres vistas dedicadas (`index.html`, `proyectos.html`, `legal.html`) con jerarquía estricta de encabezados (`h1` → `h2` → `h3`) y atributos ARIA para lectores de pantalla.
- **CSS3 Modular (BEM + Mobile First):** Hojas de estilo desacopladas (`style.css`, `whatsapp-fab.css`, `toastify.css`) con animaciones aceleradas por hardware (`transform`, `opacity`).
- **Tipografía:** `Hanken Grotesk` (títulos), `Work Sans` (cuerpo) y `JetBrains Mono` (datos e indicadores).
- **Ciclo de Conversión:** Botón flotante persistente de WhatsApp (FAB) con tarjeta interactiva tras 5 segundos de permanencia y control de frecuencia por sesión (`sessionStorage`).
- **Estándares de Calidad:** Documentados en [`docs/lifecycle/standards.md`](docs/lifecycle/standards.md).

---

## Estructura del Proyecto

```text
Delvalle/
├── index.html             # Landing principal (Nosotros, Proyectos, Metodología, Servicios, Contacto)
├── proyectos.html         # Galería extendida de obras ejecutadas
├── legal.html             # Información legal y términos
├── css/
│   ├── style.css          # Estilos globales BEM y responsive
│   ├── whatsapp-fab.css   # Botón flotante y tarjeta de contacto
│   └── toastify.css       # Estilos de notificaciones
├── js/
│   ├── main.js            # Navegación móvil, animaciones on-scroll y galería
│   ├── whatsapp-fab.js    # Lógica de FAB, popup y sessionStorage
│   └── toastify.js        # Notificaciones interactivas
├── img/                   # Recursos gráficos y fotografías de obra
└── docs/
    └── lifecycle/
        └── standards.md   # Estándares de A11y, rendimiento y conversión
```

---

## Ejecución Local

Al ser un sitio estático puro, puedes previsualizarlo con cualquier servidor HTTP local:

```bash
npx serve .
# o con Python:
python -m http.server 8080
```

---

**Desarrollado por:** Pablo Valdés (`naxo16` / `naxoresuelve`)
