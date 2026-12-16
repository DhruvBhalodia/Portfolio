// Runs in <head> so the right theme is set before the first paint.
(function () {
  var root = document.documentElement, dark = matchMedia('(prefers-color-scheme: dark)');
  function stored() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  function apply() { root.dataset.theme = stored() || (dark.matches ? 'dark' : 'light'); }
  root.classList.add('js');
  apply();
  dark.addEventListener('change', apply);
})();
