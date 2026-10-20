# professional-positioning Specification

## Purpose
TBD - created by archiving change reposition-java-architect-portfolio. Update Purpose after archive.
## Requirements
### Requirement: Posicionamiento profesional consistente
La web y el CV MUST identificar a Wilhelm Reyes como Java Fullstack Developer y Software Architect, y MUST presentar arquitectura, automatización y DevOps como capacidades sustentadas por proyectos.

#### Scenario: Primera impresión en la web
- **WHEN** una persona consulta la página principal o sus metadatos
- **THEN** encuentra Java Fullstack Developer y Software Architect como posicionamiento principal

#### Scenario: Lectura del CV
- **WHEN** un sistema ATS extrae el texto del CV
- **THEN** encuentra Java, Spring Boot, arquitectura de software, automatización y VPS en texto legible

### Requirement: Evidencia TecnoMedia
El portafolio y el CV SHALL incluir TecnoMedia Studio y TecnoMedia Shop como entregas fullstack con frontend Next.js, backend Java/Spring Boot y despliegue en VPS.

#### Scenario: Consulta de TecnoMedia Studio
- **WHEN** una persona revisa el proyecto Studio
- **THEN** encuentra su aporte en agenda, servicios, portal o galerías de clientes y puede abrir el sitio HTTPS

#### Scenario: Consulta de TecnoMedia Shop
- **WHEN** una persona revisa el proyecto Shop
- **THEN** encuentra su aporte en catálogo y operación comercial y puede abrir el sitio HTTPS

### Requirement: Claims profesionales verificables
El contenido MUST NOT presentar métricas no proporcionadas ni convertir Software Architect en un cargo formal; las contribuciones SHALL describirse como funciones y decisiones ejercidas.

#### Scenario: Proyecto sin métricas disponibles
- **WHEN** se redacta un resultado sin datos cuantitativos confirmados
- **THEN** se utiliza alcance cualitativo concreto sin porcentajes, volúmenes ni ahorros inventados

### Requirement: Entrega ATS preservando privacidad
El sistema documental SHALL conservar el CV original y SHALL generar un DOCX y PDF nuevos de dos páginas dentro de `docs/portfolio/`, sin publicar otros documentos privados.

#### Scenario: Generación correcta
- **WHEN** finaliza el cambio
- **THEN** el DOCX es válido, el PDF tiene exactamente dos páginas y ambos permiten extraer el contenido profesional como texto

#### Scenario: Protección del original
- **WHEN** se comparan los artefactos antes y después del cambio
- **THEN** el CV original conserva su contenido y `docs/portfolio/` continúa ignorado por Git

### Requirement: Calidad de la actualización web
La web MUST mantener su generación estática, y los controles `npm run lint` y `npm run build` MUST finalizar correctamente.

#### Scenario: Validación de producción
- **WHEN** se ejecutan los controles del repositorio después de actualizar el contenido
- **THEN** ESLint no reporta errores y Next.js genera correctamente la ruta estática `/`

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

### Requirement: Presentación ATS inspirada en Harvard
El CV SHALL usar una estructura de una columna inspirada en la guía Harvard MCS, con tipografía serif legible, composición en blanco y negro, encabezado centrado, secciones consistentes y fechas alineadas sin incorporar marcas de Harvard.

#### Scenario: Revisión visual
- **WHEN** una persona abre el DOCX o PDF
- **THEN** encuentra una composición sobria en blanco y negro con jerarquía, alineación y espaciado consistentes

### Requirement: Lenguaje Harvard orientado a escaneo
El CV MUST usar lenguaje activo, específico y factual, MUST NOT usar primera persona y SHALL ordenar la experiencia por relevancia y cronología verificable.

#### Scenario: Revisión editorial ATS
- **WHEN** se extrae el contenido como texto
- **THEN** los bullets comienzan con verbos de acción, las fechas siguen a las entradas y no aparecen pronombres personales narrativos

### Requirement: Conversión Harvard estable
El CV MUST conservar exactamente dos páginas A4, MUST mantener cada entrada sin cortes entre páginas y MUST preservar sus hipervínculos y texto extraíble al convertir de DOCX a PDF.

#### Scenario: Conversión a PDF
- **WHEN** LibreOffice convierte el DOCX final
- **THEN** el PDF tiene dos páginas A4, entradas completas, enlaces presentes y orden de lectura ATS correcto

