## ADDED Requirements

### Requirement: Priorización enterprise del CV
El CV MUST priorizar TecnoMedia, NeoArk Capital, Suéltalo y Groveto como evidencia profesional y MUST omitir Agromaps y Gnomo Studios de su selección de proyectos, sin exigir la misma selección al catálogo web.

#### Scenario: Extracción de proyectos ATS
- **WHEN** se extrae el texto del PDF actualizado
- **THEN** aparecen TecnoMedia, NeoArk Capital, Suéltalo y Groveto y no aparecen Agromaps ni Gnomo Studios

### Requirement: Atribución verificable en proyectos colaborativos
El CV MUST describir únicamente contribuciones verificadas del candidato en NeoArk, Suéltalo y Groveto, y SHALL presentar la arquitectura general sólo como contexto cuando exista trabajo de otros colaboradores.

#### Scenario: Presentación de Suéltalo
- **WHEN** una persona revisa el caso Suéltalo
- **THEN** lo identifica como producto en desarrollo y distingue las contribuciones del candidato del contexto arquitectónico colaborativo

#### Scenario: Presentación de NeoArk y Groveto
- **WHEN** una persona revisa los casos NeoArk y Groveto
- **THEN** encuentra módulos y tecnologías respaldados por código e historial Git sin claims de autoría exclusiva
