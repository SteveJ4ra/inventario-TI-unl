# AA 6 — Dossier de protocolos, estándares y mecanismos de integración web

**Universidad Nacional de Loja** — Facultad de la Energía, las Industrias y los Recursos Naturales no Renovables  
**Carrera:** Ingeniería en Computación · **Ciclo:** 5A · **Unidad:** 2  
**Asignatura:** Desarrollo Basado en Plataformas  
**Docente:** Edison Leonardo Coronel Romero  
**Proyecto:** Inventario de Tecnologías de Información (Inventario TI)  
**Grupo:** 5 (gr-inventario)  
**Integrantes:** Anderson Coello, Emilio Gálvez, Pedro Jiménez, Steven Jumbo, Yandri Piscocama y Alex Sigcho.  
**Fecha de preparación:** 3 de diciembre de 2026  
**Repositorio:** <https://github.com/SteveJ4ra/inventario-TI-unl>  
**Ruta de entrega prevista:** `docs/web-standards-dossier.md`

> **Estado: dossier integrado con evidencias técnicas de T03, listo para revisión grupal.** La observación corresponde a la revisión local auditada, no a la versión exacta de APE 6. Quedan pendientes los aportes individuales de AA 6, la aprobación humana y el versionado/entrega.

## 1. Introducción

El desarrollo de aplicaciones web exige que componentes heterogéneos intercambien información mediante reglas compartidas. La selección de protocolos, formatos, contratos y mecanismos de integración afecta la interoperabilidad, la seguridad, la experiencia del usuario y el costo de mantenimiento. En un sistema administrativo como el Inventario TI, la conveniencia de una tecnología depende de los requisitos que satisface, no de su novedad.

Este dossier estudia los fundamentos web, las interfaces de integración, la seguridad y las capacidades modernas pertinentes para el proyecto. Relaciona estos conceptos con la consulta de activos desarrollada en la APE 6 y plantea criterios para evaluar futuras incorporaciones sin modificar el alcance funcional existente.

### 1.1. Objetivo general

Analizar y clasificar los protocolos, estándares y mecanismos de integración web, comparando sus características y justificando su aplicabilidad al Inventario TI.

### 1.2. Objetivos específicos

- Sintetizar los conceptos investigados con respaldo de documentación técnica verificable.
- Diferenciar diez mecanismos de comunicación según su modelo, dirección, iniciador, ventajas y limitaciones.
- Interpretar una interacción frontend–backend de la feature 002 con evidencias reales del navegador.
- Documentar el stack y evaluar la pertinencia de las tecnologías para el proyecto.
- Argumentar decisiones técnicas y mantener trazabilidad de las fuentes y contribuciones.

### 1.3. Alcance

Se investigan las 22 entradas obligatorias de los bloques I y II, cuatro del bloque III (TLS, CORS, JWT y HTTP Cookies) y tres del bloque IV (Fetch API, HTTP Caching y WCAG): **29 entradas**. El Web Stack se describe en un apartado propio. No se requiere implementar tecnologías nuevas.

## 2. Metodología

Se adopta una revisión documental dirigida, descriptiva, comparativa y aplicada, complementada por observación técnica de una solicitud real. No se trata de una revisión sistemática ni de un estudio experimental de rendimiento. Se priorizan especificaciones originales de IETF, WHATWG, W3C, Ecma International y organismos responsables; se complementan con documentación oficial, la tesis original sobre REST y guías de seguridad.

La selección considera pertinencia, autoridad, identificación de versiones y trazabilidad. La investigación centralizada reutiliza los hallazgos para la matriz comparativa, la aplicabilidad y la reflexión. El principio de Pareto se utiliza cualitativamente para priorizar HTTP, API, REST, JSON, OpenAPI y cookies, sin omitir requisitos obligatorios ni atribuirles un porcentaje de impacto no medido.

El procedimiento se organiza en T00 (planificación), T01 (investigación), T02 (comparación), T03 (observación HTTP), T04 (aplicabilidad), T05 (stack y reflexión) y T06 (consolidación). Para las afirmaciones sobre el proyecto se distingue documentación histórica, inferencia técnica y observación actual. La T03 exige contrastar el contrato, el código y las capturas sanitizadas de Network. Las clasificaciones futuras se condicionan a necesidades comprobables.

## 3. Matriz de protocolos, estándares y tecnologías web

Se utiliza la clasificación funcional principal. Un protocolo o formato puede estar definido por un estándar; estas categorías no son excluyentes. Los casos de uso son escenarios pertinentes o hipotéticos y no demuestran por sí mismos implementación.

### 3.1. Bloque I. Fundamentos y estándares web

| Tecnología | Clasificación | Finalidad | Características principales | Fuente técnica | Caso de uso |
| --- | --- | --- | --- | --- | --- |
| HTTP / HTTPS | Protocolo de aplicación; HTTP sobre transporte seguro en HTTPS | Comunicación cliente–servidor | Métodos, códigos de estado, cabeceras y cuerpos; HTTPS protege el transporte. | [1], [2] | Consultar y registrar activos. |
| URI / URL | Identificadores de recursos | Identificar y localizar recursos | URI identifica; URL identifica mediante un mecanismo de localización o acceso. | [3] | Identificar endpoints y parámetros. |
| DNS | Sistema distribuido de nombres y protocolo | Resolver nombres de dominio | Registros jerárquicos, consultas y resolución; no se limita a direcciones IP. | [4] | Acceso mediante dominio institucional. |
| HTML | Lenguaje de marcado | Estructurar contenido | Elementos semánticos, formularios y documentos. | [5] | Tablas y formularios de activos. |
| CSS | Lenguaje de hojas de estilo | Presentar contenido | Cascada, selectores, distribución visual y diseño adaptable. | [6] | Interfaces adaptables. |
| JavaScript / ECMAScript | Lenguaje de programación / especificación del lenguaje | Ejecutar lógica e interacción | Eventos, funciones, promesas y objetos; ECMAScript define el núcleo del lenguaje. | [7] | Gestionar filtros y estados de interfaz. |
| DOM | Modelo de objetos y API estandarizada | Representar y manipular documentos | Árbol de nodos, interfaces y eventos. | [8] | Actualizar resultados visibles. |
| JSON | Formato de intercambio | Representar datos | Objetos, arreglos, cadenas, números, booleanos y nulos; independiente del lenguaje. | [9] | Respuestas de la API. |
| XML | Lenguaje de marcado / formato estructurado | Intercambiar información jerárquica | Elementos, atributos, extensibilidad y posibilidad de validación externa. | [10] | Integración con sistemas que lo requieran. |
| YAML | Lenguaje de serialización | Representar datos y configuraciones | Sintaxis legible, secuencias, mapeos e indentación significativa. | [11] | Configuraciones de servicios. |
| OpenAPI | Especificación de descripción de APIs HTTP | Documentar contratos | Operaciones, parámetros, esquemas, respuestas y seguridad; no garantiza cumplimiento por sí sola. | [12] | Coordinar el contrato de consulta de activos. |

### 3.2. Bloque II. Interfaces y mecanismos de integración

| Tecnología | Clasificación | Finalidad | Características principales | Fuente técnica | Caso de uso |
| --- | --- | --- | --- | --- | --- |
| API | Interfaz de programación | Integrar componentes | Define operaciones y contratos de interacción; no es necesariamente web. | [13] | Consumo de servicios del inventario. |
| REST | Estilo arquitectónico | Diseñar sistemas distribuidos | Cliente–servidor, solicitudes autosuficientes sin contexto de sesión almacenado en el servidor, caché, interfaz uniforme y capas; código bajo demanda opcional. | [14] | Gestionar recursos mediante HTTP. |
| SOAP | Protocolo de mensajería | Intercambiar mensajes estructurados | Mensajes XML con Envelope y Body; admite diferentes patrones de intercambio. | [15] | Integración con servicios que exijan SOAP. |
| GraphQL | Lenguaje de consulta y motor de ejecución | Solicitar datos según un esquema | Consultas, mutaciones y suscripciones; selección de campos. | [16] | Consultas de activos relacionados. |
| gRPC | Framework de RPC | Invocar procedimientos remotos | Habitualmente HTTP/2 y Protocol Buffers; RPC unario y streaming. | [17] | Comunicación entre servicios distribuidos. |
| Webhooks | Patrón de integración por eventos | Notificar a otros sistemas | Entrega usualmente HTTP a un receptor configurado; gestión de autenticidad y reintentos. | [18] | Notificar un evento de mantenimiento. |
| WebSocket | Protocolo de comunicación | Intercambiar mensajes bidireccionales | Canal persistente tras establecer la conexión. | [19] | Monitoreo interactivo. |
| SSE | Mecanismo de transmisión de eventos sobre HTTP | Enviar eventos al navegador | Flujo de texto `text/event-stream`, EventSource y reconexión. | [20] | Seguimiento de estados. |
| Polling | Patrón de consulta periódica | Detectar cambios | Solicitudes a intervalos definidos por el cliente. | [21] | Refrescar listados ocasionalmente. |
| Long Polling | Patrón de consulta con respuesta diferida | Esperar información nueva | El servidor mantiene la solicitud hasta un evento o vencimiento; el cliente vuelve a consultar. | [21] | Notificaciones diferidas. |
| WebRTC | Conjunto de especificaciones, protocolos y APIs | Comunicación multimedia y de datos | Negociación, conectividad entre pares y canales de medios o datos; puede usar relés. | [22] | Asistencia técnica audiovisual si se requiere. |

### 3.3. Bloque III. Seguridad e identidad digital

| Tecnología | Clasificación | Finalidad | Características principales | Fuente técnica | Caso de uso |
| --- | --- | --- | --- | --- | --- |
| TLS | Protocolo criptográfico | Proteger datos en tránsito | Confidencialidad, integridad y autenticación de extremos según configuración. | [2] | Proteger sesiones y datos mediante HTTPS. |
| CORS | Mecanismo de seguridad del navegador | Controlar acceso a respuestas de otros orígenes | Cabeceras HTTP y posibles solicitudes preflight; no sustituye permisos del servidor. | [23] | Acceso directo a una API en otro origen. |
| JWT | Formato de token | Representar declaraciones | Estructura JSON, firma/MAC o cifrado según modalidad; validación de algoritmo, emisor y expiración. | [24], [25] | Identidad delegada o tokens si se justifican. |
| HTTP Cookies | Mecanismo de gestión de estado HTTP | Mantener sesiones y preferencias | Cabeceras Set-Cookie y Cookie; ámbito y atributos de seguridad. | [26] | Sesión autenticada del gestor. |

### 3.4. Bloque IV. Capacidades modernas de las aplicaciones web

| Tecnología | Clasificación | Finalidad | Características principales | Fuente técnica | Caso de uso |
| --- | --- | --- | --- | --- | --- |
| Fetch API | API de plataforma web | Realizar solicitudes HTTP | Promesas, objetos Request/Response, manejo explícito de estados HTTP. | [23] | Consultar recursos desde el frontend. |
| HTTP Caching | Mecanismo estandarizado | Reutilizar respuestas HTTP | Directivas de caché, frescura, validadores y revalidación. | [27] | Optimizar recursos estáticos y respuestas apropiadas. |
| WCAG | Directrices de accesibilidad | Hacer accesible el contenido web | Principios perceptible, operable, comprensible y robusto; criterios de conformidad. | [28] | Formularios y tablas accesibles. |

### 3.5. Precisiones técnicas para interpretar HTTP y REST

Según RFC 9110 [1], GET recupera una representación; POST solicita procesamiento del contenido; PUT sustituye o crea el estado del recurso objetivo según la operación; DELETE solicita eliminar la asociación del recurso con su funcionalidad actual. Los códigos 2xx indican éxito, 3xx redirección, 4xx errores del cliente y 5xx errores del servidor; 1xx corresponde a respuestas informativas. Para la consulta estudiada son especialmente pertinentes 200 (éxito), 400 (solicitud incorrecta) y 403 (el servidor rechaza cumplir la solicitud). HTTPS protege el transporte, pero no reemplaza la validación de permisos ni las reglas de negocio [2].

REST, en sentido estricto, exige que cada petición contenga lo necesario para interpretarla sin depender de contexto de sesión previo almacenado por el servidor [14]. Una API orientada a recursos puede aplicar principios REST sin satisfacer todas sus restricciones. La presencia de una cookie por sí sola no permite determinar si el servidor almacena estado de sesión: debe verificarse el mecanismo real. Por ello, el término REST en el caso del Inventario TI se usa como descripción de su orientación a recursos, no como certificación de conformidad arquitectónica.

## 4. Matriz comparativa de mecanismos de comunicación e integración

Los mecanismos no son sustitutos universales. Pueden coexistir: por ejemplo, una API orientada a recursos puede ejecutar operaciones y un canal SSE comunicar determinados cambios. La complejidad es una valoración cualitativa, no una medición de rendimiento.

| Mecanismo | Modelo de comunicación | Dirección | Iniciador | Ventajas | Limitaciones | Caso de aplicación |
| --- | --- | --- | --- | --- | --- | --- |
| REST [14] | Solicitud–respuesta sobre HTTP | Cliente ↔ servidor | Cliente | Interoperabilidad, interfaz uniforme, desacoplamiento. | No notifica espontáneamente por sí mismo. | CRUD y consulta de activos. |
| SOAP [15] | Mensajes estructurados | Según patrón de intercambio | Emisor | Extensibilidad y contratos formales. | Verboso; mayor complejidad. | Sistemas externos que exijan SOAP. |
| GraphQL [16] | Consultas, mutaciones, suscripciones | Según operación y transporte | Cliente | Selección precisa de campos y esquema tipado. | Control de consultas, autorización y costos. | Consultas heterogéneas con relaciones. |
| gRPC [17] | RPC unario y streaming | Según modalidad de RPC | Cliente | Contratos tipados y serialización eficiente. | Integración directa con navegador más limitada. | Servicios distribuidos. |
| Webhooks [18] | Notificación por eventos | Emisor → receptor; confirmación HTTP | Emisor | Automatización sin consultas periódicas. | Autenticidad, duplicados, reintentos. | Notificaciones a sistemas institucionales. |
| WebSocket [19] | Mensajería persistente | Bidireccional | Cliente conecta; ambos envían | Interacción de baja latencia. | Conexiones, reconexiones y escalabilidad. | Monitoreo interactivo. |
| SSE [20] | Flujo continuo HTTP | Servidor → cliente (eventos) | Cliente abre; servidor emite | Sencillo para recibir eventos; reconexión. | Sin canal de mensajes cliente → servidor propio. | Seguimiento de mantenimiento. |
| Polling [21] | Consultas periódicas | Cliente ↔ servidor | Cliente | Sencillez y compatibilidad. | Tráfico redundante y retraso entre consultas. | Actualización ocasional. |
| Long Polling [21] | Respuesta diferida | Cliente ↔ servidor | Cliente | Reduce consultas vacías. | Solicitudes pendientes y vencimientos. | Notificaciones sin canal especializado. |
| WebRTC [22] | Comunicación entre pares | Bidireccional | Participante inicia negociación | Audio, video y datos interactivos. | Señalización, relés y conectividad. | Asistencia remota audiovisual. |

### 4.1. Criterios de selección y complejidad innecesaria

- REST es apropiado para operaciones sobre recursos; las consultas repetidas pueden ser ineficientes cuando se exige notificación continua. SOAP resulta pertinente si un sistema externo lo requiere; GraphQL si la variedad de consultas realmente dificulta el uso de endpoints existentes; gRPC si hay necesidades comprobadas de RPC o streaming entre servicios.
- Webhooks convienen para eventos entre sistemas con receptores definidos y tratamiento de fallos. SSE conviene para notificaciones del servidor al navegador. WebSocket se justifica si ambos extremos requieren mensajes continuos. Polling es suficiente cuando se toleran retrasos; Long Polling puede reducir consultas vacías, pero exige gestionar solicitudes pendientes.
- WebRTC se reserva para necesidades de comunicación multimedia o entre pares. Si no existen esas necesidades, introduce complejidad sin beneficio demostrado.

La elección depende de frecuencia de cambios, latencia requerida, seguridad, infraestructura y mantenibilidad. Ningún mecanismo garantiza por sí mismo tiempo real determinista.

## 5. Análisis de una interacción frontend–backend (T03)

### 5.1. Contexto, alcance y trazabilidad

La APE 6 [29] documentó la feature 002, consulta de activos por el gestor (FR-008 y FR-009, fila M01), usando `GET /api/v1/assets/` con una respuesta envolvente `success`, `message`, `data`, `errors`, `meta`. Su ajuste local se basó en `755029b`. La auditoría T03 [30], realizada el 3 de diciembre de 2026, reprodujo la **misma necesidad funcional**, pero en la rama `feature/semana-5-yandri`, commit `b57bbb1c2604b4650454258b99adcb11a99b5d29` (6 de noviembre). El objeto `755029b` y el documento original M01 no estaban disponibles en el clon; el informe APE 6 confirma la relación documental con M01, no la equivalencia exacta de revisiones. No se cambió de rama ni se hizo fetch.

Se ejecutaron React/Vite, Django y PostgreSQL local aislado con datos ficticios. La acción consistió en buscar `ficticio`, seleccionar categoría Portátil y pulsar Aplicar. El resultado fue un activo ficticio; otro activo de categoría monitor permitió comprobar la exclusión por filtro. La ruta que realmente consume la interfaz auditada es **`/api/assets/`**, no `/api/v1/assets/`. El adaptador v1 y su OpenAPI 3.1.0 existen, pero no se utilizaron en esta interacción. Esta discrepancia de contrato debe mantenerse visible y cotejarse con la versión de APE 6 antes de afirmar una reproducción exacta.

```mermaid
sequenceDiagram
    actor G as Gestor
    participant F as React / Fetch
    participant V as Vite :5173
    participant B as Django / DRF :8000
    participant P as PostgreSQL aislado
    G->>F: Aplicar búsqueda y categoría
    F->>V: GET /api/assets/ con filtros y sesión
    V->>B: Reenvío HTTP
    B->>B: Sesión, permisos y validación
    B->>P: Consulta filtrada
    P-->>B: Registro ficticio
    B-->>V: 200 OK, JSON paginado
    V-->>F: Respuesta HTTP
    F-->>G: Mostrar un activo
```

### 5.2. Nueve elementos requeridos

| Elemento | Valor observado o respaldado | Interpretación | Evidencia |
| --- | --- | --- | --- |
| URL | `http://127.0.0.1:5173/api/assets/?search=ficticio&category=portatil&page=1` | Recurso y filtros; el navegador accede al proxy Vite. | Figuras 1, 2 y 5 |
| Método | GET | Recupera la representación del listado sin cuerpo en esta ejecución. | Figura 2 |
| Código | 200 OK | Consulta exitosa; el resultado coincide con el filtro. | Figuras 1–3 |
| Cabeceras | Respuesta: `Content-Type: application/json`, `Cache-Control: private, no-store, no-cache, max-age=0`, `Vary: Cookie`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`. Solicitud: `Referer: http://127.0.0.1:5173/` (repetición CDP). | JSON y política de no almacenamiento; se excluyeron deliberadamente valores de cookies y tokens. | Figura 2 y JSON sanitizados |
| Solicitud y respuesta | Query `search=ficticio`, `category=portatil`, `page=1`; GET sin cuerpo. Respuesta `count=1`, `next=null`, `previous=null`, `results` con activo `TI-900001`. | Los filtros combinados devuelven un registro; el cuerpo es paginado directo, sin envoltura v1. | Figuras 3 y 5 |
| Formato | JSON (`application/json`) en respuesta; parámetros de URL en solicitud. | No se envió un cuerpo JSON en este GET. | Figuras 2, 3 y 5 |
| Tiempo | **276,91 ms** total de Network/Timing. Repetición independiente CDP: **201,61 ms**. | Duración observada por el navegador, no tiempo puro de procesamiento del servidor ni promedio. | Figura 4; `medicion_tiempos.json` |
| Origen | `http://127.0.0.1:5173/`; cliente `api.ts`; proxy a Django en `127.0.0.1:8000`. | Mismo origen para el navegador; no se observó intercambio CORS en esta consulta. | Figura 2, JSON CDP y `frontend/vite.config.ts:14` |
| Autenticación | Cookie de sesión Django; `SessionAuthentication`, `IsManager`, Fetch con `credentials: 'same-origin'`. | La sesión identifica al gestor; el permiso se verifica en backend. El GET no requiere cabecera CSRF; las escrituras autenticadas sí deben respetar la protección CSRF. | Auditoría de código [30] |

### 5.3. Evidencias del navegador

Las cinco capturas suministradas por Codex muestran la interfaz y la selección de Network de una misma consulta. Se revisaron visualmente y se conservaron sin modificar; no muestran valores de credenciales o cookies. Los JSON corresponden a otra solicitud equivalente capturada mediante Chrome DevTools Protocol (CDP), no al mismo identificador de solicitud.

![Figura 1. Interfaz de inventario y solicitud seleccionada en Network, con un activo encontrado.](aa6-evidencias/evidencias/figura_01_network.png)

**Figura 1.** Interfaz de inventario y solicitud seleccionada en Network, con un activo encontrado.

![Figura 2. Headers: URL, método GET, estado 200 y cabeceras de respuesta.](aa6-evidencias/evidencias/figura_02_headers.png)

**Figura 2.** Headers: URL, método GET, estado 200 y cabeceras de respuesta.

![Figura 3. Response: JSON paginado directo y registro ficticio.](aa6-evidencias/evidencias/figura_03_response.png)

**Figura 3.** Response: JSON paginado directo y registro ficticio.

![Figura 4. Timing: duración total de 276,91 ms.](aa6-evidencias/evidencias/figura_04_timing.png)

**Figura 4.** Timing: duración total de 276,91 ms.

![Figura 5. Payload: parámetros de búsqueda, categoría y página.](aa6-evidencias/evidencias/figura_05_parametros.png)

**Figura 5.** Payload: parámetros de búsqueda, categoría y página.

### 5.4. Interpretación, reproducibilidad y límites

La respuesta concuerda con el contrato histórico de `/api/` (`specs/002-registro-consulta-activos/contracts/api.md`), no con el esquema envolvente de `/api/v1/`. `frontend/src/api.ts:46-49` inicia Fetch con sesión, `backend/inventory/views.py:110-160` procesa el listado y `frontend/src/components/Inventory.tsx:80-144` presenta resultados. La auditoría confirma el uso del proxy, el código 200 y un resultado consistente; no prueba todos los filtros, estados de error ni la apertura de ficha en esta ejecución. La política `no-store` evita almacenar respuestas privadas; no constituye una aceleración mediante caché.

No se comprobó HTTPS/TLS, rendimiento bajo carga, conformidad WCAG ni ejecución de Compose (motor Docker inactivo). La suite completa de pruebas no se ejecutó en T03. Los datos son ficticios y la medición corresponde a un entorno local. El informe histórico [29] documenta otros casos y 86 pruebas aprobadas, que no se atribuyen a la nueva ejecución.

Archivos complementarios: [análisis HTTP](aa6-evidencias/ANALISIS_HTTP.md), [trazabilidad](aa6-evidencias/TRAZABILIDAD.md), [solicitud CDP](aa6-evidencias/datos/solicitud_http.json), [respuesta CDP](aa6-evidencias/datos/respuesta_http.json), [mediciones](aa6-evidencias/datos/medicion_tiempos.json) y [validación T03](aa6-evidencias/VALIDACION.md).

## 6. Matriz de aplicabilidad al Inventario TI

Categorías: Actual, Potencial, Futura y No aplica, según la guía. Se contrasta con [29] y la auditoría [30] de `b57bbb1`. «Actual» distingue uso observado, código y configuración cuando corresponde; «No aplica» significa que no se identificó necesidad en el alcance analizado, no que se haya demostrado ausencia universal. HTTP/HTTPS y HTTP Caching pueden tener usos actuales y propuestas futuras dentro de una fila. WCAG se clasifica como potencial por la necesidad de evaluar y mejorar accesibilidad, sin atribuir conformidad. Las propuestas futuras están condicionadas a requisitos verificables.

| Tecnología | Aplicabilidad | Feature o necesidad | Justificación | Riesgos o limitaciones |
| --- | --- | --- | --- | --- |
| HTTP / HTTPS | Actual (HTTP); Futura (HTTPS) | Consumo de API y despliegue seguro | HTTP local observado; ajustes de despliegue condicionales, sin TLS probado. | HTTP sin cifrado expone datos. |
| URI / URL | Actual | Endpoints y filtros | URL y parámetros observados en figuras 2 y 5. | Cambios incompatibles en rutas. |
| DNS | Futura | Dominio institucional | Facilita acceso al desplegar. | Configuración y disponibilidad DNS. |
| HTML | Actual | Formularios y tablas | `frontend/index.html` y componentes React auditados. | Semántica deficiente. |
| CSS | Actual | Presentación | `frontend/src/styles.css` importado en `main.tsx`. | Diseño inconsistente o poco adaptable. |
| JavaScript / ECMAScript | Actual | Lógica de interfaz | JavaScript ejecutado por Vite a partir de TypeScript; `docs_live.js`. | Errores y dependencias. |
| DOM | Actual | Renderizado | React monta `#root`; manipulación del DOM en `docs_live.js`. | Manipulaciones innecesarias. |
| JSON | Actual | Intercambio de activos | `application/json` y cuerpo paginado directo observados. | Desalineación de esquemas. |
| XML | No aplica | Integraciones externas | No hay requerimiento de intercambio XML identificado. | Verboso y más complejo. |
| YAML | Actual (configuración) | Configuración de servicios | `compose.yaml` existe; ejecución de Compose no comprobada. | Errores de configuración. |
| OpenAPI | Actual | Contrato de API v1 | OpenAPI 3.1.0 en `openapi_v1.py`; la consulta React observada usa contrato histórico. | Desincronización con código. |
| API | Actual | Consumo de servicios | GET real a `/api/assets/`. | Cambios de contrato. |
| REST | Actual (orientación a recursos) | Gestión de activos | GET de recurso y contrato histórico; no acredita todas las restricciones REST. | Mantener semántica y contratos. |
| SOAP | No aplica | Integraciones externas | Sin servicio externo que lo exija identificado. | Verboso y costoso de mantener. |
| GraphQL | No aplica | Consultas especializadas | No se ha demostrado insuficiencia de endpoints actuales. | Autorización y control de consultas. |
| gRPC | No aplica | RPC entre servicios | No hay necesidad comprobada de RPC especializada. | Infraestructura e integración adicional. |
| Webhooks | Futura | Eventos hacia otros sistemas | Si existe un receptor institucional, podría automatizar notificaciones. | Autenticidad, duplicados y reintentos. |
| WebSocket | Futura | Monitoreo interactivo | Solo si se requiere intercambio bidireccional continuo. | Gestión de conexiones. |
| SSE | Futura | Seguimiento de mantenimientos | Si se requiere actualización automática de estados. | Conexiones persistentes. |
| Polling | Actual (documentación API) | Refresco de página API | `backend/inventory/docs_live.js:19-20,59` consulta v1 cada 5 s cuando visible; no pertenece a la búsqueda React. | Tráfico redundante. |
| Long Polling | No aplica | Notificaciones diferidas | Sin requisito que justifique solicitudes pendientes. | Recursos y tiempos de espera. |
| WebRTC | No aplica | Asistencia audiovisual | No se identifica requisito de videollamada. | Señalización y conectividad. |
| TLS | Futura | Despliegue seguro | HTTP local sin TLS; ajustes de despliegue no constituyen una prueba de HTTPS. | Certificados y configuración. |
| CORS | Futura (condicionada) | Acceso entre orígenes | Proxy same-origin observado, sin preflight; configuración futura si cambian los orígenes. | Políticas permisivas o restrictivas. |
| JWT | No aplica | Autenticación por tokens | No identificado en el alcance auditado; sesión actual satisface el flujo. | Expiración, revocación y almacenamiento. |
| HTTP Cookies | Actual | Sesiones | Sesión Django y DRF confirmadas; valores no publicados. | Robo de sesión y CSRF. |
| Fetch API | Actual | Cliente HTTP | `frontend/src/api.ts:46-54` usa Fetch; corroborado con Network. | Errores y cancelación. |
| HTTP Caching | Actual (política); Futura (optimización) | Privacidad de respuestas y recursos estáticos | `Cache-Control: private, no-store, no-cache, max-age=0` observado; optimización adicional solo si se justifica. | Datos obsoletos o exposición de información privada. |
| WCAG | Potencial | Accesibilidad de formularios y tablas | Etiquetas, ARIA, roles y `lang` presentes; evaluación de conformidad aún necesaria. | Requiere comprobación técnica y humana. |

Se contabilizan **15 actuales, 1 potencial, 6 futuras y 7 no aplicables** (categoría principal por fila). Los hallazgos que cambian la matriz preliminar son Polling en la documentación API y política de caché privada; también se confirma YAML, Fetch y la estructura del frontend. Los mecanismos avanzados no identificados en el alcance auditado se mantienen como propuestas condicionadas o no aplicables según la necesidad. Fuente de contraste: [insumos de aplicabilidad](aa6-evidencias/INSUMOS_APLICABILIDAD.md).

## 7. Web Stack del proyecto

La revisión local auditada [30] permite documentar las tecnologías y sus versiones según la configuración y ejecución informadas. No se extrapola a `develop` ni a producción. La tabla diferencia ejecución de mera presencia en el código.

| Capa o responsabilidad | Tecnología y evidencia | Finalidad | Estado en T03 |
| --- | --- | --- | --- |
| Frontend | React 19.3.1 (`frontend/package.json:15-16`), componentes en `frontend/src/App.tsx` e `Inventory.tsx`. | Construcción de interfaces | Confirmado y ejecutado. |
| Lenguaje frontend | TypeScript 7.0.2 (`frontend/package.json:19`), archivos `.tsx` y `.ts`. | Lógica tipada | Confirmado. |
| Construcción/desarrollo | Vite 8.3.4 con plugin React (`frontend/package.json:10,20-21`); proxy `/api` (`frontend/vite.config.ts:14`). | Servidor local, compilación y proxy | Servidor Vite ejecutado; no se hizo build en T03. |
| HTML, CSS y DOM | `frontend/index.html:2,10-11`; `frontend/src/main.tsx` monta React en `#root` e importa `styles.css`; el DOM se observó en Chrome. | Estructura, estilos y renderizado | Confirmado. |
| Cliente HTTP | Fetch API nativa, `frontend/src/api.ts:30,46-54`; `URLSearchParams` en `App.tsx:255`. | Solicitudes HTTP | Confirmado por código y DevTools. |
| Backend | Python 3.13.12 local y Django 5.2.18 (`backend/requirements.txt:2`); `backend/config/urls.py` enruta la API. | Lógica y servicios | Confirmado y ejecutado con `runserver`, no Gunicorn. |
| Framework API | Django REST Framework 3.18.2 (`backend/requirements.txt:3`); `AssetsView(APIView)` en `backend/inventory/views.py:110`. | Exposición de API | Confirmado y ejecutado. |
| Persistencia | PostgreSQL 17.11 local aislado; ORM Django, `backend/config/settings.py:73-84`, `backend/inventory/models.py`. Compose fija PostgreSQL 17, pero Compose no se ejecutó en T03. | Almacenamiento y consultas | Confirmado y ejecutado localmente. |
| Comunicación | HTTP local con mismo origen visible a través de Vite, endpoint `/api/assets/`. | Integración frontend–backend | Observado; no se verificó versión HTTP ni HTTPS/TLS. |
| Formato | Parámetros de URL en GET y JSON `application/json` de respuesta. | Intercambio de datos | Observado. |
| Contrato | OpenAPI 3.1.0 para `/api/v1/` (`backend/inventory/openapi_v1.py:44-58`); contrato histórico `/api/` (`specs/002-registro-consulta-activos/contracts/api.md`). | Documentación de contratos | Ambos confirmados en código; la interacción React probó `/api/`. |
| Autenticación/autorización | Cookie de sesión Django, DRF `SessionAuthentication` y permiso `IsManager` (`backend/config/settings.py:138-143`; `backend/inventory/permissions.py:5-20`). CSRF para escrituras (`frontend/src/api.ts:24-43`). | Control de identidad, permisos y escrituras | Sesión de gestor ficticio ejecutada; no se conserva su valor. |
| Contenedores | `compose.yaml` define db, initialize, web y perfil test; ADR-0501 explica Gunicorn y PostgreSQL. | Entorno reproducible | Configuración confirmada; motor Docker no disponible, no probado en T03. |
| Pruebas | Django/DRF en `backend/inventory/tests/`; Vitest, Testing Library y jsdom en `frontend/package.json:12,22-25`. | Verificación de software | Identificadas; T03 comprobó el recorrido real y `manage.py check`, no corrió la suite completa. |
| Documentación | README de raíz/backend/frontend, `deploy/README.md`, specs 002, ADR-0501, OpenAPI servido en `/api/openapi.json`. | Trazabilidad técnica | Revisada; esquema HTTP respondió 200. |
| Control de versiones | Git, rama y commit identificados; `CONTRIBUTING.md` describe PR a `develop`. | Versionado y colaboración | Solo lectura; sin commit, push, PR o cambio de rama. |

### 7.1. Coherencia con plan y ADR

El `plan.md` de la feature 002 registra DRF 3.16.1 como antecedente, mientras que `backend/requirements.txt` fija 3.18.2 en la revisión auditada. ADR-0501 y `compose.yaml` documentan despliegue con PostgreSQL y Gunicorn; T03 utilizó `runserver` y PostgreSQL local porque Docker no estaba disponible. `deploy/README.md` menciona `deploy/smoke.py`, ausente en la revisión auditada. OpenAPI 3.1.0 describe el adaptador v1, no la respuesta histórica observada en React. Quarto no fue confirmado en el alcance de T03, por lo que su integración queda condicionada a revisión del equipo. Véase [auditoría del Web Stack](aa6-evidencias/AUDITORIA_WEB_STACK.md).

## 8. Reflexión técnica grupal (borrador para revisión de integrantes)

### 8.1. ¿Cómo contribuyen los estándares web a la interoperabilidad entre aplicaciones?

Los estándares ofrecen reglas comunes para que aplicaciones heterogéneas intercambien información. HTTP define la semántica de solicitudes y respuestas, JSON facilita representar datos de forma independiente del lenguaje y OpenAPI describe interfaces HTTP [1], [9], [12]. En Inventario TI, React/TypeScript puede consumir servicios de Django REST Framework sin compartir lenguaje de implementación. La consulta documentada en APE 6 [29] y la observación T03 [30] muestran interoperabilidad; la diferencia entre el contrato v1 y la ruta histórica demuestra la importancia de mantener los clientes y contratos alineados. La interoperabilidad depende también de respetar el contrato y validar cambios incompatibles.

### 8.2. ¿Qué diferencias existen entre una API REST, un Webhook y una conexión WebSocket?

Una API orientada a recursos mediante HTTP permite que un cliente solicite operaciones y reciba respuestas. Un Webhook notifica a otro sistema cuando sucede un evento; WebSocket mantiene un canal en el que ambos extremos pueden enviar mensajes [14], [18], [19]. REST resulta adecuado para consultar y gestionar activos; un Webhook podría informar a otro sistema de un mantenimiento aprobado; WebSocket sería pertinente si existiera una necesidad bidireccional continua. Estos mecanismos pueden coexistir y no deben incorporarse como sustitutos indiscriminados.

### 8.3. ¿En qué circunstancias sería preferible utilizar SSE en lugar de WebSocket?

SSE es preferible cuando el navegador requiere recibir eventos continuamente, pero no necesita enviar mensajes por el mismo canal. EventSource utiliza HTTP, recibe `text/event-stream` y contempla reconexión [20]. En Inventario TI podría servir para informar cambios de estado de mantenimiento, mientras las modificaciones seguirían utilizando la API HTTP. WebSocket aporta valor cuando ambos extremos requieren mensajería continua [19]. Si basta una actualización ocasional, una consulta manual o polling moderado puede ser suficiente.

### 8.4. ¿Qué diferencias existen entre autenticación, autorización y CORS?

La autenticación verifica la identidad del usuario; la autorización decide qué recursos y operaciones puede utilizar [31], [32]. CORS regula el acceso del navegador a respuestas de otro origen y puede implicar un preflight; no autentica usuarios ni reemplaza los permisos del backend [23]. El APE 6 documenta cookies de sesión [26], [29] y la T03 [30] confirma sesión Django y proxy Vite de mismo origen en el flujo observado. El backend debe comprobar permisos de manera independiente. Si se separan los orígenes en despliegue, se deberá revisar CORS y el tratamiento de credenciales y CSRF.

### 8.5. ¿Por qué no todas las aplicaciones necesitan utilizar mecanismos de comunicación en tiempo real?

Muchas aplicaciones administrativas funcionan correctamente con solicitud–respuesta. Registrar, consultar, filtrar o modificar activos no exige por sí mismo un canal persistente: basta recibir el resultado de la operación. La APE 6 documenta estados de carga, éxito, lista vacía y error mediante HTTP [29]. Los canales persistentes añaden administración de conexiones, reconexión, recursos y seguridad. Deben justificarse por urgencia, frecuencia de cambio y requisitos verificables, no por disponibilidad tecnológica.

### 8.6. ¿Qué tecnologías investigadas podrían aportar valor al proyecto en incrementos posteriores?

HTTPS/TLS protegería datos de sesión en tránsito en un despliegue seguro [2]; WCAG orientaría la evaluación de accesibilidad [28]; La política HTTP Caching `no-store` ya protege respuestas privadas en la revisión auditada [30]; una optimización de recursos estáticos podría reducir transferencias si se justifica [27]. DNS facilitaría un dominio institucional [4]. SSE y Webhooks podrían incorporar actualizaciones o integraciones si se definen requisitos de notificación [18], [20]. La prioridad propuesta es consolidar seguridad, accesibilidad y eficiencia antes de sumar infraestructura especializada. No se afirma que estas mejoras ya estén implementadas ni que tengan beneficios cuantificados.

### 8.7. ¿Qué consecuencias tendría incorporar una tecnología sin que exista una necesidad funcional o técnica que la justifique?

La sobreingeniería aumenta complejidad, deuda técnica, superficie de exposición, costos operativos y esfuerzo de pruebas. Migrar a GraphQL sin limitaciones identificadas de la API existente exigiría nuevos esquemas, controles de consulta y autorización; añadir WebSocket para información poco cambiante obligaría a administrar conexiones sin beneficio demostrado. Las decisiones deben derivarse de requisitos claros, evaluarse mediante criterios de aceptación y registrarse en ADR cuando corresponda. La mantenibilidad y la interoperabilidad son criterios centrales del proyecto.

## 9. Conclusiones

1. La investigación de 29 elementos y la comparación de diez mecanismos muestran que HTTP, JSON y las interfaces orientadas a recursos permiten integrar componentes heterogéneos sin compartir lenguajes de implementación.
2. La T03 obtuvo una consulta real de la feature 002 con `200 OK`, un activo ficticio y 276,91 ms de duración total. La ruta `/api/assets/` corresponde a una revisión distinta de la APE 6, que documentó `/api/v1/assets/`; no debe presentarse como una reproducción exacta de esta última.
3. La revisión confirma Fetch, sesiones Django, OpenAPI para v1 y políticas HTTP de no almacenamiento. Polling se identificó en la página de documentación API, no en la consulta React. La mera presencia de una tecnología no acredita su uso en todos los flujos ni su conformidad con estándares.
4. Se recomienda mantener la coherencia de los contratos, preparar HTTPS/TLS para el despliegue institucional, evaluar accesibilidad y añadir mecanismos de integración solo ante necesidades justificadas. No se requiere implementar nuevas tecnologías para esta actividad.
5. Las evidencias son suficientes para describir la interacción auditada, con límites explícitos sobre revisión histórica, Compose y alcance de pruebas. La aprobación grupal, las contribuciones individuales y el versionado de la entrega siguen pendientes.

## 10. Referencias bibliográficas

Referencias técnicas consolidadas en la investigación previa; la evidencia del proyecto se incorpora como fuente interna.

[1] R. Fielding, M. Nottingham y J. Reschke, Eds., “HTTP Semantics,” IETF, RFC 9110, jun. 2022, doi: 10.17487/RFC9110. [En línea]. Disponible: https://www.rfc-editor.org/rfc/rfc9110 [Consulta registrada en la investigación previa: 3 dic. 2026].

[2] E. Rescorla, “The Transport Layer Security (TLS) Protocol Version 1.3,” IETF, RFC 8446, ago. 2018, doi: 10.17487/RFC8446. [En línea]. Disponible: https://www.rfc-editor.org/rfc/rfc8446 [Consulta registrada en la investigación previa: 3 dic. 2026].

[3] T. Berners-Lee, R. Fielding y L. Masinter, “Uniform Resource Identifier (URI): Generic Syntax,” IETF, RFC 3986, ene. 2005, doi: 10.17487/RFC3986. [En línea]. Disponible: https://www.rfc-editor.org/rfc/rfc3986 [Consulta registrada en la investigación previa: 3 dic. 2026].

[4] P. Mockapetris, “Domain Names—Concepts and Facilities,” RFC 1034, nov. 1987, doi: 10.17487/RFC1034. [En línea]. Disponible: https://www.rfc-editor.org/rfc/rfc1034 [Consulta registrada en la investigación previa: 3 dic. 2026].

[5] WHATWG, “HTML Living Standard.” [En línea]. Disponible: https://html.spec.whatwg.org/ [Consulta registrada en la investigación previa: 3 dic. 2026].

[6] W3C, “CSS Snapshot 2026,” W3C Group Note, jun. 2026. [En línea]. Disponible: https://www.w3.org/TR/css-2026/ [Consulta registrada en la investigación previa: 3 dic. 2026].

[7] Ecma International, “ECMAScript 2026 Language Specification,” ECMA-262, 17.ª ed., jun. 2026. [En línea]. Disponible: https://262.ecma-international.org/17.0/ [Consulta registrada en la investigación previa: 3 dic. 2026].

[8] WHATWG, “DOM Living Standard.” [En línea]. Disponible: https://dom.spec.whatwg.org/ [Consulta registrada en la investigación previa: 3 dic. 2026].

[9] T. Bray, Ed., “The JavaScript Object Notation (JSON) Data Interchange Format,” IETF, RFC 8259, dic. 2017, doi: 10.17487/RFC8259. [En línea]. Disponible: https://www.rfc-editor.org/rfc/rfc8259 [Consulta registrada en la investigación previa: 3 dic. 2026].

[10] W3C, “Extensible Markup Language (XML) 1.0,” 5.ª ed., W3C Recommendation, nov. 2008. [En línea]. Disponible: https://www.w3.org/TR/REC-xml/ [Consulta registrada en la investigación previa: 3 dic. 2026].

[11] YAML Language Development Team, “YAML Ain’t Markup Language (YAML),” ver. 1.2.2, oct. 2021. [En línea]. Disponible: https://yaml.org/spec/1.2.2/ [Consulta registrada en la investigación previa: 3 dic. 2026].

[12] OpenAPI Initiative, “OpenAPI Specification,” ver. 3.1.1, oct. 2024. [En línea]. Disponible: https://spec.openapis.org/oas/v3.1.1.html [Consulta registrada en la investigación previa: 3 dic. 2026].

[13] MDN Web Docs, “API,” MDN Glossary. [En línea]. Disponible: https://developer.mozilla.org/en-US/docs/Glossary/API [Consulta registrada en la investigación previa: 3 dic. 2026].

[14] R. T. Fielding, “Architectural Styles and the Design of Network-based Software Architectures,” tesis doctoral, University of California, Irvine, CA, EE. UU., 2000, cap. 5. [En línea]. Disponible: https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm [Consulta registrada en la investigación previa: 3 dic. 2026].

[15] W3C, “SOAP Version 1.2 Part 1: Messaging Framework,” 2.ª ed., W3C Recommendation, abr. 2007. [En línea]. Disponible: https://www.w3.org/TR/soap12-part1/ [Consulta registrada en la investigación previa: 3 dic. 2026].

[16] GraphQL Specification Project, “GraphQL Specification,” ed. septiembre de 2026. [En línea]. Disponible: https://spec.graphql.org/September2026/ [Consulta registrada en la investigación previa: 3 dic. 2026].

[17] gRPC, “Core Concepts, Architecture and Lifecycle.” [En línea]. Disponible: https://grpc.io/docs/what-is-grpc/core-concepts/ [Consulta registrada en la investigación previa: 3 dic. 2026].

[18] GitHub, “About Webhooks,” GitHub Docs. [En línea]. Disponible: https://docs.github.com/en/webhooks/about-webhooks [Consulta registrada en la investigación previa: 3 dic. 2026].

[19] I. Fette y A. Melnikov, “The WebSocket Protocol,” IETF, RFC 6455, dic. 2011, doi: 10.17487/RFC6455. [En línea]. Disponible: https://www.rfc-editor.org/rfc/rfc6455 [Consulta registrada en la investigación previa: 3 dic. 2026].

[20] WHATWG, “Server-Sent Events,” HTML Living Standard. [En línea]. Disponible: https://html.spec.whatwg.org/multipage/server-sent-events.html [Consulta registrada en la investigación previa: 3 dic. 2026].

[21] S. Loreto, P. Saint-Andre, S. Salsano y G. Wilkins, “Known Issues and Best Practices for the Use of Long Polling and Streaming in Bidirectional HTTP,” IETF, RFC 6202, abr. 2011, doi: 10.17487/RFC6202. [En línea]. Disponible: https://www.rfc-editor.org/rfc/rfc6202 [Consulta registrada en la investigación previa: 3 dic. 2026].

[22] W3C, “WebRTC: Real-Time Communication in Browsers,” W3C Recommendation, mar. 2025. [En línea]. Disponible: https://www.w3.org/TR/webrtc/ [Consulta registrada en la investigación previa: 3 dic. 2026].

[23] WHATWG, “Fetch Living Standard.” [En línea]. Disponible: https://fetch.spec.whatwg.org/ [Consulta registrada en la investigación previa: 3 dic. 2026].

[24] M. Jones, J. Bradley y N. Sakimura, “JSON Web Token (JWT),” IETF, RFC 7519, may. 2015, doi: 10.17487/RFC7519. [En línea]. Disponible: https://www.rfc-editor.org/rfc/rfc7519 [Consulta registrada en la investigación previa: 3 dic. 2026].

[25] Y. Sheffer, D. Hardt y M. Jones, “JSON Web Token Best Current Practices,” IETF, RFC 8725, feb. 2020, doi: 10.17487/RFC8725. [En línea]. Disponible: https://www.rfc-editor.org/rfc/rfc8725 [Consulta registrada en la investigación previa: 3 dic. 2026].

[26] A. Barth, “HTTP State Management Mechanism,” IETF, RFC 6265, abr. 2011, doi: 10.17487/RFC6265. [En línea]. Disponible: https://www.rfc-editor.org/rfc/rfc6265 [Consulta registrada en la investigación previa: 3 dic. 2026].

[27] R. Fielding, M. Nottingham y J. Reschke, Eds., “HTTP Caching,” IETF, RFC 9111, jun. 2022, doi: 10.17487/RFC9111. [En línea]. Disponible: https://www.rfc-editor.org/rfc/rfc9111 [Consulta registrada en la investigación previa: 3 dic. 2026].

[28] W3C, “Web Content Accessibility Guidelines (WCAG) 2.2,” W3C Recommendation, dic. 2024. [En línea]. Disponible: https://www.w3.org/TR/WCAG22/ [Consulta registrada en la investigación previa: 3 dic. 2026].

[29] Grupo 5, “Reporte técnico de actividades práctico-experimentales Nro. 006: Consumo de una API desde la aplicación frontend,” Desarrollo Basado en Plataformas, Universidad Nacional de Loja, semana 6, 2026, pp. 1–9. Archivo interno: `APE6_Grupo5.pdf`.

[30] Grupo 5, “AA6 T03: auditoría técnica, análisis HTTP y evidencias de navegador,” artefactos generados con apoyo de Codex, 3 dic. 2026, rama `feature/semana-5-yandri`, commit `b57bbb1`. [Paquete de evidencias](aa6-evidencias/README.md).

[31] OWASP Foundation, “Authentication Cheat Sheet,” OWASP Cheat Sheet Series. [En línea]. Disponible: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html [Consulta registrada en la investigación previa: 3 dic. 2026].

[32] OWASP Foundation, “Authorization Cheat Sheet,” OWASP Cheat Sheet Series. [En línea]. Disponible: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html [Consulta registrada en la investigación previa: 3 dic. 2026].

## 11. Registro de contribuciones

El informe APE 6 identifica antecedentes de colaboración en el proyecto. Esos antecedentes **no acreditan aportes específicos a la AA 6**. El equipo deberá confirmar sus contribuciones reales, con enlaces a commits, PR o artefactos de esta actividad. No atribuir aportes por asignación prevista.

| Integrante | Antecedente registrado en APE 6 (no AA 6) | Contribución a AA 6 | Evidencia AA 6 |
|---|---|---|---|
| Anderson Coello | API v1 y documentación; commit `f84ab30` | Pendiente de registrar | Pendiente |
| Emilio Gálvez | Exportación OpenAPI v1 y guía API; commit `087d63b` | Pendiente de registrar | Pendiente |
| Pedro Jiménez | Consulta QR; commit `f815a34` | Pendiente de registrar | Pendiente |
| Steven Jumbo | Interfaz de inventario y cliente HTTP; commit `1cf9e74` | Pendiente de registrar | Pendiente |
| Yandri Piscocama | Despliegue local; PR #32 | Pendiente de registrar | Pendiente |
| Alex Sigcho | Interfaces de fichas y adquisición; commit `095b394` | Pendiente de registrar | Pendiente |

## 12. Declaración de uso de inteligencia artificial

Se utilizó ChatGPT para planificación, investigación documental, clasificación, matrices, reflexión, revisión y consolidación del dossier. Codex inspeccionó el repositorio local, preparó una base PostgreSQL aislada con datos ficticios, ejecutó Django y Vite, automatizó Chrome mediante CDP, obtuvo capturas de DevTools, registró resultados sanitizados y elaboró la auditoría técnica. ChatGPT contrastó los documentos, JSON y cinco capturas proporcionadas e integró los hallazgos, sin ejecutar de nuevo el proyecto. Codex informó que completó una dependencia ya fijada (`segno==1.6.6`) en el entorno virtual y que no modificó funcionalidades ni publicó cambios. La participación y aportes humanos específicos de la AA 6 deberán confirmarse y registrarse por el equipo. Véase [declaración T03](aa6-evidencias/DECLARACION_IA.md).

## 13. Control de cierre

- [x] Matrices de 29 tecnologías, diez mecanismos y aplicabilidad.
- [x] Integración de las cinco capturas de Network y nueve elementos HTTP.
- [x] Web Stack contrastado con la auditoría, plan y ADR reportados.
- [x] Siete preguntas y conclusiones actualizadas.
- [x] Declaración de IA actualizada y discrepancia de versiones documentada.
- [ ] Cotejar con M01 original y la revisión de APE 6; si se exige identidad exacta de versión, reproducir v1 en un entorno separado.
- [ ] Confirmar contribuciones individuales de AA 6 y aprobación grupal.
- [x] Incorporar dossier y evidencias en la rama local de integración; enlazar desde Quarto. Véase el [registro de integración T06](aa6-evidencias/INTEGRACION_T06.md).
- [ ] Entregar enlaces y registro de contribuciones en EVA.

La integración y su validación son locales. La publicación en GitHub y la entrega en EVA siguen pendientes de autorización.
