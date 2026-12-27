/* =========================================================================
   النواة المشتركة لمنصة رياضيات الصف الثالث الابتدائي (shared/core.js)
   تصدّر الكائن العام window.MathCore للعمل دون إنترنت عبر file:// أو الويب أو APK.
   ========================================================================= */

(function () {
  "use strict";

  /* الهوية التربوية المثبتة في كامل شجرة التطبيقات وأوراق العمل */
  const IDENTITY = Object.freeze({
    roleAndName: "معلم التربية الخاصة: محمد مهدي",
    phone: "07830957923",
    school: "مدرسة السياب الابتدائية للبنين",
    className: "الصف الثالث ج",
    year: "2027"
  });

  /* فهرس كتاب الرياضيات للصف الثالث الابتدائي العراقي (الطبعة الثامنة ٢٠٢٥م) */
  const CURRICULUM = [
    {
      id: "ch01",
      num: 1,
      file: "chapters/ch01-numbers.html",
      title: "الأعداد حتى ٩٩٩٩",
      shortTitle: "الأعداد حتى ٩٩٩٩",
      color: "#3FA9F5",
      badgeName: "بطل الألوف",
      badgeIcon: "🧱",
      pageStart: 7,
      summary: "مكعبات الألوف، القيمة المكانية، قراءة الأعداد وكتابتها، المقارنة، الترتيب، والتقريب.",
      lessons: [
        { n: 1, title: "مفهوم الألف والعد بالألوف", page: 8 },
        { n: 2, title: "الأعداد من ١٠٠٠ إلى ٩٩٩٩", page: 10 },
        { n: 3, title: "القيمة المكانية للأعداد حتى ٩٩٩٩", page: 12 },
        { n: 4, title: "قراءة العدد وكتابته", page: 14 },
        { n: 5, title: "مقارنة الأعداد", page: 16 },
        { n: 6, title: "ترتيب الأعداد", page: 19 },
        { n: 7, title: "التقريب إلى أقرب عشرة وإلى أقرب مئة", page: 21 },
        { n: 8, title: "خطة حل المسألة (أنشئ جدولاً)", page: 23 }
      ]
    },
    {
      id: "ch02",
      num: 2,
      file: "chapters/ch02-addition.html",
      title: "الجمع حتى العدد ٩٩٩٩",
      shortTitle: "الجمع",
      color: "#22C55E",
      badgeName: "عبقري الجمع",
      badgeIcon: "➕",
      pageStart: 30,
      summary: "خصائص الإبدال والتجميع، التقدير، جمع أربع مراتب مع إعادة التسمية، وجمع ثلاثة أعداد.",
      lessons: [
        { n: 1, title: "خصائص الجمع", page: 32 },
        { n: 2, title: "تقدير ناتج الجمع", page: 34 },
        { n: 3, title: "جمع الأعداد المكونة من أربع مراتب", page: 36 },
        { n: 4, title: "جمع الأعداد المكونة من أربع مراتب مع إعادة التسمية", page: 38 },
        { n: 5, title: "جمع ثلاثة أعداد مكونة من أربع مراتب", page: 41 },
        { n: 6, title: "خطة حل المسألة (الخطوات الأربع)", page: 43 }
      ]
    },
    {
      id: "ch03",
      num: 3,
      file: "chapters/ch03-subtraction.html",
      title: "الطرح حتى العدد ٩٩٩٩",
      shortTitle: "الطرح",
      color: "#F26457",
      badgeName: "قاهر الأصفار",
      badgeIcon: "➖",
      pageStart: 48,
      summary: "طرح أربع مراتب، إعادة التسمية، الطرح مع الأصفار، التحقق بالجمع، والأنماط والجمل المفتوحة.",
      lessons: [
        { n: 1, title: "طرح الأعداد المكونة من أربع مراتب", page: 50 },
        { n: 2, title: "طرح الأعداد المكونة من أربع مراتب مع إعادة التسمية", page: 52 },
        { n: 3, title: "الطرح مع وجود الأصفار", page: 55 },
        { n: 4, title: "الربط بين الجمع والطرح حتى العدد ٩٩٩٩", page: 57 },
        { n: 5, title: "الأنماط العددية والجمل المفتوحة", page: 59 },
        { n: 6, title: "خطة حل المسألة (أحل عكسياً)", page: 61 }
      ]
    },
    {
      id: "ch04",
      num: 4,
      file: "chapters/ch04-data.html",
      title: "تمثيل البيانات وتفسيرها",
      shortTitle: "البيانات",
      color: "#A78BFA",
      badgeName: "محلل البيانات",
      badgeIcon: "📊",
      pageStart: 66,
      summary: "تمثيل البيانات بالأعمدة الرأسية والأفقية وتفسيرها وإنشاء القوائم المنظمة.",
      lessons: [
        { n: 1, title: "تمثيل البيانات بالأعمدة", page: 68 },
        { n: 2, title: "تفسير البيانات الممثلة بالأعمدة", page: 70 },
        { n: 3, title: "خطة حل المسألة (أنشئ قائمة)", page: 72 }
      ]
    },
    {
      id: "ch05",
      num: 5,
      file: "chapters/ch05-measurement.html",
      title: "القياس",
      shortTitle: "القياس والساعة",
      color: "#06B6D4",
      badgeName: "خبير القياس والوقت",
      badgeIcon: "🕒",
      pageStart: 76,
      summary: "قياس الطول والكتلة والسعة، ومختبر الساعة بالدقائق، والأشهر الهجرية، وجداول الزمن.",
      lessons: [
        { n: 1, title: "قياس الطول", page: 78 },
        { n: 2, title: "قياس الكتلة", page: 80 },
        { n: 3, title: "الوقت بالدقائق", page: 82 },
        { n: 4, title: "السنة الهجرية", page: 84 },
        { n: 5, title: "وحدات السعة غير المعيارية", page: 86 },
        { n: 6, title: "قياس السعة", page: 89 },
        { n: 7, title: "خطة حل المسألة (استعمل جدولاً)", page: 91 }
      ]
    },
    {
      id: "ch06",
      num: 6,
      file: "chapters/ch06-geometry.html",
      title: "الهندسة",
      shortTitle: "الهندسة",
      color: "#F59E0B",
      badgeName: "مهندس الأشكال",
      badgeIcon: "📐",
      pageStart: 96,
      summary: "الزوايا والزاوية القائمة، تكوين الأشكال، المحيط، المساحة بالمربعات، والحجم بالمكعبات.",
      lessons: [
        { n: 1, title: "الزوايا", page: 98 },
        { n: 2, title: "تكوين الأشكال الهندسية", page: 100 },
        { n: 3, title: "رسم الأشكال الهندسية المستوية", page: 102 },
        { n: 4, title: "قياس المساحة", page: 104 },
        { n: 5, title: "قياس الحجم", page: 106 },
        { n: 6, title: "خطة حل المسألة (ابحث عن نمط)", page: 108 }
      ]
    },
    {
      id: "ch07",
      num: 7,
      file: "chapters/ch07-fractions.html",
      title: "الكسور",
      shortTitle: "الكسور",
      color: "#EC4899",
      badgeName: "طاهي الكسور",
      badgeIcon: "🍕",
      pageStart: 114,
      summary: "البسط والمقام، الكسور المتكافئة، مقارنة وترتيب الكسور، وجمع وطرح الكسور المتشابهة.",
      lessons: [
        { n: 1, title: "مضاعفات كسور الوحدة", page: 116 },
        { n: 2, title: "الكسور المتكافئة", page: 118 },
        { n: 3, title: "مقارنة الكسور", page: 120 },
        { n: 4, title: "ترتيب الكسور", page: 122 },
        { n: 5, title: "جمع الكسور", page: 124 },
        { n: 6, title: "طرح الكسور", page: 126 },
        { n: 7, title: "خطة حل المسألة (ارسم شكلاً)", page: 128 }
      ]
    },
    {
      id: "ch08",
      num: 8,
      file: "chapters/ch08-multiply.html",
      title: "الضرب",
      shortTitle: "الضرب",
      color: "#14B8A6",
      badgeName: "فارس الضرب",
      badgeIcon: "✖️",
      pageStart: 134,
      summary: "الضرب في ٠ و١ و٦ و٧ و٨ و٩ و١٠، ضرب رقمين في رقم واحد، وخاصية التجميع لثلاثة أعداد.",
      lessons: [
        { n: 1, title: "الضرب في العدد صفر وفي العدد واحد", page: 136 },
        { n: 2, title: "الضرب في العدد ٦", page: 138 },
        { n: 3, title: "الضرب في العدد ٧", page: 140 },
        { n: 4, title: "الضرب في العدد ٨", page: 142 },
        { n: 5, title: "الضرب في العدد ٩", page: 144 },
        { n: 6, title: "الضرب في العدد ١٠", page: 147 },
        { n: 7, title: "ضرب عدد من رقمين في عدد من رقم واحد", page: 149 },
        { n: 8, title: "ضرب ثلاثة أعداد", page: 151 },
        { n: 9, title: "خطة حل المسألة (الخطوات الأربع)", page: 153 }
      ]
    },
    {
      id: "ch09",
      num: 9,
      file: "chapters/ch09-division.html",
      title: "القسمة",
      shortTitle: "القسمة",
      color: "#FB923C",
      badgeName: "حارس القسمة",
      badgeIcon: "➗",
      pageStart: 160,
      summary: "معنى القسمة بالتوزيع والطرح المتكرر، الحقائق المترابطة، القسمة الرأسية، وقواعد القسمة.",
      lessons: [
        { n: 1, title: "معنى القسمة", page: 162 },
        { n: 2, title: "العلاقة بين القسمة والضرب", page: 164 },
        { n: 3, title: "تدريبات على القسمة", page: 167 },
        { n: 4, title: "قواعد القسمة", page: 169 },
        { n: 5, title: "خطة حل المسألة (كتابة جملة عددية)", page: 171 }
      ]
    }
  ];

  const STORAGE_KEY = "math_grade3_iraq_platform_v1";

  function buildDefaultState() {
    const progress = {};
    CURRICULUM.forEach(ch => {
      progress[ch.id] = {
        stars: 0,
        completedLessons: [],
        attempts: 0,
        correct: 0,
        totalResponseSec: 0,
        errorsBySkill: {}
      };
    });
    return {
      theme: "dark",
      numSystem: "indic", /* indic = هندية ١٢٣ | arabic = عربية 123 */
      soundOn: true,
      childReach: false,
      scrollHelperCollapsed: false,
      activeStudent: "",
      raceTimerSec: 0,
      chapterProgress: progress,
      history: []
    };
  }

  function loadState() {
    const base = buildDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      const merged = { ...base, ...parsed, chapterProgress: { ...base.chapterProgress } };
      if (parsed.chapterProgress) {
        CURRICULUM.forEach(ch => {
          merged.chapterProgress[ch.id] = {
            ...base.chapterProgress[ch.id],
            ...(parsed.chapterProgress[ch.id] || {})
          };
        });
      }
      if (Array.isArray(parsed.history)) merged.history = parsed.history;
      return merged;
    } catch (err) {
      console.warn("تعذر قراءة بيانات المنصة المحفوظة، سيتم استخدام الإعدادات الافتراضية.", err);
      return base;
    }
  }

  let state = loadState();
  let uiChangeListeners = [];
  let appFullscreenActive = false;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("تعذر حفظ بيانات المنصة في الذاكرة المحلية.", err);
    }
  }

  function notifyListeners() {
    uiChangeListeners.forEach(fn => {
      try { fn(); } catch (err) { console.warn("خطأ أثناء تحديث واجهة التبويب الحالي.", err); }
    });
  }

  /* =========================================================================
     أدوات الأرقام (الهندية مقابل العربية) وتحويل الأعداد إلى كلمات عربية فصيحة
     ========================================================================= */
  const INDIC_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

  function fmtNum(val) {
    const s = String(val);
    if (state.numSystem === "arabic") return s;
    return s.replace(/\d/g, d => INDIC_DIGITS[Number(d)]);
  }

  function toWesternDigits(str) {
    return String(str).replace(/[٠-٩]/g, d => String(INDIC_DIGITS.indexOf(d)));
  }

  function parseUserNum(str) {
    const clean = toWesternDigits(str).replace(/[^\d.-]/g, "");
    if (!clean) return NaN;
    return Number(clean);
  }

  function numberToArabicWords(n) {
    const num = Math.floor(Math.abs(Number(n)));
    if (isNaN(num)) return "";
    if (num === 0) return "صفر";
    if (num > 9999) return fmtNum(num);

    const ones = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"];
    const teens = ["عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];
    const tens = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
    const hundreds = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"];
    const thousands = ["", "ألف", "ألفان", "ثلاثة آلاف", "أربعة آلاف", "خمسة آلاف", "ستة آلاف", "سبعة آلاف", "ثمانية آلاف", "تسعة آلاف"];

    const parts = [];
    const th = Math.floor(num / 1000);
    const hu = Math.floor((num % 1000) / 100);
    const rem = num % 100;

    if (th > 0) parts.push(thousands[th]);
    if (hu > 0) parts.push(hundreds[hu]);

    if (rem > 0) {
      if (rem < 10) parts.push(ones[rem]);
      else if (rem < 20) parts.push(teens[rem - 10]);
      else {
        const o = rem % 10;
        const t = Math.floor(rem / 10);
        if (o > 0) parts.push(`${ones[o]} و${tens[t]}`);
        else parts.push(tens[t]);
      }
    }
    return parts.join(" و");
  }

  /* =========================================================================
     محرك الصوت والمؤثرات الذاتية والنطق العربي ثلاثي الطبقات
     ========================================================================= */
  let audioCtx = null;
  let cachedVoices = [];
  let speechHintShown = false;

  function refreshVoicesCache() {
    if ("speechSynthesis" in window) {
      try { cachedVoices = window.speechSynthesis.getVoices() || []; }
      catch (_) { cachedVoices = []; }
    }
  }
  if ("speechSynthesis" in window) {
    refreshVoicesCache();
    window.speechSynthesis.onvoiceschanged = refreshVoicesCache;
  }

  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playTone(freq, dur = 0.08, type = "sine", vol = 0.08, delay = 0) {
    if (!state.soundOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    gain.gain.setValueAtTime(vol, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + dur);
  }

  function playTick(isMajor = false) {
    playTone(isMajor ? 680 : 440, 0.032, "triangle", isMajor ? 0.085 : 0.04);
  }

  function playSuccess() {
    playTone(523.25, 0.11, "sine", 0.11, 0);
    playTone(659.25, 0.11, "sine", 0.11, 0.09);
    playTone(783.99, 0.22, "sine", 0.12, 0.18);
  }

  function playFanfare() {
    playTone(523.25, 0.10, "triangle", 0.11, 0);
    playTone(659.25, 0.10, "triangle", 0.11, 0.10);
    playTone(783.99, 0.10, "triangle", 0.11, 0.20);
    playTone(1046.5, 0.28, "triangle", 0.13, 0.30);
  }

  function playError() {
    playTone(260, 0.15, "sawtooth", 0.055, 0);
    playTone(210, 0.19, "sawtooth", 0.055, 0.12);
  }

  let toastTimer = null;
  function showToast(msg, ms = 3400) {
    const el = document.getElementById("toastBanner");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), ms);
  }

  function playOnlineArabicTTS(text, onFail) {
    try {
      if (window.__mathTtsAudio) {
        window.__mathTtsAudio.pause();
        window.__mathTtsAudio = null;
      }
      const chunk = String(text).slice(0, 180);
      const url = "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&q=" + encodeURIComponent(chunk);
      const audio = new Audio(url);
      window.__mathTtsAudio = audio;
      let failed = false;
      audio.onerror = () => { if (!failed) { failed = true; onFail(); } };
      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => { if (!failed) { failed = true; onFail(); } });
      }
    } catch (err) {
      console.warn("تعذر تشغيل الطبقة الصوتية البديلة عبر الشبكة.", err);
      onFail();
    }
  }

  function speakNativeUtterance(synth, text, arVoice, highlightEl, onFailure) {
    const launch = () => {
      try {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = (arVoice && arVoice.lang) ? arVoice.lang : "ar-SA";
        utter.rate = 0.86;
        utter.pitch = 1.02;
        utter.volume = 1.0;
        if (arVoice) utter.voice = arVoice;
        window.__activeMathUtter = utter;

        let started = false;
        let handled = false;
        const watchdog = setTimeout(() => {
          if (!started && !handled) {
            handled = true;
            try { synth.cancel(); } catch (_) {}
            onFailure();
          }
        }, 950);

        utter.onstart = () => { started = true; clearTimeout(watchdog); };
        utter.onend = () => { clearTimeout(watchdog); if (highlightEl) highlightEl.classList.remove("speaking"); };
        utter.onerror = () => {
          clearTimeout(watchdog);
          if (!started && !handled) { handled = true; onFailure(); }
        };
        if (synth.paused) synth.resume();
        synth.speak(utter);
      } catch (err) {
        console.warn("فشل تشغيل النطق المحلي.", err);
        onFailure();
      }
    };

    if (synth.speaking || synth.pending) {
      try { synth.cancel(); } catch (_) {}
      setTimeout(launch, 65);
    } else {
      launch();
    }
  }

  function speakArabic(text, highlightEl = null, explicitRequest = false) {
    if (explicitRequest && !state.soundOn) {
      state.soundOn = true;
      saveState();
      syncShellVisuals();
    }
    if (highlightEl) {
      highlightEl.classList.add("speaking");
      setTimeout(() => highlightEl.classList.remove("speaking"), 2600);
    }
    if (!state.soundOn) return;

    const fallbackVisual = () => {
      playTone(540, 0.10, "sine", 0.08, 0);
      playTone(680, 0.14, "sine", 0.08, 0.11);
      if (explicitRequest || !speechHintShown) {
        speechHintShown = true;
        showToast(`🔊 ${text} — (إن لم يُسمع الصوت، افتح المنصة في Chrome أو فعّل حزمة الصوت العربية في إعدادات الجهاز)`, 4400);
      }
    };

    const tryFallback = () => {
      if (navigator.onLine) playOnlineArabicTTS(text, fallbackVisual);
      else fallbackVisual();
    };

    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      tryFallback();
      return;
    }

    try {
      refreshVoicesCache();
      const synth = window.speechSynthesis;
      const arVoice = cachedVoices.find(v => v.lang && v.lang.toLowerCase().startsWith("ar"));
      if (cachedVoices.length > 0 && !arVoice && navigator.onLine) {
        playOnlineArabicTTS(text, () => speakNativeUtterance(synth, text, null, highlightEl, fallbackVisual));
        return;
      }
      speakNativeUtterance(synth, text, arVoice, highlightEl, tryFallback);
    } catch (err) {
      console.warn("تعذر استدعاء محرك النطق المحلي.", err);
      tryFallback();
    }
  }

  function getSpeechDiagnosticText() {
    refreshVoicesCache();
    const supported = "speechSynthesis" in window;
    const arVoices = cachedVoices.filter(v => v.lang && v.lang.toLowerCase().startsWith("ar"));
    const online = navigator.onLine ? "متصل (البديل الصوتي متاح)" : "غير متصل";
    return `النطق المحلي: ${supported ? "متاح" : "غير مدعوم"} • الأصوات العربية: ${fmtNum(arVoices.length)} • الشبكة: ${online}`;
  }

  /* =========================================================================
     تتبع التقدم والإحصاءات والنجوم والأوسمة وتصدير التقارير
     ========================================================================= */
  function ensureChapterStat(chId) {
    if (!state.chapterProgress[chId]) {
      state.chapterProgress[chId] = {
        stars: 0, completedLessons: [], attempts: 0, correct: 0, totalResponseSec: 0, errorsBySkill: {}
      };
    }
    return state.chapterProgress[chId];
  }

  function recordAttempt(chId, skillLabel, isCorrect, responseSec = 5) {
    const ch = ensureChapterStat(chId);
    ch.attempts += 1;
    if (isCorrect) ch.correct += 1;
    else ch.errorsBySkill[skillLabel] = (ch.errorsBySkill[skillLabel] || 0) + 1;
    ch.totalResponseSec += Math.min(Math.max(0.5, Number(responseSec) || 5), 120);

    const chMeta = CURRICULUM.find(c => c.id === chId);
    state.history.unshift({
      date: new Date().toLocaleString("ar-IQ"),
      student: state.activeStudent || "غير محدد",
      chapter: chMeta ? `الفصل ${chMeta.num}: ${chMeta.shortTitle}` : chId,
      skill: skillLabel,
      result: isCorrect ? "صحيح" : "خطأ",
      sec: Number(responseSec || 0).toFixed(1)
    });
    if (state.history.length > 400) state.history.pop();
    saveState();
  }

  function markLessonDone(chId, lessonNum) {
    const ch = ensureChapterStat(chId);
    if (!ch.completedLessons.includes(lessonNum)) {
      ch.completedLessons.push(lessonNum);
      ch.stars += 2;
      saveState();
    }
  }

  function addStars(chId, count = 1) {
    const ch = ensureChapterStat(chId);
    ch.stars += count;
    saveState();
  }

  function getChapterStats(chId) {
    const ch = ensureChapterStat(chId);
    const meta = CURRICULUM.find(c => c.id === chId);
    const totalLessons = meta ? meta.lessons.length : 1;
    const acc = ch.attempts ? Math.round((ch.correct / ch.attempts) * 100) : 0;
    const avgSec = ch.attempts ? (ch.totalResponseSec / ch.attempts).toFixed(1) : "0.0";
    const completionPct = Math.round((ch.completedLessons.length / totalLessons) * 100);
    return { ...ch, acc, avgSec, completionPct, totalLessons };
  }

  function getGlobalStats() {
    let stars = 0, attempts = 0, correct = 0, totalSec = 0, lessonsDone = 0, totalLessons = 0, badges = 0;
    CURRICULUM.forEach(c => {
      const s = getChapterStats(c.id);
      stars += s.stars;
      attempts += s.attempts;
      correct += s.correct;
      totalSec += s.totalResponseSec;
      lessonsDone += s.completedLessons.length;
      totalLessons += c.lessons.length;
      if (s.completionPct >= 50 || s.stars >= 6) badges += 1;
    });
    return {
      stars, attempts, correct, lessonsDone, totalLessons, badges,
      acc: attempts ? Math.round((correct / attempts) * 100) : 0,
      avgSec: attempts ? (totalSec / attempts).toFixed(1) : "0.0"
    };
  }

  function exportCSV(filterChapterId = null) {
    const rows = [["التاريخ", "اسم التلميذ", "الفصل", "المهارة / الدرس", "النتيجة", "الزمن (ثانية)"]];
    const chMeta = filterChapterId ? CURRICULUM.find(c => c.id === filterChapterId) : null;
    const targetPrefix = chMeta ? `الفصل ${chMeta.num}:` : null;

    state.history.forEach(r => {
      if (targetPrefix && !String(r.chapter).startsWith(targetPrefix)) return;
      rows.push([r.date, r.student || "غير محدد", r.chapter, r.skill, r.result, r.sec]);
    });

    const csv = "\uFEFF" + rows.map(r => r.map(x => `"${String(x).replace(/"/g, '""')}"`).join(";")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filterChapterId ? `تقرير_${filterChapterId}_الثالث_ج.csv` : "تقرير_رياضيات_الثالث_ج_الشامل.csv";
    a.click();
    showToast("تم تصدير ملف التقرير بصيغة CSV بنجاح.");
  }

  /* =========================================================================
     الرفيق الكرتوني (SVG) وبطاقات اختيار الأرقام البصرية والطباعة A4
     ========================================================================= */
  function renderMascotSVG(mood = "happy") {
    const mouth = mood === "celebrate"
      ? `<path d="M22 36 Q30 45 38 36 Z" fill="#FFFFFF" stroke="#0E2233" stroke-width="2"/>`
      : mood === "thinking"
        ? `<line x1="25" y1="38" x2="35" y2="38" stroke="#0E2233" stroke-width="2.5" stroke-linecap="round"/>`
        : `<path d="M22 36 Q30 43 38 36" fill="none" stroke="#0E2233" stroke-width="2.6" stroke-linecap="round"/>`;
    return `
      <svg class="mascot-svg" viewBox="0 0 60 60" aria-hidden="true">
        <circle cx="30" cy="31" r="24" fill="#5EC8F8" stroke="#1D72D8" stroke-width="2.5"/>
        <circle cx="15" cy="14" r="6" fill="#3FA9F5"/>
        <circle cx="45" cy="14" r="6" fill="#3FA9F5"/>
        <circle cx="22" cy="26" r="4.5" fill="#FFFFFF"/>
        <circle cx="38" cy="26" r="4.5" fill="#FFFFFF"/>
        <circle cx="22" cy="26" r="2.2" fill="#0E2233"/>
        <circle cx="38" cy="26" r="2.2" fill="#0E2233"/>
        <circle cx="16" cy="33" r="3" fill="#F26457" opacity="0.45"/>
        <circle cx="44" cy="33" r="3" fill="#F26457" opacity="0.45"/>
        ${mouth}
      </svg>
    `;
  }

  function renderNumeralCardsHTML() {
    return `
      <div class="num-option-card ${state.numSystem === "indic" ? "active" : ""}" data-picknum="indic">
        <div style="font-weight:900;font-size:1rem;">الأرقام الهندية (المشرقية)</div>
        <div class="num-sample-digits">٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩</div>
        <div class="num-sample-box">٢٤٥٠ • ٨:٣٠</div>
        <div style="font-size:0.79rem;color:var(--text-muted);font-weight:700;">المعتمدة في المنهج العراقي</div>
      </div>
      <div class="num-option-card ${state.numSystem === "arabic" ? "active" : ""}" data-picknum="arabic">
        <div style="font-weight:900;font-size:1rem;">الأرقام العربية (الغربية)</div>
        <div class="num-sample-digits">0 1 2 3 4 5 6 7 8 9</div>
        <div class="num-sample-box">2450 • 8:30</div>
        <div style="font-size:0.79rem;color:var(--text-muted);font-weight:700;">المستخدمة عالمياً ورقمياً</div>
      </div>
    `;
  }

  function bindNumeralCards(rootEl, closeModalAfter = false) {
    rootEl.querySelectorAll("[data-picknum]").forEach(card => {
      card.onclick = () => {
        state.numSystem = card.dataset.picknum;
        saveState();
        playTick(true);
        syncShellVisuals();
        notifyListeners();
        if (closeModalAfter) {
          const m = document.getElementById("numModal");
          if (m) m.classList.add("hidden");
        }
      };
    });
  }

  function printWorksheet(title, gridItemsHTML, subtitle = "") {
    let sheet = document.getElementById("printSheet");
    if (!sheet) {
      sheet = document.createElement("section");
      sheet.id = "printSheet";
      document.body.appendChild(sheet);
    }
    sheet.innerHTML = `
      <div class="print-header">
        <div>المدرسة: ${IDENTITY.school}</div>
        <div>${IDENTITY.roleAndName}</div>
        <div>${IDENTITY.className} • ${fmtNum(IDENTITY.year)}</div>
        <div>الهاتف: <span dir="ltr">${fmtNum(IDENTITY.phone)}</span></div>
        <div style="grid-column:1 / -1;">اسم التلميذ: ${state.activeStudent || ".................................................."}</div>
      </div>
      <h2 class="print-title">${title}</h2>
      ${subtitle ? `<div style="text-align:center;margin-bottom:10px;font-weight:bold;">${subtitle}</div>` : ""}
      <div class="print-grid">${gridItemsHTML}</div>
    `;
    window.print();
  }

  /* =========================================================================
     تركيب الغلاف الموحّد (الترويسة، التمرير العائم، العرض الكامل، الدليل، المعلم)
     ========================================================================= */
  let shellOptions = {};

  function initDynamicPWA() {
    try {
      const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="40" fill="#0D151C"/><circle cx="96" cy="96" r="74" fill="#3FA9F5"/><text x="96" y="114" text-anchor="middle" fill="#FFFFFF" font-size="64" font-weight="900" font-family="Arial">٣</text></svg>`;
      const iconUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(iconSvg);
      const linkIcon = document.createElement("link");
      linkIcon.rel = "icon";
      linkIcon.href = iconUrl;
      document.head.appendChild(linkIcon);

      const appleIcon = document.createElement("link");
      appleIcon.rel = "apple-touch-icon";
      appleIcon.href = iconUrl;
      document.head.appendChild(appleIcon);

      const manifestData = {
        name: "منصة رياضيات الصف الثالث الابتدائي — محمد مهدي",
        short_name: "رياضيات الثالث ج",
        start_url: ".",
        display: "standalone",
        background_color: "#0D151C",
        theme_color: "#0D151C",
        lang: "ar",
        dir: "rtl",
        icons: [{ src: iconUrl, sizes: "192x192 512x512", type: "image/svg+xml", purpose: "any" }]
      };
      const blob = new Blob([JSON.stringify(manifestData)], { type: "application/manifest+json" });
      const manifestLink = document.createElement("link");
      manifestLink.rel = "manifest";
      manifestLink.href = URL.createObjectURL(blob);
      document.head.appendChild(manifestLink);
    } catch (err) {
      console.warn("تعذر تهيئة بيانات التطبيق التقدمي.", err);
    }
  }

  function isLikelyEmbeddedWebView() {
    const ua = navigator.userAgent || "";
    const isWebView = /\bwv\b|; wv\)|Android.*Version\/[\d.]+/i.test(ua);
    const isLocalPreview = location.hostname === "127.0.0.1" || location.protocol === "file:";
    return isWebView || isLocalPreview;
  }

  function setSafeFullscreen(enable) {
    appFullscreenActive = enable;
    document.body.classList.toggle("app-fullscreen", enable);
    const btnFull = document.getElementById("btnFull");
    if (btnFull) btnFull.classList.toggle("active", enable);

    if (!isLikelyEmbeddedWebView()) {
      try {
        if (enable && document.fullscreenEnabled && !document.fullscreenElement) {
          const p = document.documentElement.requestFullscreen?.();
          if (p && typeof p.catch === "function") p.catch(() => {});
        } else if (!enable && document.fullscreenElement) {
          const p = document.exitFullscreen?.();
          if (p && typeof p.catch === "function") p.catch(() => {});
        }
      } catch (_) {}
    }
    setTimeout(updateScrollHelper, 90);
  }

  let scrollRafPending = false;
  function updateScrollHelper() {
    if (scrollRafPending) return;
    scrollRafPending = true;
    requestAnimationFrame(() => {
      scrollRafPending = false;
      const helper = document.getElementById("scrollHelper");
      const fill = document.getElementById("scrollMeterFill");
      if (!helper || !fill) return;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (maxScroll < 30) {
        helper.classList.add("hidden");
        return;
      }
      helper.classList.remove("hidden");
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      fill.style.top = (ratio * 66) + "%";
    });
  }

  function syncShellVisuals() {
    document.body.dataset.theme = state.theme;
    document.body.classList.toggle("child-reach", !!state.childReach);

    const badge = document.getElementById("headerYearBadge");
    if (badge) badge.textContent = `${IDENTITY.className} • ${fmtNum(IDENTITY.year)}`;

    const meta = document.getElementById("headerMeta");
    if (meta) meta.textContent = `${IDENTITY.roleAndName} • ${IDENTITY.school} • ${fmtNum(IDENTITY.phone)}`;

    const foot = document.getElementById("guideIdentityFoot");
    if (foot) foot.textContent = `${IDENTITY.roleAndName} • ${IDENTITY.school} • ${IDENTITY.className} (${fmtNum(IDENTITY.year)}) • ${fmtNum(IDENTITY.phone)}`;

    const btnTheme = document.getElementById("btnTheme");
    if (btnTheme) btnTheme.textContent = state.theme === "dark" ? "☀️ نهاري" : (state.theme === "light" ? "⚡ تباين" : "🌙 داكن");

    const btnNums = document.getElementById("btnNums");
    if (btnNums) btnNums.textContent = state.numSystem === "indic" ? "🔢 هندية (١٢٣)" : "🔢 عربية (123)";

    const btnSound = document.getElementById("btnSound");
    if (btnSound) btnSound.textContent = state.soundOn ? "🔊" : "🔇";

    const btnReach = document.getElementById("btnReach");
    if (btnReach) btnReach.classList.toggle("active", !!state.childReach);

    const helper = document.getElementById("scrollHelper");
    const tog = document.getElementById("btnToggleScrollHelper");
    if (helper && tog) {
      helper.classList.toggle("collapsed", !!state.scrollHelperCollapsed);
      tog.textContent = state.scrollHelperCollapsed ? "⇅" : "−";
    }
  }

  function bindHoldScroll(btn, direction) {
    let holdTimer = null, rafId = null, held = false;
    function stepFrame() {
      window.scrollBy(0, direction * 12);
      rafId = requestAnimationFrame(stepFrame);
    }
    btn.addEventListener("pointerdown", e => {
      e.preventDefault();
      held = false;
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
      holdTimer = setTimeout(() => { held = true; rafId = requestAnimationFrame(stepFrame); }, 210);
    });
    function stopHold(e, triggerStep) {
      if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      try { btn.releasePointerCapture(e.pointerId); } catch (_) {}
      if (triggerStep && !held) window.scrollBy({ top: direction * Math.round(window.innerHeight * 0.48), behavior: "smooth" });
      held = false;
    }
    btn.addEventListener("pointerup", e => stopHold(e, true));
    btn.addEventListener("pointercancel", e => stopHold(e, false));
  }

  function mountShell(options = {}) {
    shellOptions = options;
    initDynamicPWA();

    const hasTabs = Array.isArray(options.tabs) && options.tabs.length > 0;
    document.body.classList.toggle("has-bottom-nav", hasTabs);

    const homeLinkHTML = options.homeHref
      ? `<a class="icon-btn" href="${options.homeHref}" title="العودة إلى بوابة الكتاب">🏠 الكتاب</a>`
      : "";

    const guideExtra = options.guidePoints
      ? `<div class="guide-section"><div class="guide-title">📌 إرشادات هذا المختبر</div><ul class="guide-list">${options.guidePoints.map(p => `<li>${p}</li>`).join("")}</ul></div>`
      : "";

    const bottomNavHTML = hasTabs
      ? `<nav class="bottom-nav" id="bottomNav">${options.tabs.map((t, idx) => `
          <button class="nav-btn ${idx === 0 ? "active" : ""}" data-tab="${t.id}">
            <span class="nav-ico">${t.icon}</span><span>${t.label}</span>
          </button>
        `).join("")}</nav>`
      : "";

    document.body.innerHTML = `
      <button class="exit-full-btn" id="btnExitFull">✕ خروج من ملء الشاشة</button>
      <div class="toast-banner hidden" id="toastBanner" role="status" aria-live="polite"></div>

      <div class="app-shell">
        <header class="top-bar">
          <div class="brand-badge">
            <div class="brand-title">
              <span>${options.pageTitle || "منصة رياضيات الصف الثالث الابتدائي"}</span>
              <span class="brand-pill" id="headerYearBadge"></span>
            </div>
            <div class="brand-sub" id="headerMeta"></div>
          </div>
          <div class="top-actions">
            ${homeLinkHTML}
            <button class="icon-btn" id="btnGuide" title="التعريف المختصر وكيفية الاستعمال">❓ دليل</button>
            <button class="icon-btn" id="btnTheme" title="تبديل السمة اللونية">☀️ نهاري</button>
            <button class="icon-btn" id="btnNums" title="اختيار الأرقام الهندية أو العربية مع مثال بصري">🔢 هندية</button>
            <button class="icon-btn" id="btnReach" title="خفض المحتوى لمتناول يد التلميذ">🧒 خفض</button>
            <button class="icon-btn" id="btnSound" title="الصوت">🔊</button>
            <button class="icon-btn" id="btnFull" title="وضع العرض الكامل الآمن">⛶</button>
          </div>
        </header>
        <main class="main-area" id="mainArea"></main>
      </div>

      <aside class="scroll-helper" id="scrollHelper" aria-label="أزرار تسهيل الصعود والنزول">
        <button class="scroll-btn mini-toggle" id="btnToggleScrollHelper" title="طي أو توسيع">−</button>
        <div class="scroll-body">
          <button class="scroll-btn" id="btnScrollTop" title="أعلى الصفحة">⏫</button>
          <button class="scroll-btn" id="btnScrollUp" title="صعود">▲</button>
          <div class="scroll-meter" id="scrollMeter" title="اسحب للانتقال السريع">
            <div class="scroll-meter-rail"><div class="scroll-meter-fill" id="scrollMeterFill"></div></div>
          </div>
          <button class="scroll-btn" id="btnScrollDown" title="نزول">▼</button>
          <button class="scroll-btn" id="btnScrollBottom" title="أسفل الصفحة">⏬</button>
        </div>
      </aside>

      <div class="modal-backdrop hidden" id="numModal" role="dialog" aria-modal="true">
        <div class="modal-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <h3 style="margin:0;color:var(--accent-color);">اختيار نظام الأرقام (مع مثال بصري)</h3>
            <button class="icon-btn" id="btnCloseNumModal">✖ إغلاق</button>
          </div>
          <div class="num-picker-grid" id="modalNumGrid"></div>
        </div>
      </div>

      <div class="modal-backdrop hidden" id="guideModal" role="dialog" aria-modal="true">
        <div class="modal-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <h3 style="margin:0;color:var(--accent-color);">❓ دليل المنصة التعليمية</h3>
            <button class="icon-btn" id="btnCloseGuide">✖ إغلاق</button>
          </div>
          <div class="guide-section">
            <div class="guide-title">🎯 نبذة مختصرة</div>
            <div style="font-size:0.88rem;line-height:1.6;font-weight:600;">
              منصة تعليمية تفاعلية شاملة لجميع فصول كتاب الرياضيات للصف الثالث الابتدائي العراقي (٩ فصول و٥٧ درساً)، تعمل دون إنترنت على الهواتف والحواسيب وشاشات العرض التفاعلية.
            </div>
          </div>
          ${guideExtra}
          <div class="guide-section">
            <div class="guide-title">🧭 كيفية الاستعمال السريع</div>
            <ul class="guide-list">
              <li><strong>التمرير اللمسي الحر:</strong> مرّر بإصبعك صعوداً ونزولاً في أي مكان خارج القطع القابلة للسحب، أو استخدم أزرار الأسهم العائمة يسار الشاشة (بنقرة أو ضغط مطوّل أو سحب المؤشر).</li>
              <li><strong>الأرقام الهندية والعربية:</strong> اضغط زر <strong>🔢</strong> في الأعلى لاختيار نوع الأرقام مع مثال بصري مباشر.</li>
              <li><strong>السمات والعرض الصفي:</strong> بدّل بين الداكن والنهاري المضاد للوهج والتباين الفائق، واستخدم <strong>🧒 خفض</strong> و<strong>⛶</strong> للشاشات الكبيرة.</li>
              <li><strong>المتابعة والطباعة:</strong> افتح تبويب <strong>👨‍🏫 للمعلم</strong> مباشرة دون رمز تحقق لتسجيل اسم التلميذ ومتابعة الدقة وطباعة أوراق عمل A4.</li>
            </ul>
          </div>
          <div class="btn-row">
            <button class="btn btn-primary" id="btnGuideTestVoice">🔊 جرّب النطق العربي</button>
            <button class="btn btn-secondary" id="btnGuideOk">فهمت، ابدأ الآن</button>
          </div>
          <div style="font-size:0.78rem;color:var(--text-muted);text-align:center;font-weight:700;" id="guideIdentityFoot"></div>
        </div>
      </div>

      ${bottomNavHTML}
      <section id="printSheet"></section>
    `;

    /* ربط الأحداث الموحّدة */
    document.getElementById("btnTheme").onclick = () => {
      state.theme = state.theme === "dark" ? "light" : (state.theme === "light" ? "contrast" : "dark");
      saveState(); syncShellVisuals();
    };
    document.getElementById("btnReach").onclick = () => { state.childReach = !state.childReach; saveState(); syncShellVisuals(); };
    document.getElementById("btnSound").onclick = () => { state.soundOn = !state.soundOn; saveState(); syncShellVisuals(); };
    document.getElementById("btnFull").onclick = () => setSafeFullscreen(!appFullscreenActive);
    document.getElementById("btnExitFull").onclick = () => setSafeFullscreen(false);

    document.getElementById("btnNums").onclick = () => {
      const grid = document.getElementById("modalNumGrid");
      grid.innerHTML = renderNumeralCardsHTML();
      bindNumeralCards(grid, true);
      document.getElementById("numModal").classList.remove("hidden");
    };
    document.getElementById("btnCloseNumModal").onclick = () => document.getElementById("numModal").classList.add("hidden");
    document.getElementById("numModal").addEventListener("click", e => {
      if (e.target.id === "numModal") document.getElementById("numModal").classList.add("hidden");
    });

    const guideModal = document.getElementById("guideModal");
    document.getElementById("btnGuide").onclick = () => guideModal.classList.remove("hidden");
    document.getElementById("btnCloseGuide").onclick = () => guideModal.classList.add("hidden");
    document.getElementById("btnGuideOk").onclick = () => guideModal.classList.add("hidden");
    guideModal.addEventListener("click", e => { if (e.target.id === "guideModal") guideModal.classList.add("hidden"); });
    document.getElementById("btnGuideTestVoice").onclick = () => {
      speakArabic("أهلاً بكم في منصة رياضيات الصف الثالث الابتدائي التفاعلية", null, true);
    };

    /* أداة التمرير العائمة */
    bindHoldScroll(document.getElementById("btnScrollUp"), -1);
    bindHoldScroll(document.getElementById("btnScrollDown"), 1);
    document.getElementById("btnScrollTop").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    document.getElementById("btnScrollBottom").onclick = () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
    document.getElementById("btnToggleScrollHelper").onclick = () => {
      state.scrollHelperCollapsed = !state.scrollHelperCollapsed;
      saveState(); syncShellVisuals();
    };

    const meter = document.getElementById("scrollMeter");
    let scrubbing = false;
    function scrubTo(e) {
      const rect = meter.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      const maxS = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({ top: Math.round(ratio * maxS), behavior: "auto" });
    }
    meter.addEventListener("pointerdown", e => { e.preventDefault(); scrubbing = true; try { meter.setPointerCapture(e.pointerId); } catch (_) {} scrubTo(e); });
    meter.addEventListener("pointermove", e => { if (!scrubbing) return; e.preventDefault(); scrubTo(e); });
    function endScrub(e) { if (!scrubbing) return; scrubbing = false; try { meter.releasePointerCapture(e.pointerId); } catch (_) {} }
    meter.addEventListener("pointerup", endScrub);
    meter.addEventListener("pointercancel", endScrub);

    window.addEventListener("scroll", updateScrollHelper, { passive: true });
    window.addEventListener("resize", updateScrollHelper, { passive: true });

    window.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        if (appFullscreenActive) setSafeFullscreen(false);
        document.getElementById("numModal").classList.add("hidden");
        guideModal.classList.add("hidden");
      }
    });

    if (hasTabs && typeof options.onTabChange === "function") {
      document.querySelectorAll("#bottomNav .nav-btn").forEach(btn => {
        btn.onclick = () => {
          document.querySelectorAll("#bottomNav .nav-btn").forEach(b => b.classList.toggle("active", b === btn));
          window.scrollTo({ top: 0, behavior: "instant" });
          options.onTabChange(btn.dataset.tab);
          setTimeout(updateScrollHelper, 90);
        };
      });
    }

    syncShellVisuals();
    setTimeout(updateScrollHelper, 120);
    console.log("تم تحميل النواة المشتركة لمنصة رياضيات الصف الثالث بنجاح.");
    return document.getElementById("mainArea");
  }

  /* لوحة المعلم وولي الأمر الموحّدة (مباشرة دون مسألة حسابية) */
  function renderTeacherPanel(container, cfg = {}) {
    const chId = cfg.chapterId || null;
    const stats = chId ? getChapterStats(chId) : getGlobalStats();
    const errorEntries = chId ? Object.entries(stats.errorsBySkill || {}) : [];

    container.innerHTML = `
      <div class="identity-card">
        <div style="font-size:1.05rem;font-weight:900;color:var(--accent-color);">🏫 بطاقة المعلم والصف المثبتة</div>
        <div class="identity-row">
          <span>👨‍🏫 ${IDENTITY.roleAndName}</span>
          <span>🏛️ ${IDENTITY.school}</span>
          <span>📚 ${IDENTITY.className} — ${fmtNum(IDENTITY.year)}</span>
          <span dir="ltr">📞 ${fmtNum(IDENTITY.phone)}</span>
        </div>
        <div class="btn-row" style="margin-top:4px;">
          <a class="btn btn-primary" href="tel:${IDENTITY.phone}">📞 اتصال بالمعلم</a>
          <a class="btn btn-success" href="https://wa.me/964${IDENTITY.phone.replace(/^0/, "")}" target="_blank" rel="noopener">💬 تواصل عبر واتساب</a>
        </div>
      </div>

      <div class="panel">
        <h3 class="panel-title">١. اختيار نظام الأرقام (مع مثال بصري)</h3>
        <div class="num-picker-grid" id="teacherNumGrid">${renderNumeralCardsHTML()}</div>
      </div>

      <div class="panel">
        <h3 class="panel-title">٢. اختبار وتشخيص النطق العربي</h3>
        <div style="font-size:0.86rem;color:var(--text-muted);font-weight:700;" id="speechDiagBox">${getSpeechDiagnosticText()}</div>
        <button class="btn btn-primary" id="btnTeacherTestSpeech">🔊 اختبار النطق العربي الآن</button>
      </div>

      <div class="panel">
        <h3 class="panel-title">٣. اسم التلميذ النشط وإعدادات الجلسة</h3>
        <div class="form-grid">
          <label class="field">اسم التلميذ (يُدرج في التقرير وورقة العمل)
            <input id="inActiveStudent" value="${state.activeStudent}" placeholder="مثال: علي حسن" />
          </label>
          <label class="field">المؤقت التنازلي للمسابقة الصفية
            <select id="inRaceTimer">
              <option value="0" ${state.raceTimerSec === 0 ? "selected" : ""}>بلا مؤقت</option>
              <option value="15" ${state.raceTimerSec === 15 ? "selected" : ""}>${fmtNum(15)} ثانية</option>
              <option value="30" ${state.raceTimerSec === 30 ? "selected" : ""}>${fmtNum(30)} ثانية</option>
            </select>
          </label>
        </div>
        <button class="btn btn-primary" id="btnSaveStudent">💾 حفظ إعدادات الجلسة</button>
      </div>

      <div class="panel">
        <h3 class="panel-title">٤. الإحصاءات التشخيصية ${chId ? "(لهذا الفصل)" : "(لكامل الكتاب)"}</h3>
        <div class="stats-grid">
          <div class="stat-box"><div class="stat-val">${fmtNum(stats.stars)}</div><div class="stat-lbl">النجوم المكتسبة</div></div>
          <div class="stat-box"><div class="stat-val">${fmtNum(stats.attempts)}</div><div class="stat-lbl">إجمالي المحاولات</div></div>
          <div class="stat-box"><div class="stat-val">${fmtNum(stats.acc)}%</div><div class="stat-lbl">نسبة الإتقان</div></div>
          <div class="stat-box"><div class="stat-val">${fmtNum(stats.avgSec)} ث</div><div class="stat-lbl">متوسط زمن الإجابة</div></div>
        </div>
        ${errorEntries.length ? `
          <div style="font-size:0.85rem;font-weight:800;color:var(--text-muted);">توزيع الأخطاء حسب المهارة:</div>
          <div class="stats-grid">
            ${errorEntries.map(([k, v]) => `
              <div class="stat-box"><div class="stat-val" style="color:var(--coral-red);">${fmtNum(v)}</div><div class="stat-lbl">${k}</div></div>
            `).join("")}
          </div>
        ` : ""}
        <div class="btn-row">
          <button class="btn btn-secondary" id="btnExportCsvPanel">📊 تصدير السجل (CSV)</button>
          <button class="btn btn-danger" id="btnResetStatsPanel">🗑️ تصفير الإحصاءات</button>
        </div>
      </div>

      ${cfg.worksheetSectionHTML ? `<div class="panel" id="customWorksheetPanel">${cfg.worksheetSectionHTML}</div>` : ""}
    `;

    bindNumeralCards(document.getElementById("teacherNumGrid"), false);

    document.getElementById("btnTeacherTestSpeech").onclick = () => {
      document.getElementById("speechDiagBox").textContent = getSpeechDiagnosticText();
      speakArabic("مرحباً يا بطل، أنت جاهز لحل تمارين الرياضيات", null, true);
    };

    document.getElementById("btnSaveStudent").onclick = () => {
      state.activeStudent = document.getElementById("inActiveStudent").value.trim();
      state.raceTimerSec = Number(document.getElementById("inRaceTimer").value);
      saveState();
      playSuccess();
      showToast("تم حفظ اسم التلميذ وإعدادات الجلسة بنجاح.");
    };

    document.getElementById("btnExportCsvPanel").onclick = () => exportCSV(chId);

    document.getElementById("btnResetStatsPanel").onclick = () => {
      if (chId) {
        state.chapterProgress[chId] = {
          stars: 0, completedLessons: [], attempts: 0, correct: 0, totalResponseSec: 0, errorsBySkill: {}
        };
      } else {
        const fresh = buildDefaultState();
        state.chapterProgress = fresh.chapterProgress;
        state.history = [];
      }
      saveState();
      showToast("تم تصفير الإحصاءات بنجاح.");
      renderTeacherPanel(container, cfg);
    };

    if (typeof cfg.onWorksheetMount === "function") {
      cfg.onWorksheetMount(document.getElementById("customWorksheetPanel"));
    }
    setTimeout(updateScrollHelper, 90);
  }

  function getQueryParam(name) {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get(name);
    } catch (_) {
      return null;
    }
  }

  function setActiveNav(tabId) {
    document.querySelectorAll("#bottomNav .nav-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.tab === tabId);
    });
  }

  /* تصدير الواجهة البرمجية الموحّدة */
  window.MathCore = {
    IDENTITY,
    CURRICULUM,
    get state() { return state; },
    saveState,
    onUIChange(fn) { uiChangeListeners.push(fn); },
    fmtNum,
    toWesternDigits,
    parseUserNum,
    numberToArabicWords,
    playTone,
    playTick,
    playSuccess,
    playFanfare,
    playError,
    speakArabic,
    getSpeechDiagnosticText,
    showToast,
    recordAttempt,
    markLessonDone,
    addStars,
    getChapterStats,
    getGlobalStats,
    exportCSV,
    renderMascotSVG,
    renderNumeralCardsHTML,
    bindNumeralCards,
    printWorksheet,
    mountShell,
    renderTeacherPanel,
    updateScrollHelper,
    setActiveNav,
    getQueryParam
  };
})();