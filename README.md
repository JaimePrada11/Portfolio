# Jaime Prada

Soy desarrollador Full Stack. Me formé en mantenimiento de equipos biomédicos y hoy desarrollo aplicaciones web, analizo datos y automatizo procesos. Trabajo con n8n y Rocketbot para conectar herramientas y con LangGraph para crear agentes de IA.

[Portafolio](https://portfolio-liard-five-64.vercel.app/) · [GitHub](https://github.com/JaimePrada11) · [LinkedIn](https://www.linkedin.com/in/jprada11/)

## Proyectos

Cada ficha explica el problema que resuelve el proyecto, cómo se usa y qué decisiones técnicas tomé.

- **[Fenn](https://fenn-web.vercel.app/)** permite controlar gastos, planificar el ahorro y dividir cuentas desde la web y el móvil.
- **Caribe Jazz Kids** reúne los horarios, estudiantes y pagos de una escuela de música.
- **Entry System** registra accesos a edificios corporativos.
- **PetPulse** organiza las citas y el historial de mascotas en una clínica veterinaria.
- **Análisis de ventas** permite comparar ventas y facturación por periodo, cliente y equipo.
- **WeTravel** conecta a viajeros que comparten fotos y experiencias.
- **MicroPOS** gestiona el catálogo de productos de un punto de venta.

## Desarrollo local

Utiliza Node.js 22 o 24 y npm.

```sh
npm ci
npm run dev
```

`npm run typecheck` comprueba los tipos. `npm run build` ejecuta esa comprobación antes de generar `dist/`. Para revisar el resultado, usa `npm run preview`.

## Organización

El sitio utiliza React, TypeScript, React Router, Tailwind CSS 4 y Vite. La única entrada HTML es `index.html`. React gestiona las rutas `/`, `/proyectos` y `/proyectos/:id`.

| Carpeta          | Responsabilidad                                                        |
| ---------------- | ---------------------------------------------------------------------- |
| `src/pages`      | Inicio, archivo y detalle de proyecto                                  |
| `src/sections`   | Portada, servicios, galería, tecnologías y perfil                      |
| `src/components` | Piezas que se usan en distintas vistas, como las portadas de proyectos |
| `src/layout`     | Cabecera y pie compartidos                                             |
| `src/data`       | Datos bilingües, enlaces, servicios y tecnologías                      |
| `src/hooks`      | Preferencias de idioma y tema                                          |

Las clases de Tailwind definen la composición en los archivos TSX. Los estilos específicos, como las máscaras de las radiografías, acompañan a la vista que los usa. La paleta y la tipografía globales están en `src/index.css`.

## Publicación

Publica el contenido de `dist/` en la raíz del dominio. Las reglas de `vercel.json` y `public/_redirects` permiten abrir las fichas directamente y recargarlas. Los enlaces anteriores que usaban `proyectos.html?proyecto=PetPulse` redirigen a la ruta actual.
