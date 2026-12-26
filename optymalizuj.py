from PIL import Image, ImageOps
from pathlib import Path
from io import BytesIO
import shutil

projekt = Path(__file__).resolve().parent
folder = projekt / "images"
backup = projekt.parent / f"{projekt.name}-images-backup"

backup.mkdir(exist_ok=True)

for plik in folder.iterdir():

    if plik.suffix.lower() not in (".jpg", ".jpeg"):
        continue

    kopia = backup / plik.name

    if not kopia.exists():
        shutil.copy2(plik, kopia)

    stary_rozmiar = plik.stat().st_size

    with Image.open(plik) as obraz:

        obraz = ImageOps.exif_transpose(obraz).convert("RGB")
        obraz.thumbnail((1920, 1920), Image.Resampling.LANCZOS)

        bufor = BytesIO()

        obraz.save(
            bufor,
            format="JPEG",
            quality=83,
            optimize=True,
            progressive=True
        )

    dane = bufor.getvalue()

    if len(dane) < stary_rozmiar:
        plik.write_bytes(dane)

    nowy_rozmiar = plik.stat().st_size

    print(
        f"{plik.name}: "
        f"{stary_rozmiar / 1048576:.2f} MB -> "
        f"{nowy_rozmiar / 1048576:.2f} MB"
    )

print("Optymalizacja zakonczona!")