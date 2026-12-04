# Auditoría del Web Stack vigente

**Base de contraste:** rama `feature/semana-5-yandri`, commit `b57bbb1`; configuración y ejecución local del 3 de diciembre de 2026. «Confirmado en código» no equivale necesariamente a «probado en T03».

| Capa | Tecnología y evidencia | Estado en T03 |
|---|---|---|
| Frontend | React 19.3.1 (`frontend/package.json:15-16`), componentes en `frontend/src/App.tsx` e `Inventory.tsx`. | Confirmado y ejecutado. |
| Lenguaje frontend | TypeScript 7.0.2 (`frontend/package.json:19`), archivos `.tsx` y `.ts`. | Confirmado. |
| Construcción/desarrollo | Vite 8.3.4 con plugin React (`frontend/package.json:10,20-21`); proxy `/api` (`frontend/vite.config.ts:14`). | Servidor Vite ejecutado; no se hizo build en T03. |
| HTML, CSS y DOM | `frontend/index.html:2,10-11`; `frontend/src/main.tsx` monta React en `#root` e importa `styles.css`; el DOM se observó en Chrome. | Confirmado. |
| Cliente HTTP | Fetch API nativa, `frontend/src/api.ts:30,46-54`; `URLSearchParams` en `App.tsx:255`. | Confirmado por código y DevTools. |
| Backend | Python 3.13.12 local y Django 5.2.18 (`backend/requirements.txt:2`); `backend/config/urls.py` enruta la API. | Confirmado y ejecutado con `runserver`, no Gunicorn. |
| Framework API | Django REST Framework 3.18.2 (`backend/requirements.txt:3`); `AssetsView(APIView)` en `backend/inventory/views.py:110`. | Confirmado y ejecutado. |
| Persistencia | PostgreSQL 17.11 local aislado; ORM Django, `backend/config/settings.py:73-84`, `backend/inventory/models.py`. Compose fija PostgreSQL 17, pero Compose no se ejecutó en T03. | Confirmado y ejecutado localmente. |
| Comunicación | HTTP local con mismo origen visible a través de Vite, endpoint `/api/assets/`. | Observado; no se verificó versión HTTP ni HTTPS/TLS. |
| Formato | Parámetros de URL en GET y JSON `application/json` de respuesta. | Observado. |
| Contrato | OpenAPI 3.1.0 para `/api/v1/` (`backend/inventory/openapi_v1.py:44-58`); contrato histórico `/api/` (`specs/002-registro-consulta-activos/contracts/api.md`). | Ambos confirmados en código; la interacción React probó `/api/`. |
| Autenticación/autorización | Cookie de sesión Django, DRF `SessionAuthentication` y permiso `IsManager` (`backend/config/settings.py:138-143`; `backend/inventory/permissions.py:5-20`). CSRF para escrituras (`frontend/src/api.ts:24-43`). | Sesión de gestor ficticio ejecutada; no se conserva su valor. |
| Contenedores | `compose.yaml` define db, initialize, web y perfil test; ADR-0501 explica Gunicorn y PostgreSQL. | Configuración confirmada; motor Docker no disponible, no probado en T03. |
| Pruebas | Django/DRF en `backend/inventory/tests/`; Vitest, Testing Library y jsdom en `frontend/package.json:12,22-25`. | Identificadas; T03 comprobó el recorrido real y `manage.py check`, no corrió la suite completa. |
| Documentación | README de raíz/backend/frontend, `deploy/README.md`, specs 002, ADR-0501, OpenAPI servido en `/api/openapi.json`. | Revisada; esquema HTTP respondió 200. |
| Control de versiones | Git, rama y commit identificados; `CONTRIBUTING.md` describe PR a `develop`. | Solo lectura; sin commit, push, PR o cambio de rama. |

## Diferencias entre documentos y estado actual

| Referencia | Diferencia o cautela |
|---|---|
| Encargo APE 6 | Esperaba `GET /api/v1/assets/` y envoltura `success/message/data/errors/meta`; React vigente usa `GET /api/assets/` y cuerpo directo paginado. La página de API en `backend/inventory/docs_live.js:19-20` sí consulta v1, pero **no es el frontend React** estudiado. |
| `specs/002-registro-consulta-activos/plan.md` | Registra DRF 3.16.1 como referencia histórica; `backend/requirements.txt:3` fija 3.18.2. La versión instalada corresponde al archivo vigente. |
| ADR-0501 y `compose.yaml` | El diseño de despliegue existe; T03 se ejecutó por la vía local documentada porque Docker Desktop no ofrecía un motor activo. No se transfieren a esta ejecución los resultados históricos de Compose. |
| `deploy/README.md` | Describe `deploy/smoke.py`, ausente en la revisión auditada. Esta T03 no lo ejecutó. |
| Revisión `755029b` | No existe como objeto en el clon local; no se pudo reconstruir la base histórica sin obtener más datos. |

