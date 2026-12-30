(function () {
  'use strict';

  var root = document.documentElement;
  var buttons = document.querySelectorAll('[data-theme-target]');
  var yearEl = document.getElementById('current-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function syncButtons(activeTheme) {
    buttons.forEach(function (btn) {
      var target = btn.getAttribute('data-theme-target');
      btn.setAttribute('aria-pressed', target === activeTheme ? 'true' : 'false');
    });
  }

  function setTheme(theme) {
    var next = theme === 'paper' ? 'paper' : 'nord';
    root.setAttribute('data-theme', next);
    syncButtons(next);
    try {
      localStorage.setItem('ca-theme-v2', next);
    } catch (e) {}
  }

  syncButtons(root.getAttribute('data-theme') || 'nord');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setTheme(btn.getAttribute('data-theme-target'));
    });
  });

  // Click-to-reveal & copy email (kept out of static HTML/DOM until user interaction)
  var codes = [99, 97, 114, 108, 111, 46, 97, 117, 103, 117, 115, 116, 97, 64, 103, 109, 97, 105, 108, 46, 99, 111, 109];
  var emailBtns = document.querySelectorAll('.js-email-btn');
  var openBtns = document.querySelectorAll('.js-email-open');
  var revealPanel = document.getElementById('email-reveal-panel');
  var emailValEl = document.querySelector('.js-email-value');
  var heroLabel = document.querySelector('.js-email-hero-label');

  function decodeAddr() {
    return String.fromCharCode.apply(null, codes);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        fallbackCopy(text);
      });
    }
    fallbackCopy(text);
    return Promise.resolve();
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.className = 'sr-only';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(ta);
  }

  emailBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var addr = decodeAddr();
      copyText(addr).then(function () {
        if (emailValEl) {
          emailValEl.textContent = addr;
        }
        if (revealPanel) {
          revealPanel.classList.remove('is-hidden');
        }
        if (heroLabel) {
          heroLabel.textContent = 'Email Copied ✓';
        }
        emailBtns.forEach(function (b) {
          b.classList.add('is-copied');
          if (b.hasAttribute('aria-expanded')) {
            b.setAttribute('aria-expanded', 'true');
          }
        });
      });
    });
  });

  openBtns.forEach(function (ob) {
    ob.addEventListener('click', function () {
      window.location.href = 'mai' + 'lto:' + decodeAddr();
    });
  });
})();
