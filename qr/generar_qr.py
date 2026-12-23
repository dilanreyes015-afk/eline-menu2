"""Genera el código QR del menú ELINE y una tarjeta lista para imprimir.

Uso:
    pip install qrcode pillow
    python generar_qr.py https://tu-dominio.com/menu

Crea en esta carpeta:
    qr-eline.png      → solo el código QR (negro sobre blanco, alta resolución)
    tarjeta-qr.png    → tarjeta de mesa 10 x 15 cm a 300 dpi, en amarillo ELINE
"""
import sys
from pathlib import Path
import qrcode
from qrcode.constants import ERROR_CORRECT_H
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
YELLOW, INK, WHITE = (237, 204, 0), (35, 31, 32), (255, 255, 255)


def font(name, size):
    return ImageFont.truetype(str(HERE / "fonts" / name), size)


def make_qr(url, box=20):
    qr = qrcode.QRCode(error_correction=ERROR_CORRECT_H, box_size=box, border=2)
    qr.add_data(url)
    qr.make(fit=True)
    return qr.make_image(fill_color=INK, back_color=WHITE).convert("RGB")


def centered(d, y, text, f, fill=INK, W=1200):
    w = d.textlength(text, font=f)
    d.text(((W - w) / 2, y), text, font=f, fill=fill)


def card(url):
    W, H = 1200, 1800  # 10 x 15 cm @ 300 dpi aprox.
    img = Image.new("RGB", (W, H), YELLOW)
    d = ImageDraw.Draw(img)

    # Logo ELINE en cuadros negros
    size, gap = 150, 14
    x0 = (W - (5 * size + 4 * gap)) // 2
    fl = font("ArchivoBlack-Regular.ttf", 108)
    for i, ch in enumerate("ELINE"):
        x = x0 + i * (size + gap)
        d.rectangle([x, 120, x + size, 120 + size], fill=INK)
        tw = d.textlength(ch, font=fl)
        d.text((x + (size - tw) / 2, 120 + 10), ch, font=fl, fill=YELLOW)

    centered(d, 340, "MENÚ · MENU", font("Anton-Regular.ttf", 120))

    q = make_qr(url).resize((760, 760), Image.NEAREST)
    pad = 36
    d.rounded_rectangle([(W - 760) // 2 - pad, 540 - pad, (W + 760) // 2 + pad, 540 + 760 + pad], 36, fill=WHITE)
    img.paste(q, ((W - 760) // 2, 540))

    body = font("OpenSans.ttf", 50)
    centered(d, 1400, "Escanea para ver el menú", body)
    centered(d, 1470, "Scan to see the menu", body)
    centered(d, 1590, "ESPAÑOL  ·  ENGLISH", font("Anton-Regular.ttf", 64))
    return img


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit("Uso: python generar_qr.py https://tu-dominio.com/menu")
    url = sys.argv[1]
    make_qr(url).save(HERE / "qr-eline.png")
    card(url).save(HERE / "tarjeta-qr.png", dpi=(300, 300))
    print("Listo:", HERE / "qr-eline.png", "y", HERE / "tarjeta-qr.png", "→", url)
