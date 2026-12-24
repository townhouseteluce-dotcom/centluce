/* CENTLUCE wkhousing.com — 2026-12-24 v3 초압축 허브 공통 스크립트
   (compact header drawer · 방문 전 사전예약 팝업 · 현장 영상 미리보기 · 10초 미니 계산기)
   모든 기능은 요소 존재 여부를 가드합니다. */
(function(){
  "use strict";

  /* ---------- compact header drawer ---------- */
  var burger = document.getElementById('chBurger');
  var drawer = document.getElementById('chDrawer');
  var scrim = document.getElementById('chScrim');
  var drawerX = document.getElementById('chDrawerX');
  if (burger && drawer){
    var openDrawer = function(){
      drawer.classList.add('open');
      if (scrim) scrim.classList.add('open');
      burger.setAttribute('aria-expanded','true');
      document.body.style.overflow = 'hidden';
    };
    var closeDrawer = function(){
      drawer.classList.remove('open');
      if (scrim) scrim.classList.remove('open');
      burger.setAttribute('aria-expanded','false');
      document.body.style.overflow = '';
    };
    burger.addEventListener('click', function(){
      if (drawer.classList.contains('open')) closeDrawer(); else openDrawer();
    });
    if (drawerX) drawerX.addEventListener('click', closeDrawer);
    if (scrim) scrim.addEventListener('click', closeDrawer);
    drawer.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('a')) closeDrawer(); });
    window.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeDrawer(); });
  }

  /* ---------- 첫 접속 방문 안내 팝업 (sessionStorage · 닫기/오늘 그만 보기) ---------- */
  (function(){
    var pop = document.getElementById('visitPop');
    if (!pop) return;
    var card = document.getElementById('visitPopCard');
    var xBtn = document.getElementById('visitPopX');
    var closeBtn = document.getElementById('visitPopClose');
    var todayBtn = document.getElementById('visitPopToday');
    var KEY = 'centluce.visitPop.hidden';
    var lastFocus = null;

    function hidden(){
      try { return window.sessionStorage.getItem(KEY) === '1'; } catch (err) { return false; }
    }
    function remember(){
      try { window.sessionStorage.setItem(KEY, '1'); } catch (err) {}
    }
    function openPop(){
      if (pop.classList.contains('open')) return;
      lastFocus = document.activeElement;
      pop.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (card && card.focus) card.focus({preventScroll:true});
    }
    function closePop(mark){
      if (!pop.classList.contains('open')) return;
      if (mark) remember();
      pop.classList.remove('open');
      var dr = document.getElementById('chDrawer');
      document.body.style.overflow = (dr && dr.classList.contains('open')) ? 'hidden' : '';
      if (lastFocus && lastFocus.focus) lastFocus.focus({preventScroll:true});
      lastFocus = null;
    }

    if (xBtn) xBtn.addEventListener('click', function(){ closePop(true); });
    if (closeBtn) closeBtn.addEventListener('click', function(){ closePop(true); });
    if (todayBtn) todayBtn.addEventListener('click', function(){ closePop(true); });
    pop.addEventListener('click', function(e){ if (e.target === pop) closePop(true); });
    window.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && pop.classList.contains('open')) closePop(true);
    });
    pop.addEventListener('keydown', function(e){
      if (e.key !== 'Tab' || !card) return;
      var f = card.querySelectorAll('button, a[href]');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    });
    Array.prototype.forEach.call(pop.querySelectorAll('a[href^="/"]'), function(a){
      a.addEventListener('click', function(){ remember(); });
    });

    if (!hidden()) openPop();
  })();

  /* ---------- 현장 영상 미리보기 (무음 반복 · 화면에 들어오면 재생 · 누르면 정지) ---------- */
  (function(){
    var clips = Array.prototype.slice.call(document.querySelectorAll('.tour-clip-video'));
    if (!clips.length) return;
    var reducedClips = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function playClip(c){ var pr = c.play(); if (pr && pr.catch) pr.catch(function(){}); }
    clips.forEach(function(c){
      c.addEventListener('error', function(){ c.style.display = 'none'; }, true);
      c.addEventListener('click', function(){
        if (c.paused){ c.dataset.userPaused = ''; playClip(c); }
        else { c.dataset.userPaused = '1'; c.pause(); }
      });
    });
    if (reducedClips || !('IntersectionObserver' in window)) return;
    var io2 = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        var c = en.target;
        if (en.intersectionRatio >= 0.35){ if (!c.dataset.userPaused) playClip(c); }
        else { c.pause(); }
      });
    }, {threshold:[0, 0.35]});
    clips.forEach(function(c){ io2.observe(c); });
  })();

  /* ---------- 10초 미니 계산기 (실입주금·대출·취등록세) ---------- */
  (function () {
    var root = document.getElementById('hrx-calc');
    if (!root) return;
    var opts = [];
    try { opts = JSON.parse(root.getAttribute('data-options') || '[]'); } catch (e) { opts = []; }
    if (!opts.length) return;
    function $(id) { return document.getElementById(id); }
    var typeSel = $('hrxType'), cashEl = $('hrxCash'), rateEl = $('hrxRate'), termEl = $('hrxTerm');
    var outPrice = $('hrxPrice'), outLoan = $('hrxLoan'), outTax = $('hrxTax'), outPay = $('hrxPay');
    var outPayNote = $('hrxPayNote'), outTaxNote = $('hrxTaxNote'), outTaxSmall = $('hrxTaxSmall');
    var leaseText = root.getAttribute('data-lease') || '임대차 계약이라 취득세 대상이 아닙니다';
    var fine = root.getAttribute('data-fine') || '';
    var outFine = $('hrxFine');
    if (outFine) outFine.textContent = fine;

    function won(m) {
      m = Math.round(m || 0);
      if (m <= 0) return '0원';
      var e = Math.floor(m / 10000), r = m % 10000, s = '';
      if (e > 0) s += e.toLocaleString('ko-KR') + '억 ';
      if (r > 0) s += r.toLocaleString('ko-KR') + '만 ';
      return (s + '원').replace(/\s+/g, ' ').trim();
    }
    function calc() {
      var o = opts[typeSel ? typeSel.selectedIndex : 0] || opts[0];
      var price = Number(o.p) || 0;
      var taxOn = o.tax !== false;
      var cash = Math.max(0, parseFloat(cashEl && cashEl.value) || 0);
      var rate = Math.max(0, parseFloat(rateEl && rateEl.value) || 0);
      var years = parseInt(termEl && termEl.value, 10) || 30;
      var loan = Math.max(0, price - cash);
      var tax = price * 0.011;
      var n = years * 12, mr = rate / 100 / 12, pay = 0;
      if (loan > 0) {
        pay = mr > 0 ? loan * mr * Math.pow(1 + mr, n) / (Math.pow(1 + mr, n) - 1) : loan / n;
      }
      if (outPrice) outPrice.textContent = won(price);
      if (outLoan) outLoan.textContent = loan > 0 ? '약 ' + won(loan) : '없음 (보유 현금으로 충당)';
      if (taxOn) {
        if (outTax) outTax.textContent = '약 ' + won(tax);
        if (outTaxSmall) outTaxSmall.textContent = '1주택 기준 간이 1.1%';
        if (outTaxNote) outTaxNote.textContent = '취득가액의 1.1%로 계산 · 감면·중과·보유 주택 수에 따라 달라질 수 있습니다.';
      } else {
        if (outTax) outTax.textContent = '해당 없음';
        if (outTaxSmall) outTaxSmall.textContent = '임대차 계약 · 취득세 대상 아님';
        if (outTaxNote) outTaxNote.textContent = leaseText + ' · 매매로 취득 시 간이 1.1% ≈ ' + won(tax);
      }
      if (outPay) outPay.textContent = loan > 0 ? '약 ' + won(pay) : '0원';
      if (outPayNote) outPayNote.textContent = years + '년 · 연 ' + (Math.round(rate * 10) / 10).toFixed(1) + '% 원리금균등 기준' + (loan <= 0 ? ' · 대출 없음' : '');
    }
    [typeSel, cashEl, rateEl, termEl].forEach(function (el) {
      if (el) { el.addEventListener('input', calc); el.addEventListener('change', calc); }
    });
    calc();
    var go = document.getElementById('hrxGo');
    if (go) {
      go.addEventListener('click', function () {
        var t = document.getElementById('reserve');
        if (!t) { window.location.href = '/contact/'; return; }
        try { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { location.hash = '#reserve'; }
      });
    }
  })();

  /* ---------- 초간편 관심고객등록 · 방문예약 (문자 앱 연결) ---------- */
  (function () {
    var form = document.getElementById('hubSmsForm');
    if (!form) return;
    var TEL = '01048257879';
    var isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
    var SEP = isIOS ? '&' : '?';
    var nameEl = document.getElementById('hubName');
    var phoneEl = document.getElementById('hubPhone');
    var dateEl = document.getElementById('hubDate');
    var statusEl = document.getElementById('hubFormStatus');
    var fallback = document.getElementById('hubSmsFallback');
    var fallbackText = document.getElementById('hubSmsFallbackText');
    var retry = document.getElementById('hubSmsRetry');
    var copyBtn = document.getElementById('hubSmsCopy');

    if (dateEl) {
      var now = new Date();
      var pad = function (n) { return String(n).padStart(2, '0'); };
      dateEl.min = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (nameEl && nameEl.value || '').trim();
      var phone = (phoneEl && phoneEl.value || '').trim();
      var date = (dateEl && dateEl.value || '').trim();
      if (!name) {
        if (statusEl) statusEl.textContent = '성함을 입력해 주세요.';
        if (nameEl) nameEl.focus();
        return;
      }
      var digits = phone.replace(/[^0-9]/g, '');
      if (digits.length < 9) {
        if (statusEl) statusEl.textContent = '연락처를 다시 확인해 주세요.';
        if (phoneEl) phoneEl.focus();
        return;
      }
      var lines = ['[센트루체 관심고객등록·방문예약]', '성함: ' + name, '연락처: ' + phone];
      if (date) lines.push('방문 희망일: ' + date);
      var text = lines.join('\n');
      var href = 'sms:' + TEL + SEP + 'body=' + encodeURIComponent(text);
      if (retry) retry.setAttribute('href', href);
      if (fallbackText) fallbackText.textContent = text;
      if (statusEl) statusEl.textContent = '문자 앱으로 이동합니다. 전송 버튼을 눌러 주세요.';
      window.location.href = href;
      window.setTimeout(function () {
        if (fallback && !document.hidden) fallback.hidden = false;
      }, 1500);
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = fallbackText ? fallbackText.textContent : '';
        if (!text) return;
        var done = function () { copyBtn.textContent = '복사되었습니다'; };
        function manualSelect() {
          copyBtn.textContent = '내용을 길게 눌러 복사해 주세요';
          var range = document.createRange();
          var sel = window.getSelection();
          if (!sel || !fallbackText) return;
          range.selectNodeContents(fallbackText);
          sel.removeAllRanges();
          sel.addRange(range);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, manualSelect);
        } else {
          manualSelect();
        }
      });
    }
  })();

  /* ---------- 방문 예약 즉시 모달 (#bookModal — 모든 '방문 예약' 버튼에서 그 자리에서 열림, 2026-12-24c) ---------- */
  (function(){
    if (document.getElementById('bookModal')) return;
    var PHONE = '01048257879';
    var PHONE_TEXT = '010-4825-7879';
    var PHONE_TEL = 'tel:+821048257879';
    var WEEK = ['일','월','화','수','목','금','토'];
    var isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
    var SEP = isIOS ? '&' : '?';
    var POP_KEY = 'centluce.visitPop.hidden';

    var pop = document.createElement('div');
    pop.className = 'bm-pop';
    pop.id = 'bookModal';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-modal', 'true');
    pop.setAttribute('aria-labelledby', 'bookModalTitle');
    pop.setAttribute('aria-describedby', 'bookModalDesc');
    pop.innerHTML = [
      '<div class="bm-card" id="bookModalCard" tabindex="-1">',
      '  <button class="bm-x" id="bookModalX" type="button" aria-label="방문 예약 닫기"><svg aria-hidden="true"><use href="#i-close"/></svg></button>',
      '  <span class="bm-badge"><svg aria-hidden="true"><use href="#i-pin"/></svg>용인 센트루체 · 100% 사전예약제</span>',
      '  <h2 class="bm-title" id="bookModalTitle">방문 예약 — <em>문자 한 통이면 끝</em></h2>',
      '  <p class="bm-desc" id="bookModalDesc">용인특례시 처인구 포곡읍 영문리(둔전역 생활권). 상세 지번과 위치는 예약 확인 후 문자로 안내해 드립니다. <b>100% 사전예약제.</b></p>',
      '  <div class="bm-form">',
      '    <div class="bm-row2">',
      '      <div class="field"><label for="bmName">성함 <span class="req">*</span></label><input id="bmName" type="text" autocomplete="name" placeholder="홍길동" maxlength="20"></div>',
      '      <div class="field"><label for="bmPhone">연락처 <span class="req">*</span></label><input id="bmPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="010-0000-0000" maxlength="20"></div>',
      '    </div>',
      '    <div class="field"><label for="bmDate">방문 희망일 <span class="opt">선택 · 오늘 이후</span></label><input id="bmDate" type="date"></div>',
      '  </div>',
      '  <p class="bm-err" id="bmErr" role="alert"></p>',
      '  <a class="btn btn-gold bm-sms" id="bmSms" href="sms:' + PHONE + '"><svg aria-hidden="true"><use href="#i-sms"/></svg>문자로 예약하기 · ' + PHONE_TEXT + '</a>',
      '  <p class="bm-toast" id="bmToast" role="status" aria-live="polite">문자 앱을 여는 중… 안 열리면 아래 문구 복사 후 전송해 주세요</p>',
      '  <div class="bm-tels">',
      '    <a class="btn btn-ghost" href="' + PHONE_TEL + '"><svg aria-hidden="true"><use href="#i-phone"/></svg>전화 직통 ' + PHONE_TEXT + '</a>',
      '  </div>',
      '  <div class="bm-copy-row">',
      '    <button class="bm-copy" id="bmCopy" type="button">예약 문구 복사</button>',
      '    <span class="bm-copy-ok" id="bmCopyOk">복사되었습니다.</span>',
      '  </div>',
      '  <pre class="bm-preview" id="bmPreview" aria-label="문자로 보낼 예약 문구"></pre>',
      '  <p class="bm-note">사이트에는 저장되지 않습니다. 확정은 담당자 확인 후 문자·전화로 안내드립니다.</p>',
      '  <a class="bm-more" id="bmMore" href="/contact/">상세 오시는 길·예약 안내 →</a>',
      '</div>'
    ].join('');
    document.body.appendChild(pop);

    var card = document.getElementById('bookModalCard');
    var xBtn = document.getElementById('bookModalX');
    var nameEl = document.getElementById('bmName');
    var phoneEl = document.getElementById('bmPhone');
    var dateEl = document.getElementById('bmDate');
    var errEl = document.getElementById('bmErr');
    var smsBtn = document.getElementById('bmSms');
    var toastEl = document.getElementById('bmToast');
    var copyBtn = document.getElementById('bmCopy');
    var copyOk = document.getElementById('bmCopyOk');
    var previewEl = document.getElementById('bmPreview');
    var moreLink = document.getElementById('bmMore');

    var isContactPage = /\/contact\/?$/.test(location.pathname);
    if (isContactPage && moreLink) moreLink.setAttribute('href', '#visit');

    function pad(n){ return n < 10 ? '0' + n : '' + n; }
    function ymd(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    if (dateEl){
      try { dateEl.min = ymd(today); } catch(e){}
    }
    function dateLabel(v){
      if (!v) return '미정 (상담 후 조율)';
      var p = String(v).split('-');
      if (p.length !== 3) return v;
      var d = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
      if (isNaN(d.getTime())) return v;
      return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + WEEK[d.getDay()] + ')';
    }
    function buildText(){
      var name = (nameEl.value || '').trim();
      var phone = (phoneEl.value || '').trim();
      return [
        '[센트루체 방문 예약]',
        '현장: 용인특례시 처인구 포곡읍 영문리(둔전역 생활권) 센트루체',
        '성함: ' + (name || '(미입력)'),
        '연락처: ' + (phone || '(미입력)'),
        '방문 희망일: ' + dateLabel(dateEl ? dateEl.value : ''),
        '방문 전 꼭 연락(방문 예약) 부탁드립니다. 100% 사전예약제.'
      ].join('\n');
    }
    function sync(){
      var text = buildText();
      smsBtn.setAttribute('href', 'sms:' + PHONE + SEP + 'body=' + encodeURIComponent(text));
      if (previewEl) previewEl.textContent = text;
    }
    function mark(el, on){ if (el) el.style.borderColor = on ? '#E08A63' : ''; }
    function validate(){
      var name = (nameEl.value || '').trim();
      var phone = (phoneEl.value || '').trim();
      var noName = !name;
      var badPhone = !/^[0-9+\-\s()]{8,}$/.test(phone);
      var badDate = false;
      if (dateEl && dateEl.value){
        var dv = new Date(dateEl.value + 'T00:00:00');
        if (!isNaN(dv.getTime()) && dv.getTime() < today.getTime()) badDate = true;
      }
      mark(nameEl, noName);
      mark(phoneEl, badPhone);
      mark(dateEl, badDate);
      if (errEl){
        if (noName){ errEl.textContent = '성함을 입력해 주세요.'; errEl.classList.add('on'); }
        else if (badPhone){ errEl.textContent = '연락처를 010-0000-0000 형식으로 확인해 주세요.'; errEl.classList.add('on'); }
        else if (badDate){ errEl.textContent = '방문 희망일은 오늘 이후로 골라 주세요.'; errEl.classList.add('on'); }
        else { errEl.classList.remove('on'); errEl.textContent = ''; }
      }
      return { ok: !(noName || badPhone || badDate), focus: noName ? nameEl : (badPhone ? phoneEl : dateEl) };
    }

    var lastFocus = null;
    function openModal(){
      var vp = document.getElementById('visitPop');
      var vpWasOpen = false;
      if (vp && vp.classList.contains('open')){
        vp.classList.remove('open');
        vpWasOpen = true;
        try { window.sessionStorage.setItem(POP_KEY, '1'); } catch(err){}
      }
      var dr = document.getElementById('chDrawer');
      if (dr && dr.classList.contains('open')) dr.classList.remove('open');
      var sc = document.getElementById('chScrim');
      if (sc) sc.classList.remove('open');
      var bg = document.getElementById('chBurger');
      if (bg) bg.setAttribute('aria-expanded', 'false');
      lastFocus = vpWasOpen ? null : document.activeElement;
      pop.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (toastEl) toastEl.classList.remove('on');
      sync();
      try { card.focus({preventScroll:true}); } catch(e){ card.focus(); }
    }
    function closeModal(){
      if (!pop.classList.contains('open')) return;
      pop.classList.remove('open');
      var dr = document.getElementById('chDrawer');
      document.body.style.overflow = (dr && dr.classList.contains('open')) ? 'hidden' : '';
      if (toastEl) toastEl.classList.remove('on');
      if (lastFocus && lastFocus.focus){ try { lastFocus.focus({preventScroll:true}); } catch(e){} }
      lastFocus = null;
    }

    xBtn.addEventListener('click', closeModal);
    pop.addEventListener('click', function(e){ if (e.target === pop) closeModal(); });
    window.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && pop.classList.contains('open')) closeModal();
    });
    pop.addEventListener('keydown', function(e){
      if (e.key !== 'Tab' || !card) return;
      var f = card.querySelectorAll('button, a[href], input, select, textarea');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    });

    [nameEl, phoneEl, dateEl].forEach(function(el){
      if (!el) return;
      el.addEventListener('input', function(){ sync(); if (errEl && errEl.classList.contains('on')) validate(); });
      el.addEventListener('change', sync);
    });

    smsBtn.addEventListener('click', function(e){
      var v = validate();
      if (!v.ok){
        e.preventDefault();
        if (v.focus && v.focus.focus) v.focus.focus();
        return;
      }
      sync();
      if (toastEl) toastEl.classList.add('on');
    });

    copyBtn.addEventListener('click', function(){
      var text = buildText();
      function done(){
        if (!copyOk) return;
        copyOk.classList.add('on');
        setTimeout(function(){ copyOk.classList.remove('on'); }, 2200);
      }
      function fallback(){
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); }
        catch(err){ alert('복사가 지원되지 않는 환경입니다. 아래 문구를 길게 눌러 복사해 주세요.'); }
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(done, fallback);
      } else { fallback(); }
    });

    moreLink.addEventListener('click', function(e){
      if (!isContactPage) return;
      e.preventDefault();
      closeModal();
      var t = document.getElementById('visit');
      if (t){
        try { t.scrollIntoView({ behavior:'smooth', block:'start' }); } catch(err){ location.hash = '#visit'; }
      }
    });

    /* 모든 '방문 예약' 링크(/contact/) → 페이지 이동 대신 이 자리에서 모달 */
    document.addEventListener('click', function(e){
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (!/^\/contact\/?(#.*)?$/.test(href)) return;
      var t = (a.textContent || '').replace(/\s+/g, '');
      if (t.indexOf('방문예약') === -1) return;
      e.preventDefault();
      openModal();
    });

    sync();
  })();
})();
