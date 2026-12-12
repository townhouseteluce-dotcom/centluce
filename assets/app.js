/* CENTLUCE 용인 포곡 — 랜딩 페이지 스크립트
   백엔드가 없습니다. 예약 문의는 방문객의 문자 앱으로 내용을 넘겨 010-4825-7879에 보내는 방식입니다.
   서버·이메일·웹훅으로 자동 전송되는 알림은 없습니다. */

(function () {
  "use strict";

  var TEL = "01048257879";        /* 문자 수신 번호 (표시: 010-4825-7879) */
  var TEL_TEXT = "010-4825-7879";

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
      var href = "sms:" + TEL + "?&body=" + encodeURIComponent(text);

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
    ".lead-price, .price-box, .strength-card, .loc-card, .life-card, .shot, .spec-list li, .plan-main, .video-card, .visit-phone, .visit-form"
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
