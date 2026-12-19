const themeButton = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('ojeon-theme');
if (savedTheme === 'light') document.body.classList.add('light');

function updateThemeControl() {
  const isLight = document.body.classList.contains('light');
  themeButton.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  themeButton.innerHTML = isLight ? '<span aria-hidden="true">☾</span>' : '<span aria-hidden="true">☼</span>';
}

updateThemeControl();
themeButton.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('ojeon-theme', document.body.classList.contains('light') ? 'light' : 'dark');
  updateThemeControl();
});

/* Mobile navigation, scoped to the same breakpoint as mobile.css. */
const menuButton = document.getElementById('mobile-menu-toggle');
const navigation = document.getElementById('site-navigation');
const topbar = document.querySelector('.topbar');
const mobileViewport = window.matchMedia('(max-width: 767px)');

function setMenuOpen(open) {
  const isOpen = mobileViewport.matches && open;
  topbar.classList.toggle('menu-open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
}

menuButton.addEventListener('click', () => setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true'));
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  setMenuOpen(false);
  if (mobileViewport.matches) menuButton.focus({preventScroll: true});
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!topbar.contains(event.target)) setMenuOpen(false);
});
mobileViewport.addEventListener('change', () => setMenuOpen(false));
