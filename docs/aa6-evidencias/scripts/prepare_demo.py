"""Prepara datos ficticios solo en la base aislada aa6_t03.

La contraseña efímera se guarda fuera de los entregables, en .runtime/session.json.
"""

import json
import os
import secrets
from datetime import date
from decimal import Decimal
from pathlib import Path

if os.environ.get("DB_NAME") != "aa6_t03" or os.environ.get("DB_PORT") != "55432":
    raise SystemExit("Se exige la base aislada aa6_t03 en el puerto 55432")

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
import django

django.setup()

from django.contrib.auth import get_user_model
from django.contrib.auth.models import Group
from inventory.models import Asset, AcquisitionDocument, AcquisitionLine, Faculty

root = Path(__file__).resolve().parents[1]
runtime = root / ".runtime"
runtime.mkdir(exist_ok=True)
session_path = runtime / "session.json"
if session_path.exists():
    raise SystemExit("La sesión de pruebas ya existe; no se reemplaza")

username = "gestor_aa6_t03"
password = secrets.token_urlsafe(24)
user = get_user_model().objects.create_user(username=username, password=password)
group, _ = Group.objects.get_or_create(name="Gestores")
user.groups.add(group)

faculty = Faculty.objects.create(name="Facultad ficticia AA6 T03")
document = AcquisitionDocument.objects.create(
    source="PURCHASE", reference="AA6-T03-FICTICIA",
    document_date=date(2026, 12, 3), supplier="Proveedor ficticio",
    invoice_total=Decimal("800.00"), created_by=user,
)
for code, name, category, model, serial, value in [
    ("TI-900001", "Portátil ficticio AA6", "portatil", "P1", "AA6-P1", "500.00"),
    ("TI-900002", "Monitor ficticio AA6", "monitor", "M1", "AA6-M1", "300.00"),
]:
    asset = Asset.objects.create(
        code=code, name=name, description="Equipo ficticio para auditoría HTTP AA6",
        category=category, brand="Ejemplo", model=model, serial_number=serial,
        location="Laboratorio ficticio", condition="operativo",
        faculty=faculty, created_by=user,
    )
    AcquisitionLine.objects.create(
        document=document, asset=asset, item_value=Decimal(value), acquired_on=date(2026, 12, 3),
    )

session_path.write_text(json.dumps({"username": username, "password": password}), encoding="utf-8")
print("Datos ficticios preparados: 1 gestor, 1 facultad, 1 documento y 2 activos.")
