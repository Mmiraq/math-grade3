import os
import shutil

core_path = os.path.join("shared", "core.js")
backup_path = os.path.join("shared", "core.js.bak")

if not os.path.exists(core_path):
    print(f"❌ لم يتم العثور على الملف: {core_path}")
    print("تأكد من تشغيل السكريبت داخل المجلد الرئيسي للمشروع (math-grade3).")
    exit(1)

# إنشاء نسخة احتياطية للأمان
shutil.copy2(core_path, backup_path)
print(f"✅ تم إنشاء نسخة احتياطية في: {backup_path}")

with open(core_path, "r", encoding="utf-8") as f:
    content = f.read()

target_func = "function initDynamicPWA"
start_idx = content.find(target_func)

if start_idx == -1:
    print("⚠️ لم يتم العثور على دالة initDynamicPWA داخل الملف.")
    exit(1)

# البحث عن قوس البداية { وقوس النهاية } المطابق للدالة بدقة
brace_start = content.find("{", start_idx)
if brace_start == -1:
    print("❌ تعذر تحديد بداية جسم الدالة.")
    exit(1)

brace_count = 0
end_idx = -1
for i in range(brace_start, len(content)):
    if content[i] == "{":
        brace_count += 1
    elif content[i] == "}":
        brace_count -= 1
        if brace_count == 0:
            end_idx = i + 1
            break

if end_idx == -1:
    print("❌ تعذر تحديد نهاية جسم الدالة.")
    exit(1)

new_function = """function initDynamicPWA() {
  // إذا كان ملف manifest الحقيقي مربوطاً مسبقاً، لا تفعل شيئاً
  if (!document.querySelector('link[rel="manifest"]')) {
    const isSubDir = /\\/(chapters|arcade)\\//.test(window.location.pathname);
    const basePath = isSubDir ? '../' : './';

    const manifestLink = document.createElement('link');
    manifestLink.rel = 'manifest';
    manifestLink.href = basePath + 'manifest.json';
    document.head.appendChild(manifestLink);
  }

  // تحميل ملف pwa-install.js إذا لم يكن محملاً
  if (!document.querySelector('script[src*="pwa-install.js"]')) {
    const isSubDir = /\\/(chapters|arcade)\\//.test(window.location.pathname);
    const basePath = isSubDir ? '../' : './';

    const pwaScript = document.createElement('script');
    pwaScript.src = basePath + 'shared/pwa-install.js';
    pwaScript.defer = true;
    document.head.appendChild(pwaScript);
  }
}"""

updated_content = content[:start_idx] + new_function + content[end_idx:]

with open(core_path, "w", encoding="utf-8") as f:
    f.write(updated_content)

print("🎉 تم تحديث دالة initDynamicPWA في shared/core.js بنجاح واحترافية!")
