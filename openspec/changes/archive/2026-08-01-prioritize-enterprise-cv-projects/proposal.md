## Why

El CV actual distribuye el espacio entre seis proyectos y diluye la evidencia enterprise
que mejor respalda el posicionamiento Java Fullstack y Software Architect. La selección
debe priorizar contribuciones verificadas en TecnoMedia, NeoArk, Suéltalo y Groveto,
manteniendo la web más amplia conforme a `docs/product.md`.

## What Changes

- Agrupar TecnoMedia Studio y Shop como el caso principal Java/Spring Boot end-to-end.
- Ampliar NeoArk con contribuciones verificadas en autenticación, KYC, inversionistas, PostgreSQL y contratos blockchain.
- Incorporar Suéltalo como producto Fintech no custodial en desarrollo, diferenciando autoría personal y contexto colaborativo.
- Reforzar Groveto como backend empresarial ASP.NET Core por capas.
- Retirar Agromaps y Gnomo Studios únicamente del CV y conservar el formato ATS de dos páginas.
- Reemplazar los artefactos CV generados sin alterar el CV original ni el catálogo web.

### Non-goals

- Modificar la aplicación web, su catálogo o sus enlaces públicos.
- Presentar Suéltalo como producto finalizado o atribuir al candidato trabajo de otros colaboradores.
- Añadir métricas, cargos o resultados no documentados.
- Publicar automáticamente el CV o cualquier documento privado.

### Acceptance criteria

- El CV contiene TecnoMedia, NeoArk, Suéltalo y Groveto, y no contiene Agromaps ni Gnomo Studios.
- TecnoMedia permanece como evidencia principal de Java/Spring Boot y VPS.
- El PDF tiene exactamente dos páginas A4 sin cortes entre proyectos y su texto es extraíble por ATS.
- El CV original conserva su checksum y `docs/portfolio/` continúa ignorado por Git.

### Quality impact

- **Accessibility:** la jerarquía de encabezados y texto plano ATS se conserva.
- **Performance/SEO:** sin impacto; la web no cambia.
- **Privacy:** los artefactos permanecen locales e ignorados y no incluyen secretos de los repositorios analizados.

## Capabilities

### New Capabilities

<!-- No se crean capacidades nuevas. -->

### Modified Capabilities

- `professional-positioning`: priorizar en el CV los casos enterprise verificables sin exigir la misma selección al catálogo web.

## Impact

Afecta únicamente los DOCX/PDF generados dentro de `docs/portfolio/`, la definición de
producto y la especificación de posicionamiento. No cambia código, APIs, dependencias ni
contenido público de la web.
