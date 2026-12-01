# Registro de cambios

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y [SemVer](https://semver.org/lang/es/).

## [1.1.0] - 2026-12

### Agregado
- Pipeline CI/CD con GitHub Actions: instalación, validación de variantes, pruebas, build y artefactos.
- Despliegue automático a GitHub Pages condicionado a que las pruebas pasen (solo rama `main`).
- 18 pruebas automatizadas con Jest (reporte JUnit y cobertura como artefacto).
- Variantes **Básica** y **Premium** generadas desde la misma base de código mediante feature flags (`config/*.json`).
- Modelo de características (`config/modelo-caracteristicas.json`, `docs/modelo-caracteristicas.drawio`) y validación automática de configuraciones.
- Módulo de reportes estadísticos y exportación CSV (Premium).
- Workflow de release que publica los zips de cada variante al crear un tag `vX.Y.Z`.

### Cambiado
- Los módulos JS se exportan para Node (pruebas) y para el navegador sin duplicar código.
- Un pedido vacío ahora tiene total $0.00 (antes cobraba el envío).

## [1.0.0] - 2026-10-11
- Versión estable inicial: registro de pedidos, clientes, IVA, costo de envío y descuentos.
