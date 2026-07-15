#!/usr/bin/env python3
"""
Genera imágenes placeholder en SVG para Glow Spa.

Estas imágenes son temporales. Deben sustituirse por fotografías
reales (formato .jpg o .webp) antes de publicar el sitio.
Este script NO se ejecuta en producción ni en el build de Next.js;
solo se usa una vez durante el desarrollo inicial del proyecto.
"""
import os

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "images")
os.makedirs(OUT_DIR, exist_ok=True)

# Paleta de marca
BLUSH = "#f3d9d0"
BLUSH_DARK = "#dba58e"
CREAM = "#faf6ef"
SAND = "#f3ecdd"
GOLD = "#c9a24b"
INK = "#2a221d"

def svg_template(width, height, title, subtitle, tone="light"):
    bg_from = CREAM if tone == "light" else BLUSH
    bg_to = SAND if tone == "light" else BLUSH_DARK
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{title}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{bg_from}"/>
      <stop offset="100%" stop-color="{bg_to}"/>
    </linearGradient>
  </defs>
  <rect width="{width}" height="{height}" fill="url(#bg)"/>
  <rect x="24" y="24" width="{width-48}" height="{height-48}" fill="none" stroke="{GOLD}" stroke-width="1.5" stroke-opacity="0.55"/>
  <g transform="translate({width/2}, {height/2})" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif">
    <circle r="34" fill="none" stroke="{GOLD}" stroke-width="1.2" stroke-opacity="0.6"/>
    <text y="8" font-size="26" fill="{INK}" letter-spacing="1">G</text>
  </g>
  <text x="{width/2}" y="{height/2 + 74}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="28" fill="{INK}" letter-spacing="0.5">{title}</text>
  <text x="{width/2}" y="{height/2 + 104}" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="{INK}" fill-opacity="0.65" letter-spacing="0.5">{subtitle}</text>
</svg>'''

# (filename sin extension, título visible, ancho, alto, tono)
# Nota: hero-glow-spa, nosotros-equipo, nosotros-espacio y cta-glow-spa
# ya NO están aquí: esas cuatro ahora usan fotografías reales del spa
# (.jpg), colocadas manualmente en public/images/ (ver README).
IMAGES = [
    ("tratamiento-moldeo-corporal", "Moldeo corporal", 900, 700, "light"),
    ("tratamiento-facial", "Tratamientos faciales", 900, 700, "light"),
    ("tratamiento-gluteos", "Levantamiento de glúteos", 900, 700, "light"),
    ("tratamiento-depilacion-laser", "Depilación láser", 900, 700, "light"),
    ("tratamiento-masajes", "Masajes y bienestar", 900, 700, "light"),
    ("tratamiento-tecnologia", "Tecnología estética", 900, 700, "light"),
    ("facial-hidra", "Facial Hidra", 900, 700, "light"),
    ("limpieza-profunda", "Limpieza profunda", 900, 700, "light"),
    ("dermapen", "Dermapen", 900, 700, "light"),
    ("hifu", "HIFU facial y corporal", 900, 700, "light"),
    ("moldeo-abdominal", "Moldeo abdominal", 900, 700, "light"),
    ("drenaje-linfatico", "Drenaje linfático", 900, 700, "light"),
    ("presoterapia", "Presoterapia", 900, 700, "light"),
    ("maderoterapia", "Maderoterapia", 900, 700, "light"),
    ("depilacion-laser", "Depilación láser", 900, 700, "light"),
    ("masaje-relajante", "Masaje relajante", 900, 700, "light"),
    ("antes-facial-hidra", "Antes — Facial Hidra", 800, 900, "dark"),
    ("despues-facial-hidra", "Después — Facial Hidra", 800, 900, "light"),
    ("antes-hifu", "Antes — HIFU", 800, 900, "dark"),
    ("despues-hifu", "Después — HIFU", 800, 900, "light"),
    ("antes-moldeo-abdominal", "Antes — Moldeo abdominal", 800, 900, "dark"),
    ("despues-moldeo-abdominal", "Después — Moldeo abdominal", 800, 900, "light"),
    ("antes-depilacion-laser", "Antes — Depilación láser", 800, 900, "dark"),
    ("despues-depilacion-laser", "Después — Depilación láser", 800, 900, "light"),
    ("antes-drenaje-linfatico", "Antes — Drenaje linfático", 800, 900, "dark"),
    ("despues-drenaje-linfatico", "Después — Drenaje linfático", 800, 900, "light"),
    ("antes-masaje-relajante", "Antes — Masaje relajante", 800, 900, "dark"),
    ("despues-masaje-relajante", "Después — Masaje relajante", 800, 900, "light"),
]

for name, title, w, h, tone in IMAGES:
    content = svg_template(w, h, title, "Imagen temporal — reemplazar", tone=tone)
    path = os.path.join(OUT_DIR, f"{name}.svg")
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Creado: {path}")

print("\nListo. Todas las imágenes son placeholders y deben reemplazarse por fotografías reales.")
