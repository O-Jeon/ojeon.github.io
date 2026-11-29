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
