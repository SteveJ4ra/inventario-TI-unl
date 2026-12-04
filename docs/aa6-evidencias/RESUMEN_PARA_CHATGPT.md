# Continuidad de investigación — AA 6, T03

## 1. Resumen ejecutivo

Se ejecutó una consulta auténtica del frontend React a la API de Inventario TI mediante Chrome y DevTools Network, sobre una base PostgreSQL aislada con datos ficticios. La interacción priorizada de feature 002 devolvió `200 OK`, un activo portátil y JSON paginado. Se obtuvieron cinco capturas reales; no se fabricó ninguna vista de Network. La ruta real del frontend es `/api/assets/`, **diferente** de `/api/v1/assets/` indicado como antecedente de la APE 6.

## 2. Estado de la T03

La ejecución local, captura visual, análisis HTTP, auditoría del stack, validación y empaquetado quedaron realizados. T04, T05 y T06 no se completaron. Compose no se pudo arrancar por motor Docker inactivo; se usó la vía local documentada.

## 3. Rama y commit

- Repositorio: `https://github.com/SteveJ4ra/inventario-TI-unl`.
- Rama auditada: `feature/semana-5-yandri`.
- Commit: `b57bbb1c2604b4650454258b99adcb11a99b5d29` (6 de noviembre de 2026).
- Revisión histórica indicada, `755029b`: objeto Git no disponible localmente. No se cambió de rama ni se hizo fetch.
- Estado previo: `outputs/` y `work/` sin seguimiento; preservados. Se añadió únicamente `AA6_T03/` como artefacto de investigación.

## 4. Feature y antecedente

Feature 002 «registro y consulta de activos», actor gestor, 002/FR-008 listado/ficha y 002/FR-009 búsqueda/filtros. El encargo relaciona la interacción con M01 del ACD 6; el documento fuente de esa matriz no apareció en el árbol auditado. Se aplicó texto `ficticio` más categoría `portatil` y página 1. Un segundo activo ficticio de categoría `monitor` permitió comprobar que el filtro excluyera esa fila.

## 5. Nueve elementos HTTP

| Elemento | Resultado y fuente |
|---|---|
| URL | `http://127.0.0.1:5173/api/assets/?search=ficticio&category=portatil&page=1`; Fig. 2 y 5. |
| Método | GET; Fig. 2. |
| Estado | 200 OK; Fig. 1–2. |
| Cabeceras | Respuesta `Content-Type: application/json`, `Cache-Control: private, no-store, no-cache, max-age=0`, `Vary: Cookie`; Fig. 2 y JSON sanitizado. `Referer` de solicitud en JSON CDP. Valores de cookies y tokens omitidos. |
| Solicitud/respuesta | GET sin cuerpo; query de búsqueda/categoría/página. JSON con `count=1`, `next=null`, `previous=null`, `results[0].code=TI-900001`; Fig. 3 y 5. |
| Formato | JSON en respuesta; parámetros de URL en GET; Fig. 3. |
| Tiempo | **276,91 ms** total según Timing de la misma solicitud de Fig. 1–5; `Waiting for server response` 271,04 ms. Repetición CDP separada: 201,61 ms. No son tiempos exclusivos de servidor. |
| Origen | Página `http://127.0.0.1:5173/`; iniciador visual `api.ts:46`; proxy Vite a Django `127.0.0.1:8000`. |
| Autenticación | Cookie de sesión Django para gestor ficticio; `SessionAuthentication`, `IsManager`, `credentials:'same-origin'`. GET no envía cuerpo ni requiere cabecera CSRF. |

La tabla detallada con interpretación y evidencia está en `ANALISIS_HTTP.md`.

## 6. Evidencias obtenidas

`evidencias/figura_01_network.png` muestra la UI y la solicitud seleccionada; `figura_02_headers.png` URL, método, estado y cabeceras seguras; `figura_03_response.png` el JSON; `figura_04_timing.png` 276,91 ms; `figura_05_parametros.png` el query string. `evidencias/interfaz_consulta_cdp.png` es una captura complementaria de la app **sin DevTools**, no se presenta como evidencia de Network. Los archivos `datos/*.json` proceden de otra ejecución con los mismos filtros, explícitamente identificada como repetición CDP. Todas las evidencias publicables excluyen credenciales, cookies y tokens.

## 7. Web Stack confirmado

React 19.3.1 + TypeScript 7.0.2 + Vite 8.3.4; Fetch API; Django 5.2.18 + DRF 3.18.2; PostgreSQL 17.11 local (configuración Compose para 17); HTTP local; JSON; contrato histórico `/api/` y OpenAPI 3.1.0 del adaptador `/api/v1/`; sesión Django/CSRF; Docker Compose configurado pero no ejecutado en T03; Django/DRF y Vitest/Testing Library como pruebas identificadas; documentación README, specs, ADR y OpenAPI; Git.

## 8. Tecnologías halladas y cautelas

Uso confirmado en el alcance: HTTP, recursos tipo REST, JSON, OpenAPI, HTML/CSS/JavaScript/TypeScript, DOM, Fetch, cookie de sesión, política HTTP de `no-store`, atributos ARIA y roles de accesibilidad. Polling de 5 s existe **en la página de documentación API** (`backend/inventory/docs_live.js`), no en la consulta React capturada. No se identificó uso funcional de JWT, webhooks, WebSocket para datos de inventario, SSE, GraphQL, gRPC, Long Polling, WebRTC ni SOAP. El posible canal HMR de Vite no se cuenta como integración de la API. No se verificó cumplimiento WCAG integral ni TLS/HTTPS en T03. Detalles y fuentes: `INSUMOS_APLICABILIDAD.md`.

## 9. Información para la matriz futura

Separar tecnologías **presentes y usadas** de tecnologías solo configuradas, y de las no identificadas. HTTP local y proxy same-origin no prueban CORS ni TLS. `Cache-Control: no-store` es una política contra almacenamiento de datos privados; no es una optimización de caché. La ruta v1 usa envoltura `{success,message,data,errors,meta}`, pero el frontend probado usa el cuerpo directo `{count,next,previous,results}`. La presencia de una dependencia o un documento histórico no demuestra ejecución actual.

## 10. Validación

PASS para interacción real, nueve elementos, capturas auténticas, sanitización, rama/commit, conservación de cambios y no publicación. PARTIAL para Compose, cotejo M01/APE 6 y cabeceras de solicitud visuales (la zona con cookies se excluyó). Ver tabla completa en `VALIDACION.md`.

## 11. Limitaciones y bloqueos

Motor Docker no disponible; revisión `755029b` no encontrada localmente; M01/ACD 6 no localizada; `deploy/smoke.py` citado pero ausente; `plan.md` histórico fija una versión DRF anterior; tiempo de DevTools y CDP corresponde a dos solicitudes equivalentes, no una medición única. Sin prueba pública HTTPS/TLS, carga o WCAG. No se tocó información institucional real.

## 12. Archivos generados

Carpeta `AA6_T03/`: `README.md`, `INFORME_T03.md`, `ANALISIS_HTTP.md`, `AUDITORIA_WEB_STACK.md`, `INSUMOS_APLICABILIDAD.md`, `TRAZABILIDAD.md`, `VALIDACION.md`, `RESUMEN_PARA_CHATGPT.md`, `DECLARACION_IA.md`, cinco figuras PNG de DevTools, una captura suplementaria de app, tres JSON sanitizados, `scripts/prepare_demo.py`, `scripts/capture_http.mjs`, `scripts/package_evidence.py` y `.gitignore`. ZIP sanitizado: `AA6_T03_Evidencias.zip` al lado de la carpeta. `.runtime/` conserva solo materiales operativos de PostgreSQL ficticio; el perfil de Chrome y la credencial temporal se eliminaron, y el gestor se desactivó. Nada de `.runtime/` forma parte de los entregables.

## 13. Próximos pasos recomendados

1. El equipo coteja M01 y `755029b` con su APE 6 real y revisa esta interpretación.
2. En T04/T05, usar `AUDITORIA_WEB_STACK.md` e `INSUMOS_APLICABILIDAD.md` para la matriz de aplicabilidad, sin atribuir tecnologías no demostradas.
3. Antes de entregar, decidir si se muestra la ruta React histórica observada o si se hace una segunda demostración separada de la página API v1; no fusionar ambas respuestas como una sola evidencia.
4. Revisión humana y aprobación final, incluyendo la declaración de IA.

