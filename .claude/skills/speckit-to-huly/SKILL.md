---
name: speckit-to-huly
description: Crea la jerarquia de issues de Huly (Epic -> Historia -> Tarea) desde
  spec.md + tasks.md de spec-kit, en el formato del equipo, via el MCP de Huly. Correr
  despues de /speckit-tasks.
compatibility: Requires spec-kit project structure with .specify/ directory
metadata:
  author: github-spec-kit
  source: to:commands/speckit.to.huly.md
---

# spec-kit -> Huly

Traduce los artefactos de spec-kit del feature actual a la jerarquia de issues de Huly del equipo. Orquesta el MCP de Huly (`mcp__huly__create_issue`, `mcp__huly__set_parent`); no requiere cambios al MCP.

**Requisito:** el MCP de Huly debe estar configurado en este cliente (ver SETUP del repo `NexgenSystemsMX/huly-mcp`).

## Entradas
- `specs/<feature>/spec.md` (User Stories + Acceptance Scenarios) y `tasks.md` del feature actual.
- Proyecto Huly destino (ej. `CRM`). Si no se indica, preguntar.
- Componente (ej. `Campanas Partners API`).
- Opcional: ID de un Epic existente. Si el feature ya tiene epica en Huly, anidar bajo ella; NO duplicar.

## Pasos
1. Leer `spec.md` y `tasks.md`.
2. Confirmar proyecto, componente y si hay epica existente. Si falta info critica, preguntar antes de crear.
3. Crear de arriba hacia abajo, capturando el ID del padre antes de crear hijos:
   - **Epic** = el feature (o usar el ID existente).
   - **Historia** por cada User Story (US1...) + una "Infraestructura base" (fases Setup + Foundational) + una "Pulido y validacion" (fase Polish). `parentIssue` = Epic.
   - **Tarea** por cada task `Txxx`. `parentIssue` = su Historia.

## Reglas
- **Titulo de Historia = el nombre de la User Story SIN el prefijo "USx —"** (ya se identifica por su ID de Huly). Ej: "Busqueda por nombre", no "US1 — Busqueda por nombre".
- **Descripcion al CREAR** (nunca con update; no se refleja si el issue ya se abrio en el editor de Huly), formato del equipo:
  - Historia: `## Contexto` (el "Why this priority" de la US) + `## Criterios de aceptacion` (cada Acceptance Scenario como `- [ ]`).
  - Tarea: `## Contexto` (la descripcion del task, incluyendo su file path) + `## Criterios de aceptacion` (su checkpoint o condicion como `- [ ]`).
- **No duplicar** tareas marcadas como fusionadas/canceladas (ej. `~~T014~~`).
- Defaults: `statusName` = `POR HACER`; prioridad P1->High, P2->Medium, P3->Low (Historias sin prioridad explicita -> Medium); sin asignar; `componentLabel` = el indicado.

## Al terminar
Reportar una tabla: Historia -> ID, prioridad, rango de IDs de sus Tareas; y el total de issues creados.