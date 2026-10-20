## Context

La página consume contenido estático desde componentes y `projects.json`; el CV actual
es un DOCX local ignorado por Git. El cambio cruza contenido web, un activo visual,
documentación y documentos binarios, pero no requiere nuevos servicios ni dependencias
de runtime. Reclutadores, clientes y equipos técnicos deben encontrar la misma narrativa.

## Goals / Non-Goals

**Goals:**

- Convertir Java/Spring Boot, arquitectura, automatización y operación en VPS en una narrativa verificable.
- Mantener la web estática y el contrato de proyectos existente.
- Entregar un CV editable y uno distribuible con extracción ATS y exactamente dos páginas.
- Preservar el original y evitar que el CV o los demás documentos privados entren a Git.

**Non-Goals:**

- Cambiar la arquitectura del portafolio o de los productos externos.
- Añadir métricas o detalles técnicos no confirmados.
- Publicar o sincronizar el CV con Google Drive.

## Decisions

### Contenido antes que rediseño

Se conservará el sistema visual y se ajustarán hero, perfil, tarjetas y metadata. Un
rediseño completo agregaría riesgo sin mejorar directamente el posicionamiento pedido.

### Evidencia cualitativa y atribuible

Studio y Shop usarán Next.js, Java, Spring Boot y VPS porque fueron confirmados. Las
automatizaciones se describirán mediante capacidades públicas (agenda, portal/galerías,
catálogo y operación comercial), sin métricas. Los demás proyectos hablarán de
contribuciones arquitectónicas, no de un cargo formal.

### Contrato de proyectos estable

Se añadirá Studio y se editarán los registros existentes sin campos nuevos. La imagen
se derivará del recurso público del hero de Studio y se optimizará localmente. Esta
opción evita introducir validadores o migraciones que no son necesarias para el cambio.

### Enlace de CV centralizado pero distribución manual

Una constante única mantendrá la URL principal actual de Drive. El nuevo CV no se
publicará desde `docs/portfolio/`; tras su aprobación, el propietario sustituirá el
archivo remoto sin requerir otro cambio de código.

### CV ATS generado desde una fuente semántica temporal

Se producirá un documento de una sola columna, con encabezados reales y sin iconos ni
tablas complejas. LibreOffice generará DOCX y PDF; extracción de texto y número de
páginas serán controles obligatorios. El original no se sobrescribe.

## Risks / Trade-offs

- [El enlace web seguirá sirviendo el CV remoto anterior] → centralizarlo ahora y documentar la sustitución manual posterior.
- [Los claims cualitativos son menos impactantes que métricas] → priorizar alcance concreto y no inventar resultados.
- [Conversión DOCX/PDF puede alterar paginación] → inspeccionar ambos formatos y ajustar espaciado hasta obtener dos páginas.
- [Un recurso de Studio puede cambiar en origen] → guardar una copia optimizada en `public/projects/`.

## Migration Plan

1. Actualizar contenido, activo y constante de enlaces sin eliminar datos existentes.
2. Generar CV con nombres nuevos y comprobar que el original mantiene su checksum.
3. Ejecutar validaciones y actualizar documentación canónica.
4. Archivar el cambio OpenSpec para promover la especificación base.

El rollback consiste en revertir los archivos web/documentales añadidos y conservar el
CV original; no existe migración de datos ni despliegue externo en este repositorio.

## Open Questions

Ninguna bloqueante. Las métricas futuras sólo se incorporarán cuando sean proporcionadas
y verificables.
