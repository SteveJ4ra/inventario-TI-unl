# Informe T03 — Ejecución y hallazgos

## Alcance y revisión

La auditoría corresponde a la feature **002, consulta de activos**, asociada a 002/FR-008 (listado/ficha) y 002/FR-009 (búsqueda y filtros). La referencia «M01 del ACD 6» proviene del encargo recibido; no se localizó esa matriz en los archivos auditados y queda pendiente de cotejo académico. Se inspeccionó la rama `feature/semana-5-yandri`, commit completo `b57bbb1c2604b4650454258b99adcb11a99b5d29`. La revisión histórica `755029b` indicada en el encargo **no está disponible como objeto Git local**; no se cambió de rama ni se hizo fetch.

## Reconocimiento y ejecución

| Aspecto | Resultado verificado |
|---|---|
| Sistema | Windows; PowerShell, Python 3.13.12, Node 24.18.0, Chrome 158, PostgreSQL 17.11 y Docker CLI disponibles. |
| Estado Git inicial | Rama y commit anteriores; `outputs/` y `work/` ya estaban sin seguimiento. Esos cambios se conservaron. |
| Instrucciones locales | No se encontró `AGENTS.md` en el repositorio. Se leyeron README de raíz, backend, frontend y despliegue, plan 002 y ADR-0501. |
| Docker | Docker Desktop instalado, motor Linux no disponible. Se usó la vía local documentada: PostgreSQL + `.venv` + Vite. No se afirmó una ejecución de Compose. |
| Dependencias | `frontend/node_modules` y `backend/.venv` existían. Faltaba `segno==1.6.6`, versión ya fijada en `backend/requirements.txt:9`; se instaló solo esa versión en `.venv`. |
| Aislamiento | PostgreSQL nuevo en `.runtime/pgdata`, puerto `127.0.0.1:55432`, base `aa6_t03`; migraciones existentes aplicadas. No se usó `backend/.env` como fuente de valores en los procesos de prueba: se fijaron variables de entorno para la base aislada. |
| Servicios | Django `runserver --noreload` en `127.0.0.1:8000` y Vite en `127.0.0.1:5173`; ambos devolvieron HTTP 200 en sus comprobaciones. |
| Datos | Gestor temporal y dos activos inventados (portátil y monitor), creados por `scripts/prepare_demo.py` solo tras verificar nombre/puerto de la base. |
| Navegador | Se abrió un perfil temporal de Chrome, se inició sesión con el gestor ficticio, se aplicaron búsqueda `ficticio` y categoría `portatil` y se seleccionó la solicitud en Network/Fetch-XHR. |

## Resultado principal

La interfaz React **no llama a `/api/v1/assets/`**: genera `GET /api/assets/?search=ficticio&category=portatil&page=1`. Así consta en `frontend/src/App.tsx:255-257`, `frontend/src/api.ts:46` y las Figuras 1, 2 y 5. El proxy de Vite mantiene el origen visible `127.0.0.1:5173` y dirige `/api` al Django local `127.0.0.1:8000` (`frontend/vite.config.ts:14`). La consulta real devolvió HTTP **200**, JSON con `count=1`, `next=null`, `previous=null` y un activo portátil ficticio. DevTools indicó **276,91 ms** de duración total para la solicitud de las Figuras 1–5; la repetición CDP tardó **201,61 ms**. Son observaciones individuales, no métricas de rendimiento ni tiempo de servidor.

**Diferencia contractual:** la respuesta del frontend usa el contrato histórico directo `{count,next,previous,results}`. Las claves `success`, `message`, `data`, `errors` y `meta` pertenecen al middleware del adaptador **v1** (`backend/inventory/api_v1.py:7-30`) y no aparecen en la respuesta capturada. La ruta v1 sí está definida en `backend/config/urls.py:27`, `backend/inventory/urls_v1.py:12` y OpenAPI (`backend/inventory/openapi_v1.py:44-58`); la misma vista de listado sustenta ambas rutas. No se presentará la respuesta de la ruta histórica como si fuera la envoltura v1.

## Limitaciones y asuntos a verificar

- Las figuras de Network son auténticas. Los JSON programáticos corresponden a otra ejecución de la misma búsqueda; comparten URL y resultado, pero **no el identificador de solicitud**. Los tiempos se conservan separados.
- La revisión `755029b` y la fila M01 del informe APE 6 deben cotejarse con los materiales académicos originales. Los documentos históricos `specs/002-registro-consulta-activos/plan.md` aún nombran DRF 3.16.1, mientras que la dependencia vigente fijada es 3.18.2.
- Docker Compose, TLS/HTTPS público, WCAG integral y comportamiento bajo carga no fueron probados en T03.
- El `README.md` de despliegue cita `deploy/smoke.py`, pero ese archivo no existe en el árbol auditado. No se ejecutó esa demostración ni se dedujo su resultado.
- No se completaron T04, T05 ni T06, ni se publicó código o evidencia.
- Al terminar se desactivó la cuenta temporal, se detuvieron Django, Vite y PostgreSQL, y se eliminaron el archivo de credenciales y el perfil temporal de Chrome. La base aislada con datos ficticios se conservó sin exponerla en el ZIP.

## Figuras

1. [Figura 1: inventario y Network](evidencias/figura_01_network.png).
2. [Figura 2: Headers](evidencias/figura_02_headers.png).
3. [Figura 3: Response](evidencias/figura_03_response.png).
4. [Figura 4: Timing](evidencias/figura_04_timing.png).
5. [Figura 5: parámetros](evidencias/figura_05_parametros.png).

