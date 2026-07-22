#!/usr/bin/env python3
"""
generate_icons.py — Regenera el set de íconos Material Design de mt-reportes.

Por qué existe: assets/icons/*.png no son íconos de Material Symbols descargados
tal cual (no hubo acceso de red al CDN de Google al construir esta skill), sino
glifos simples estilo "outlined/filled" dibujados a mano en SVG, pensados para
verse bien pre-rasterizados a tamaño de insignia pequeña (~0.3-0.6in). Si en el
futuro hace falta un ícono nuevo que no está en ICONS, agrégalo acá siguiendo el
mismo estilo (trazo simple, un solo color, sin detalle fino que se pierda a
tamaño chico) en vez de escribir SVG suelto en otro lado — así todo el set queda
versionado y reproducible en un solo script.

Uso:
    python3 generate_icons.py --out /ruta/a/mt-reportes/assets/icons

Requiere ImageMagick (`convert`) con soporte de rasterizado SVG (delegate rsvg o
el intérprete MSVG interno) — ya viene preinstalado en el sandbox de esta skill.
Si `convert -background none icon.svg icon.png` falla en tu entorno, instala
librsvg2-bin (`apt-get install librsvg2-bin`) o usa Inkscape/cairosvg como
alternativa, ajustando la función `rasterize()` de más abajo.
"""

import argparse
import os
import subprocess
import tempfile

# Color placeholder {C} se reemplaza por el hex real de cada variante al generar.
ICONS = {
    "check": '<path d="M5 13l4 4L19 7" fill="none" stroke="{C}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    "close": '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="{C}" stroke-width="3" stroke-linecap="round"/>',
    "warning": (
        '<path d="M12 2 L23 21 L1 21 Z" fill="none" stroke="{C}" stroke-width="2" stroke-linejoin="round"/>'
        '<rect x="11" y="9" width="2" height="6" rx="1" fill="{C}"/>'
        '<circle cx="12" cy="17.5" r="1.2" fill="{C}"/>'
    ),
    "trending_up": (
        '<path d="M3 17l6-6 4 4 8-8" fill="none" stroke="{C}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
        '<path d="M15 7h6v6" fill="none" stroke="{C}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    ),
    "trending_down": (
        '<path d="M3 7l6 6 4-4 8 8" fill="none" stroke="{C}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
        '<path d="M15 17h6v-6" fill="none" stroke="{C}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    ),
    "print": '<path fill="{C}" d="M6 9V3h12v6h1a2 2 0 0 1 2 2v6h-4v3H7v-3H3v-6a2 2 0 0 1 2-2h1zm2-4v4h8V5H8zm0 12v3h8v-3H8zm10-4a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>',
    "inventory": '<path fill="{C}" d="M21 8l-9-5-9 5 9 5 9-5zM3 8.7v6.6l8 4.45v-6.6L3 8.7zm18 0l-8 4.45v6.6l8-4.45V8.7z"/>',
    "build": '<path fill="{C}" d="M22 6.4l-4.6 4.6-2.4-2.4L19.6 3.4a5.5 5.5 0 0 0-7.2 7.2L3 20l1 1 9.4-9.4a5.5 5.5 0 0 0 7.2-7.2z"/>',
    "location_on": '<path fill="{C}" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>',
    "business": '<path fill="{C}" d="M4 21V3h10v6h6v12H4zm2-2h6v-2H6v2zm0-4h6v-2H6v2zm0-4h6V9H6v2zm8 8h4v-2h-4v2zm0-4h4v-2h-4v2z"/>',
    "bar_chart": '<path fill="{C}" d="M4 20V10h4v10H4zm6 0V4h4v16h-4zm6 0v-7h4v7h-4z"/>',
    "groups": (
        '<path fill="{C}" d="M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-8 2c-2.7 0-6 1.3-6 4v2h8v-2c0-1.1.4-2 1.1-2.7A9 9 0 0 0 8 14zm8 0c-.6 0-1.3.1-2.1.3.7.8 1.1 1.7 1.1 2.7v2h8v-2c0-2.7-3.3-4-6-4z"/>'
    ),
}

# Colores de marca usados para pre-rasterizar cada ícono. Mantené estos hex en
# sync con brand.COLORS en scripts/mt_brand.js si esa paleta cambia alguna vez.
COLOR_VARIANTS = {
    "white": "FFFFFF",
    "primary": "0066F6",
    "muted": "6B7688",
}


def rasterize(svg_path: str, png_path: str, size: int = 200) -> None:
    subprocess.run(
        ["convert", "-background", "none", "-density", "400", svg_path,
         "-resize", f"{size}x{size}", png_path],
        check=True,
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", required=True, help="Carpeta destino (assets/icons)")
    parser.add_argument("--size", type=int, default=200, help="Tamaño del PNG en px (default 200)")
    args = parser.parse_args()

    os.makedirs(args.out, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        count = 0
        for name, body_tpl in ICONS.items():
            for color_name, hexval in COLOR_VARIANTS.items():
                body = body_tpl.replace("{C}", f"#{hexval}")
                svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">{body}</svg>'
                svg_path = os.path.join(tmp, f"{name}_{color_name}.svg")
                png_path = os.path.join(args.out, f"{name}_{color_name}.png")
                with open(svg_path, "w") as f:
                    f.write(svg)
                rasterize(svg_path, png_path, args.size)
                count += 1
        print(f"Generados {count} íconos ({len(ICONS)} glifos x {len(COLOR_VARIANTS)} colores) en {args.out}")


if __name__ == "__main__":
    main()
