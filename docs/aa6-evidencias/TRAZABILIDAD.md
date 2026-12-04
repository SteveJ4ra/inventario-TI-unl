# Trazabilidad de la interacción auditada

| Necesidad / antecedente | Código y contrato | Evidencia T03 | Alcance |
|---|---|---|---|
| Feature 002, FR-008: listado y ficha | `specs/002-registro-consulta-activos/spec.md:180`; `backend/inventory/views.py:110-160`; `frontend/src/components/Inventory.tsx:80-144` | Fig. 1 y 3: listado de un activo ficticio | Se probó listado, no apertura de ficha en T03. |
| Feature 002, FR-009: búsqueda parcial y filtros combinados | `specs/002-registro-consulta-activos/spec.md:181`; `backend/inventory/serializers.py:278-286`; `backend/inventory/views.py:113-143` | Fig. 1, 3 y 5: `search=ficticio`, `category=portatil`, `count=1` | Combinación de dos criterios, no todos los filtros posibles. |
| Actor gestor y acceso | `backend/inventory/permissions.py:5-20`; `backend/config/settings.py:138-143`; `frontend/src/api.ts:46-49` | UI autenticada y respuesta 200 | Cuenta temporal ficticia, sin revelar sesión. |
| Solicitud frontend | `frontend/src/components/Inventory.tsx:21-31`; `frontend/src/App.tsx:255-257,542-544`; `frontend/src/api.ts:46-49` | Fig. 1, 2 y 5: GET histórico `/api/assets/` | Enlace visible de Vite, no URL interna del proxy. |
| Proxy y persistencia | `frontend/vite.config.ts:14`; `backend/config/urls.py:28`; `backend/inventory/views.py:110-160`; `backend/config/settings.py:73-84` | Fig. 2–3; respuesta de base aislada | No se midió la conexión proxy–backend aparte. |
| Adaptador v1 y OpenAPI | `backend/config/urls.py:27`; `backend/inventory/urls_v1.py:12`; `backend/inventory/api_v1.py:7-30`; `backend/inventory/openapi_v1.py:44-58` | Contraste con Fig. 3, que **no** muestra envoltura v1 | Confirmado en código, no usado por esta pantalla React. |
| Fila M01 del ACD 6 | Antecedente escrito en el encargo T03 | No se encontró archivo M01/ACD 6 en el árbol auditado | **Pendiente de cotejo** con la entrega APE 6 original. |
| Revisión histórica `755029b` | Dato del encargo | `git cat-file -t 755029b` indicó objeto no disponible | No se hizo fetch ni checkout. |

Los números de línea son de `b57bbb1` y pueden variar en revisiones posteriores. Las capturas auténticas y JSON sanitizados se indexan en `README.md`.

