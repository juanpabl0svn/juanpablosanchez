# juanpablosanchez.com

Página personal de Juan Pablo Sánchez Villegas (ingeniero de sistemas, Medellín). Astro 7 + React + Tailwind 4 + GSAP + Motion + Three.js. Sitio estático en `/es/` y `/en/`.

## Comandos
- `npm run dev`: desarrollo en http://localhost:4321/es/
- `npm run build`: `astro check` y build estático en `dist/` (Vercel lo detecta solo)

## Dónde está cada cosa
- `src/data/content.ts`: todos los datos (trabajos, proyectos, servicios, certificados). **Deben decir lo mismo que el CV** (`~/Documents/Juan Pablo Sanchez/CV/*.yaml`, RenderCV). Si cambia el CV, cambia aquí también.
- `src/i18n/ui.ts`: textos de la interfaz en español e inglés.
- `src/scripts/story.ts`: intro del inicio, el hilo rojo (DrawSVG + ScrollTrigger) y los nudos.
- `src/scripts/silk.ts`: la seda roja en Three.js (shader); se carga diferida y se pausa fuera de pantalla.
- `src/components/Album.tsx`: álbum de fotos (Motion). Las fotos de caballo y gym van en `Life.astro`.
- `public/cv/`: los PDF del CV generados con RenderCV.

## Marca (sistema de diseño "Juan Pablo Sánchez")
- Tema Papel (principal): paper #fdf6f2, paper-shade #faeae4, ink #4e0c1a, ink-muted #6c2c36, accent #c42034, crimson #dc2e40, coral #f28068, rose #f8bab0, wine #681022, silk #c82438. Tema Vino (oscuro) en `global.css`.
- Inter (titulares y texto) + Lora itálica (segunda línea del titular). Textura de papel: `public/grano.png`.
- Voz: personal antes que comercial, primera persona, frases cortas. Sin emojis, sin mayúsculas sostenidas en etiquetas.

## Reglas
- Movimiento: un momento orquestado (intro) y un gesto continuo (el hilo). Todo debe leerse completo con `prefers-reduced-motion`.
- Fotos con diploma: tapar el número de cédula, firmas y QR antes de publicarlas (ya hecho en `src/assets/photos`).
- Fotos con amigos: solo con su permiso.
- Nada interno de Spider Security ni de clientes.
