# juanpablosanchez.com

Página personal de Juan Pablo Sánchez Villegas (ingeniero de sistemas, Medellín). Astro 7 + React + Tailwind 4 + GSAP + Motion + Three.js. Sitio estático en `/es/` y `/en/`.

## Comandos
- `npm run dev`: desarrollo en http://localhost:4321/es/
- `npm run build`: `astro check` y build estático en `dist/` (Vercel lo detecta solo)

## Dónde está cada cosa
- `src/data/content.ts`: todos los datos (trabajos, proyectos, servicios, certificados). **Deben decir lo mismo que el CV** (`~/Documents/Juan Pablo Sanchez/CV/*.yaml`, RenderCV). Si cambia el CV, cambia aquí también.
- `src/i18n/ui.ts`: textos de la interfaz en español e inglés.
- `src/scripts/story.ts`: intro del inicio, el hilo rojo y los nudos. La punta del hilo sigue una línea fija de la pantalla (`TIP`, 62% del alto), así llega a cada nudo justo cuando aparece su capítulo.
- `src/scripts/silk.ts`: la seda roja en Three.js (shader); se carga diferida y se pausa fuera de pantalla.
- `src/components/Life.astro`: "Fuera del código": polaroids con visor (lightbox) y los videos del gym y de los grados (`public/media/`, se reproducen solo cuando están en pantalla; el de grados tiene botón de sonido). Los pies de foto van en la voz de Juan Pablo, naturales y cortos ("Tirando facha con los amigos"), nada descriptivo ni de robot; parentescos, solo los que él nombró.
- `src/components/ThemeToggle.astro`: botón de tema (luna/sol). El cambio usa una View Transition: el tema nuevo crece en círculo desde el botón.
- `src/components/UiverseSwitch.astro`: el switch de Juan Pablo en Uiverse (MIT), en vivo solo en su tarjeta de open source. No usarlo como botón de tema: rompe el estilo de la página.
- Scroll suave con Lenis (en `story.ts`), movido por el ticker de GSAP. En táctil queda el scroll nativo y con `prefers-reduced-motion` se apaga.
- `PENDIENTES.md`: lo que falta (enlaces, capturas, videos) y dónde va cada cosa.
- `src/components/TechLogo.astro`: logos de tecnologías desde `simple-icons` (CC0), dibujados en el build. Las que no tienen logo (AWS, Azure DevOps, CrewAI) salen como marca de texto.
- Proyectos open source: `openSource` en `content.ts`; cada dato sale del código del repo público en GitHub.
- `public/cv/`: los PDF del CV generados con RenderCV.

## Marca (sistema de diseño "Juan Pablo Sánchez")
- Tema Papel (principal): paper #fdf6f2, paper-shade #faeae4, ink #4e0c1a, ink-muted #6c2c36, accent #c42034, crimson #dc2e40, coral #f28068, rose #f8bab0, wine #681022, silk #c82438. Tema Vino (oscuro) en `global.css`.
- Inter (titulares y texto) + Lora itálica (segunda línea del titular). Textura de papel: `public/grano.png`.
- Voz: personal antes que comercial, primera persona, frases cortas. Sin emojis, sin mayúsculas sostenidas en etiquetas.

## Reglas
- Movimiento: un momento orquestado (intro) y un gesto continuo (el hilo). Todo debe leerse completo con `prefers-reduced-motion`.
- Fotos con diploma: tapar el número de cédula, firmas y QR antes de publicarlas (ya hecho en `src/assets/photos`). Placas de carros y personas de fondo, también (hecho en `infancia-asado.jpg` y en el video del gym).
- Fotos con amigos: solo con su permiso.
- Nada interno de Spider Security ni de clientes.
