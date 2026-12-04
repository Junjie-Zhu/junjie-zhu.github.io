(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const navigation = document.getElementById('navigation');
  const header = document.getElementById('nav');
  const mobile = window.matchMedia('(max-width: 860px)');

  function updateThemeLabel() {
    const label = `Switch to ${root.dataset.theme === 'dark' ? 'light' : 'dark'} theme`;
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
  }
  themeToggle.hidden = false;
  updateThemeLabel();
  themeToggle.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = theme;
    try { localStorage.setItem('junjie-zhu-theme', theme); } catch (_) { /* Storage is optional. */ }
    updateThemeLabel();
  });

  function setMenu(open) {
    navigation.classList.toggle('open', open);
    menuToggle.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.inert = mobile.matches && !open;
  }
  root.classList.add('nav-ready');
  menuToggle.hidden = false;
  setMenu(false);
  menuToggle.addEventListener('click', () => {
    const opening = menuToggle.getAttribute('aria-expanded') !== 'true';
    setMenu(opening);
    if (opening) navigation.querySelector('a').focus();
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });
  navigation.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuToggle.focus();
    }
  });
  document.addEventListener('click', event => { if (!header.contains(event.target)) setMenu(false); });
  mobile.addEventListener('change', () => setMenu(false));
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 12), { passive: true });
  document.getElementById('year').textContent = String(new Date().getFullYear());
})();
