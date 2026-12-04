# Validación de la T03

**Convención:** PASS = verificado en el alcance; PARTIAL = evidencia suficiente para una parte, con límite declarado; FAIL = no se logró el criterio. Esta validación no sustituye revisión académica del equipo.

| Criterio de aceptación | Estado | Justificación verificable |
|---|---|---|
| Interacción de la feature solicitada | **PASS** | Búsqueda y filtro de activos; 002/FR-008–FR-009 y código `AssetsView`/React. La fila M01 queda para cotejo externo. |
| Solicitud de ejecución real | **PASS** | Chrome DevTools mostró `GET /api/assets/?search=ficticio&category=portatil&page=1`, 200 y resultado ficticio. |
| Nueve elementos HTTP | **PASS** | Tabla completa en `ANALISIS_HTTP.md`; tiempo y cabeceras sensibles tratados con límites explícitos. |
| Figuras correspondientes a la ejecución | **PASS** | Las Fig. 1–5 muestran la misma selección de Network y filtros. Los JSON CDP se etiquetan como repetición independiente. |
| Autenticidad de Network | **PASS** | Capturas directas de ventana Chrome DevTools real; sin recreación HTML, imágenes sintéticas ni datos inventados. |
| Secretos y datos sensibles ausentes de entregables | **PASS** | Inspección visual de figuras; JSON con cabeceras permitidas; archivos de sesión, perfil y base excluidos explícitamente del ZIP. Revisión automatizada del paquete antes de entrega. |
| Afirmaciones respaldadas | **PASS** | Fuente de código, líneas, configuración, figuras y JSON citados; inferencias y antecedentes se distinguen. |
| Commit y rama identificados | **PASS** | Rama `feature/semana-5-yandri`, commit `b57bbb1c2604b4650454258b99adcb11a99b5d29`; histórico `755029b` no disponible localmente. |
| Web Stack coherente con archivos | **PASS** | Versiones actuales de requirements/package/Compose y ejecución local separadas en `AUDITORIA_WEB_STACK.md`. |
| Limitaciones documentadas | **PASS** | Docker inactivo, ruta React distinta de v1, tiempos de dos ejecuciones, M01 y commit históricos pendientes, ausencia de `deploy/smoke.py`. |
| Cambios preexistentes preservados | **PASS** | `outputs/` y `work/` ya estaban sin seguimiento al inicio y no se modificaron para T03. No se hizo checkout ni reset. |
| Sin modificación funcional innecesaria | **PASS** | Solo se crearon documentos/scripts de `AA6_T03`, entorno temporal aislado y se completó una dependencia exacta ya fijada en `.venv`. |
| Sin publicación | **PASS** | No se efectuó push, commit, PR ni subida de evidencias. |
| Reproducción con Docker Compose | **PARTIAL** | Compose está configurado y documentado, pero el motor Docker no respondió. La ejecución real se logró con PostgreSQL 17 local, Django y Vite. |
| Cotejo con APE 6 original | **PARTIAL** | El encargo aporta M01 y revisión `755029b`; esos originales no están disponibles en el clon auditado. |
| Todas las capturas con cabeceras de solicitud visibles | **PARTIAL** | La Fig. 2 muestra URL/método/estado y cabeceras de respuesta. La zona de cookie se dejó fuera deliberadamente; solo se conservó una lista permitida de cabeceras en JSON. |

## Comprobaciones finales

- Figuras PNG abiertas y examinadas; no muestran valores de `Cookie`, `Set-Cookie`, `X-CSRFToken`, contraseña ni dirección personal.
- `datos/solicitud_http.json`, `datos/respuesta_http.json` y `datos/medicion_tiempos.json` son JSON válido y tienen procedencia indicada.
- El ZIP se crea con lista explícita y se abre para comparar entradas; no se incorpora `.runtime/`.
- La revisión humana debe confirmar la correspondencia académica M01/APE 6 y aprobar cualquier uso en la entrega final.

