"""Empaqueta únicamente entregables T03 permitidos y comprueba el ZIP."""

import json
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
archive = root.parent / "AA6_T03_Evidencias.zip"
files = [
    "README.md", "INFORME_T03.md", "ANALISIS_HTTP.md", "AUDITORIA_WEB_STACK.md",
    "INSUMOS_APLICABILIDAD.md", "TRAZABILIDAD.md", "VALIDACION.md",
    "RESUMEN_PARA_CHATGPT.md", "DECLARACION_IA.md",
    "evidencias/figura_01_network.png", "evidencias/figura_02_headers.png",
    "evidencias/figura_03_response.png", "evidencias/figura_04_timing.png",
    "evidencias/figura_05_parametros.png", "evidencias/interfaz_consulta_cdp.png",
    "datos/solicitud_http.json", "datos/respuesta_http.json",
    "datos/medicion_tiempos.json", "scripts/prepare_demo.py",
    "scripts/capture_http.mjs", "scripts/package_evidence.py",
]
for name in files:
    p = root / name
    if not p.is_file() or p.is_symlink():
        raise SystemExit(f"Falta o es enlace simbólico: {name}")
    if p.suffix == ".json":
        json.loads(p.read_text(encoding="utf-8"))
    if p.suffix == ".png" and p.read_bytes()[:8] != b"\x89PNG\r\n\x1a\n":
        raise SystemExit(f"PNG inválido: {name}")

session_path = root / ".runtime" / "session.json"
if session_path.exists():
    secret = json.loads(session_path.read_text(encoding="utf-8"))["password"].encode()
    for name in files:
        if secret in (root / name).read_bytes():
            raise SystemExit(f"Credencial presente en entregable: {name}")

with ZipFile(archive, "w", compression=ZIP_DEFLATED, compresslevel=9) as z:
    for name in files:
        z.write(root / name, arcname="AA6_T03/" + name)

with ZipFile(archive) as z:
    actual = z.namelist()
    expected = ["AA6_T03/" + x for x in files]
    if actual != expected or z.testzip() is not None:
        raise SystemExit("ZIP no coincide con la lista explícita o falló CRC")
    if any(".runtime" in x or ".env" in x or "pgdata" in x for x in actual):
        raise SystemExit("ZIP contiene archivo excluido")

print(f"ZIP verificado: {archive.resolve()} ({len(files)} archivos)")
