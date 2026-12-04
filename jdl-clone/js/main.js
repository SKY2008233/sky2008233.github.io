/* 京东物流官网复刻 - 交互脚本 */
(function () {
  'use strict';

  /* ---------- 移动端菜单 ---------- */
  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('navToggle');
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      nav.classList.toggle('is-open');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('is-open');
    });
  }

  /* ---------- 服务 Tab ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.panel'));

  function activateTab(index) {
    tabs.forEach(function (t, i) {
      t.classList.toggle('is-active', i === index);
    });
    panels.forEach(function (p, i) {
      p.hidden = i !== index;
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      activateTab(i);
      var el = document.querySelector('.panel[data-panel="' + i + '"]');
      if (el) el.style.animation = 'none', el.offsetHeight, (el.style.animation = '');
    });
  });

  /* ---------- Tab 左右箭头 ---------- */
  var tabsBox = document.getElementById('tabs');
  var prevBtn = document.getElementById('tabPrev');
  var nextBtn = document.getElementById('tabNext');

  function updateArrows() {
    if (!tabsBox) return;
    var max = tabsBox.scrollWidth - tabsBox.clientWidth - 1;
    if (prevBtn) prevBtn.disabled = tabsBox.scrollLeft <= 0;
    if (nextBtn) nextBtn.disabled = tabsBox.scrollLeft >= max;
  }

  function scrollTabs(dir) {
    if (!tabsBox) return;
    tabsBox.scrollBy({ left: dir * tabsBox.clientWidth * 0.6, behavior: 'smooth' });
  }

  if (prevBtn) prevBtn.addEventListener('click', function () { scrollTabs(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { scrollTabs(1); });
  if (tabsBox) {
    tabsBox.addEventListener('scroll', updateArrows);
    window.addEventListener('resize', updateArrows);
    updateArrows();
  }

  /* ---------- 数字滚动 ---------- */
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
  var counted = new WeakSet();

  function runCount(el) {
    if (counted.has(el)) return;
    counted.add(el);
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var start = null;
    var dur = 1200;

    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.round(target * eased);
      el.textContent = val.toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString('en-US');
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCount(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(function (c) { io.observe(c); });
  }

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById('toTop');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 运单查询（演示） ---------- */
  var trackForm = document.getElementById('trackForm');
  var trackInput = document.getElementById('trackInput');
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-show');
    }, 2000);
  }

  if (trackForm) {
    trackForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = (trackInput.value || '').trim();
      if (!val) {
        showToast('请输入运单号或包裹号');
        trackInput.focus();
        return;
      }
      showToast('正在查询单号：' + val.split('').slice(0, 24).join(''));
    });
  }

  /* ---------- 导航高亮 ---------- */
  var sections = ['services', 'solutions', 'network', 'news', 'footer'];
  var navItems = Array.prototype.slice.call(document.querySelectorAll('.nav__item'));

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          var idx = sections.indexOf(id);
          navItems.forEach(function (item, i) {
            item.classList.toggle('is-active', i === idx + 1);
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------- 滚动入场 ---------- */
  var revealEls = Array.prototype.slice.call(
    document.querySelectorAll('.panel__card, .news-card, .stat, .solution-copy, .circle')
  );
  revealEls.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
  });

  if ('IntersectionObserver' in window) {
    var reveal = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          el.style.opacity = '1';
          el.style.transform = 'none';
          reveal.unobserve(el);
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) { reveal.observe(el); });
  } else {
    revealEls.forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

  // 兜底：3 秒后仍未显示的模块直接显示，避免动画异常导致内容空白
  setTimeout(function () {
    revealEls.forEach(function (el) {
      if (el.style.opacity === '0') {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
    });
  }, 3000);
})();
