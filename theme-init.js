(function () {
  'use strict';
  try {
    var saved = localStorage.getItem('ca-theme-v2');
    if (saved === 'paper' || saved === 'nord') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (e) {}
})();
