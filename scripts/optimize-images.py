"""Optimize images in the build workspace; never change dimensions or paths."""
from pathlib import Path
from PIL import Image
import io
targets = {
    "public/images/projects/marta-ana-chiconato.webp": 180_000,
    "public/cases/quinta-de-caraiva-mobile.jpg": 150_000,
    "public/cases/dario-eletricidade-mobile.jpg": 150_000,
    "public/cases/knj-tur-mobile.jpg": 140_000,
}
for name, budget in targets.items():
    path=Path(name)
    original=path.stat().st_size
    if original<=budget: continue
    with Image.open(path) as image:
        image.load()
        best=None
        for quality in (86,82,78,74,70):
            buf=io.BytesIO()
            if image.format=="JPEG":
                image.convert("RGB").save(buf,format="JPEG",quality=quality,optimize=True,progressive=True)
            else:
                image.save(buf,format="WEBP",quality=quality,method=6)
            data=buf.getvalue()
            if best is None or len(data)<len(best): best=data
            if len(data)<=budget: break
        if best and len(best)<original:
            path.write_bytes(best)
            print(f"{name}: {original} -> {len(best)} bytes; dimensions {image.size}")
        else: print(f"{name}: kept original")
