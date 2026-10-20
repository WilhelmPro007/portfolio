## Why

El portafolio y el CV actuales presentan un perfil fullstack generalista y no reflejan
la experiencia confirmada en Java/Spring Boot, arquitectura de software, automatización
ni entrega end-to-end en VPS. El reposicionamiento debe convertir esas capacidades en
evidencia concreta y consistente para reclutadores y clientes, conforme a
`docs/product.md`, `docs/architecture.md` y `docs/quality-roadmap.md`.

## What Changes

- Reposicionar el hero, los metadatos y el perfil como “Java Fullstack Developer | Software Architect”.
- Presentar arquitectura de soluciones, Java/Spring Boot y automatización/DevOps como capacidades centrales.
- Incorporar TecnoMedia Studio y reforzar TecnoMedia Shop con alcance fullstack, automatizaciones observables y operación en VPS.
- Reescribir los demás casos para explicar contribuciones arquitectónicas sin convertir “Software Architect” en un cargo formal.
- Generar un CV ATS en DOCX y PDF, preservando el documento original y evitando métricas no sustentadas.
- Centralizar el enlace remoto temporal del CV y mantener contenido, accesibilidad básica y documentación alineados.

### Non-goals

- Modificar los backends, despliegues o datos de TecnoMedia Studio y TecnoMedia Shop.
- Publicar automáticamente el CV nuevo en Google Drive o exponer documentos privados del repositorio.
- Inventar métricas, fechas, cargos formales o detalles de infraestructura no confirmados.
- Rediseñar por completo la interfaz o resolver toda la deuda técnica registrada.

### Acceptance criteria

- La web identifica el perfil como Java Fullstack Developer y Software Architect en metadata, hero y perfil.
- Studio y Shop aparecen con enlaces HTTPS, Next.js, Java, Spring Boot y VPS, sin métricas no verificadas.
- `npm run lint` y `npm run build` finalizan correctamente.
- El nuevo CV existe en DOCX y PDF, es extraíble por texto y el PDF tiene exactamente dos páginas.
- El DOCX original y el contenido privado de `docs/portfolio/` permanecen fuera de Git.

### Quality impact

- **Accessibility:** el nuevo contenido conserva jerarquía semántica y enlaces descriptivos.
- **Performance:** la nueva imagen se optimiza y no se agregan dependencias de runtime.
- **Privacy:** sólo se transformará el CV autorizado; ningún documento de identidad se publica.
- **SEO:** título y descripción pasan a comunicar Java, Spring Boot y arquitectura de software.

## Capabilities

### New Capabilities

- `professional-positioning`: narrativa pública, evidencia de proyectos y CV ATS coherentes con el perfil Java Fullstack y Software Architect.

### Modified Capabilities

<!-- No existen especificaciones base que modificar. -->

## Impact

Afecta el contenido de la página, el catálogo JSON, una imagen pública, los enlaces
centralizados, la documentación canónica y dos nuevos artefactos de CV locales. No hay
cambios de API, backend, esquema persistente ni dependencias de producción.
