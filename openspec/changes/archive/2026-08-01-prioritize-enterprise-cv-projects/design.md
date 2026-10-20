## Context

El CV ATS existente usa dos páginas y enumera seis proyectos con peso similar. Los
repositorios hermanos permiten verificar contribuciones concretas del candidato en
NeoArk, Groveto y Suéltalo mediante historial Git y código, mientras TecnoMedia sigue
siendo la evidencia principal Java/Spring Boot confirmada por el propietario.

## Goals / Non-Goals

**Goals:**

- Concentrar el espacio en cuatro casos enterprise y describir contribuciones atribuibles.
- Mantener dos páginas, compatibilidad ATS y el posicionamiento Java/Spring Boot.
- Diferenciar claramente un producto en desarrollo y un trabajo colaborativo.

**Non-Goals:**

- Cambiar la web o presentar todos los proyectos disponibles.
- Publicar repositorios, secretos, métricas o afirmaciones no sustentadas.

## Decisions

### TecnoMedia como un solo caso principal

Studio y Shop se agrupan para evitar repetición y reunir arquitectura, automatización,
comercio y DevOps bajo la evidencia Java/Spring Boot. Mantenerlos separados consumiría
espacio necesario para profundidad enterprise.

### Evidencia por autoría antes que inventario del repositorio

NeoArk y Groveto usarán únicamente módulos presentes en commits de Wilhelm. Suéltalo
se describirá con contribuciones verificadas (Web3Auth/Android-Expo y verificación de
pagos Solana); la arquitectura no custodial y dual-chain será contexto del producto,
no autoría exclusiva.

### Selección distinta entre CV y web

Agromaps y Gnomo salen del CV para enfocar reclutamiento enterprise, pero siguen en la
web como evidencia complementaria. No se modifica `projects.json`.

### Reemplazo controlado de artefactos

Se sustituyen los dos archivos ATS ya generados con los mismos nombres. El CV original
se valida por checksum antes y después. Un corte de página explícito separará NeoArk de
Suéltalo para evitar divisiones internas.

## Risks / Trade-offs

- [Suéltalo está en desarrollo] → etiquetarlo explícitamente y evitar claims de producción.
- [Más detalle técnico puede saturar el CV] → limitar cada caso a tres o cuatro bullets de alto valor.
- [Conversión DOCX cambia paginación] → inspeccionar visualmente y exigir dos páginas A4.
- [Repositorios colaborativos] → usar verbos de contribución y módulos confirmados por Git.

## Migration Plan

1. Guardar checksum del CV original y generar los nuevos artefactos con nombres actuales.
2. Validar texto, exclusiones, paginación y presentación.
3. Actualizar la regla de selección en `docs/product.md` y archivar OpenSpec.

El rollback consiste en restaurar el par ATS anterior; el original no se modifica.

## Open Questions

Ninguna bloqueante.
