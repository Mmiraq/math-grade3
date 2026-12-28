/* =========================================================================
   وحدة تثبيت التطبيق على الشاشة الرئيسية (shared/pwa-install.js)
   وحدة معزولة تعمل في الصفحة الرئيسية وجميع الصفحات الفرعية دون تكرار أو تعارض.
   ========================================================================= */

(function () {
  "use strict";

  /* منع تكرار التهيئة أو تكرار مستمعي الأحداث في أي صفحة */
  if (window.__MATH_PWA_INSTALL_INITIALIZED__) {
    console.log("وحدة تثبيت الاختصار مهيّأة مسبقاً في هذه الصفحة.");
    return;
  }
  window.__MATH_PWA_INSTALL_INITIALIZED__ = true;

  /* رابط التحميل المباشر لملف APK من GitHub Releases (اتركه فارغاً "" لإخفائه) */
  const APK_RELEASE_URL = "https://github.com/Mmiraq/math-grade3/releases/latest";

  let deferredInstallPrompt = null;
  let swRegistrationPromise = null;

  /* =======================================================================
     ١. استنتاج المسار الجذري للمشروع ديناميكياً ليعمل مع ./ أو /repo-name/
     ======================================================================= */
  function resolveProjectRootUrl() {
    try {
      let scriptEl = document.currentScript;
      if (!scriptEl) {
        const scripts = document.getElementsByTagName("script");
        for (let i = scripts.length - 1; i >= 0; i--) {
          if (scripts[i].src && scripts[i].src.indexOf("pwa-install.js") !== -1) {
            scriptEl = scripts[i];
            break;
          }
        }
      }
      if (scriptEl && scriptEl.src) {
        return new URL("../", scriptEl.src).href;
      }
    } catch (err) {
      console.warn("تعذر استنتاج المسار الجذري من السكربت، سيتم الاعتماد على المسار الحالي.", err);
    }
    return new URL("./", window.location.href).href;
  }

  const PROJECT_ROOT_URL = resolveProjectRootUrl();
  const SW_FILE_URL = new URL("sw.js", PROJECT_ROOT_URL).href;

  /* إزالة أي وسم manifest مؤقت من نوع blob قد يُحقن ديناميكياً لمنع التعارض */
  function removeConflictingBlobManifest() {
    try {
      const links = document.querySelectorAll('link[rel="manifest"]');
      let hasStaticManifest = false;
      links.forEach((lnk) => {
        const href = lnk.getAttribute("href") || "";
        if (!href.startsWith("blob:")) hasStaticManifest = true;
      });
      if (hasStaticManifest) {
        links.forEach((lnk) => {
          const href = lnk.getAttribute("href") || "";
          if (href.startsWith("blob:")) {
            lnk.remove();
            console.log("تمت إزالة وسم manifest المؤقت (blob) لتجنب التعارض مع manifest.json الرسمي.");
          }
        });
      }
    } catch (err) {
      console.warn("تعذر فحص وسوم manifest في ترويسة الصفحة.", err);
    }
  }

  /* =======================================================================
     ٢. فحص بيئة التشغيل (مثبّت مسبقاً، iOS، أو متصفح مدمج داخل تطبيقات التواصل)
     ======================================================================= */
  function isRunningStandalone() {
    try {
      return (
        window.matchMedia("(display-mode: standalone)").matches ||
        window.navigator.standalone === true ||
        document.referrer.includes("android-app://")
      );
    } catch (_) {
      return false;
    }
  }

  function detectEnvironment() {
    const ua = navigator.userAgent || "";
    const isIOS = /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isInApp = /FBAN|FBAV|Instagram|WhatsApp|Telegram|Messenger|Line|Snapchat|TikTok|\bwv\b|; wv\)/i.test(ua);
    const isAndroid = /Android/i.test(ua);
    const isSecure = window.isSecureContext || location.hostname === "localhost" || location.hostname === "127.0.0.1";
    return { isIOS, isInApp, isAndroid, isSecure };
  }

  /* =======================================================================
     ٣. تسجيل Service Worker مرة واحدة بأمان مع معالجة الأخطاء
     ======================================================================= */
  function registerServiceWorkerSafely() {
    if (swRegistrationPromise) return swRegistrationPromise;

    if (!("serviceWorker" in navigator)) {
      console.warn("هذا المتصفح لا يدعم Service Worker؛ سيتم الاعتماد على المسار الاحتياطي.");
      return Promise.resolve(null);
    }

    if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
      console.log("تم تخطي تسجيل Service Worker لأن الصفحة مفتوحة محلياً عبر بروتوكول غير آمن:", location.protocol);
      return Promise.resolve(null);
    }

    swRegistrationPromise = navigator.serviceWorker
      .register(SW_FILE_URL, { scope: PROJECT_ROOT_URL })
      .then((reg) => {
        console.log("تم تسجيل عامل الخدمة بنجاح ضمن النطاق:", reg.scope);
        return reg;
      })
      .catch((err) => {
        console.warn("تعذر تسجيل عامل الخدمة (sw.js):", err);
        return null;
      });

    return swRegistrationPromise;
  }

  /* =======================================================================
     ٤. واجهة الإشعار والزر الموحّد والنافذة الإرشادية الاحتياطية
     ======================================================================= */
  function showStatusMessage(msg) {
    try {
      if (window.MathCore && typeof window.MathCore.showToast === "function") {
        window.MathCore.showToast(msg, 4200);
        return;
      }
      let toast = document.getElementById("pwaStatusToast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "pwaStatusToast";
        toast.style.cssText = [
          "position:fixed", "bottom:84px", "left:50%", "transform:translateX(-50%)",
          "z-index:9999", "background:#16222C", "color:#F1F6FA", "border:2px solid #5EC8F8",
          "border-radius:14px", "padding:10px 16px", "font-weight:800", "font-size:0.9rem",
          "max-width:92vw", "text-align:center", "box-shadow:0 8px 24px rgba(0,0,0,0.4)"
        ].join(";");
        document.body.appendChild(toast);
      }
      toast.textContent = msg;
      toast.style.display = "block";
      clearTimeout(toast.__hideTimer);
      toast.__hideTimer = setTimeout(() => { toast.style.display = "none"; }, 4200);
    } catch (err) {
      console.warn("تعذر عرض رسالة الحالة:", err);
    }
  }

  function openFallbackModal() {
    try {
      let backdrop = document.getElementById("pwaFallbackModal");
      if (backdrop) backdrop.remove();

      const env = detectEnvironment();
      let titleText = "📲 إضافة اختصار إلى الشاشة الرئيسية";
      let stepsHTML = "";

      if (env.isInApp) {
        titleText = "⚠️ افتح الرابط في متصفح Chrome أولاً";
        stepsHTML = `
          <p style="margin:0;line-height:1.65;font-weight:700;">
            أنت تتصفح المنصة حالياً من داخل متصفح مدمج (مثل واتساب أو تيليغرام)، وهذه المتصفحات تمنع نافذة التثبيت المباشر.
          </p>
          <ol style="margin:0;padding-right:20px;line-height:1.75;font-weight:700;">
            <li>اضغط على قائمة النقاط الثلاث <strong>(⋮)</strong> أو أيقونة المتصفح أعلى الشاشة.</li>
            <li>اختر <strong>«فتح في Chrome»</strong> (أو انسخ الرابط بالزر أدناه والصقه في متصفح Chrome).</li>
            <li>بعد الفتح في Chrome اضغط زر <strong>«إضافة اختصار إلى الشاشة»</strong> لتظهر نافذة الموافقة المباشرة.</li>
          </ol>
        `;
      } else if (env.isIOS) {
        titleText = "🍎 إضافة الاختصار على آيفون وآيباد (Safari)";
        stepsHTML = `
          <ol style="margin:0;padding-right:20px;line-height:1.75;font-weight:700;">
            <li>تأكّد من فتح الرابط داخل متصفح <strong>Safari</strong>.</li>
            <li>اضغط زر المشاركة <strong>(المربع ذو السهم للأعلى ⬆️)</strong> في شريط المتصفح.</li>
            <li>مرّر القائمة واختر <strong>«إضافة إلى الشاشة الرئيسية» (Add to Home Screen)</strong> ثم اضغط <strong>«إضافة»</strong>.</li>
          </ol>
        `;
      } else {
        stepsHTML = `
          <p style="margin:0;line-height:1.65;font-weight:700;">
            نافذة التثبيت التلقائية غير متاحة حالياً في هذا المتصفح، ويمكنك إضافة الاختصار يدوياً بسهولة:
          </p>
          <ol style="margin:0;padding-right:20px;line-height:1.75;font-weight:700;">
            <li>اضغط قائمة النقاط الثلاث <strong>(⋮)</strong> أعلى متصفح <strong>Chrome</strong> أو <strong>Edge</strong>.</li>
            <li>اختر <strong>«الإضافة إلى الشاشة الرئيسية»</strong> أو <strong>«تثبيت التطبيق»</strong>.</li>
            <li>اضغط <strong>«تثبيت»</strong> لتظهر الأيقونة مباشرةً على شاشتك.</li>
          </ol>
        `;
      }

      const apkSectionHTML = APK_RELEASE_URL
        ? `<a href="${APK_RELEASE_URL}" target="_blank" rel="noopener" class="btn btn-success" style="text-decoration:none;width:100%;">📦 تحميل ملف APK مباشرةً من GitHub Releases</a>`
        : "";

      backdrop = document.createElement("div");
      backdrop.id = "pwaFallbackModal";
      backdrop.className = "modal-backdrop";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");
      backdrop.style.zIndex = "9998";
      backdrop.innerHTML = `
        <div class="modal-card" dir="rtl" style="max-width:500px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <h3 style="margin:0;color:var(--accent-color, #5EC8F8);font-size:1.02rem;">${titleText}</h3>
            <button type="button" class="icon-btn" id="btnClosePwaModal">✖ إغلاق</button>
          </div>
          <div class="guide-section">${stepsHTML}</div>
          <div class="btn-row">
            <button type="button" class="btn btn-primary" id="btnCopyPwaLink">📋 نسخ رابط المنصة</button>
            <button type="button" class="btn btn-secondary" id="btnOkPwaModal">حسناً</button>
          </div>
          ${apkSectionHTML}
        </div>
      `;

      document.body.appendChild(backdrop);

      const closeModal = () => backdrop.remove();
      backdrop.querySelector("#btnClosePwaModal").onclick = closeModal;
      backdrop.querySelector("#btnOkPwaModal").onclick = closeModal;
      backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(); });

      backdrop.querySelector("#btnCopyPwaLink").onclick = async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          showStatusMessage("تم نسخ الرابط بنجاح؛ افتح Chrome والصقه في شريط العنوان.");
        } catch (_) {
          showStatusMessage("انسخ الرابط من شريط العنوان بالأعلى ثم افتحه في Chrome.");
        }
      };
    } catch (err) {
      console.warn("تعذر فتح نافذة الإرشادات الاحتياطية للتثبيت.", err);
    }
  }

  function updateInstallButtonState() {
    const btn = document.getElementById("btnPwaInstall");
    if (!btn) return;

    if (isRunningStandalone()) {
      btn.textContent = "✅ مثبّت";
      btn.title = "التطبيق يعمل حالياً كاختصار مثبّت على الشاشة الرئيسية";
      btn.disabled = true;
      btn.style.opacity = "0.75";
      return;
    }

    btn.disabled = false;
    btn.style.opacity = "1";
    if (deferredInstallPrompt) {
      btn.textContent = "📲 إضافة اختصار إلى الشاشة";
      btn.classList.add("active");
    } else {
      btn.textContent = "📲 إضافة اختصار";
      btn.classList.remove("active");
    }
  }

  async function handleInstallButtonClick() {
    try {
      if (isRunningStandalone()) {
        showStatusMessage("التطبيق مثبّت بالفعل على الشاشة الرئيسية.");
        return;
      }

      if (deferredInstallPrompt) {
        const promptEvent = deferredInstallPrompt;
        deferredInstallPrompt = null;
        updateInstallButtonState();

        await promptEvent.prompt();
        const choiceResult = await promptEvent.userChoice;

        if (choiceResult && choiceResult.outcome === "accepted") {
          console.log("وافق المستخدم على إضافة الاختصار إلى الشاشة الرئيسية.");
          showStatusMessage("✅ تمت الموافقة؛ جارٍ إضافة اختصار المنصة إلى شاشتك الرئيسية.");
        } else {
          console.log("رفض المستخدم نافذة تثبيت الاختصار.");
          showStatusMessage("تم إلغاء الإضافة؛ يمكنك الضغط على زر إضافة الاختصار في أي وقت لاحق.");
        }
        return;
      }

      /* المسار الاحتياطي عند عدم توفر حدث beforeinstallprompt */
      console.log("حدث التثبيت المباشر غير متاح حالياً؛ سيتم عرض الإرشادات الاحتياطية.");
      openFallbackModal();
    } catch (err) {
      console.warn("حدث خطأ أثناء تنفيذ طلب تثبيت التطبيق:", err);
      openFallbackModal();
    }
  }

  /* حقن الزر الموحّد داخل الشريط العلوي (.top-actions) أو حاوية مخصصة دون تعديل الهيكل */
  function mountInstallButton() {
    try {
      removeConflictingBlobManifest();

      if (document.getElementById("btnPwaInstall")) {
        updateInstallButtonState();
        return;
      }

      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "btnPwaInstall";
      btn.className = "icon-btn";
      btn.title = "إضافة اختصار التطبيق إلى الشاشة الرئيسية";
      btn.textContent = "📲 إضافة اختصار";
      btn.addEventListener("click", handleInstallButtonClick);

      const customSlot = document.querySelector("[data-pwa-install-slot]");
      const topActions = document.querySelector(".top-actions");

      if (customSlot) {
        customSlot.appendChild(btn);
      } else if (topActions) {
        topActions.insertBefore(btn, topActions.firstChild);
      } else {
        /* موضع احتياطي فقط في حال غياب الشريط العلوي */
        btn.style.cssText = "position:fixed;bottom:84px;right:12px;z-index:60;";
        document.body.appendChild(btn);
      }

      updateInstallButtonState();
    } catch (err) {
      console.warn("تعذر إدراج زر إضافة الاختصار في الواجهة:", err);
    }
  }

  /* =======================================================================
     ٥. التقاط أحداث التثبيت المبكرة وتشغيل التهيئة بأمان
     ======================================================================= */
  window.addEventListener("beforeinstallprompt", (event) => {
    try {
      event.preventDefault();
      deferredInstallPrompt = event;
      console.log("تم التقاط حدث beforeinstallprompt وتأجيله بانتظار موافقة المستخدم.");
      updateInstallButtonState();
    } catch (err) {
      console.warn("خطأ أثناء معالجة حدث beforeinstallprompt:", err);
    }
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    console.log("تم تثبيت تطبيق الويب التقدمي بنجاح على جهاز المستخدم.");
    showStatusMessage("🎉 تم إضافة اختصار المنصة إلى شاشتك الرئيسية بنجاح.");
    updateInstallButtonState();
  });

  function bootstrapPWA() {
    removeConflictingBlobManifest();
    registerServiceWorkerSafely();
    mountInstallButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrapPWA, { once: true });
  } else {
    bootstrapPWA();
  }

  /* تأكيد وجود الزر وإزالة أي manifest مؤقت بعد اكتمال تحميل بقية السكربتات */
  window.addEventListener("load", () => {
    removeConflictingBlobManifest();
    mountInstallButton();
  }, { once: true });
})();