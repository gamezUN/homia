# HOMIA

Sitio de HOMIA (beta): coordinación de servicios y mantenimiento para el hogar en Santa Catarina, N.L. HTML, CSS y JavaScript sin frameworks ni compilación.

## Ejecutar
Abre `index.html` o publica la carpeta con GitHub Pages.

## Diseño
Sistema de diseño GMZ con lenguaje de iPhone: tarjeta de portada tipo widget, listas agrupadas, encabezado y barra de pestañas con efecto cristal, áreas seguras (`viewport-fit=cover`), modo oscuro automático (`prefers-color-scheme`), movimiento reducido y contraste alto. Se adapta a teléfono pequeño (320 px), teléfono, tableta y escritorio. Los colores están en las variables `:root` de `css/styles.css`; las tipografías Fraunces y DM Sans son locales (licencias OFL en `assets/fonts/`).

## Activar las solicitudes
HOMIA todavía no tiene canal de atención, así que los botones dicen «Próximamente» y no envían nada. Cuando exista un WhatsApp del negocio, ponlo en `js/config.js` (`whatsapp: "528112345678"`, con código de país y sin signos): los botones pasan a abrir WhatsApp con un mensaje preparado según el servicio.

## Estructura
```
index.html          Página
css/styles.css      Estilos
js/config.js        Número de WhatsApp
js/app.js           Botones de solicitud y pestaña activa
assets/             Tipografías e icono
sitemap.xml, robots.txt
```
