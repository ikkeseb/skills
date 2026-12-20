"""Exercise the deck builder in a disposable project."""
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

assets = Path(__file__).resolve().parents[1] / "assets"
with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    builder = shutil.copy(assets / "build.py", root)
    template = root / "template.html"
    shutil.copy(assets / "engine-template.html", template)
    subprocess.run([sys.executable, builder], check=True)
    deck = root / "deck.html"
    original = deck.read_bytes()
    for token in ("__IMG_HERO__", "__IMG_hero__", "__IMG_Hero-2__"):
        template.write_text(f'<img src="{token}">', encoding="utf-8")
        result = subprocess.run([sys.executable, builder], capture_output=True, text=True)
        if not result.returncode or token not in result.stderr or deck.read_bytes() != original:
            sys.exit(f"FAIL: unresolved {token} must stop the build and preserve the deck")
print("PASS: deck template and unresolved image tokens")
