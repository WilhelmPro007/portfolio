# Análisis de calidad y hoja de ruta

Estado: **línea base verificada**  
Fecha del análisis: **2026-07-31**

## Resumen ejecutivo

La base es pequeña, legible y adecuada para un portafolio estático: usa TypeScript
estricto, separa el catálogo de proyectos y genera correctamente la ruta como contenido
estático. Las prioridades inmediatas son seguridad de dependencias, privacidad de
documentos, accesibilidad de interacciones y recuperar un lint limpio. Después conviene
mejorar rendimiento percibido, credibilidad del contenido, SEO y automatización.

## Avance posterior a la línea base

El cambio `reposition-java-architect-portfolio` actualizó la narrativa profesional a
Java Fullstack Developer y Software Architect, incorporó TecnoMedia Studio, corrigió la
tecnología de TecnoMedia Shop a Java/Spring Boot y convirtió las tarjetas en evidencia
de alcance arquitectónico. También centralizó el enlace del CV y generó una versión ATS
en DOCX/PDF. Este avance no altera los demás riesgos históricos de la línea base.

## Evidencia de la línea base

| Control | Resultado | Evidencia |
| --- | --- | --- |
| Instalación reproducible | Correcta | `npm ci` completó con el lockfile |
| Build de producción | Correcto | `npm run build`; ruta `/` prerenderizada como estática |
| TypeScript | Correcto dentro del build | La fase “Running TypeScript” finalizó |
| Lint | Fallido | 2 errores `react/no-unescaped-entities` en `ProjectList.tsx` |
| Auditoría de producción | Fallida | 3 paquetes afectados de severidad alta; Next.js es directo |
| Auditoría completa | Fallida | 10 paquetes afectados: 8 altos, 1 moderado y 1 bajo |
| Pruebas | Ausentes | No hay script `test` ni archivos de prueba |
| CI/CD | Ausente | No hay workflow versionado |

Los resultados son una fotografía de la fecha indicada; dependencias y avisos de
seguridad deben volver a verificarse antes de actuar.

## P0 — Riesgos que deben resolverse primero

### 1. Dependencia de producción vulnerable

El lockfile instala Next.js 16.1.6. `npm audit --omit=dev` reporta vulnerabilidades de
alta severidad en Next.js y transitivamente en `postcss` y `sharp`; npm propone Next.js
16.2.12 como corrección compatible. Debe abrirse un cambio OpenSpec para actualizar
Next.js y `eslint-config-next` juntos, revisar release notes y repetir lint, build,
auditoría y pruebas de navegación.

### 2. Material personal dentro del árbol del repositorio

`docs/portfolio/` contiene archivos de identidad y credenciales. Aunque no estaban
rastreados, un `git add docs` podía publicarlos accidentalmente. Se añadió una regla
específica a `.gitignore`. También se recomienda mover los originales fuera del
repositorio, revisar copias remotas y rotar/revocar cualquier documento cuyo acceso no
sea intencional.

### 3. Interacciones no accesibles

La tarjeta de proyecto es un `div` clicable, por lo que no tiene semántica de botón,
foco de teclado ni estado `aria-expanded`. El botón hamburguesa carece de nombre
accesible, `aria-expanded` y `aria-controls`; el overlay se cierra con cualquier clic y
no gestiona foco ni tecla Escape. Se requieren elementos semánticos, foco visible,
gestión de foco y pruebas con teclado.

## P1 — Alto impacto

### 4. La pantalla de carga bloquea contenido real

El sitio oculta toda la página durante una secuencia fija de varios segundos aunque no
exista carga de datos. Esto empeora la percepción de velocidad, retrasa el CTA y puede
molestar a personas sensibles al movimiento. Debe eliminarse o convertirse en una
entrada breve, no bloqueante y deshabilitada bajo `prefers-reduced-motion`.

### 5. Movimiento sin preferencia reducida

GSAP y las animaciones CSS se ejecutan sin consultar `prefers-reduced-motion`. Además,
el contenido expandible depende de alturas y opacidades manipuladas por JavaScript.
Debe existir un estado funcional sin animación y una regla global de reducción de
movimiento.

### 6. Fuente web configurada incorrectamente

`@font-face` apunta a una hoja CSS de Google Fonts como si fuera un archivo de fuente.
El navegador espera un recurso de fuente en `src`, por lo que la carga puede fallar y
depende de red/terceros. Conviene usar `next/font/google` o una fuente local, con fallback
y sin salto visual.

### 7. Enlaces inconsistentes e inseguros

Hay dos identificadores distintos de Google Drive para el CV: hero/desktop usan uno y
footer/menú móvil otro. Los enlaces con `target="_blank"` no declaran explícitamente
`rel="noopener noreferrer"`. La URL del CV debe centralizarse y validarse; todos los
enlaces externos deben compartir una política segura y consistente.

### 8. El lint no es una puerta verde

Dos comillas sin escapar en `ProjectList.tsx` hacen fallar ESLint. La corrección es
simple, pero la debilidad sistémica es no ejecutar validaciones automáticamente. Se
necesita CI para `npm ci`, lint, build, auditoría según política y pruebas.

## P2 — Mejora competitiva y mantenibilidad

### 9. Evidencia de proyectos poco verificable — parcialmente atendido

Las descripciones ahora distinguen mejor la contribución personal y el alcance técnico,
y Studio/Shop enlazan productos activos. Aún faltan métricas verificables, restricciones
y evidencia pública en proyectos sin demo o repositorio; deben añadirse cuando exista
información sustentable y compatible con la confidencialidad.

### 10. SEO y presencia al compartir incompletos

Sólo existen título y descripción base. Faltan metadataBase/canonical, Open Graph,
Twitter Card, robots, sitemap, imagen social y datos estructurados `Person`/`ProfilePage`.
También conviene definir favicon/manifest coherentes y verificar indexación.

### 11. Imágenes pesadas

Las cinco capturas PNG suman aproximadamente 3.5 MB; una supera 1.1 MB. Aunque
`next/image` optimiza en ejecución, conviene recortar al tamaño realmente mostrado,
convertir a WebP/AVIF cuando aplique y definir `sizes` para evitar variantes mayores de
lo necesario.

### 12. Exceso de frontera cliente

`page.tsx` es Client Component únicamente para coordinar la pantalla inicial, lo que
arrastra la composición principal a esa frontera. Al retirar el bloqueo, el layout y la
mayoría de secciones pueden permanecer en servidor, reduciendo JavaScript e hidratación.

### 13. Modelo y claves débiles

La interfaz `ProjectProps` vive dentro de la tarjeta y la lista usa el índice como clave.
Conviene definir un tipo compartido con `id`/`slug`, validar el JSON (por ejemplo con una
prueba de esquema) y usar una clave estable. Esto permite detectar imágenes, URLs o
campos inválidos antes del despliegue.

### 14. Detalles de contenido y consistencia — parcialmente atendido

El perfil, las capacidades y los proyectos ya comparten una voz centrada en Java,
arquitectura, automatización y DevOps; se retiraron los claims vagos detectados. Se
mantienen algunos títulos técnicos en inglés por reconocimiento profesional y todavía
conviene revisar periódicamente tono, vigencia y evidencia.

## Orden recomendado de cambios OpenSpec

1. `secure-dependencies-and-private-assets`: actualizar dependencias y cerrar el manejo
   seguro de archivos personales.
2. `accessible-navigation-and-project-cards`: semántica, teclado, foco, Escape y ARIA.
3. `remove-blocking-loader-and-reduce-motion`: rendimiento percibido y accesibilidad.
4. `centralize-links-and-content-model`: única fuente para CV/contactos y esquema de
   proyectos con claves estables.
5. `portfolio-seo-and-social-metadata`: canonical, sitemap, robots, OG y JSON-LD.
6. `quality-gates-and-tests`: CI, pruebas unitarias mínimas y smoke tests responsive.
7. `project-case-studies-and-image-budget`: credibilidad del contenido y optimización.

## Definición de terminado para la siguiente fase

- `npm run lint`, `npm run build` y la política de auditoría pasan en CI.
- La navegación, el menú y las tarjetas funcionan sólo con teclado y con movimiento
  reducido.
- Existe una única fuente versionada para enlaces y contenido repetido.
- No hay material sensible rastreado ni servible públicamente.
- Las pruebas cubren navegación principal, expansión de tarjetas y enlaces críticos.
- Lighthouse móvil se ejecuta sobre el despliegue y sus presupuestos quedan acordados.
