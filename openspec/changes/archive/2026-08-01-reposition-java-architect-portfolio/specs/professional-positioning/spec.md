## ADDED Requirements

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
