## ADDED Requirements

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
