# -*- coding: utf-8 -*-
"""
سكربت توليد أيقونات تطبيق الويب التقدمي (192x192 و512x512) بصيغة PNG
بهامش أمان متوافق مع خاصية maskable داخل مجلد icons/.
"""

from pathlib import Path
import struct
import zlib


def write_fallback_png(path: Path, size: int) -> None:
    """توليد ملف PNG قياسي باستخدام المكتبة القياسية فقط في حال عدم توفر Pillow."""
    bg = (13, 21, 28, 255)
    ring = (94, 200, 248, 255)
    inner = (255, 255, 255, 255)
    hand = (29, 114, 216, 255)

    cx = size / 2.0
    cy = size / 2.0
    r_outer = size * 0.34
    r_inner = size * 0.25

    rows = bytearray()
    for y in range(size):
        rows.append(0)
        for x in range(size):
            dx = x - cx
            dy = y - cy
            dist = (dx * dx + dy * dy) ** 0.5
            if dist <= r_inner:
                if (abs(dx) < size * 0.025 and dy <= 0 and dy >= -r_inner * 0.72) or (
                    abs(dy) < size * 0.025 and dx >= 0 and dx <= r_inner * 0.58
                ):
                    rows.extend(hand)
                else:
                    rows.extend(inner)
            elif dist <= r_outer:
                rows.extend(ring)
            else:
                rows.extend(bg)

    def chunk(tag: bytes, data: bytes) -> bytes:
        return struct.pack("!I", len(data)) + tag + data + struct.pack("!I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    ihdr = struct.pack("!IIBBBBB", size, size, 8, 6, 0, 0, 0)
    png_bytes = (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", ihdr)
        + chunk(b"IDAT", zlib.compress(bytes(rows), 9))
        + chunk(b"IEND", b"")
    )
    path.write_bytes(png_bytes)


def generate_icon(path: Path, size: int) -> None:
    """توليد أيقونة عالية الدقة عبر Pillow مع بديل تلقائي بالمكتبة القياسية."""
    try:
        from PIL import Image, ImageDraw

        img = Image.new("RGBA", (size, size), (13, 21, 28, 255))
        draw = ImageDraw.Draw(img)

# هامش أمان 20% حول الشعار لعدم قصه عند التفعيل كأيقونة maskable
        pad_outer = int(size * 0.16)
        pad_inner = int(size * 0.24)
        draw.ellipse([pad_outer, pad_outer, size - pad_outer, size - pad_outer], fill=(94, 200, 248, 255))
        draw.ellipse([pad_inner, pad_inner, size - pad_inner, size - pad_inner], fill=(255, 255, 255, 255))

        cx = size // 2
        cy = size // 2
        w_min = max(4, size // 26)
        w_hr = max(5, size // 20)
        draw.line([(cx, cy), (cx, int(size * 0.31))], fill=(242, 100, 87, 255), width=w_min)
        draw.line([(cx, cy), (int(size * 0.65), int(size * 0.43))], fill=(29, 114, 216, 255), width=w_hr)

        pr = max(5, size // 22)
        draw.ellipse([cx - pr, cy - pr, cx + pr, cy + pr], fill=(247, 201, 72, 255))

        img.save(path, format="PNG")
        print(f"تم توليد الأيقونة عبر Pillow بنجاح: {path}")
    except ImportError:
        write_fallback_png(path, size)
        print(f"تم توليد الأيقونة عبر المكتبة القياسية بنجاح: {path}")
    except Exception as exc:
        print(f"تعذر توليد الأيقونة {path}: {exc}")


def main() -> None:
    """توليد أيقونتي 192x192 و512x512 داخل مجلد icons."""
    icons_dir = Path(__file__).resolve().parent / "icons"
    icons_dir.mkdir(parents=True, exist_ok=True)
    generate_icon(icons_dir / "icon-192.png", 192)
    generate_icon(icons_dir / "icon-512.png", 512)
    print("اكتمل إنشاء أيقونات التطبيق داخل مجلد icons بنجاح.")


if __name__ == "__main__":
    main()
