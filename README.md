# NovaSoft · Sistema de gestión de pedidos

Proyecto académico de la asignatura **Gestión de la Configuración de Software (UNEMI)**.

El objetivo no es construir un sistema completo, sino demostrar operaciones de control de
versiones con Git sobre un proyecto pequeño: revert, rebase interactivo, recuperación de
archivos, resolución de conflictos y etiquetado de versiones.

[![CI-CD](https://github.com/SnayderC/novasoft-pedidos/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/SnayderC/novasoft-pedidos/actions/workflows/ci-cd.yml)

**Demo desplegada:** https://snayderc.github.io/novasoft-pedidos/

## Estructura

```
index.html                      Interfaz (una sola para todas las variantes)
css/styles.css                  Estilos
js/utils.js                     Funciones auxiliares            (común)
js/clientes.js                  Datos y búsqueda de clientes    (obligatoria)
js/pedidos.js                   Cálculo de totales, IVA, envío  (obligatoria)
js/descuentos.js                Descuentos                      (opcional · Premium)
js/reportes.js                  Reportes y exportación CSV      (opcional · Premium)
js/app.js                       Conecta la UI y aplica las feature flags
config/modelo-caracteristicas.json  Modelo de características (obligatorias, opcionales, restricciones)
config/basica.json              Feature flags de la variante Básica
config/premium.json             Feature flags de la variante Premium
scripts/validar-config.js       Valida las variantes contra el modelo
scripts/build.js                Genera dist/basica y dist/premium desde el mismo código
tests/                          Pruebas automatizadas (Jest)
.github/workflows/ci-cd.yml     Integración y despliegue continuo
.github/workflows/release.yml   Release automático al subir un tag vX.Y.Z
docs/                           Modelo de características y diagrama CI/CD
```

## Cómo ejecutarlo

```bash
npm install
npm run validate:config   # valida las variantes
npm test                  # ejecuta las pruebas
npm run build             # genera dist/basica y dist/premium
```

Luego abrir `dist/index.html` (o `dist/basica/index.html` / `dist/premium/index.html`).
Para construir una sola variante: `VARIANTE=basica npm run build`.

## Variantes

| Característica                         | Tipo        | Básica | Premium |
|----------------------------------------|-------------|:------:|:-------:|
| Clientes                               | Obligatoria | Sí     | Sí      |
| Pedidos (registro y total)             | Obligatoria | Sí     | Sí      |
| Cálculo de IVA y envío                 | Obligatoria | Sí     | Sí      |
| Descuentos                             | Opcional    | No     | Sí      |
| Reportes estadísticos                  | Opcional    | No     | Sí      |
| Exportación CSV (requiere Reportes)    | Opcional    | No     | Sí      |

## Componente práctico 2 — CI/CD y variabilidad

Ramas: `main` (estable, se despliega) · `develop` (integración) · `feature/*` (nuevas funcionalidades).
Cada push ejecuta el pipeline; el despliegue solo ocurre en `main` y solo si todas las pruebas pasan.

## Componente práctico 1 — Situaciones demostradas

| N.º | Situación                                   | Operación                |
|-----|---------------------------------------------|--------------------------|
| 1   | Error introducido directamente en `main`    | `git revert`             |
| 2   | Commit que no debe integrarse               | `git rebase -i` (drop)   |
| 3   | Archivo eliminado accidentalmente           | `git restore --source`   |
| 4   | Conflicto por cambios en la misma sección   | `git merge` + resolución |
| 5   | Identificar versión estable                 | `git tag -a v1.0.0`      |

## Integrantes

- Snayder
- Jenny Vasquez
- Ezequiel Jaramillo
- Julio Jimenez
- Francisco Ronquillo
