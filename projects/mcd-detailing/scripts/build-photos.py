"""Собирает все картинки сайта из бесплатных фото Pexels (лицензия Pexels: можно в коммерческих проектах, указывать автора не обязательно).

Запуск: python3 scripts/build-photos.py [папка-кэш]
Скрипт скачивает исходники с images.pexels.com (если их ещё нет в кэше), режет под нужные пропорции и кладёт в public/images.
Список исходников и где они использованы: PHOTOS.md. Чтобы заменить фото на своё, положи файл в public/images под тем же именем.
"""
import os, random, sys, urllib.request
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageChops

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "public", "images")
CACHE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, ".photo-cache")
os.makedirs(OUT, exist_ok=True); os.makedirs(CACHE, exist_ok=True)


def src(pid):
    p = os.path.join(CACHE, f"{pid}.jpg")
    if not os.path.exists(p):
        url = f"https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=2600"
        req = urllib.request.Request(url, headers={"User-Agent": "photo-build/1.0"})
        open(p, "wb").write(urllib.request.urlopen(req, timeout=60).read())
    return Image.open(p).convert("RGB")


def crop(im, w, h, fx=0.5, fy=0.5, zoom=1.0):
    """Вырезает кадр нужной пропорции вокруг точки (fx, fy), потом уменьшает до w×h."""
    W, H = im.size
    a = w / h
    cw, ch = (H * a, H) if W / H > a else (W, W / a)
    cw, ch = cw / zoom, ch / zoom
    x = min(max(fx * W - cw / 2, 0), W - cw)
    y = min(max(fy * H - ch / 2, 0), H - ch)
    return im.crop((int(x), int(y), int(x + cw), int(y + ch))).resize((w, h), Image.LANCZOS)


def hide_plate(im, box):
    """Закрашиваем номерной знак: размытая заплатка цвета бампера с мягким краем."""
    x0, y0, x1, y1 = [int(v) for v in box]
    pad = 14
    x0, y0, x1, y1 = x0 - pad, y0 - pad, x1 + pad, y1 + pad
    patch = im.crop((x0 - 60, y0 - 40, x1 + 60, y1 + 40)).filter(ImageFilter.GaussianBlur(26)).crop((60, 40, 60 + x1 - x0, 40 + y1 - y0))
    patch = ImageEnhance.Brightness(patch).enhance(0.82)
    mask = Image.new("L", patch.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((pad // 2, pad // 2, patch.size[0] - pad // 2, patch.size[1] - pad // 2), radius=10, fill=255)
    im.paste(patch, (x0, y0), mask.filter(ImageFilter.GaussianBlur(pad // 2)))
    return im


import numpy as np

CREAM = np.array([255, 224, 163], dtype=np.float32)


def grade(im, seed=1, beam=0.16, sat=0.74, dark=1.14):
    """Единый стиль сайта: графитовые тени, кремовые света, приглушённый цвет, виньетка
    и полосы кремового света (как в первых версиях сайта). beam=0 отключает полосы."""
    a = np.asarray(im.convert("RGB"), dtype=np.float32) / 255.0
    h, w = a.shape[:2]
    lum = (a * [0.299, 0.587, 0.114]).sum(axis=2, keepdims=True)
    a = lum + (a - lum) * sat                           # приглушаем цвет
    a = np.clip(a, 0, 1) ** dark                         # глубже тени
    a = np.clip((a - 0.5) * 1.1 + 0.5, 0, 1)             # чуть контрастнее
    lum = (a * [0.299, 0.587, 0.114]).sum(axis=2, keepdims=True)
    hi = np.clip((lum - 0.45) / 0.55, 0, 1) ** 1.6       # света тонируем кремовым
    a = a * (1 - 0.30 * hi) + (CREAM / 255.0) * lum * 0.30 * hi * 1.15
    sh = np.clip(1 - lum / 0.35, 0, 1)                   # тени тянем к тёплому графиту
    a = a * (1 - 0.35 * sh) + np.array([0.035, 0.034, 0.030]) * 0.35 * sh
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    r = np.sqrt(((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2)
    a *= (1 - 0.34 * np.clip(r - 0.45, 0, 1) ** 1.4)[..., None]   # виньетка
    if beam:
        rnd = random.Random(seed)
        x0 = rnd.uniform(0.25, 0.75) * w
        ang = rnd.uniform(-0.38, -0.2)                   # наклон полосы
        dist = (xx - x0) + (yy - h * 0.5) * ang
        soft = np.exp(-(dist / (w * 0.07)) ** 2)         # широкое мягкое свечение
        thin = np.exp(-(dist / (w * 0.0035)) ** 2)       # тонкая яркая линия
        streak = (soft * 0.55 + thin * 0.9) * np.clip(1 - np.abs(yy / h - 0.5) * 1.15, 0, 1)
        glow = streak[..., None] * (CREAM / 255.0)
        a = 1 - (1 - a) * (1 - glow * beam)              # наложение «экран»
    out = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
    return out


def save(im, name, q=80):
    path = os.path.join(OUT, name + ".jpg")
    im.save(path, quality=q, optimize=True, progressive=True)
    while os.path.getsize(path) > 480_000 and q > 55:
        q -= 5
        im.save(path, quality=q, optimize=True, progressive=True)
    print(name, im.size, os.path.getsize(path) // 1024, "КБ")


# --- Номерные знаки на двух кадрах BMW (координаты для файлов шириной 2600)
bmw_wide = hide_plate(src(26936251), (1575, 905, 1730, 1000))
bmw_tall = hide_plate(src(26936248), (750, 2290, 1000, 2430))

# --- Первый экран, компьютер: машина крупно справа, слева тёмное поле под заголовок
src_h = src(8664298)
sc = 1.0
bw, bh = 2531, 1688                       # фото чуть увеличено, чтобы машина была крупнее
big = src_h.resize((bw, bh), Image.LANCZOS)
canvas = Image.new("RGB", (2400, 1350), (9, 9, 8))
canvas.paste(big, (640, -200))
fade = Image.new("L", (2400, 1350), 255)
d = ImageDraw.Draw(fade)
for x in range(0, 1400):
    d.line([(x, 0), (x, 1350)], fill=int(255 * min(1, max(0, (x - 640) / 650))))
canvas = Image.composite(canvas, Image.new("RGB", canvas.size, (9, 9, 8)), fade)
canvas = grade(canvas, seed=3, beam=0.12, sat=0.8, dark=1.05)
save(canvas, "hero")
save(crop(canvas, 1200, 630, 0.62, 0.55), "og")

# --- Первый экран, телефон: машина в верхней половине
W, H = bmw_tall.size
save(grade(crop(bmw_tall.crop((430, 1000, 430 + 1631, 3900)), 1080, 1920), seed=4, beam=0.14), "hero-m")

# --- Карточки услуг 4:5. Это иллюстрации к услугам (бесплатные фото Pexels), а не работы студии.
# Когда владелец пришлёт настоящие фото работ, заменить файлы service-*.jpg
for name, pid, fx, fy, z in [
    ("service-polish", 5233259, 0.62, 0.5, 1.0),
    ("service-ceramic", 6872572, 0.5, 0.55, 1.0),
    ("service-interior", 5233285, 0.45, 0.5, 1.0),
    ("service-pdr", 6873177, 0.45, 0.5, 1.0),
    ("service-body", 6870314, 0.5, 0.45, 1.0),
    ("service-extra", 12959477, 0.5, 0.5, 1.0),
]:
    save(grade(crop(src(pid), 1000, 1250, fx, fy, z), seed=hash(name) % 997, beam=0.15), name)
