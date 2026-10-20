## Why

El CV enterprise ya contiene evidencia sólida, pero su tratamiento visual usa color,
encabezados grandes y bloques narrativos que no siguen la estructura sobria solicitada.
Debe adoptar las recomendaciones oficiales de Harvard para mejorar consistencia,
escaneabilidad y compatibilidad ATS, alineado con `docs/product.md`.

## What Changes

- Aplicar un formato inspirado en Harvard: una columna, Times New Roman, blanco y negro, encabezado centrado y secciones con reglas discretas.
- Presentar organización/proyecto, función, stack y fechas con jerarquía consistente y orden de relevancia/inverso cronológico.
- Convertir el resumen en información factual y los logros en bullets con verbos de acción, sin primera persona ni lenguaje ornamental.
- Mantener TecnoMedia, NeoArk, Suéltalo y Groveto, las dos páginas A4 y los nombres actuales de DOCX/PDF.
- Preservar el CV original y mantener los artefactos fuera de Git.

### Non-goals

- Afirmar afiliación, certificación o aprobación por Harvard University.
- Cambiar la selección de proyectos, claims profesionales o contenido de la web.
- Añadir fotografía, referencias, métricas o información no confirmada.

### Acceptance criteria

- DOCX y PDF presentan una composición Harvard sobria, legible y consistente en blanco y negro.
- El PDF conserva exactamente dos páginas A4 y no divide entradas entre páginas.
- El texto ATS preserva el posicionamiento y los cuatro proyectos enterprise.
- El documento no usa primera persona y el CV original conserva su checksum.

### Quality impact

- **Accessibility:** contraste negro sobre blanco, estructura lineal y texto extraíble.
- **Performance/SEO:** sin impacto; no cambia la web.
- **Privacy:** los archivos siguen ignorados y no se publica información adicional.

## Capabilities

### New Capabilities

<!-- No se crean capacidades nuevas. -->

### Modified Capabilities

- `professional-positioning`: añadir requisitos visuales y editoriales para la entrega ATS estilo Harvard.

## Impact

Afecta el par de CV generado, `docs/product.md` y la especificación de posicionamiento.
No modifica código, APIs, dependencias ni recursos públicos.
