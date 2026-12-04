# Análisis HTTP — Consulta de activos de la feature 002

**Observación principal:** Chrome DevTools, 3 de diciembre de 2026, entorno local aislado, gestor ficticio. URL de la interfaz: `http://127.0.0.1:5173/`. La solicitud visual de las Figuras 1–5 corresponde a una sola pulsación de **Aplicar**, con `search=ficticio`, `category=portatil` y `page=1`. La Figura 4 mide esa solicitud. Los JSON de `datos/` documentan una repetición CDP con los mismos filtros.

## Nueve elementos requeridos

| Elemento | Valor observado | Interpretación técnica | Evidencia |
|---|---|---|---|
| URL | `http://127.0.0.1:5173/api/assets/?search=ficticio&category=portatil&page=1` | Origen que ve el navegador; Vite reenvía `/api` a Django en `127.0.0.1:8000`. No se llamó a `/api/v1/assets/`. | Fig. 2 y 5; `datos/solicitud_http.json`; `frontend/vite.config.ts:14` |
| Método HTTP | `GET` | Lectura de listado con filtros en query string. | Fig. 2; `frontend/src/api.ts:46-47` |
| Código de estado | `200 OK` | Consulta completada. No prueba por sí solo que los datos sean correctos; la respuesta y UI se contrastaron. | Fig. 1–3; `datos/respuesta_http.json` |
| Cabeceras | Solicitud: `Referer: http://127.0.0.1:5173/` en la captura CDP sanitizada; sesión enviada por la configuración `credentials: same-origin` (valor de cookie omitido). Respuesta: `Content-Type: application/json`, `Cache-Control: private, no-store, no-cache, max-age=0`, `Vary: Cookie`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`. | JSON y respuesta privada no almacenable en caché. La cookie de sesión autentica; el GET no requiere cabecera CSRF. No se preservaron `Cookie` ni `Set-Cookie`. | Fig. 2; `datos/solicitud_http.json`, `datos/respuesta_http.json`; `frontend/src/api.ts:46-49`; `backend/inventory/privacy.py:5-11` |
| Solicitud y respuesta | Solicitud: query `search=ficticio&category=portatil&page=1`, **GET sin cuerpo**. Respuesta: `count=1`, `next=null`, `previous=null`, `results` con un activo ficticio `TI-900001` de categoría `portatil`. | Los criterios se combinan y la página 1 contiene el registro esperado. No se enviaron datos en un cuerpo JSON. | Fig. 3 y 5; `datos/solicitud_http.json`, `datos/respuesta_http.json`; `backend/inventory/views.py:110-160` |
| Formato de intercambio | JSON UTF-8 en la respuesta; parámetros URL codificados en la solicitud. | La ruta histórica devuelve `{count,next,previous,results}`. La envoltura `{success,message,data,errors,meta}` se aplica solo a `/api/v1/`. | Fig. 3; `backend/inventory/api_v1.py:7-30`; `backend/inventory/openapi_v1.py:44-58` |
| Tiempo de respuesta | **276,91 ms** de duración total en Network > Timing para la solicitud de las figuras. La repetición CDP dio **201,61 ms**. | Tiempo extremo a extremo visto por Chrome, con red local, proxy, espera y descarga; **no equivale al procesamiento exclusivo de Django**. `Waiting for server response` fue 271,04 ms en la figura principal. No hubo series ni promedio. | Fig. 4; `datos/medicion_tiempos.json` |
| Origen | Documento `http://127.0.0.1:5173/`; iniciador de DevTools `api.ts:46` (Fetch). | El evento de formulario en React lleva a `App.tsx`, que invoca `request<Page>`; `api.ts` ejecuta `fetch`. Es same-origin frente al proxy Vite. | Fig. 1; `frontend/src/components/Inventory.tsx:21-31`; `frontend/src/App.tsx:255-257,542-544`; `frontend/src/api.ts:46-49` |
| Autenticación | Sesión de un gestor ficticio activo, comprobada por UI; backend usa DRF `SessionAuthentication` y permiso `IsManager`. | La cookie de sesión HttpOnly permite el GET. El frontend obtiene CSRF para escrituras, no para esta lectura. Los valores de credenciales/cookies no se conservan. | Fig. 1; `backend/config/settings.py:138-143,167-171`; `backend/inventory/permissions.py:5-20`; `frontend/src/api.ts:24-49` |

## Secuencia técnica y niveles de evidencia

1. **Observado en la interfaz:** el gestor aplicó texto `ficticio` y categoría `Portátil`; la lista mostró un resultado `TI-900001` (Fig. 1). La fila M01 y el actor descritos en el encargo se toman como antecedente académico, a cotejar con el documento APE 6.
2. **Confirmado en código:** el formulario usa `FormData` y `onApply` (`frontend/src/components/Inventory.tsx:21-31`); `App.tsx:255-257` crea `URLSearchParams` y solicita `/assets/`; `frontend/src/api.ts:46-49` antepone `/api`, usa `fetch` y `credentials: same-origin`.
3. **Observado y confirmado:** Chrome registró `GET` y `200` (Fig. 2). El proxy de `frontend/vite.config.ts:14` recibe la URL de origen `5173` y envía a `8000`. **Inferencia fundada:** la dirección remota `127.0.0.1:5173` que ve Chrome es el proxy, no la conexión interna proxy–Django. No se midió esa segunda conexión de forma separada.
4. **Confirmado en código:** Django enruta `/api/assets/` a `AssetsView` (`backend/config/urls.py:28`, `backend/inventory/urls.py:56`), exige sesión y pertenencia a Gestores, valida los filtros con `QueryInput`, hace búsqueda parcial y filtro de categoría, cuenta y pagina de 50 (`backend/inventory/views.py:110-160`, `backend/inventory/serializers.py:278-286`). La persistencia usa el ORM de Django y PostgreSQL (`backend/config/settings.py:73-84`).
5. **Observado:** la respuesta JSON devolvió un registro, `next=null`, `previous=null`; React la interpreta como `Page` y muestra la fila (Fig. 1 y 3). `200 OK` significa que esta consulta se completó. La medición de 276,91 ms procede del navegador y solo describe esta ejecución.

## OpenAPI, CORS y transporte

El OpenAPI **3.1.0** servido por `/api/openapi.json` declara `GET /api/v1/assets/`, parámetros, esquema `AssetPage` y cookie `sessionid` (`backend/inventory/openapi_v1.py:44-58,95-100`). La ruta observada `/api/assets/` comparte `AssetsView`, pero devuelve el contrato legado sin envoltura; **no debe presentarse como una respuesta que cumple literalmente la envoltura de v1**. Se contrastó estructura y comportamiento, no se ejecutó un validador de esquema sobre la respuesta de esta captura.

La petición del navegador a Vite fue **same-origin**. Por ello no se observó un preflight CORS; el proxy evita una solicitud cross-origin desde la página. No se identificó middleware CORS en la configuración auditada. Todo el recorrido de T03 fue `http://` en loopback: **no hubo HTTPS ni handshake TLS observado**. La configuración `settings_deploy.py:23-26` contiene opciones para HTTPS, pero no aporta certificados ni demuestra despliegue público.

## Medición y validez

La Figura 4 indica `Queued` 0,75 ms, `Stalled` 1,48 ms, `DNS lookup` 13 μs, `Initial connection` 2,27 ms, `Request sent` 0,34 ms, `Waiting for server response` 271,04 ms, `Content download` 0,78 ms y **total 276,91 ms**. Chrome estaba sin limitación de red; los tres requests Fetch/XHR del formulario se enviaron en paralelo. La cifra no representa una garantía de rendimiento. El CDP registró una segunda aplicación del filtro con 201,61 ms; sus JSON se mantienen separados de las figuras y no se promedian.

