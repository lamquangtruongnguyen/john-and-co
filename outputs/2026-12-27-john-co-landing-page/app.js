(() => {
  'use strict';

  var COPY = {
    en: {
      loc: 'Saigon · Remote',
      intro: 'Independent studio for design, software, writing, film, and analytical research — built carefully for growing teams.',
      row_0_title: 'Brand & Print',
      row_0_sub: 'Menus, banners, business cards, print decks',
      row_1_title: 'Web & Software',
      row_1_sub: 'Websites, storefronts, booking flows, internal tools',
      row_2_title: 'Copywriting',
      row_2_sub: 'Web copy, video scripts, founder editorial notes',
      row_3_title: 'Video & Social',
      row_3_sub: 'Short films, social reels, crisp campaign cuts',
      row_4_title: 'Financial Research*',
      row_4_sub: 'Financial models, analytical memos, sector briefs',
      plate_0: 'Print & Identity',
      plate_1: 'Web & Systems',
      plate_2: 'Editorial & Voice',
      plate_3: 'Film & Social',
      plate_4: 'Research & Models',
      disclaimer: '*Financial work is analytical research only.',
      copyright: '© 2026 John & Co.',
      indexLabel: 'Studio index',
      langGroupLabel: 'Language',
      toDarkLabel: 'Switch to dark theme',
      toLightLabel: 'Switch to light theme'
    },
    vi: {
      loc: 'Sài Gòn · Từ xa',
      intro: 'Thiết kế, phần mềm, nội dung, video và nghiên cứu phân tích — làm việc trực tiếp cùng anh/chị tại John & Co.',
      row_0_title: 'Thương hiệu & In ấn',
      row_0_sub: 'Thực đơn, băng rôn, danh thiếp, bộ tài liệu in',
      row_1_title: 'Web & Phần mềm',
      row_1_sub: 'Trang web, cửa hàng số, đặt lịch, công cụ nội bộ',
      row_2_title: 'Viết nội dung',
      row_2_sub: 'Nội dung web, kịch bản video, bài biên tập',
      row_3_title: 'Video & Mạng xã hội',
      row_3_sub: 'Phim ngắn, reels, ấn phẩm cắt dựng chiến dịch',
      row_4_title: 'Nghiên cứu tài chính*',
      row_4_sub: 'Mô hình số liệu, bản ghi nhớ phân tích, tổng quan ngành',
      plate_0: 'In ấn & Nhận diện',
      plate_1: 'Web & Hệ thống',
      plate_2: 'Biên tập & Giọng văn',
      plate_3: 'Hình ảnh & Chiến dịch',
      plate_4: 'Nghiên cứu & Mô hình',
      disclaimer: '*Hạng mục tài chính chỉ phục vụ nghiên cứu phân tích.',
      copyright: '© 2026 John & Co.',
      indexLabel: 'Danh mục dịch vụ',
      langGroupLabel: 'Ngôn ngữ',
      toDarkLabel: 'Chuyển sang giao diện tối',
      toLightLabel: 'Chuyển sang giao diện sáng'
    }
  };

  var docEl = document.documentElement;
  var reduceMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var colorSchemeQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (err) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (err) {}
  }

  function normalizeLang(raw) {
    return /^vi\b/i.test((raw || '').trim()) ? 'vi' : 'en';
  }

  function isDark() {
    return docEl.getAttribute('data-theme') === 'dark';
  }

  function prefersReducedMotion() {
    return Boolean(reduceMotionQuery && reduceMotionQuery.matches);
  }

  function init() {
    var root = document.querySelector('.c3-root');
    if (!root) return;

    var themeBtn = root.querySelector('[data-theme-toggle]');
    var langGroup = root.querySelector('.c3-lang-group');
    var langBtns = Array.prototype.slice.call(root.querySelectorAll('[data-lang]'));
    var indexEl = root.querySelector('[data-c3-index]');
    var rows = Array.prototype.slice.call(root.querySelectorAll('.c3-row'));
    var plates = Array.prototype.slice.call(root.querySelectorAll('.c3-plate'));
    var counterEl = root.querySelector('[data-c3-counter]');
    var captionEl = root.querySelector('[data-c3-caption]');

    var total = plates.length;
    var totalStr = String(total).padStart(2, '0');
    var activeIdx = 0;
    var currentLang = normalizeLang(docEl.getAttribute('lang'));
    var langTimer = null;

    function updateThemeButton() {
      if (!themeBtn) return;
      var dark = isDark();
      var dict = COPY[currentLang];
      themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      themeBtn.setAttribute('aria-label', dark ? dict.toLightLabel : dict.toDarkLabel);
    }

    function setTheme(nextTheme, persist) {
      if (nextTheme === 'dark') {
        docEl.setAttribute('data-theme', 'dark');
      } else {
        docEl.removeAttribute('data-theme');
      }
      if (persist) {
        writeStorage('jc-theme', nextTheme);
      }
      updateThemeButton();
    }

    function findRowByIdx(idx) {
      for (var i = 0; i < rows.length; i++) {
        if (Number(rows[i].getAttribute('data-plate-idx')) === idx) return rows[i];
      }
      return null;
    }

    function syncCaption(idx) {
      var row = findRowByIdx(idx);
      if (!row || !captionEl) return;
      captionEl.setAttribute('data-i18n', 'plate_' + idx);
      var text = currentLang === 'vi'
        ? row.getAttribute('data-caption-vi')
        : row.getAttribute('data-caption-en');
      if (text) {
        captionEl.textContent = text;
      }
    }

    function applyLanguage(lang) {
      var dict = COPY[lang] || COPY.en;
      currentLang = lang;
      docEl.setAttribute('lang', lang);

      var nodes = root.querySelectorAll('[data-i18n]');
      for (var i = 0; i < nodes.length; i++) {
        var key = nodes[i].getAttribute('data-i18n');
        if (Object.prototype.hasOwnProperty.call(dict, key)) {
          nodes[i].textContent = dict[key];
        }
      }

      if (indexEl) {
        indexEl.setAttribute('aria-label', dict.indexLabel);
      }
      if (langGroup) {
        langGroup.setAttribute('aria-label', dict.langGroupLabel);
      }

      langBtns.forEach(function (btn) {
        var isMatch = btn.getAttribute('data-lang') === lang;
        btn.classList.toggle('is-active', isMatch);
        btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      });

      syncCaption(activeIdx);
      updateThemeButton();
    }

    function setLanguage(rawLang, persist, animate) {
      var nextLang = normalizeLang(rawLang);
      if (nextLang === currentLang && !persist) return;
      if (persist) {
        writeStorage('jc-lang', nextLang);
      }
      if (langTimer) {
        window.clearTimeout(langTimer);
        langTimer = null;
      }

      if (animate && !prefersReducedMotion() && nextLang !== currentLang) {
        root.classList.add('c3-i18n-fading');
        langTimer = window.setTimeout(function () {
          applyLanguage(nextLang);
          root.classList.remove('c3-i18n-fading');
          langTimer = null;
        }, 140);
      } else {
        root.classList.remove('c3-i18n-fading');
        applyLanguage(nextLang);
      }
    }

    function activatePlate(rawIdx) {
      var idx = Number(rawIdx);
      if (Number.isNaN(idx) || idx < 0 || idx >= total) return;
      activeIdx = idx;

      for (var i = 0; i < rows.length; i++) {
        var isMatch = Number(rows[i].getAttribute('data-plate-idx')) === idx;
        rows[i].classList.toggle('is-active', isMatch);
        rows[i].setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      }

      for (var j = 0; j < plates.length; j++) {
        var pMatch = Number(plates[j].getAttribute('data-plate-idx')) === idx;
        plates[j].classList.toggle('is-active', pMatch);
        plates[j].setAttribute('aria-hidden', pMatch ? 'false' : 'true');
      }

      if (counterEl) {
        counterEl.textContent = String(idx + 1).padStart(2, '0') + ' / ' + totalStr;
      }
      syncCaption(idx);
    }

    function initMotion() {
      var animTargets = Array.prototype.slice.call(root.querySelectorAll('[data-enter], [data-reveal]'));
      if (!animTargets.length) return;

      if (!docEl.classList.contains('jc-anim-ready') || prefersReducedMotion()) {
        animTargets.forEach(function (el) {
          el.classList.add('is-visible');
        });
        return;
      }

      var enterTargets = Array.prototype.slice.call(root.querySelectorAll('[data-enter]'));
      var revealTargets = Array.prototype.slice.call(root.querySelectorAll('[data-reveal]'));

      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          enterTargets.forEach(function (el) {
            el.classList.add('is-visible');
          });
        });
      });

      var vh = window.innerHeight || docEl.clientHeight || 900;
      if (typeof window.IntersectionObserver === 'function') {
        var observer = new window.IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting || entry.boundingClientRect.top < vh) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.05 });

        revealTargets.forEach(function (el) {
          var rect = el.getBoundingClientRect();
          if (rect.top < vh && rect.bottom > 0) {
            window.requestAnimationFrame(function () {
              window.requestAnimationFrame(function () {
                el.classList.add('is-visible');
              });
            });
          } else {
            observer.observe(el);
          }
        });
      } else {
        revealTargets.forEach(function (el) {
          el.classList.add('is-visible');
        });
      }

      window.setTimeout(function () {
        animTargets.forEach(function (el) {
          el.classList.add('is-visible');
        });
      }, 900);
    }

    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        setTheme(isDark() ? 'light' : 'dark', true);
      });
    }

    if (colorSchemeQuery) {
      var onSchemeChange = function (event) {
        if (!readStorage('jc-theme')) {
          setTheme(event.matches ? 'dark' : 'light', false);
        }
      };
      if (typeof colorSchemeQuery.addEventListener === 'function') {
        colorSchemeQuery.addEventListener('change', onSchemeChange);
      } else if (typeof colorSchemeQuery.addListener === 'function') {
        colorSchemeQuery.addListener(onSchemeChange);
      }
    }

    langBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetLang = btn.getAttribute('data-lang');
        if (targetLang && normalizeLang(targetLang) !== currentLang) {
          setLanguage(targetLang, true, true);
        }
      });
    });

    rows.forEach(function (row) {
      var idx = Number(row.getAttribute('data-plate-idx'));
      row.addEventListener('mouseenter', function () {
        activatePlate(idx);
      });
      row.addEventListener('focus', function () {
        activatePlate(idx);
      });
      row.addEventListener('click', function () {
        activatePlate(idx);
      });
    });

    if (indexEl) {
      indexEl.addEventListener('keydown', function (event) {
        var current = rows.indexOf(document.activeElement);
        if (current === -1) return;
        var next = -1;
        if (event.key === 'ArrowDown') {
          next = (current + 1) % rows.length;
        } else if (event.key === 'ArrowUp') {
          next = (current - 1 + rows.length) % rows.length;
        } else if (event.key === 'Home') {
          next = 0;
        } else if (event.key === 'End') {
          next = rows.length - 1;
        }
        if (next !== -1) {
          event.preventDefault();
          rows[next].focus();
        }
      });
    }

    var preActive = rows.findIndex(function (r) {
      return r.classList.contains('is-active');
    });
    activatePlate(preActive >= 0 ? preActive : 0);

    if (currentLang === 'vi') {
      applyLanguage('vi');
    } else {
      updateThemeButton();
    }

    initMotion();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
