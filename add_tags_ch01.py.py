import os

ch01_path = os.path.join("chapters", "ch01-numbers.html")

with open(ch01_path, "r", encoding="utf-8") as f:
    html = f.read()

pwa_tags = """  <link rel="manifest" href="../manifest.json">
  <link rel="icon" type="image/png" sizes="192x192" href="../icons/icon-192.png">
  <link rel="apple-touch-icon" href="../icons/icon-192.png">
  <script src="../shared/pwa-install.js" defer></script>
</head>"""

if 'rel="manifest"' not in html and "</head>" in html:
    html = html.replace("</head>", pwa_tags, 1)
    with open(ch01_path, "w", encoding="utf-8") as f:
        f.write(html)
    print("✅ تم إضافة وسوم PWA الأربعة إلى الفصل الأول بنجاح!")
else:
    print("ℹ️ الوسوم موجودة مسبقاً في الملف.")
