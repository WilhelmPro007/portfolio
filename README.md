# Portafolio de Wilhelm Reyes

Sitio profesional de una sola página construido con Next.js, React, TypeScript,
Tailwind CSS y GSAP. Presenta experiencia, proyectos seleccionados y canales de
contacto en una interfaz estática y responsive.

## Fuente de verdad

La documentación canónica comienza en [`docs/README.md`](docs/README.md). Antes de
cambiar comportamiento, alcance o arquitectura, consulta esos documentos y usa
OpenSpec para proponer y registrar el cambio.

`docs/portfolio/` contiene archivos personales locales y está excluida de Git. No
debe publicarse ni utilizarse como documentación del producto.

## Desarrollo local

Requiere una versión activa de Node.js compatible con Next.js 16 y npm.

```bash
npm ci
npm run dev
```

El sitio queda disponible en `http://localhost:3000`.

## Validación

```bash
npm run lint
npm run build
```

## Flujo OpenSpec

OpenSpec está configurado para Codex en `.codex/` y usa el esquema
`spec-driven` definido en `openspec/config.yaml`.

```bash
openspec new change <nombre-del-cambio>
openspec status --change <nombre-del-cambio>
openspec validate <nombre-del-cambio>
openspec archive <nombre-del-cambio>
```
