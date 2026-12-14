# Google Search Console

El sitio está verificado en Google Search Console (propiedad `https://andescode.smartgridgroup.cl/`, cuenta m.ignacio.echeverria.roa@gmail.com).

## Avisos que no requieren corrección

- **"Página alternativa con etiqueta canónica adecuada"**: Google encontró direcciones duplicadas de una misma página (por ejemplo `/index.html` o `/servicios/index.html`) y comprobó que apuntan con `canonical` a la dirección principal. Indexa solo la principal, que es lo correcto.

## Cómo revisar el SEO técnico

- Cada página del `sitemap.xml` debe responder 200, sin redirección, y declarar su propia dirección como `canonical`.
- Las versiones en español e inglés se enlazan entre sí con `hreflang` (`es-CL`, `en` y `x-default`).
- `robots.txt` permite el rastreo y apunta al sitemap.

## Historial de revisiones

- **14-12-2026** — Aviso "Página alternativa con etiqueta canónica adecuada". Se revisaron las 32 direcciones del sitemap: todas responden 200 y tienen `canonical` propia; `hreflang` y `robots.txt` correctos. Sin cambios en el código.
