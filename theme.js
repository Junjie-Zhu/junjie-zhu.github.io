// Apply the visitor's preference before the page is painted.
(() => {
  let theme;
  try { theme = localStorage.getItem('junjie-zhu-theme'); } catch (_) { /* Storage is optional. */ }
  if (theme !== 'dark' && theme !== 'light') {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = theme;
})();
