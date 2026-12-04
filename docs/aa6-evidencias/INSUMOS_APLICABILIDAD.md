# Insumos para aplicabilidad (sin matriz definitiva)

Los estados «confirmado» y «no identificado» se refieren **al alcance auditado**: `frontend/src`, `backend/inventory`, `backend/config`, configuración y observación HTTP. Una búsqueda sin coincidencias no prueba ausencia universal. No se propone todavía adopción futura ni reflexión grupal.

| Elemento | Evidencia de uso actual | Archivo o configuración | Estado y observación |
|---|---|---|---|
| HTTP | URL `http://127.0.0.1:5173/api/assets/...`, respuesta 200. | Fig. 2; `frontend/vite.config.ts:14` | **Confirmado** en loopback. |
| HTTPS | Ajustes condicionales de despliegue, sin conexión HTTPS en T03. | `backend/config/settings_deploy.py:23-26`; ADR-0501 | **No confirmado en ejecución**. No atribuir TLS al Compose por sí mismo. |
| REST | GET de recurso `/api/assets/`, filtros y 200; operaciones y códigos definidos en rutas/contrato. | `backend/inventory/urls.py:56`; `specs/002-registro-consulta-activos/contracts/api.md` | **Confirmado** como interfaz HTTP orientada a recursos; no implica que toda la API tenga un único contrato. |
| JSON | `Content-Type: application/json`; objeto paginado. | Fig. 3; `datos/respuesta_http.json` | **Confirmado**. |
| OpenAPI | Esquema 3.1.0 servido en `/api/openapi.json`, rutas `/api/v1/`. | `backend/inventory/openapi_v1.py:44-58` | **Confirmado**, pero la respuesta React observada es legado `/api/`. |
| HTML | Documento principal con `#root`. | `frontend/index.html:2-11` | **Confirmado**. |
| CSS | Hoja importada por React. | `frontend/src/main.tsx:3` y `frontend/src/styles.css` | **Confirmado**. |
| JavaScript | Código ejecutado por navegador y documento API live. | JS resultante de Vite; `backend/inventory/docs_live.js` | **Confirmado** en navegador. |
| TypeScript | Código fuente `.ts/.tsx` y dependencia fijada. | `frontend/src/App.tsx`, `frontend/src/api.ts`, `frontend/package.json:19` | **Confirmado**. |
| DOM | React monta `#root`; página API live usa `document.getElementById`, `createElement` y `replaceChildren`. | `frontend/src/main.tsx`; `backend/inventory/docs_live.js:3-41` | **Confirmado**. |
| Fetch API | `fetch('/api'+path, ...)` con `credentials:'same-origin'`. | `frontend/src/api.ts:46-54` | **Confirmado** por código y Network. |
| Cookies de sesión | Sesión Django HttpOnly y autenticación DRF; no se publica su valor. | `backend/config/settings.py:138-143,167-171`; `frontend/src/api.ts:46-49` | **Confirmado**. |
| JWT | No aparece emisión/validación JWT ni clase JWT en la configuración inspeccionada. | `backend/config/settings.py:138-143`; búsqueda en código auditado | **No identificado**; no confundir sesión con JWT. |
| CORS | La web usa proxy same-origin; no hubo preflight. | Fig. 2; `frontend/vite.config.ts:14`; configuración Django | **No confirmado como mecanismo usado** en este flujo. |
| TLS | Tráfico `http://` local; sin certificado ni handshake observado. | Fig. 2; ADR-0501 | **No confirmado** en T03. |
| HTTP Caching | Respuesta privada con `Cache-Control: private, no-store, no-cache, max-age=0` y `Vary: Cookie`. | Fig. 2; `backend/inventory/privacy.py:5-11` | **Confirmada política de no almacenamiento** para API privada, no caché de resultados. |
| WCAG/accesibilidad | `lang="es"`, labels, `aria-label`, `aria-invalid`, `role="status"`/`alert`, contenido de tabla. | `frontend/index.html:2`; `frontend/src/components/Inventory.tsx:32-78,95,136`; `frontend/src/components/Form.tsx:133-135` | **Mecanismos confirmados**; **conformidad WCAG no verificada** mediante auditoría específica. |
| Webhooks | No se identificó emisor/receptor o configuración en el alcance auditado. | búsqueda en `frontend/src`, `backend/inventory`, `backend/config` | **No identificado**. |
| WebSocket | No se identificó intercambio WebSocket de datos del inventario en el flujo React. | mismas rutas auditadas | **No identificado como integración funcional**. El posible canal de recarga de Vite es herramienta de desarrollo y no prueba WebSocket de la API. |
| SSE | No se identificó `EventSource` ni endpoint `text/event-stream`. | mismas rutas auditadas | **No identificado**. |
| GraphQL | No se identificó esquema ni endpoint GraphQL. | mismas rutas auditadas | **No identificado**. |
| gRPC | No se identificó servicio/protocolo gRPC. | mismas rutas auditadas | **No identificado**. |
| Polling | La página **de documentación API** refresca `/api/v1/assets/` cada 5 s si está visible. | `backend/inventory/docs_live.js:19-20,59`; `docs/semana-3/guia-api.md:7` | **Confirmado en esa página**, no en la búsqueda React auditada. |
| Long Polling | No se identificó petición retenida a la espera de eventos. | búsqueda en alcance auditado | **No identificado**. No confundir con polling de 5 s. |
| WebRTC | No se identificó `RTCPeerConnection` ni flujo multimedia. | búsqueda en alcance auditado | **No identificado**. |
| SOAP | No se identificó WSDL ni mensajes SOAP. | búsqueda en alcance auditado | **No identificado**. |

