"""Build a static directory that can sit below any Flask URL prefix."""
from pathlib import Path
import argparse
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]


def export(destination):
    destination = Path(destination).resolve()
    files = [ROOT / name for name in ("index.html", "design.html", "style.css")]
    files += list(ROOT.glob("*.js"))
    files += [ROOT / "assets" / name for name in (
        "model1.png", "model2.png", "model3.png", "poses.webp",
        "teaching.webp", "portrait.webp", "dawn.mp3")]
    for src in files:
        if not src.is_file():
            raise FileNotFoundError(src)
        if src.suffix == ".js":
            for module in re.findall(r"""(?:from|import\s*\()\s*['"](\./[^'"]+)['"]""", src.read_text(encoding="utf8")):
                if (src.parent / module.split("?")[0]).resolve() not in files:
                    raise FileNotFoundError(module)
    for src in files:
        dst = destination / src.relative_to(ROOT)
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, dst)
    print(f"Copied {len(files)} game files into {destination}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path, help="Dedicated directory, e.g. myapp/static/vedichero")
    export(parser.parse_args().directory)
