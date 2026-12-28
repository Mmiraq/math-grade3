/* =========================================================================
   عامل الخدمة (Service Worker) لمنصة رياضيات الصف الثالث الابتدائي (sw.js)
   يُحفظ في الجذر المباشر للنشر لتغطية الصفحة الرئيسية وجميع الصفحات الفرعية.
   ========================================================================= */

const CACHE_VERSION = "math-grade3-pwa-v1";

/* قائمة الموارد الأساسية والصفحات المتفرعة للتخزين المؤقت الآمن */
const PRECACHE_RELATIVE_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./shared/core.css",
  "./shared/core.js",
  "./shared/pwa-install.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./chapters/ch01-numbers.html",
  "./chapters/ch02-addition.html",
  "./chapters/ch03-subtraction.html",
  "./chapters/ch04-data.html",
  "./chapters/ch05-measurement.html",
  "./chapters/ch06-geometry.html",
  "./chapters/ch07-fractions.html",
  "./chapters/ch08-multiply.html",
  "./chapters/ch09-division.html",
  "./arcade/grand-arena.html"
];

/* تحويل أي مسار نسبي إلى رابط مطلق مبني على نطاق التسجيل الفعلي */
function resolveScopedUrl(relPath) {
  return new URL(relPath, self.registration.scope).href;
}

/* مرحلة التثبيت: تخزين الموارد بأمان دون تعطيل التثبيت عند غياب ملف فرعي */
self.addEventListener("install", (event) => {
  console.log("بدء تثبيت عامل الخدمة وتهيئة الذاكرة المؤقتة للإصدار:", CACHE_VERSION);

  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(async (cache) => {
        const tasks = PRECACHE_RELATIVE_URLS.map(async (relPath) => {
          const fullUrl = resolveScopedUrl(relPath);
          try {
            const response = await fetch(new Request(fullUrl, { cache: "reload" }));
            if (response && response.ok) {
              await cache.put(fullUrl, response);
            } else {
              console.warn("تخطي تخزين مورد غير متوفر حالياً:", fullUrl);
            }
          } catch (err) {
            console.warn("تعذر جلب المورد أثناء التثبيت المبدئي:", fullUrl, err);
          }
        });
        await Promise.allSettled(tasks);
      })
      .then(() => {
        /* تفعيل النسخة الجديدة مباشرةً دون انتظار إغلاق جميع الألسنة */
        return self.skipWaiting();
      })
  );
});

/* مرحلة التفعيل: حذف الإصدارات القديمة للكاش وتولي التحكم بالصفحات المفتوحة */
self.addEventListener("activate", (event) => {
  console.log("تفعيل عامل الخدمة وتنظيف الذاكرة المؤقتة القديمة.");

  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((oldKey) => {
            console.log("حذف ذاكرة مؤقتة قديمة:", oldKey);
            return caches.delete(oldKey);
          })
      ))
      .then(() => self.clients.claim())
  );
});

/* مرحلة اعتراض الطلبات:
   - صفحات HTML المتفرعة: الشبكة أولاً لضمان التحديث الفوري، مع العودة للكاش عند انقطاع الاتصال.
   - الملفات الثابتة (CSS/JS/PNG/JSON): العرض السريع من الكاش مع تحديث خلفي آمن. */
self.addEventListener("fetch", (event) => {
  const req = event.request;

  /* تجاهل الطلبات غير GET والروابط الخارجية (مثل النطق الشبكي أو تنزيل APK) */
  if (req.method !== "GET") return;

  let reqUrl;
  try {
    reqUrl = new URL(req.url);
  } catch (_) {
    return;
  }

  if (reqUrl.protocol !== "http:" && reqUrl.protocol !== "https:") return;
  if (reqUrl.origin !== self.location.origin) return;

  /* التحقق مما إذا كان الطلب يقع ضمن نطاق المشروع */
  if (!reqUrl.href.startsWith(self.registration.scope)) return;

  const acceptHeader = req.headers.get("accept") || "";
  const isNavigation = req.mode === "navigate" || acceptHeader.includes("text/html");

  if (isNavigation) {
    /* توحيد مفتاح التخزين لصفحات HTML بإزالة معاملات الاستعلام مثل ?lesson=3 */
    const cleanPageUrl = reqUrl.origin + reqUrl.pathname;

    event.respondWith(
      fetch(req)
        .then((networkRes) => {
          if (networkRes && networkRes.ok && networkRes.type === "basic") {
            const copy = networkRes.clone();
            caches.open(CACHE_VERSION)
              .then((cache) => cache.put(cleanPageUrl, copy))
              .catch((err) => console.warn("تعذر تحديث نسخة الصفحة في الكاش:", err));
          }
          return networkRes;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_VERSION);
          const cachedExact = await cache.match(cleanPageUrl, { ignoreSearch: true });
          if (cachedExact) return cachedExact;

          const fallbackIndex = await cache.match(resolveScopedUrl("./index.html"));
          if (fallbackIndex) return fallbackIndex;

          return new Response("تعذر تحميل الصفحة حالياً دون اتصال بالإنترنت.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
        })
    );
    return;
  }

  /* الموارد الثابتة: Stale-While-Revalidate لتجنب التعليق وضمان حداثة الملفات */
  event.respondWith(
    caches.open(CACHE_VERSION).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: false });

      const networkFetch = fetch(req)
        .then((networkRes) => {
          if (networkRes && networkRes.ok && networkRes.type === "basic") {
            cache.put(req, networkRes.clone()).catch(() => {});
          }
          return networkRes;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(networkFetch);
        return cached;
      }

      const fresh = await networkFetch;
      if (fresh) return fresh;

      return new Response("", { status: 404, statusText: "المورد غير متوفر حالياً" });
    })
  );
});