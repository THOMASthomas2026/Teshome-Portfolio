(function () {
  const stored = localStorage.getItem('teshome-theme');
  const theme = stored || 'dark';
  document.documentElement.dataset.theme = theme;

  const updateThemeControls = (currentTheme) => {
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.setAttribute('aria-pressed', String(currentTheme === 'light'));
      const icon = button.querySelector('.theme-icon');
      const label = button.querySelector('.theme-label');
      if (icon) icon.textContent = currentTheme === 'dark' ? '☼' : '☾';
      if (label) label.textContent = currentTheme === 'dark' ? 'Light mode' : 'Dark mode';
    });
  };
  window.addEventListener('DOMContentLoaded', () => updateThemeControls(document.documentElement.dataset.theme));

  window.toggleTheme = function () {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('teshome-theme', next);
    updateThemeControls(next);
  };
})();
