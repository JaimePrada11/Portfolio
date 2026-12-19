# Jaime Prada · Portafolio

Sitio bilingüe en React y Vite. El idioma inicial es español y la selección se conserva en el navegador.

## Desarrollo local

Con Node.js 22 o 24, ejecuta `npm ci` y luego `npm run dev`.

## Contenido

- `src/local/Info.js` contiene proyectos, certificados y datos de contacto. Cada ficha usa los campos bilingües `description`, `workflow` e `implementation`.
- `src/App.jsx` contiene las secciones, textos y tecnologías.
- `src/components/Archive.jsx` controla el archivo y las fichas en `proyectos.html?proyecto=PetPulse`. El mapa `artwork` selecciona los destacados de portada.
- `src/index.css` y `src/App.css` definen el tema y los estilos adaptables.

## Producción

Ejecuta `npm run build` y publica el contenido de `dist/` en un alojamiento estático.
