/* CENTLUCE 용인 센트루체 — 랜딩 페이지 스크립트 (2026.12.22 개편)
   백엔드가 없습니다. 예약 문의는 방문객의 문자 앱으로 내용을 넘겨 010-4825-7879에 보내는 방식입니다.
   서버·이메일·웹훅으로 자동 전송되는 알림은 없습니다. */

(function () {
  "use strict";

  var TEL = "01048257879";        /* 문자 수신 번호 (표시: 010-4825-7879) */
  var TEL_TEXT = "010-4825-7879";
  var isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
  var SMS_SEP = isIOS ? "&" : "?";   /* iOS는 sms:번호&body=, Android는 sms:번호?body= */
  var SMS_BODY = "[센트루체 방문 예약 문의] 방문 예약 문의드립니다.";

  /* ---------- 문자 링크 (iOS/Android 호환) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("a[data-sms-link]"), function (a) {
    var body = a.getAttribute("data-sms-body") || SMS_BODY;
    a.setAttribute("href", "sms:" + TEL + SMS_SEP + "body=" + encodeURIComponent(body));
  });

  /* ---------- 문자 예약 ---------- */
  var form = document.getElementById("smsForm");
  var status = document.getElementById("formStatus");
  var fallback = document.getElementById("smsFallback");
  var fallbackText = document.getElementById("smsFallbackText");
  var retry = document.getElementById("smsRetry");
  var copyBtn = document.getElementById("smsCopy");
  var dateInput = document.getElementById("date");

  /* form.name 등은 폼 요소의 이름 접근과 겹치므로 id로 직접 잡는다. */
  var el = {
    name: document.getElementById("name"),
    phone: document.getElementById("phone"),
    date: document.getElementById("date"),
    memo: document.getElementById("memo")
  };

  if (dateInput) {
    var now = new Date();
    var pad = function (n) { return String(n).padStart(2, "0"); };
    dateInput.min = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
  }

  if (form && el.name && el.phone) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = (el.name.value || "").trim();
      var phone = (el.phone.value || "").trim();
      var date = (el.date && el.date.value || "").trim();
      var memo = (el.memo && el.memo.value || "").trim();

      if (!name) {
        status.textContent = "성함을 입력해 주세요.";
        el.name.focus();
        return;
      }

      var digits = phone.replace(/[^0-9]/g, "");
      if (digits.length < 9) {
        status.textContent = "연락처를 다시 확인해 주세요.";
        el.phone.focus();
        return;
      }

      var lines = [
        "[센트루체 방문 예약 문의]",
        "성함: " + name,
        "연락처: " + phone
      ];
      if (date) lines.push("방문 희망일: " + date);
      if (memo) lines.push("문의: " + memo);

      var text = lines.join("\n");
      var href = "sms:" + TEL + SMS_SEP + "body=" + encodeURIComponent(text);

      if (retry) retry.setAttribute("href", href);
      if (fallbackText) fallbackText.textContent = text;
      status.textContent = "문자 앱으로 이동합니다. 전송 버튼을 눌러 주세요.";

      window.location.href = href;

      /* 문자 앱이 열리지 않고 페이지가 그대로 보이면 대체 방법을 띄운다. */
      window.setTimeout(function () {
        if (fallback && !document.hidden) fallback.hidden = false;
      }, 1500);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = fallbackText ? fallbackText.textContent : "";
      if (!text) return;

      var done = function () { copyBtn.textContent = "복사되었습니다"; };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, manualSelect);
      } else {
        manualSelect();
      }

      function manualSelect() {
        var range = document.createRange();
        var sel = window.getSelection();
        if (!sel || !fallbackText) return;
        range.selectNodeContents(fallbackText);
        sel.removeAllRanges();
        sel.addRange(range);
        copyBtn.textContent = "내용을 길게 눌러 복사해 주세요";
      }
    });
  }

  /* ---------- 스크롤 등장 효과 ---------- */
  var targets = document.querySelectorAll(
    ".price-card, .strength-card, .loc-card, .life-card, .ph, .spec-list li, .site-plan-frame, .reel-card, .film-info, .visit-phone, .visit-form, .benefit-list li"
  );

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduce && "IntersectionObserver" in window) {
    targets.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = (Math.min(i % 4, 3) * 60) + "ms";
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    targets.forEach(function (el) { io.observe(el); });
  }
})();

/* ---------- 현장 영상: 히어로 일시정지 · 릴 자동재생/탭 재생 · 사진 확대 ---------- */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 히어로 배경 영상 일시정지/재생 */
  var hero = document.getElementById("heroVideo");
  var heroBtn = document.getElementById("heroToggle");
  if (hero) {
    hero.muted = true;
    if (reduce) {
      try { hero.pause(); } catch (e) {}
    }
    if (heroBtn) {
      heroBtn.addEventListener("click", function () {
        if (hero.paused) {
          var p = hero.play();
          if (p && p.catch) p.catch(function () {});
          heroBtn.textContent = "Ⅱ";
          heroBtn.setAttribute("aria-pressed", "false");
          heroBtn.setAttribute("aria-label", "현장 영상 일시정지");
        } else {
          hero.pause();
          heroBtn.textContent = "▶";
          heroBtn.setAttribute("aria-pressed", "true");
          heroBtn.setAttribute("aria-label", "현장 영상 재생");
        }
      });
    }
  }

  /* 현장 영상 릴(세로 카드) — 화면에 들어오면 자동 재생, 벗어나면 정지 */
  var reels = Array.prototype.slice.call(document.querySelectorAll(".reel-video"));

  reels.forEach(function (v) {
    v.muted = true;
    v.setAttribute("muted", "");
    var frame = v.closest(".reel-frame");
    var btn = frame ? frame.querySelector(".reel-btn") : null;

    function sync() {
      if (btn) {
        var paused = v.paused;
        btn.textContent = paused ? "▶" : "Ⅱ";
        btn.setAttribute("aria-pressed", paused ? "true" : "false");
        btn.setAttribute("aria-label", paused ? "영상 재생" : "영상 일시정지");
      }
    }

    v.addEventListener("play", sync);
    v.addEventListener("pause", sync);
    sync();

    if (btn) {
      btn.addEventListener("click", function () {
        if (v.paused) {
          var p = v.play();
          if (p && p.catch) p.catch(function () {});
        } else {
          v.pause();
        }
      });
    }

    if (reduce || !("IntersectionObserver" in window)) return;

    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var p = v.play();
          if (p && p.catch) p.catch(function () {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.35 });

    seen.observe(v);
  });

  /* ---------- 사진 확대 보기(라이트박스) ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  if (lb && lbImg && typeof lb.showModal === "function") {
    document.querySelectorAll(".ph[data-lightbox]").forEach(function (fig) {
      fig.setAttribute("role", "button");
      fig.setAttribute("tabindex", "0");
      fig.addEventListener("click", function () { openLb(fig); });
      fig.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(fig); }
      });
    });

    function openLb(fig) {
      var img = fig.querySelector("img");
      var src = fig.getAttribute("data-src") || (img ? img.currentSrc || img.src : "");
      var cap = fig.getAttribute("data-cap") || (fig.querySelector("figcaption") ? fig.querySelector("figcaption").textContent : "");
      lbImg.src = src;
      lbImg.alt = img ? img.alt : cap;
      if (lbCap) lbCap.textContent = cap;
      lb.showModal();
      document.documentElement.classList.add("bn-lock");
    }
    function closeLb() {
      if (lb.open) lb.close();
      document.documentElement.classList.remove("bn-lock");
    }
    lb.addEventListener("close", function () { document.documentElement.classList.remove("bn-lock"); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    lb.querySelectorAll("[data-lb-close]").forEach(function (b) { b.addEventListener("click", closeLb); });
  }
})();

/* ---------- 혜택 팝업 (선착순 3세대 풀옵션+태양광 3kW · 사전 상담 예약 고객 한정) ---------- */
(function () {
  "use strict";

  var dlg = document.getElementById("benefitDialog");
  if (!dlg || typeof dlg.showModal !== "function") return;

  var KEY = "centluce.benefit.hiddenOn";

  function todayKey() {
    var d = new Date();
    var p = function (n) { return String(n).padStart(2, "0"); };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }

  function setHidden() {
    try { window.localStorage.setItem(KEY, todayKey()); } catch (e) { /* 저장이 막힌 브라우저는 무시 */ }
  }
  function isHiddenToday() {
    try { return window.localStorage.getItem(KEY) === todayKey(); } catch (e) { return false; }
  }

  function openDialog() {
    if (dlg.open) return;
    dlg.showModal();
    document.documentElement.classList.add("bn-lock");
    var first = dlg.querySelector("[data-bn-close]");
    if (first) first.focus();
  }

  function closeDialog() {
    if (dlg.open) dlg.close();
    document.documentElement.classList.remove("bn-lock");
  }

  dlg.addEventListener("close", function () {
    document.documentElement.classList.remove("bn-lock");
  });

  /* 바깥(백드롭) 클릭으로 닫기 */
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg) closeDialog();
  });

  dlg.querySelectorAll("[data-bn-close]").forEach(function (btn) {
    btn.addEventListener("click", closeDialog);
  });

  var todayBtn = dlg.querySelector("[data-bn-today]");
  if (todayBtn) {
    todayBtn.addEventListener("click", function () {
      setHidden();
      closeDialog();
    });
  }

  /* 방문 예약 문의 — 팝업을 닫고 예약 섹션으로 이동 */
  var smsLink = dlg.querySelector("[data-bn-sms]");
  if (smsLink) {
    smsLink.addEventListener("click", function (e) {
      e.preventDefault();
      closeDialog();
      var target = document.getElementById("visit");
      if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* 푸터의 '혜택 다시 보기' */
  var reopen = document.getElementById("benefitOpen");
  if (reopen) reopen.addEventListener("click", openDialog);

  /* 2026-12-24 v3 허브: 자동 팝업은 body[data-benefit-auto="on"]인 페이지에서만 띄운다. */
  if (document.body.getAttribute("data-benefit-auto") === "on" && !isHiddenToday()) {
    window.setTimeout(openDialog, 700);
  }
})();
