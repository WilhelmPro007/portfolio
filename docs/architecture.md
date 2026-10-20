# Arquitectura técnica

Estado: **vigente**  
Última revisión: **2026-07-31**

## Resumen

El producto es una aplicación Next.js 16 con App Router que prerenderiza una única ruta
estática. React 19 compone la interfaz, Tailwind CSS 4 define estilos utilitarios y GSAP
controla las animaciones. No hay backend, persistencia, autenticación ni variables de
entorno requeridas.

## Mapa de componentes

```text
src/app/layout.tsx             metadatos base, idioma y layout raíz
└── src/app/page.tsx           estado global de la pantalla de carga
    ├── LoadingScreen          secuencia inicial GSAP
    ├── Navbar                 navegación desktop/mobile
    ├── Hero                   identidad, propuesta de valor y CTA
    ├── ProjectList            lee el catálogo estático
    │   └── ProjectCard        detalle expandible y enlaces por proyecto
    ├── About                  trayectoria y diferenciadores
    └── Footer                 navegación, contacto y perfiles

src/data/projects.json         contenido estructurado de proyectos
src/data/site.ts               enlaces externos compartidos, incluido el CV
public/projects/               capturas de proyectos servidas localmente
src/app/globals.css            tokens visuales, fuente y animaciones globales
```

## Flujo de datos y renderizado

- `ProjectList` importa el JSON en tiempo de compilación y entrega cada registro a
  `ProjectCard`.
- Navbar, hero y footer importan `SITE_LINKS` para evitar destinos divergentes del CV
  y los perfiles profesionales.
- `page.tsx` y los componentes interactivos son Client Components. La ruta final sigue
  siendo prerenderizada como HTML estático durante `next build`.
- No existe estado remoto. El estado local se limita a la pantalla inicial, el menú
  móvil y la expansión independiente de cada tarjeta.
- Las imágenes usan `next/image`; los demás recursos son locales salvo Google Fonts y
  los destinos enlazados.

## Contratos de contenido

Un proyecto requiere `title`, `impact`, `description`, `tags` e `imageUrl`; `githubUrl`
y `liveUrl` son opcionales. `imageUrl` debe resolver a un archivo de `public/`. Los
enlaces externos deben usar HTTPS y abrirse de manera segura.

El caso TecnoMedia Studio utiliza un WebP local optimizado a partir del recurso visual
público del producto. Los CV generados permanecen en `docs/portfolio/`, fuera de Git y
del artefacto desplegado; la web conserva un enlace remoto centralizado.

## Decisiones vigentes

- Mantener el sitio estático y sin backend mientras los requisitos no necesiten datos
  dinámicos.
- Mantener el catálogo separado de la presentación para facilitar edición y validación.
- Preferir Server Components; declarar `"use client"` sólo donde exista estado, efectos
  o APIs del navegador.
- Las animaciones son decorativas y no deben controlar la disponibilidad del contenido.
- El contenido sensible permanece fuera del artefacto desplegable y del historial Git.

## Límites de calidad

- TypeScript permanece en modo `strict`.
- `npm run lint` y `npm run build` son controles obligatorios.
- Deben añadirse pruebas automatizadas para navegación e interacciones críticas.
- Las imágenes deben tener dimensiones explícitas mediante `next/image`, texto
  alternativo útil y un presupuesto razonable de transferencia.
- Toda animación debe respetar `prefers-reduced-motion`.

## Despliegue

El repositorio no declara infraestructura como código ni workflow de CI. La salida
actual es compatible con plataformas que ejecuten `npm ci` y `npm run build`. El
proveedor, dominio, política de caché, monitorización y proceso de rollback aún deben
documentarse cuando se definan.
