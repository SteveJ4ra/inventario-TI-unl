# Integración y validación T06 — AA 6

## Procedencia y alcance

Se incorporaron `docs/web-standards-dossier.md` y `docs/aa6-evidencias/` desde `AA6_Dossier_Integrado.zip`, proporcionado por el estudiante. El PDF complementario se copió desde `ArchivosAA6/AA6_Dossier_Grupo5_Formato_Academico.pdf` sin alterar su contenido. Su SHA-256 de origen y copia es `378302b20c34bacb0802781fdd8b81709df21795442630c29a504a9d5e09ae1e` (25 páginas). El ZIP no se versiona para evitar duplicar los archivos extraídos.

La integración parte de `develop` en `755029b9a8c40c8d9f9f7f2b278d11b019f850d1`. La captura T03 se realizó sobre `b57bbb1c2604b4650454258b99adcb11a99b5d29`; sus observaciones y límites históricos se conservan como tales. Esta tarea no ejecutó de nuevo la aplicación ni generó nuevas capturas.

## Comprobaciones del dossier

| Criterio | Resultado |
|---|---|
| Estructura académica | Identificación, introducción, matrices, análisis HTTP, evidencias, aplicabilidad, Web Stack, reflexión, conclusiones, referencias y contribuciones presentes; también metodología, declaración de IA y control de cierre. |
| Matrices | 29 tecnologías y 10 mecanismos; tabla HTTP con 9 elementos. |
| Evidencia visual | Cinco PNG de Network, todos de 1428 × 854 px, y enlaces relativos existentes. |
| Reflexión | Siete preguntas orientadoras respondidas; la aprobación grupal sigue pendiente. |
| Datos complementarios | Tres JSON válidos; los scripts T03 se conservan como artefactos históricos. |
| PDF | Copia byte a byte del archivo proporcionado; 25 páginas y SHA-256 idéntico. |

## Correspondencia técnica

La consulta de activos, búsqueda y filtros corresponde a la feature 002. En la revisión `755029b`, el frontend sigue construyendo solicitudes con `/api` y `/assets/`, mientras Django registra tanto `api/` como `api/v1/`. Por eso la captura auténtica de `GET /api/assets/` muestra el contrato histórico paginado directamente y **no** acredita la envoltura del adaptador v1. No se modificaron rutas ni respuestas para forzar esa equivalencia.

La revisión actual incluye portal Quarto y `deploy/smoke.py`, que no estaban disponibles en el alcance auditado por T03. Las frases de T03 sobre su ausencia describen aquella revisión local, no el estado de esta integración. El archivo M01 original de APE 6 no se encontró para cotejar identidad exacta de versión; esa comparación queda pendiente de evidencia del equipo.

## Contribuciones y publicación

El [registro del dossier](../web-standards-dossier.md#11-registro-de-contribuciones) identifica antecedentes verificables del proyecto para Anderson Coello, Emilio Gálvez, Pedro Jiménez, Steven Jumbo, Yandri Piscocama y Alex Sigcho. Esos commits y PR **no prueban trabajo individual en AA 6**. La investigación y las evidencias T03 declaran apoyo de ChatGPT/Codex. Los aportes humanos específicos a AA 6 y la aprobación de la reflexión grupal requieren confirmación de los seis integrantes; no se les atribuye el commit de integración.

La rama y el commit local preparan la revisión. El `push`, el Pull Request, la actualización del portal publicado y los enlaces del EVA quedan pendientes de la aprobación final prevista en T06. La página Quarto `portal/aa6.qmd` enlaza los archivos incorporados; una publicación previa del portal no demuestra que la página AA 6 ya esté disponible en línea.
