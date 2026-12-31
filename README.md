# HOMIA

Sitio de HOMIA (beta): coordinación de servicios y mantenimiento para el hogar en Santa Catarina y el área metropolitana de Monterrey, N.L. HTML, CSS y JavaScript sin frameworks ni compilación.

## Ejecutar
Abre `index.html` o publica la carpeta con GitHub Pages.

## Sistema de diseño
- Proporción 60% marfil/blanco · 30% carbón · 10% azul grisáceo. Los tokens están en `:root` de `css/styles.css` (`--homia-*`).
- Tipografías locales: Plus Jakarta Sans (títulos y logotipo) e Inter (cuerpo). Licencias OFL en `assets/fonts/`.
- Sin sombras pesadas: bordes de 1px y retícula fina como motivo. Esquinas de 6px (controles) y 8px (tarjetas).
- Logotipo «El Nodo H»: dos pilares y un puente flotante, en SVG dentro del HTML y en `assets/icons/favicon.svg`.
- Adaptable: menú desplegable por debajo de 900 px, tarjetas en 1, 2 o 6 columnas, áreas seguras, movimiento reducido.

### Contraste
Se mantuvo la paleta indicada, con dos ajustes de texto pequeño sobre fondos claros: las etiquetas usan `--homia-slate-hover` y el texto secundario usa `--homia-text-soft` (#4A4E57), porque el azul grisáceo y el gris piedra no llegan al contraste mínimo (4.5:1) en ese tamaño. El botón primario (texto blanco sobre #668A91) tiene 3.74:1: cumple el mínimo para texto grande, no para texto normal.

## Activar las solicitudes
HOMIA todavía no tiene canal de atención. Sin número, «Solicitar servicio» lleva a la sección de contacto y no envía nada. Con un WhatsApp en `js/config.js` (`whatsapp: "528112345678"`, con código de país y sin signos), los botones abren WhatsApp con un mensaje preparado por servicio.

## Estructura
```
index.html          Página
css/styles.css      Estilos y tokens
js/config.js        Número de WhatsApp
js/app.js           Menú móvil y botones de solicitud
assets/             Tipografías e icono
sitemap.xml, robots.txt
```
