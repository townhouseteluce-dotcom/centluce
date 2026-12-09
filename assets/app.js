/* CENTLUCE 앞 필지 34평 — 랜딩 페이지 스크립트
   백엔드 없이 동작합니다. 예약 문의는 문자 앱으로 내용을 넘깁니다. */

(function () {
  "use strict";

  var TEL = "01048257879";

  /* ---------- 문자 예약 ---------- */
  var form = document.getElementById("smsForm");
  var status = document.getElementById("formStatus");
  var dateInput = document.getElementById("date");

  if (dateInput) {
    var now = new Date();
    var pad = function (n) { return String(n).padStart(2, "0"); };
    dateInput.min = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = (form.name.value || "").trim();
      var phone = (form.phone.value || "").trim();
      var date = (form.date.value || "").trim();
      var memo = (form.memo.value || "").trim();

      if (!name) {
        status.textContent = "성함을 입력해 주세요.";
        form.name.focus();
        return;
      }
      if (!phone) {
        status.textContent = "연락처를 입력해 주세요.";
        form.phone.focus();
        return;
      }

      var lines = [
        "[센트루체 앞 필지 34평 문의]",
        "성함: " + name,
        "연락처: " + phone
      ];
      if (date) lines.push("방문 희망일: " + date);
      if (memo) lines.push("문의: " + memo);

      var body = encodeURIComponent(lines.join("\n"));
      status.textContent = "문자 앱으로 이동합니다. 전송 버튼을 눌러 주세요.";

      window.location.href = "sms:" + TEL + "?&body=" + body;
    });
  }

  /* ---------- 스크롤 등장 효과 ---------- */
  var targets = document.querySelectorAll(
    ".price-card, .compare, .loc-card, .life-card, .shot, .spec-list li, .plan-main, .visit-phone, .visit-form"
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
