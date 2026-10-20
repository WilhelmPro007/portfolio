## Context

La guía oficial Harvard MCS recomienda contenido específico, activo, factual, consistente,
fácil de escanear, ordenado por importancia y cronología, sin pronombres personales,
fotografía ni narrativa ornamental. El CV actual cumple la selección de contenido y ATS,
pero su diseño azul y su resumen narrativo no corresponden a ese estilo.

## Goals / Non-Goals

**Goals:**

- Aplicar una composición Harvard reconocible sin sacrificar contenido enterprise.
- Mejorar escaneabilidad humana y preservar extracción ATS en dos páginas.
- Incorporar fechas verificables y jerarquía consistente.

**Non-Goals:**

- Copiar marcas, escudos o afirmar relación con Harvard.
- Reducir artificialmente el contenido a una página o inventar métricas.

## Decisions

### Tipografía y color

Se usará Times New Roman, texto negro, nombre centrado y reglas negras finas. Se elimina
el azul porque el formato Harvard prioriza sobriedad y consistencia sobre marca visual.

### Estructura lineal

El documento mantendrá una columna. Tablas simples de dos celdas se usarán sólo para
alinear proyecto/organización y fecha; el contenido sustantivo seguirá siendo lineal y
extraíble. Las secciones se ordenan por relevancia para un perfil técnico experimentado.

### Lenguaje y fechas

El resumen se convierte en dos bullets factuales. Cada logro comienza con un verbo de
acción y evita primera persona. Se usan fechas verificadas por historial Git:
TecnoMedia 2025–actualidad, Suéltalo 2026–actualidad, NeoArk 2025 y Groveto 2025.

### Paginación

La primera página contendrá resumen, skills, TecnoMedia y Suéltalo; la segunda continuará
con NeoArk, Groveto, experiencia laboral, educación y logros. Un salto explícito impide
divisiones internas.

## Risks / Trade-offs

- [“Formato Harvard” no es una norma única] → seguir la guía oficial y el template de bullets, describiéndolo como inspirado en Harvard.
- [Tablas pueden afectar ATS] → limitar su uso a encabezados y validar orden con `pdftotext`.
- [Más texto negro parece denso] → controlar márgenes, 10 pt y espacio blanco uniforme.

## Migration Plan

1. Generar el DOCX desde una fuente semántica y aplicar el salto de página explícito.
2. Convertir a PDF y sustituir sólo el par ATS actual.
3. Validar integridad, texto, estilo visual y checksum del original.
4. Actualizar documentación y archivar OpenSpec.

## Open Questions

Ninguna bloqueante.
