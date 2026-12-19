# Jaime Prada · Portafolio

Portafolio bilingüe desarrollado con React y Vite. La selección de idioma se conserva en el navegador.

## Desarrollo

Con Node.js 22 o 24, ejecuta `npm ci` y `npm run dev`. Para probar la versión de producción, ejecuta `npm run build` y después `npm run preview`.

## Estructura

- `src/App.jsx` gestiona la navegación entre páginas y el idioma.
- `src/pages/` contiene la portada, el archivo y la ficha de proyecto.
- `src/components/` reúne las secciones de la portada, la navegación y las ilustraciones compartidas.
- `src/local/` contiene los datos y las funciones para generar enlaces a los proyectos.
- `src/index.css` define la tipografía y los colores. `src/App.css` importa las hojas de estilo de cada sección desde `src/styles/`.

## Cambios de contenido

Añade proyectos en `src/local/Info.js`. Escribe los textos de cada campo en español e inglés, en ese orden. El nombre del repositorio identifica la ficha, por ejemplo `proyectos.html?proyecto=PetPulse`. Usa ese nombre como clave en `covers` dentro de `src/components/Poster.jsx` para asignar una ilustración personalizada.

Los servicios se editan en `src/local/services.js`. Las ilustraciones se dibujan en `src/components/Diagram.jsx`.

## Publicación

Publica el contenido generado en `dist/`. Mantén las dos entradas, `index.html` y `proyectos.html`, para que funcionen los enlaces directos.
