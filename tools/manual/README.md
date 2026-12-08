# tools/manual – Bedienungsanleitung neu erzeugen

Nur nötig, wenn sich die Oberfläche oder der Anleitungstext ändert. **Normale Entwicklung braucht das nicht.**

```bash
pip install playwright pillow && playwright install chromium
npm run start:pages                       # in einem zweiten Terminal (im Projektordner)
cd tools/manual
python3 build_manual.py                   # Screenshots neu + Daten + PDF
python3 build_manual.py --no-shots        # vorhandene Bilder in shots/ weiterverwenden
```

Ergebnis (wird ins Repository eingecheckt): `data/manual-src.js`, `data/manual-images.js`, `docs/user-guide/PseudoRithm-Bedienungsanleitung.pdf`.
Der Ordner `tools/manual/shots/` (Roh-Screenshots) ist in `.gitignore` und wird bei Bedarf neu erzeugt.
Vor einem neuen Lauf in `build_manual.py` die Versionsnummer (`VERSION`) anpassen.
