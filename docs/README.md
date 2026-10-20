# Fuente de verdad del portafolio

Estado: **vigente**  
Última revisión: **2026-07-31**

Esta carpeta contiene la documentación canónica del producto. Su propósito es que
las decisiones de producto, arquitectura y calidad no dependan de conversaciones,
memoria personal o inferencias a partir del código.

## Documentos canónicos

1. [`product.md`](product.md): propósito, audiencia, propuesta de valor, alcance y
   criterios de éxito.
2. [`architecture.md`](architecture.md): estructura técnica, datos, decisiones y
   restricciones vigentes.
3. [`quality-roadmap.md`](quality-roadmap.md): análisis verificado, deuda técnica y
   orden recomendado de mejora.

En caso de contradicción, prevalecen en este orden: requisitos aceptados en estos
documentos, especificaciones activas de `openspec/specs/`, decisiones archivadas de
OpenSpec y, por último, la implementación actual. Una contradicción debe resolverse
actualizando código y documentación en el mismo cambio.

## Gobernanza de cambios

- Todo cambio que modifique comportamiento, alcance, arquitectura o métricas debe
  comenzar con una propuesta OpenSpec.
- Las propuestas viven temporalmente en `openspec/changes/`; no sustituyen esta
  documentación mientras no hayan sido aprobadas e implementadas.
- Al archivar un cambio, se actualizan tanto `openspec/specs/` como los documentos
  canónicos afectados.
- Los cambios editoriales sin impacto funcional pueden modificar `docs/` directamente.
- La validación mínima antes de cerrar un cambio es `npm run lint` y `npm run build`.

## Privacidad

`docs/portfolio/` no forma parte de esta fuente de verdad. Contiene material personal
sensible (identidad, formación y credenciales), está excluida mediante `.gitignore` y
no debe subirse a Git, copiarse al directorio `public/` ni procesarse en automatizaciones.
Los documentos ya publicados en otro lugar deben revisarse para minimizar datos
personales y controlar sus permisos de acceso.
