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
})();
